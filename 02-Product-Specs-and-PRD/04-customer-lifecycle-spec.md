# Package Specification 04: Customer Lifecycle

**Kode & Nama Package:** `04 — Customer Lifecycle`  
**Versi & Status:** `Spec v1.1 — Siap Technical Review Said (D2) & Market Validation`  
**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [`product-packaging-v1.md`](./product-packaging-v1.md) (§4.4 & §7.3) | [`03-service-operations-spec.md`](./03-service-operations-spec.md) | [`cross-subsector-common-patterns.md`](../01-Market-and-Subsectors/cross-subsector-common-patterns.md) | [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`, `DEC-004`, `DEC-006`, `DEC-008`)

---

## A.1 Package Header, Scope Boundary & Customer Lifecycle State Machine

- **Tujuan Bisnis:** Mengelola seluruh siklus hubungan pelanggan **setelah transaksi/kunjungan pertama** — mulai dari *post-service care* yang disetujui profesional, pengumpulan ulasan, manajemen saldo & masa berlaku paket/membership, pengingat *rebooking* berbasis interval biologis/kebiasaan, konversi *Intro Pack / ClassPass → Direct*, reaktivasi pelanggan pasif, hingga *upsell/cross-sell* dan *referral* — untuk memaksimalkan **Repeat Purchase Rate**, **Customer Retention**, dan **Customer Lifetime Value (LTV)** secara terukur dan patuh PDPA 2024.
- **Business Outcome Utama:** Peningkatan **Repeat Purchase & Retention Rate**, penurunan **Dormant/Churn Rate & Credit Expiry Complaints**, peningkatan **Google Reviews**, dan pertumbuhan **Tier-1 System-Attributed Repeat Revenue**.
- **Ruang Lingkup Proses (`Entry → Return Loop`):**
  - **Alur E2E:** `Post-Service Follow-up & Aftercare → Feedback & Review → Package/Membership Monitoring → Rebooking / Repeat Campaign → Reactivation / Upsell / Referral → Kembali ke 02 Booking / 01 Lead`
  - **Entry Trigger (Mulai):** Mengonsumsi single event **`visit.completed`** dari **03 Service Operations**, ATAU sinkronisasi transaksi/kehadiran dari POS/app existing (*Plato, Pabau, Mindbody, Momence, Vibefam, Kreloses, Aoikumo, CSV sync* pada mode *standalone*), ATAU pemicu berbasis waktu (*expiry countdown / dormancy threshold*).
  - **Return Loop Exit (Kembali ke Siklus):**
    - `lifecycle.rebooking_requested`: Pelanggan mengklik tautan *rebooking / renewal* → diteruskan langsung ke **02 Booking Management** (bertanda `attribution_source = lifecycle_automation`).
    - `lifecycle.referral_lead_created`: Teman pelanggan menggunakan kode/tautan referral → menciptakan lead baru di **01 Lead Management** bertag `acquisition_channel = Referral`.
- **Resolusi 4 *Cross-Package Seams* (`DEC-006`) yang Berlaku pada Package 04:**
  - **Package Entitlement Seam (Pemilik Ledger Resmi):** **04 Customer Lifecycle** adalah pemilik tunggal aturan & status **`PACKAGE_ACCOUNTS`** (jenis paket, model unit, kuota awal, saldo tersisa, jumlah *forfeited*, masa berlaku, *auto-renew*, & pemicu *low-balance/expiry renewal*). **03 Service Operations** hanya mengeksekusi pengurangan atomik `-1` (`REDEMPTION_TRANSACTIONS`) ke ledger ini.
  - **Identity Seam:** Menampilkan *Customer View* (riwayat kunjungan, nilai LTV, segmen, saldo paket, & timeline otomasi) di atas tabel **`CONTACTS` (`contact_id` + WA E.164 `+60`/`+65`)** Layer 2 yang sama dengan Package 01 — **0 duplikasi data**.
  - **Check-in & Consultation Seams:** Di luar cakupan Package 04 (berada di Package 01/02/03); Package 04 hanya mengirim pelanggan yang siap booking kembali ke Package 02 atau prospek referral baru ke Package 01.

### Diagram Siklus Pelanggan (`Customer Lifecycle State Machine`)

```mermaid
stateDiagram-v2
    [*] --> First_Time_Buyer : Consume First visit.completed
    First_Time_Buyer --> Active_Repeat : Completed 2nd Visit or Core Package Bought
    First_Time_Buyer --> At_Risk_Dormant : No 2nd Visit Past Intro or Trial Window
    Active_Repeat --> VIP_Advocate : High Frequency or High LTV or 5-Star Review
    Active_Repeat --> Low_Balance_Renewal : Package Remaining <= Threshold or Expiring Soon
    Low_Balance_Renewal --> Active_Repeat : Package Renewed or Rebooked
    Low_Balance_Renewal --> At_Risk_Dormant : Expired Without Renewal
    Active_Repeat --> At_Risk_Dormant : Inactive Past Subsector Dormancy Days
    VIP_Advocate --> At_Risk_Dormant : Inactive Past Subsector Dormancy Days
    At_Risk_Dormant --> Reactivated : Booked via Reactivation Workflow
    Reactivated --> Active_Repeat : Returned and Completed Visit
    At_Risk_Dormant --> Churned_OptOut : Marketing Opt-Out or Max Reactivation Unresponsive
    VIP_Advocate --> [*] : Emits Referral Leads to 01 Lead
```

---

## A.2 Katalog 12 Modul & Klasifikasi Fitur (Standarisasi 80/20)

Seluruh **12 modul** dari [`product-packaging-v1.md`](./product-packaging-v1.md) §4.4 dirinci ke dalam fitur granular bertag `Core Standard (~80%)`, `Configurable (~20%)`, atau `Out-of-Scope`:

| No. | Modul (`product-packaging-v1.md`) | ID Fitur | Fitur Spesifik | Klasifikasi (`Core / Config / Out-of-Scope`) | Parameter Konfigurasi Klien (Jika `Config`) | Masuk Demo Golden Path (`DEC-008`)? |
|---|---|---|---|---|---|---|
| 1 | **1. Customer Database** | `CL-01` | Profil pelanggan 360° (*Customer View* di atas `CONTACTS` Layer 2): riwayat kunjungan, total *Cash Collected* vs *Redeemed Value*, status paket, status `marketing_opt_in`, & timeline interaksi | `Core Standard` | `custom_customer_tags[]` (maks. 5 tag) | **Ya** *(`UI-04 Customer Profile`)* |
| 2 | **2. Customer Segmentation** | `CL-02` | Segmentasi dinamis otomatis: `First_Timer_Trial`, `Active_Repeat`, `VIP_High_Value`, `Low_Package_Balance`, `Expiring_Soon`, `At_Risk_Dormant`, & `Aggregator_Visitor (ClassPass/Fave)` | `Configurable` | Ambang batas `vip_spend_myr`, `vip_visits_count`, `dormant_threshold_days`, `low_balance_threshold` | **Ya** *(badge segmen di `UI-04`)* |
| 3 | **3. Post-Service Follow-up** | `CL-03` | Follow-up konsultatif otomatis pasca-layanan (mis. H+1/H+3 cek kenyamanan kulit/tubuh; alur konversi **Intro Pack 14 hari** Pilates & **Post-Trial Anti-Hard-Sell** Med Spa) | `Configurable` | `post_service_offsets_days[]`, *approved templates*, bahasa (EN/BM/CN) | **Ya** *(timeline di `UI-04`)* |
| 4 | **4. Aftercare Communication** | `CL-04` | Pengiriman instruksi **Aftercare yang 100% disetujui Dokter/Praktisi** sesuai layanan (`aftercare_template_key`) + **Instant Medical/Safety Escalation** jika pelanggan membalas mengeluhkan efek samping (`BR-04-02`) | `Core Standard` *(Wajib Safety Guardrail)* | `aftercare_templates_by_service{}` (wajib tanda tangan persetujuan Owner/Dokter) & `complication_keywords[]` | **Ya** *(Aftercare Pico Laser di `UI-04`)* |
| 5 | **5. Feedback & Review Management** | `CL-05` | **Closed-Loop Review Routing (`BR-04-03`):** Survei kepuasan 1–5 via WA → skor **4–5** diarahkan ke tautan **Google Review**; skor **1–3** ditahan dari link publik & memicu **eskalasi privat ke Owner/Manager** | `Core Standard` | `review_trigger_delay_hours` (mis. H+24 jam), `google_review_url`, `escalation_pic` | **Ya** *(log Review di `UI-04`)* |
| 6 | **6. Rebooking Automation** | `CL-06` | Pengingat *rebooking* otomatis berbasis **interval kategori layanan** (mis. 28 hari Facial, 30 hari Laser, 4–6 bln Botox, 9–12 bln Filler/HIFU, 45–60 hari *Skincare Replenishment*) dengan **auto-cancel** bila pelanggan sudah booking duluan | `Configurable` | `rebooking_intervals_by_service{}`, tautan booking bertag *Tier-1 Attribution* | **Ya** *(next rebooking due di `UI-04`)* |
| 7 | **7. Repeat Purchase Campaign** | `CL-07` | Pengiriman kampanye ter-segmentasi (*Meta Marketing Template*) — **dikunci keras oleh `marketing_opt_in = TRUE`** (PDPA 2024), *frequency cap*, & *tone* patuh KKLIU/anti-hardsell | `Configurable` | `max_marketing_msgs_per_month` (maks. 2/bln), *approved campaign templates* | **Fase 2** *(ringkas di Demo)* |
| 8 | **8. Package & Membership Management** | `CL-08` | **Entitlement Ledger Owner (`PACKAGE_ACCOUNTS` — `DEC-006`):** Kelola pembelian, kuota, saldo sisa, *forfeited units*, *expiry date*, & **peringatan otomatis *Low Balance* (≤1–2 unit) + *Expiry Countdown* (H-30/H-14/H-7)** | `Core Standard` *(Wajib Aktif)* | `package_model_type` (`fixed_sessions` \| `mix_and_match_credit` \| `time_bound_class_pack_or_membership`), `expiry_alert_days[]`, `low_balance_threshold` | **Ya** *(Saldo Paket `4/5 sesi` & expiry di `UI-04`)* |
| 9 | **9. Customer Reactivation** | `CL-09` | Deteksi otomatis pelanggan pasif melewati `dormant_threshold_days` (**14–21h Pilates / 45–60h Med Spa / 90–180h Klinik**) & jalankan alur *win-back* konsultatif (khusus `marketing_opt_in = TRUE`) | `Configurable` | `dormant_threshold_days`, `reactivation_offer_template` (disetujui owner), maks. 2 sentuhan | **Fase 2** *(indikator segmen di `UI-04`)* |
| 10 | **10. Upsell & Cross-sell** | `CL-10` | Penawaran relevan berbasis riwayat layanan/pembelian: *Intro Pack → Credit Pack*, *ClassPass → Direct Member*, *Trial Facial → Paket*, atau *Laser → Restock Skincare* (wajib `marketing_opt_in = TRUE`) | `Configurable` | `upsell_mapping_rules[]` (pemicu → penawaran disetujui) | **Fase 2** |
| 11 | **11. Referral Management** | `CL-11` | Pembuatan kode/tautan referral unik sederhana per pelanggan puas (dipicu saat ulasan 5 bintang atau kunjungan ke-N) + pelacakan atribusi prospek baru yang masuk ke **01 Lead Management** | `Configurable` | `referral_enabled (bool)`, `referral_trigger_rule`, `reward_description_text` (penebusan reward tetap dikontrol staf) | **Fase 2** |
| 12 | **12. Retention & Revenue Reporting** | `CL-12` | Dashboard retensi & nilai bisnis (`UI-05`): **Repeat Purchase Rate**, **Customer Retention Rate**, **LTV / Revenue per Customer**, **Active vs Expiring Package Liability (MYR)**, & **Tier-1 Direct System-Attributed Rebooking/Reactivation Revenue** | `Core Standard` | Filter periode, cabang, & kategori layanan | **Ya** *(`UI-05 Owner Dashboard`)* |
| 13 | *(Di Luar Scope)* | `CL-EX` | Desain grafis/video promo bulanan, *mass blast* tanpa *PDPA opt-in*, publikasi otomatis foto *before-after* ke media sosial (KKLIU), penulisan instruksi medis tanpa dokter, atau sistem poin loyalitas *multi-merchant* kompleks | **`Out-of-Scope`** | — | **Tidak** |

---

## A.3 Business Rules (`BR-04-01` s.d. `BR-04-10`)

Seluruh aturan bisnis berikut bersifat **wajib (*non-negotiable*)** pada backend Said (D2) dan seluruh alur otomasi Package 04:

| ID Rule | Kategori | Pernyataan Aturan Bisnis (Tegas & Terukur) | Konsekuensi / Perilaku Sistem Jika Terpicu |
|---|---|---|---|
| `BR-04-01` | `Compliance` *(PDPA 2024 Hard Gate `BR-UNI-04`)* | Setiap pesan bersifat **komersial/promosi** (`Repeat Purchase Campaign`, `Reactivation`, `Upsell/Cross-Sell`, `ClassPass→Direct Offer`, `Referral Invite`) **WAJIB** memeriksa `CONTACTS.marketing_opt_in = TRUE` tepat sebelum dikirim. Perintah *opt-out* (`STOP`/`Berhenti`) membatalkan seluruh jadwal komersial secara instan. | Kontak dengan `marketing_opt_in = FALSE` **dilewati secara keras (0 pesan komersial terkirim)**, namun tetap berhak menerima pesan transaksional layanan (*Aftercare* & *Balance/Expiry Notice* terkait paket yang sudah dibeli). |
| `BR-04-02` | `Human-Boundary` *(Aftercare Safety `BR-UNI-01`)* | Konten *Aftercare* hanya boleh menggunakan teks yang **disetujui tertulis oleh Dokter/Praktisi klien**. Apabila pelanggan membalas pesan *aftercare* menyebutkan gejala efek samping/komplikasi (*bengkak, ruam, melepuh, nyeri hebat, infeksi, berdarah*), AI/otomasi **DILARANG** memberi saran obat atau meremehkan keluhan. | Sistem seketika: (1) hentikan balasan otomatis, (2) buat alert prioritas merah ke Dokter/Manager klien (<10 detik), (3) kirim pesan transaksional sopan *"Terima kasih telah melapor — tim medis/spesialis kami sedang meninjau pesan Anda dan akan segera menghubungi Anda."* |
| `BR-04-03` | `Workflow` *(Closed-Loop Review Routing)* | Survei kepuasan internal dikirim sebelum permintaan ulasan publik. Hanya pelanggan yang memberikan skor **4 atau 5** yang menerima tautan **Google Review** (serta opsional undangan referral). | Skor **1, 2, atau 3** **tidak** menerima tautan Google Review; sistem langsung mengirim notifikasi privat ke Owner/Manager berisi detail kunjungan & komentar pelanggan untuk pemulihan layanan (*service recovery*). |
| `BR-04-04` | `Compliance` *(KKLIU & Anti-Hard-Sell `BR-UNI-05`)* | Seluruh copy *campaign, upsell, & reactivation* dilarang memuat klaim hasil 100%, jaminan medis yang belum disetujui **MAB/KKLIU**, publikasi foto *before-after* otomatis, atau bahasa memaksa *hard-sell*. | Semua template komersial harus melalui status `Approved_By_Owner = TRUE` sebelum dapat diaktifkan di scheduler. |
| `BR-04-05` | `Workflow` *(Frequency Cap & Quiet Hours)* | Maksimal **2 pesan komersial/promosi per kontak dalam 30 hari** (tidak termasuk pesan transaksional *aftercare/receipt/expiry notice*), dan seluruh pesan otomatis hanya dikirim pada jam sopan **`09:00 – 20:00 MYT/SGT`**. | Mencegah *message fatigue*, mencegah laporan spam ke Meta (yang dapat menurunkan *quality rating* nomor WhatsApp klien!), dan menjaga citra merek premium. |
| `BR-04-06` | `Data Integrity` *(Entitlement Ledger Ownership `DEC-006`)* | Package 04 adalah sumber kebenaran tunggal **`PACKAGE_ACCOUNTS`** (`total_units`, `remaining_units`, `forfeited_units`, `expiry_date`). Saat `today() > expiry_date` dan `remaining_units > 0`, sistem mencatat `event_type = expired` (`BR-UNI-02`) dan menandai status paket `Expired` — tanpa menghapus riwayat transaksi sebelumnya. | Menjaga keakuratan pelaporan *Active Deferred Package Liability* vs *Redeemed* vs *Forfeited* vs *Expired* lintas 3 subsektor Tier A. |
| `BR-04-07` | `Workflow` *(Auto-Stop on Existing Booking)* | Tepat sebelum mengirim pesan *Rebooking Reminder*, *Intro-Pack Conversion*, atau *Dormant Reactivation*, sistem **wajib mengecek** apakah kontak sudah memiliki appointment `Confirmed` di masa depan (`APPOINTMENTS`). | Jika pelanggan sudah memesan kunjungan berikutnya secara mandiri, pesan pengingat otomatis dibatalkan (*auto-skip*) agar tidak mengganggu pelanggan dengan pesan yang tidak relevan. |
| `BR-04-08` | `Platform Policy` *(Meta Utility vs Marketing Separation)* | Pesan *Aftercare*, *Balance/Expiry Notice* informatif, & *Feedback Survey* dipetakan ke **Meta Utility Template** (sesuai ketentuan Meta); pesan *Promo, Upsell, Reactivation, & ClassPass→Direct Offer* dipetakan ke **Meta Marketing Template**. | Menghindari penolakan template oleh Meta dan memastikan biaya percakapan *Pass-Through* (`DEC-004`) klien tetap efisien dan terprediksi. |
| `BR-04-09` | `Analytics` *(Tier-1 Attribution Integrity)* | Setiap tautan booking/reaktivasi/referral yang dikirim oleh otomasi Package 04 wajib menyertakan parameter pelacakan (`attribution_source = lifecycle_rebooking | lifecycle_reactivation | lifecycle_renewal | lifecycle_referral`). | Memungkinkan laporan ROI 30/60/90 hari memisahkan secara jujur **Tier-1 Direct System-Attributed Revenue** dari kunjungan organik/iklan eksternal (*3-Tier Attribution* — Bagian 13 Master Plan). |
| `BR-04-10` | `Workflow` *(Referral Integrity)* | Satu kode referral hanya valid untuk **prospek baru** (nomor WA E.164 belum pernah tercatat sebagai `Active Customer` di `CONTACTS`) dan **dilarang** dipakai oleh pemilik kode sendiri (*self-referral*). | Mencegah penyalahgunaan diskon referral oleh pelanggan existing; verifikasi pemberian reward final tetap dikonfirmasi staf saat transaksi teman selesai. |

---

## A.4 Functional Requirements (`FR-04-01` s.d. `FR-04-16` — Format 5-Elemen Siap Coding Said D2)

| FR-ID | Modul | Aktor & Trigger | Perilaku Sistem & Rule Terkait | Expected Output / State Change | Acceptance Criteria (Pass/Fail) & Edge Case |
|---|---|---|---|---|---|
| `FR-04-01` | Customer Database | **Sistem** menerima event `visit.completed` dari 03 Service Ops (atau sync POS/app existing). | Perbarui profil pelanggan di `CONTACTS` (`lifecycle_stage`, `last_activity_at`), agregasi total kunjungan, total *Cash Collected*, & total *Redeemed Value* secara idempoten berdasarkan `visit_id`. | Profil pelanggan di `UI-04` menampilkan riwayat kunjungan lengkap & angka LTV terpisah (`Cash` vs `Redeemed`). | **PASS:** Event `visit.completed` yang datang 2x tidak menggandakan jumlah kunjungan/LTV. |
| `FR-04-02` | Customer Segmentation | **Sistem** (real-time pasca `visit.completed` & *nightly batch job*). | Evaluasi aturan segmen klien: `First_Timer_Trial`, `Active_Repeat`, `VIP_High_Value`, `Low_Package_Balance`, `Expiring_Soon`, `At_Risk_Dormant`, & `Aggregator_Visitor`. | Daftar `CUSTOMER_SEGMENTS` tiap `contact_id` terbarui otomatis & dapat difilter di `UI-04`. | **PASS:** Pelanggan Pilates yang tidak datang 15 hari (bila ambang = 14 hari) otomatis masuk segmen `At_Risk_Dormant`. |
| `FR-04-03` | Aftercare Communication | **Sistem** pasca menerima `visit.completed` dengan layanan yang memiliki `aftercare_template_key`. | Kirim instruksi *aftercare* disetujui dokter (`BR-04-02`) dalam jendela waktu konfigurasi (mis. 2 jam pasca selesai layanan) via Meta Utility Template (`BR-04-08`) + jadwalkan *aftercare check-in* H+3 (bila aktif). | Pesan *aftercare* terkirim & tercatat di `LIFECYCLE_EVENTS` (`status=Sent`). | **PASS:** 100% layanan bertag aftercare mengirim panduan tepat waktu meski `marketing_opt_in = FALSE` (transaksional). **EDGE CASE:** Kunjungan mencakup 2 layanan dalam 1 hari → gabungkan menjadi 1 pesan ringkas (jangan spam 2 pesan terpisah). |
| `FR-04-04` | Aftercare *(Safety Escalation)* | **Pelanggan** membalas chat *aftercare* dengan keluhan efek samping/komplikasi (*bengkak, ruam, sakit, infeksi*). | Evaluasi `complication_keywords[]` (`BR-04-02`); hentikan otomasi; kirim pesan penenang standar; tembak notifikasi darurat ke PIC Medis/Dokter/Manager. | `LIFECYCLE_EVENTS.escalated = TRUE`; alert merah tampil di dashboard & notifikasi staf <10 detik. | **PASS:** 0 saran medis/obat diberikan oleh bot. |
| `FR-04-05` | Post-Service Follow-up *(Intro / Trial)* | **Scheduler Sistem** mengecek pelanggan `First_Timer_Trial` (mis. *Trial Facial* Med Spa atau *Intro Pack 14 Hari* Pilates) pada `post_service_offsets_days[]`. | Cek `BR-04-01` (jika mengandung penawaran upgrade), `BR-04-05` (jam sopan), & `BR-04-07` (belum beli paket utama / belum booking kelas berikutnya). Kirim follow-up konsultatif personal via WA. | Pesan tercatat di `LIFECYCLE_EVENTS`; menaikkan konversi *Trial/Intro → Core Package*. | **PASS:** Jika peserta Pilates sudah membeli 10-Credit Pack di Hari ke-5, follow-up Intro Hari ke-7 & ke-11 otomatis dibatalkan (`BR-04-07`). |
| `FR-04-06` | Feedback & Review Management | **Scheduler Sistem** pada `review_trigger_delay_hours` (mis. H+24 jam) pasca `visit.completed` (dan bukan kunjungan yang sedang tereskalasi komplikasi!). | Kirim pertanyaan kepuasan singkat 1–5 via WA; saat pelanggan merespons: jika skor `4–5` → kirim link **Google Review** (`BR-04-03`); jika skor `1–3` → tahan link publik, kirim permintaan maaf sopan, & kirim alert privat ke Owner/Manager. | Record `FEEDBACK_REVIEWS` tersimpan dengan skor & status routing (`Google_Link_Sent` vs `Escalated_Private`). | **PASS:** Pelanggan skor 2 **tidak pernah** mendapat link Google Review; Owner menerima notifikasi privat <1 menit. **EDGE CASE:** Pelanggan sudah pernah memberi Google Review dalam 90 hari terakhir → cukup simpan CSAT internal tanpa meminta review Google berulang kali. |
| `FR-04-07` | Package & Membership Management *(Create & Track)* | **Sistem** saat pembelian paket/membership baru dicatat di 03 Service Ops (atau sync POS/app existing). | Buat record `PACKAGE_ACCOUNTS` dengan `package_model_type` (`fixed_sessions` / `mix_and_match_credit` / `time_bound_class_pack_or_membership`), `total_units`, `remaining_units`, `expiry_date`, & `auto_renew_flag` (`BR-04-06`). | Saldo & status paket aktif langsung terlihat di `UI-04` dan siap dibaca oleh 03 Service Ops saat checkout berikutnya. | **PASS:** Pembelian 10 sesi mencatat `total_units = 10, remaining_units = 10` tanpa memotong apa pun sebelum dipakai. |
| `FR-04-08` | Package & Membership *(Low Balance & Expiry Alerts)* | **Sistem** saat `remaining_units <= low_balance_threshold` (dari `visit.completed`) ATAU **Nightly Job** mendeteksi `expiry_date - today() IN expiry_alert_days` (mis. H-30, H-14, H-7). | Kirim pesan informatif sopan via WA (*Meta Utility Template*) berisi sisa saldo, tanggal kedaluwarsa, & tautan booking cepat / opsi perpanjangan; jika `today() > expiry_date`, jalankan penutupan status `Expired` (`BR-04-06`). | `LIFECYCLE_EVENTS` mencatat pengiriman alert; pelanggan terhindar dari "kejutan kredit hangus" (*expiry burnout*). | **PASS:** Peringatan H-14 dikirim tepat 1x per paket (tidak berulang tiap hari). **EDGE CASE:** Paket di-perpanjang manual (*grace extension*) oleh Owner → `expiry_date` bergeser & status kembali `Active` dengan log audit. |
| `FR-04-09` | Rebooking Automation | **Scheduler Sistem** menghitung `next_rebooking_due = completed_at + rebooking_interval_days` (termasuk `replenishment_days` skincare retail) dari `visit.completed`. | Cek `BR-04-07` (belum ada booking masa depan) & `BR-04-05` (jam sopan); kirim pengingat rebooking via WA dengan tautan bertag `attribution_source = lifecycle_rebooking` (`BR-04-09`). | Jika pelanggan mengklik/membalas setuju booking, tembak event **`lifecycle.rebooking_requested`** ke **02 Booking Management**. | **PASS:** Pasien Facial menerima reminder tepat hari ke-28; pasien Botox menerima reminder bulan ke-5; 0 reminder dikirim bila sudah punya jadwal `Confirmed`. |
| `FR-04-10` | Customer Reactivation *(Dormant Win-Back)* | **Scheduler Sistem** mengecek segmen `At_Risk_Dormant` yang melampaui `dormant_threshold_days`. | Cek **`BR-04-01` (`marketing_opt_in = TRUE` WAJIB)**, `BR-04-05` (*frequency cap*), & `BR-04-07`; kirim pesan *win-back* konsultatif (*Meta Marketing Template*) bertag `attribution_source = lifecycle_reactivation` (maks. 2 sentuhan). | Jika berhasil memesan ulang → status pindah `Reactivated` dan nilai transaksi tercatat sebagai *Tier-1 Reactivated Revenue*. | **PASS:** Kontak dengan `marketing_opt_in = FALSE` dilewati 100% tanpa pelanggaran PDPA. |
| `FR-04-11` | Upsell & Cross-sell *(Termasuk ClassPass/Fave → Direct)* | **Sistem** mendeteksi aturan `upsell_mapping_rules[]` (mis. `Aggregator_Visitor` datang ke-2x, atau pelanggan *Trial Facial* selesai 7 hari, atau sisa paket = 1 sesi). | Cek **`BR-04-01` (`marketing_opt_in = TRUE`)**, `BR-04-04` (copy disetujui & anti *hard-sell*), & `BR-04-05`; kirim penawaran relevan bertag `attribution_source = lifecycle_upsell`. | Peluang ekspansi (mis. *ClassPass → Direct 10-Credit Pack*) terpicu otomatis tanpa tekanan staf di ruangan. | **PASS:** 0 pesan upsell terkirim jika `marketing_opt_in = FALSE` atau kuota `max_marketing_msgs_per_month` sudah penuh. |
| `FR-04-12` | Repeat Purchase Campaign | **Owner / Manager** memilih segmen target (mis. `VIP_High_Value` atau `Facial_Last_90d`) & template *Meta Marketing Approved* untuk kampanye musiman (*Raya / CNY / Year-End*). | Filter otomatis hanya kontak dengan `marketing_opt_in = TRUE` (`BR-04-01`) & lolos *frequency cap* (`BR-04-05`); jadwalkan kirim bertahap di jam sopan; lacak pengiriman, balasan, & konversi booking. | Campaign berjalan terkontrol; metrik *Sent, Delivered, Replied, & Booked* tercatat di `LIFECYCLE_CAMPAIGNS`. | **PASS:** UI menampilkan jumlah *Eligible Contacts (Opted-In)* sebelum tombol `Send` ditekan, bukan total seluruh database mentah! |
| `FR-04-13` | Referral Management *(Generate & Track)* | **Sistem** saat pelanggan memberi skor review `5/5` (`FR-04-06`) atau mencapai ambang kunjungan loyal (dan `marketing_opt_in = TRUE`). | Buat kode/tautan referral unik pada `REFERRAL_CODES` terkait `referrer_contact_id`; kirim ajakan *Bring-a-Friend* sopan. Ketika teman baru masuk memakai kode tersebut, validasi `BR-04-10` (bukan pelanggan lama/diri sendiri) lalu tembak **`lifecycle.referral_lead_created`** ke **01 Lead Management**. | Prospek teman langsung masuk pipeline Package 01 bertag `acquisition_channel = Referral` + `referred_by_contact_id`. | **PASS:** *Self-referral* ditolak otomatis dengan pesan ramah. |
| `FR-04-14` | Customer Lifecycle *(Opt-Out Handler)* | **Pelanggan** membalas `STOP` / `Unsubscribe` / `Berhenti` pada pesan promosi WA. | Seketika set `CONTACTS.marketing_opt_in = FALSE`, catat di `CONSENT_RECORDS` (`BR-04-01`), batalkan seluruh antrean campaign/reactivation/upsell kontak tersebut, & kirim 1 konfirmasi penghentian singkat. | 0 pesan promosi lanjut terkirim pasca opt-out; bukti audit PDPA 2024 tersimpan. | **PASS:** Proses opt-out selesai <5 detik & permanen sampai pelanggan opt-in ulang secara eksplisit. |
| `FR-04-15` | Customer Lifecycle *(Standalone Sync)* | **Webhook / CSV Sync** dari POS/App existing (*Vibefam, Mindbody, Momence, Kreloses, Aoikumo*) pada klien yang membeli **04 Lifecycle *Standalone*** (tanpa Package 03). | Normalisasi kontak ke `CONTACTS` (E.164), perbarui `PACKAGE_ACCOUNTS` & riwayat kunjungan terakhir, lalu picu alur *Aftercare, Intro-Conversion, Expiry Alert, Rebooking, & Reactivation* secara identik. | Package 04 tetap berjalan penuh sebagai *Wedge Package* mandiri di Pilates & Med Spa! | **PASS:** Tidak mengharuskan klien membeli Package 02 atau 03 lebih dulu. |
| `FR-04-16` | Retention & Revenue Reporting | **Owner / Manager** membuka dashboard Retensi & ROI (`UI-05`). | Hitung: **Repeat Purchase Rate (%)**, **Customer Retention Rate (%)**, **Average LTV / Revenue per Customer**, **Total Active vs Expiring Package Liability (MYR)**, **Google Reviews Generated**, & **Tier-1 Direct System-Attributed Revenue** (`BR-04-09`). | Scorecard retensi & ROI tampil jernih untuk evaluasi bulanan & 30/60/90-Day Impact Review. | **PASS:** Pendapatan *Tier-1 System-Attributed* hanya menghitung transaksi yang memiliki bukti tag `attribution_source` valid (tidak mengklaim seluruh omzet organik klinik). |

---

## A.5 Data Entities, Inbound/Outbound Event Contracts & Cross-Package Capabilities

### 1. Entitas Data Utama (Selaras `erDiagram` Layer 2)
- **`PACKAGE_ACCOUNTS` (Owner: Package 04):** `package_account_id (PK)`, `contact_id (FK → CONTACTS)`, `branch_id`, `package_name`, `package_model_type (fixed_sessions / mix_and_match_credit / time_bound_class_pack_or_membership)`, `total_units`, `remaining_units`, `forfeited_units`, `purchase_value_myr`, `unit_value_myr`, `purchased_at`, `expiry_date`, `auto_renew_flag (bool)`, `status (Active / Depleted / Expired / Cancelled_CPA1999)`.
- **`CUSTOMER_SEGMENTS` (Owner: Package 04):** `contact_id (FK)`, `segment_key`, `assigned_at`, `updated_at`.
- **`LIFECYCLE_EVENTS` (Owner: Package 04):** `event_id (PK)`, `contact_id (FK)`, `visit_id (FK nullable)`, `event_type (aftercare / post_service / review_req / rebooking / low_balance / expiry_alert / reactivation / upsell)`, `template_category (utility / marketing)`, `status (Scheduled / Sent / Skipped_Already_Booked / Skipped_No_OptIn / Escalated / Failed)`, `attribution_token`, `scheduled_at`, `sent_at`.
- **`FEEDBACK_REVIEWS` (Owner: Package 04):** `feedback_id (PK)`, `visit_id (FK)`, `contact_id (FK)`, `rating_1_to_5`, `comment_text`, `routing_action (Google_Link_Sent / Escalated_Private)`, `resolved_by_manager (bool)`, `created_at`.
- **`LIFECYCLE_CAMPAIGNS` (Owner: Package 04):** `campaign_id (PK)`, `name`, `target_segment_key`, `template_id`, `approved_by_owner (bool)`, `eligible_opted_in_count`, `sent_count`, `converted_bookings_count`, `attributed_revenue_myr`, `launched_at`.
- **`REFERRAL_CODES` (Owner: Package 04):** `referral_code (PK)`, `referrer_contact_id (FK)`, `uses_count`, `converted_count`, `is_active (bool)`, `created_at`.

### 2. Kontrak Event Return-Loop Keluar (Menutup Siklus End-to-End)

**A. Event `lifecycle.rebooking_requested` (04 Lifecycle → 02 Booking Management):**
```json
{
  "event": "lifecycle.rebooking_requested",
  "timestamp": "2027-01-17T10:15:00+08:00",
  "payload": {
    "contact_id": "cnt_01J...",
    "whatsapp_e164": "+60123456789",
    "full_name": "Sarah Lim",
    "preferred_branch": "KL_Bangsar",
    "service_id": "srv_pico_laser",
    "package_account_id": "pkg_01J8DEF...",
    "attribution_source": "lifecycle_rebooking",
    "attribution_token": "attr_reb_01J9..."
  }
}
```

**B. Event `lifecycle.referral_lead_created` (04 Lifecycle → 01 Lead Management):**
```json
{
  "event": "lifecycle.referral_lead_created",
  "timestamp": "2026-12-22T14:00:00+08:00",
  "payload": {
    "referral_code": "SARAH-KL26",
    "referrer_contact_id": "cnt_01J...",
    "referred_whatsapp_e164": "+60198887766",
    "referred_name": "Michelle Tan",
    "acquisition_channel": "Referral",
    "service_interest": "Pico Laser Pigmentation",
    "attribution_source": "lifecycle_referral"
  }
}
```

### 3. Cross-Package Capabilities (Layer 2) & Integrasi Klien
- **Layer 2 yang Digunakan:** `[x] Unified Contact DB` | `[x] Messaging & Comms (Meta WA Utility + Marketing Templates)` | `[x] Workflow Automation` | `[x] AI Assistant (opsional untuk deteksi keluhan aftercare & balasan FAQ ringan, TIDAK untuk saran medis)` | `[x] Integration Layer` | `[x] Reporting & Analytics` | `[x] Access & Role Management`.
- **Titik Integrasi Existing:** Mengonsumsi `visit.completed` dari Package 03; atau berjalan **standalone** lewat webhook/export berkala dari **Vibefam, Mindbody, Momence, Plato, Pabau, Kreloses, Aoikumo, TunaiPro, LABÉAU POS**.

---

## A.6 Prerequisites, Dependencies, Deliverables, Exclusions & Customization Guardrails

- **Deliverables Standar ke Klien (Go-Live):**
  1. *Customer 360° Database* & Segmentasi dinamis aktif (`UI-04`).
  2. *Unified Entitlement Ledger (`PACKAGE_ACCOUNTS`)* aktif beserta peringatan *Low Balance* & *Expiry Countdown*.
  3. 4–5 alur otomasi inti aktif (*Doctor-Approved Aftercare + Safety Escalation*, *Closed-Loop Review Routing*, *Interval Rebooking*, *Intro/Trial Conversion*, & *Dormant Reactivation* ber-gerbang PDPA 2024).
  4. Program *Referral Tracking* dasar (jika diaktifkan) & **Retention + Tier-1 Attributed Revenue Dashboard** (`UI-05`).
  5. Dual Training (Owner & Front-Desk) + *1-Page Cheat Sheet* + 14-Day Hypercare.
- **Client Prerequisites (Syarat Wajib Gate 2):**
  - Materi teks **Aftercare & Post-Service** yang **disetujui tertulis oleh Dokter/Praktisi klien** (`BR-04-02`).
  - Persetujuan tertulis Owner atas template *Review, Rebooking, & Reactivation* (bebas klaim KKLIU/hard-sell) + tautan Google Review resmi.
  - Data pelanggan historis & saldo paket awal (jika migrasi) dalam CSV standar beserta **status kepatuhan opt-in PDPA** yang jelas.
  - Akses akun Meta WhatsApp Cloud API (*Pass-Through* biaya Utility & Marketing conversations — `DEC-004`).
- **Dependencies:** Layer 2 (*Unified Contact DB, Official Meta WA Cloud API, Workflow Engine, Reporting, RBAC*); menerima `visit.completed` dari Package 03 (atau sync POS/app existing pada mode standalone) dan mengirim *return-loop events* ke Package 01 & 02.
- **Explicit Exclusions (TIDAK Termasuk — Salin Langsung ke SOW):**
  - Desain grafis, copywriting kampanye promosi bulanan tanpa batas, atau produksi video/konten media sosial.
  - Pengiriman pesan promosi (*blast*) ke daftar nomor yang tidak memiliki persetujuan *marketing opt-in* sah di bawah PDPA 2024.
  - Penulisan instruksi medis/aftercare tanpa persetujuan praktisi klien atau publikasi otomatis foto *before-after* ke media sosial (KKLIU).
  - Sistem poin loyalitas *multi-merchant / gamification* kompleks atau pembuatan aplikasi mobile khusus pelanggan (*custom native iOS/Android app*).
- **Customization Boundary (Batas Maksimal Konfigurasi Standar):**
  - Maksimal **5 alur otomasi siklus pelanggan** inti pada paket standar (*Aftercare, Feedback/Review, Interval Rebooking, Package Low-Balance/Expiry, & Dormant/Intro Reactivation*), maksimal **10 template aftercare/interval kategori layanan**, maksimal **2 bahasa standar**, dan maksimal **2 putaran revisi minor** saat UAT.

---

## A.7 Client Config Sheet (20% Lintas 3 Subsektor Tier A) & Cakupan Demo Golden Path (`DEC-008`)

### 1. Client Config Sheet — Bukti 1 Core System Melayani 3 Subsektor Tanpa Fork Kode

| Parameter Konfigurasi (`20%`) | Contoh Konfigurasi: **Aesthetic Clinic (MY)** | Contoh Konfigurasi: **Med Spa / Skin Center (MY)** | Contoh Konfigurasi: **Boutique Pilates Studio (MY)** |
|---|---|---|---|
| `package_model_type` | `fixed_sessions` *(mis. 5–10 sesi Pico Laser)* | `mix_and_match_credit` *(atau `none` untuk model Ala-Carte)* | **`time_bound_class_pack_or_membership`** *(10–100 kredit, expiry 3–12 bln, track `forfeited_units`)* |
| `aftercare_&_post_service` | Panduan *Aftercare* pasca-laser/Botox disetujui Dokter LCP + cek H+3 + **eskalasi komplikasi medis** | Cek kenyamanan kulit H+2 + **follow-up konsultatif pasca-trial anti *hard-sell*** | **Intro-Pack Conversion Sequence** (Hari ke-3, ke-7, ke-11 sebelum 14 hari habis!) |
| `rebooking_intervals_by_service{}` | Facial/Laser: **30 hari**; Skin Booster: **28h / 6 bln**; Botox: **5 bln**; Filler/HIFU: **10–12 bln**; Retail: **45 hari** | Facial rutin: **28 hari**; Skincare home-care replenishment: **45–60 hari** | Kebiasaan mingguan (pengingat jika belum booking kelas minggu depan) |
| `dormant_threshold_days` | **90 – 180 hari** (mengikuti interval klinis lebih panjang) | **45 – 60 hari** (lewat 1–2 siklus facial 28 hari) | **14 – 21 hari** *(kritis — kebiasaan olahraga cepat putus!)* |
| `expiry_alert_days[]` & `low_balance_threshold` | `low_balance <= 1 sesi`; `expiry_alert`: H-30 & H-14 | `low_balance <= 1 sesi`; `expiry_alert`: H-30 & H-14 | `low_balance <= 2 kredit`; `expiry_alert`: **H-30, H-14, & H-7** (cegah *expiry burnout*) |
| `upsell_mapping_rules[]` | Sisa paket ≤ 1 → tawarkan *Renewal*; Laser → *Post-Care Retail* | *First-Trial / Fave* → *Direct Package / Repeat Ala-Carte* | ***ClassPass Visitor* (kunjungan ke-2, opted-in) → *Direct Credit Pack***; *Intro Pack* → *Monthly Membership* |

### 2. Pemetaan Cakupan **Demo 40 Hari (`DEC-008`: Independent LCP Aesthetic Clinic KL)**
*Input langsung untuk `unified-demo-prd.md` Tahap 3 (Screen `UI-04 Customer Profile & Lifecycle Timeline` + `UI-05 Owner Revenue Dashboard`):*

| Cakupan | FR-ID yang Masuk | Perilaku di Demo 40 Hari (*Golden Path — "Sarah Lim"*) |
|---|---|---|
| **IN-SCOPE DEMO (Wajib Berjalan di Backend Said + GUI D3)** | `FR-04-01`, `FR-04-02`, `FR-04-03` *(Aftercare Pico Laser)*, `FR-04-06` *(Closed-Loop Review 5★ → Google Review)*, `FR-04-07/08` *(Saldo `4/5 sesi` & expiry date)*, `FR-04-09` *(Next Rebooking Due H+30)*, `FR-04-16` | (1) Menerima `visit.completed` *Sarah Lim* dari `UI-03` → profil `UI-04` langsung diperbarui (`Active Repeat`, saldo paket **`4 / 5 Sesi`**, expiry `18 Jun 2027`, badge `PDPA Opt-In: Granted`); (2) Timeline otomasi menampilkan **Aftercare Pico Laser (Doctor-Approved)** terkirim + **Closed-Loop Review (5★ → Google Review)** + jadwal **Auto-Rebooking (H+30)**; (3) Buka **`UI-05 Owner Revenue Overview Dashboard`** menampilkan 6 kartu KPI terpadu lintas 4 package (*Response Time, Lead Conversion, No-Show Rate, Cash Collected vs Redeemed Value, Repeat Rate, & Tier-1 System-Attributed Revenue*)! |
| **DEFERRED KE FULL PRODUCTION (Ada di Spec, Tidak Perlu Live di Demo 40 Hari)** | `FR-04-04` *(live complication reply handler)*, `FR-04-10/11/12` *(bulk seasonal campaign & live dormant batch)*, `FR-04-13` *(live referral code redemption)*, `FR-04-14` *(live STOP webhook)*, `FR-04-15` *(standalone CSV sync)* | Skema tabelnya disiapkan penuh oleh Said pada arsitektur backend sejak awal, namun tidak perlu dibuatkan layar UI terpisah pada Demo Video 40 Hari agar demo tetap fokus 3,5–5 menit. |

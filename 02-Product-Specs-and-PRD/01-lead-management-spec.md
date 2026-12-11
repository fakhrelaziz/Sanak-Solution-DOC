# Package Specification 01: Lead Management

**Kode & Nama Package:** `01 — Lead Management`  
**Versi & Status:** `Spec v1.1 — Siap Technical Review Said (D2) & Market Validation`  
**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [`product-packaging-v1.md`](./product-packaging-v1.md) (§4.1) | [`cross-subsector-common-patterns.md`](../01-Market-and-Subsectors/cross-subsector-common-patterns.md) | [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`, `DEC-004`, `DEC-006`, `DEC-008`)

---

## A.1 Package Header, Scope Boundary & State Lifecycle

- **Tujuan Bisnis:** Mengelola seluruh prospek sejak inquiry pertama diterima dari berbagai kanal hingga prospek terkonversi menjadi transaksi/appointment pertama (`Won`) atau dinyatakan tidak melanjutkan proses (`Lost / Disqualified`), tanpa kebocoran respons lambat maupun follow-up yang bergantung pada ingatan staf.
- **Business Outcome Utama:** Peningkatan **Lead Conversion Rate**, percepatan **Median Response Time** (<60 detik untuk tanggapan awal sistem), dan **100% visibilitas pipeline & atribusi sumber lead**.
- **Ruang Lingkup Proses (`Entry → Exit Trigger`):**
  - **Alur E2E:** `Inquiry → Lead Capture → Qualification → Routing → Follow-up / Consultation → Conversion (Won / Lost)`
  - **Entry Trigger (Mulai):** Pesan masuk atau formulir inquiry baru dari kanal terhubung (Official WhatsApp Cloud API, Instagram DM/Meta Lead Ads, Web Form, atau input/import sumber direktori seperti *Erufu Care / Fave / ClassPass*).
  - **Exit Trigger (Selesai):**
    - `Won / Converted`: Prospek sepakat menjadwalkan layanan utama atau melakukan transaksi pertama → menembakkan event `lead.converted` ke **02 Booking Management** (jika dibeli bersama) atau menutup siklus sebagai `Won` (jika 01 dibeli *standalone*).
    - `Lost / Disqualified`: Prospek menyatakan batal, tidak merespons setelah batas akhir *follow-up sequence*, atau berada di luar cakupan layanan klien.
- **Resolusi 4 *Cross-Package Seams* (`DEC-006`) yang Berlaku pada Package 01:**
  - **Identity Seam:** Seluruh prospek disimpan pada **1 tabel `CONTACTS` terpusat di Layer 2** (`contact_id` + *unique key* `whatsapp_e164` `+60...` / `+65...`) dengan atribut `lifecycle_stage`. Package 01 hanya mengelola *Lead View* (`LEADS`) di atas `contact_id` yang sama — **0 duplikasi nomor kontak** meski prospek menghubungi 2 cabang berbeda atau kemudian menjadi pelanggan tetap di Package 04.
  - **Consultation Seam:** Konsultasi **pra-pembelian ringan** (tujuan konversi sales, tanpa deposit wajib, tanpa blokir mesin/multi-ruangan, cukup 1 slot kalender sales/consultant) dikelola oleh modul **Consultation Management** di Package 01. Begitu sesi membutuhkan **alokasi multi-resource (Dokter + Mesin Laser + Ruang)**, layanan utama berbayar, deposit wajib, atau *waitlist*, transaksi berpindah ke **02 Booking Management** (`Appointment Scheduling`).
  - **Check-in & Package Entitlement Seams:** Di luar tanggung jawab Package 01 (dikelola Package 02/03/04); Package 01 hanya meneruskan data prospek + minat layanan + catatan kualifikasi saat `lead.converted`.

### Diagram Transisi Status Pipeline (`Sales Pipeline State Machine`)

```mermaid
stateDiagram-v2
    [*] --> New : Inquiry Captured (WA / IG / Web / Manual)
    New --> Contacted : Auto Ack Sent or Staff Replied
    Contacted --> Needs_Human_Clearance : Safety or Clinical Keyword Detected (BR-01-02)
    Needs_Human_Clearance --> Qualified : Staff / Doctor Cleared
    Needs_Human_Clearance --> Lost : Medically Unsuitable or Declined
    Contacted --> Qualified : Qualification Criteria Met
    Contacted --> Lost : Opt-Out / Unresponsive Max Sequence / Invalid
    Qualified --> Consultation : Pre-Purchase Consult Scheduled
    Qualified --> Offer : Direct Package or Trial Offered
    Consultation --> Offer : Consult Completed, Proposal Given
    Consultation --> Lost : No-Show Consult or Not Interested
    Offer --> Won : Converted / First Purchase or Service Booked
    Offer --> Lost : Declined or Expired After Follow-Up
    Won --> [*] : Emit lead.converted to 02 Booking
    Lost --> [*] : Archive with Loss Reason
```

---

## A.2 Katalog 8 Modul & Klasifikasi Fitur (Standarisasi 80/20)

Seluruh **8 modul** dari [`product-packaging-v1.md`](./product-packaging-v1.md) §4.1 dirinci dan diklasifikasikan tegas ke `Core Standard (~80%)`, `Configurable (~20%)`, atau `Out-of-Scope`:

| No. | Modul (`product-packaging-v1.md`) | ID Fitur | Fitur Spesifik | Klasifikasi (`Core / Config / Out-of-Scope`) | Parameter Konfigurasi Klien (Jika `Config`) | Masuk Demo Golden Path (`DEC-008`)? |
|---|---|---|---|---|---|---|
| 1 | **1. Lead Capture** | `LM-01` | Penangkapan inquiry otomatis dari **Official Meta WhatsApp Business Cloud API** | `Core Standard` | Nomor WA Business klien & kredensial Cloud API (*Pass-Through*) | **Ya** *(simulasi webhook WA)* |
| 2 | **1. Lead Capture** | `LM-02` | Penangkapan inquiry dari kanal tambahan (Instagram DM, Meta Lead Ads, Web Form) + input manual/CSV untuk direktori (*Erufu Care / Fave / ClassPass*) | `Configurable` | `enabled_channels[]` (maks. 2–3 channel di paket standar) & tag `acquisition_channel` | **Ya** *(badge sumber IG/WA/Erufu)* |
| 3 | **1. Lead Capture** | `LM-03` | Balasan penerimaan awal instan (*Instant Acknowledgement <60 detik*) sesuai jam operasional / di luar jam kerja | `Configurable` | `business_hours`, `welcome_message_template` (EN/BM/CN, maks. 2 bahasa standar) | **Ya** |
| 4 | **2. Lead Database** | `LM-04` | Pencatatan terpusat pada `CONTACTS` (Layer 2) dengan normalisasi & deduplikasi nomor WA E.164 (`+60`/`+65`) + `LEADS` record | `Core Standard` | `custom_lead_tags[]` (maks. 5 tag bisnis tambahan) | **Ya** |
| 5 | **2. Lead Database** | `LM-05` | Riwayat lengkap percakapan & jejak aktivitas (`INTERACTION_LOGS`) lintas kanal per `contact_id` | `Core Standard` | — | **Ya** |
| 6 | **3. Lead Qualification** | `LM-06` | Kualifikasi prospek terstruktur (3–5 pertanyaan: keluhan/tujuan, minat layanan, cabang pilihan, preferensi waktu, kesiapan/rentang budget) + *Transparent Price-Range Card* | `Configurable` | `qualification_questions[]`, `service_interest_catalog[]`, `price_range_card` (disetujui owner), `scoring_rules` (*Hot/Warm/Cold*) | **Ya** |
| 7 | **3. Lead Qualification** | `LM-07` | **Safety / Clinical / Prenatal Escalation Guardrail** (`BR-01-02`): deteksi kata kunci medis sensitif, keluhan efek samping, kehamilan, atau cedera berat → hentikan AI/bot & eskalasi instan ke manusia | `Core Standard` *(Wajib Aktif)* | `safety_escalation_keywords[]` (disesuaikan subsektor: medis/klinis vs prenatal/cedera) | **Ya** |
| 8 | **4. Lead Routing** | `LM-08` | Distribusi otomatis lead ke PIC/Consultant/Cabang yang relevan beserta notifikasi internal | `Configurable` | `routing_mode` (`single_pic` \| `by_branch` \| `by_service_category` \| `round_robin`) + daftar staf/cabang | **Ya** *(routing cabang/PIC)* |
| 9 | **5. Follow-up Automation** | `LM-09` | Urutan *consultative follow-up* otomatis berbasis status & jeda waktu (mis. H+1, H+3, H+7) dengan **auto-stop instan saat prospek membalas, terkonversi, atau *opt-out*** | `Configurable` | `followup_cadence_days[]`, *template pesan disetujui owner/Meta Utility-Marketing*, `max_followup_attempts` (maks. 3–4x) | **Ya** *(tampil jadwal & trigger)* |
| 10 | **5. Follow-up Automation** | `LM-10` | Pengelolaan kepatuhan **Meta 24-Hour Messaging Window** (bebas balas di <24 jam; otomatis pakai *pre-approved template* di >24 jam) | `Core Standard` | Template ID yang telah disetujui Meta Business Manager klien | **Fase 2** *(disimulasikan di Demo)* |
| 11 | **6. Consultation Management** | `LM-11` | Penjadwalan slot konsultasi pra-pembelian ringan (chat/telepon/walk-in consult 1 slot sales), pencatatan status (`Scheduled / Completed / No-Show`), & ringkasan hasil konsultasi | `Configurable` | `consultation_mode` (`light_sales_consult` di 01 vs handoff ke 02 untuk *Doctor LCP Paid/Room Consult*), durasi slot, reminder H-24/H-3 | **Ya** |
| 12 | **7. Sales Pipeline** | `LM-12` | Papan & daftar *Sales Pipeline* (`New → Contacted → Needs_Human_Clearance → Qualified → Consultation → Offer → Won / Lost`) dengan wajib isi **Loss Reason** saat `Lost` | `Core Standard` | Label tampilan opsional (±2 sub-stage maks.) & daftar `loss_reasons[]` | **Ya** *(`UI-01 Lead Pipeline`)* |
| 13 | **7. Sales Pipeline** | `LM-13` | Pengambilalihan manual oleh staf (*Human Takeover Toggle* — menjeda balasan otomatis bot saat admin/consultant masuk membalas langsung) | `Core Standard` | `auto_resume_after_hours` (opsional) | **Ya** |
| 14 | **8. Conversion Reporting** | `LM-14` | Dashboard metrik konversi Package 01: Total Leads by Source, **Median First Response Time** (Sistem vs Manusia), Stage-to-Stage Conversion Rate, Consultation Show Rate, & Top Loss Reasons | `Core Standard` | Filter rentang tanggal, cabang, & PIC | **Ya** *(ringkas di `UI-05`)* |
| 15 | *(Di Luar Scope)* | `LM-EX` | Pengelolaan iklan Meta/TikTok Ads, pembuatan konten kreatif, *cold outreach/blast* ke nomor beli tanpa opt-in, atau diagnosis medis oleh AI | **`Out-of-Scope`** | — | **Tidak** |

---

## A.3 Business Rules (`BR-01-01` s.d. `BR-01-10`)

Seluruh aturan bisnis di bawah ini bersifat **wajib (*non-negotiable*)** pada implementasi backend Said (D2) maupun antarmuka pengguna:

| ID Rule | Kategori | Pernyataan Aturan Bisnis (Tegas & Terukur) | Konsekuensi / Perilaku Sistem Jika Terpicu |
|---|---|---|---|
| `BR-01-01` | `Data Integrity` *(Identity Seam `DEC-006`)* | Setiap inquiry masuk **wajib** dinormalisasi ke format telepon E.164 (`+60...` / `+65...`) dan dicek terhadap `CONTACTS.whatsapp_e164`. Dilarang membuat `contact_id` baru apabila nomor sudah ada. | Jika nomor sudah ada dengan `LEAD` berstatus terbuka (`New..Offer`), tambahkan pesan ke thread lead aktif & perbarui `last_activity_at`. Jika lead sebelumnya `Won/Lost` >30 hari lalu, tautkan `LEAD` baru ke `contact_id` existing tanpa duplikasi profil. |
| `BR-01-02` | `Human-Boundary` *(`BR-UNI-01`)* | AI/otomasi **DILARANG** memberi diagnosis medis, meresepkan tindakan/dosis, menanggapi komplikasi medis, atau menyetujui otomatis kelas reguler bagi peserta hamil (*prenatal*) / cedera berat. | Begitu pesan mengandung kata kunci klinis/keselamatan/prenatal/komplikasi, sistem otomatis: (1) hentikan respons otomatis AI, (2) ubah status ke `Needs_Human_Clearance`, (3) set `CONSENT_RECORDS.needs_human_clearance = TRUE`, (4) kirim balasan sopan *"Tim medis/spesialis kami akan segera meninjau pertanyaan Anda"* + notifikasi prioritas ke PIC. |
| `BR-01-03` | `Compliance` *(KKLIU & Anti-Hard-Sell `BR-UNI-05`)* | Sistem hanya boleh menampilkan rentang harga indikatif (`price_range_card`) dan teks jawaban yang **telah disetujui tertulis oleh Owner/Dokter**; dilarang membuat klaim hasil 100%, janji medis berlebihan, atau pesan tekanan *hard-sell*. | Prompt AI/template dikunci pada *approved knowledge snippets*; jika prospek menanyakan layanan yang tidak ada di katalog disetujui, sistem tidak mengarang harga melainkan mengeskalasi ke PIC manusia. |
| `BR-01-04` | `Compliance` *(PDPA 2024 `BR-UNI-04`)* | Inquiry inbound memberikan hak membalas terkait permintaan prospek tersebut, namun pengiriman pesan promosi/kampanye komersial di luar konteks inquiry **wajib** memiliki `CONTACTS.marketing_opt_in = TRUE`. Setiap perintah *opt-out* (`STOP`, `Unsubscribe`, `Berhenti`) berlaku seketika. | Jika prospek mengirim kata *opt-out*, sistem seketika set `marketing_opt_in = FALSE`, membatalkan seluruh *follow-up sequence* terjadwal, dan mengirim 1 konfirmasi penghentian singkat. |
| `BR-01-05` | `Platform Policy` *(Meta WhatsApp Cloud API)* | Semua komunikasi WhatsApp wajib melalui **Official Meta Cloud API**. Pesan teks bebas (*free-form*) hanya boleh dikirim dalam **jendela 24 jam** sejak pesan terakhir prospek. | Jika `now() - last_inbound_at > 24 hours`, sistem **wajib** memblokir pengiriman teks bebas dan hanya mengizinkan pengiriman *pre-approved Meta Template* (Utility/Marketing) atau menampilkan peringatan di UI staf. |
| `BR-01-06` | `Workflow` *(Anti-Spam Follow-Up)* | Maksimal 1 *follow-up sequence* aktif per lead (standar maks. 3–4 sentuhan, mis. H+1, H+3, H+7) dan **hanya boleh dikirim pada jam sopan lokal** (`09:00 – 20:00 MYT/SGT`). | Begitu prospek membalas pesan apa pun, berpindah ke status `Consultation/Won/Lost`, atau staf mengaktifkan *Human Takeover*, seluruh sisa jadwal *follow-up* otomatis dibatalkan (*auto-cancel*) agar tidak mengirim pesan canggung. |
| `BR-01-07` | `Workflow` *(Consultation Seam `DEC-006`)* | Penjadwalan di modul *Consultation Management* (01) hanya untuk konsultasi pra-pembelian ringan (1 slot sales, tanpa deposit/mesin/multi-ruangan). | Jika layanan/konsultasi yang dipilih memiliki flag `requires_multi_resource = TRUE` atau `requires_deposit = TRUE` dan klien memiliki Package 02, sistem mengarahkan aksi penjadwalan ke **02 Booking Management**. |
| `BR-01-08` | `Workflow` *(Data Hygiene Pipeline)* | Perubahan status ke `Lost` wajib menyertakan 1 `loss_reason` terstruktur (`Harga`, `Lokasi/Jadwal`, `Tidak Merespons`, `Batal/Pindah Kompetitor`, `Tidak Cocok Secara Klinis`, `Lainnya`). | UI & API menolak perpindahan status ke `Lost` bila `loss_reason` kosong; ini menjamin kualitas analitik di *Conversion Reporting*. |
| `BR-01-09` | `Reporting Integrity` *(Response Time SLA)* | Pengukuran *Response Time* wajib memisahkan **`system_first_response_sec`** (balasan otomatis bot/ack) dari **`human_first_response_sec`** (balasan nyata pertama oleh staf manusia saat dibutuhkan). | Mencegah metrik terlihat "palsu bagus" (1 detik karena bot) padahal prospek menunggu 6 jam untuk dijawab manusia saat eskalasi. |
| `BR-01-10` | `Security` *(PDPA 2024 Data Processor)* | Pesan notifikasi internal/eksternal tidak boleh menampilkan detail medis sensitif pada teks pratinjau; akses data lead dibatasi sesuai peran (*Staff Cabang A hanya melihat cabang A* bila dikonfigurasi multi-cabang). | Penegakan *Role-Based Access Control (RBAC)* di Layer 2 pada semua query `LEADS` dan `INTERACTION_LOGS`. |

---

## A.4 Functional Requirements (`FR-01-01` s.d. `FR-01-14` — Format 5-Elemen Siap Coding Said D2)

| FR-ID | Modul | Aktor & Trigger | Perilaku Sistem & Rule Terkait | Expected Output / State Change | Acceptance Criteria (Pass/Fail) & Edge Case |
|---|---|---|---|---|---|
| `FR-01-01` | Lead Capture | **Prospek** mengirim pesan pertama via WhatsApp Cloud API / IG DM / Web Form (webhook masuk). | Normalisasi nomor ke E.164 (`BR-01-01`); cek eksistensi `CONTACTS`; tangkap metadata `acquisition_channel` & UTM/iklan; kirim *Instant Ack* (<60 detik) sesuai `business_hours` & bahasa (`LM-03`). | Record `CONTACTS` + `LEADS (status=New)` + `INTERACTION_LOGS` tercipta; balasan awal terkirim; `system_first_response_sec` tercatat; status pindah `Contacted`. | **PASS:** <60 detik tercatat tanpa duplikat kontak. **EDGE CASE:** Nomor sama chat ke 2 cabang → gabung ke 1 `contact_id`, catat `preferred_branch` terbaru; webhook duplikat Meta (*idempotency key `message_id`*) diabaikan tanpa balas 2x. |
| `FR-01-02` | Lead Capture | **Staf / Admin** memasukkan lead manual atau mengunggah CSV (mis. dari *Erufu Care*, *Fave*, telepon, atau *walk-in*). | Validasi format nomor E.164 & dedup (`BR-01-01`); wajib isi `acquisition_channel` & nama; catat apakah prospek memberi persetujuan kontak (`BR-01-04`). | Record `CONTACTS` & `LEADS` tercipta/tergabung dengan sumber tercatat jelas. | **PASS:** Lead manual muncul di pipeline dalam <2 detik dengan sumber `Erufu_Care`/`Walk_In`. **EDGE CASE:** CSV memiliki nomor duplikat/format lokal `012-xxx` → otomatis ubah ke `+6012xxx` & gabung tanpa error. |
| `FR-01-03` | Lead Qualification | **Prospek** membalas pertanyaan kualifikasi (atau mengirim pesan bebas menanyakan layanan/harga). | Sistem mengekstrak/memandu 3–5 kriteria (`service_interest`, `concern`, `preferred_branch`, `preferred_time`, `readiness`), menampilkan `price_range_card` bila diminta (`BR-01-03`), dan menghitung `qualification_tier` (`Hot/Warm/Cold`). | Field kualifikasi pada `LEADS` terisi; bila syarat minimal terpenuhi, status naik `Contacted → Qualified`. | **PASS:** Minimal 3 field kunci terisi & `qualification_tier` tampil di UI. **EDGE CASE:** Prospek mengirim pesan suara (*voice note*) atau foto kulit → sistem menyimpan media di log aman & memicu handoff ke staf manusia (*tidak mendiagnosis foto!*). |
| `FR-01-04` | Lead Qualification *(Safety)* | **Prospek** menyebut kata kunci medis sensitif, keluhan efek samping, obat resep, kehamilan (*prenatal*), atau cedera berat. | Evaluasi aturan `BR-01-02` sebelum mengirim balasan AI/otomasi; hentikan alur bot seketika; aktifkan flag eskalasi. | `LEADS.status = Needs_Human_Clearance`; `CONSENT_RECORDS.needs_human_clearance = TRUE`; `bot_paused = TRUE`; pesan penenang terkirim + alert prioritas ke PIC. | **PASS:** 0 saran medis/diagnosis terkirim; alert PIC masuk <10 detik. **EDGE CASE:** Kata kunci muncul dalam bahasa Melayu/Mandarin/Inggris (mis. *"pregnant"*, *"mengandung"*, *"bengkak teruk"*) → seluruh kamus multi-bahasa terdeteksi. |
| `FR-01-05` | Lead Routing | **Sistem** saat `LEADS` masuk status `New`, `Qualified`, atau `Needs_Human_Clearance`. | Jalankan `routing_mode` dari konfigurasi klien (`single_pic` / `by_branch` / `by_service_category` / `round_robin`); tetapkan `assigned_staff_id`. | `LEADS.assigned_staff_id` terisi; staf penerima mendapat notifikasi ringkas tanpa detail medis sensitif (`BR-01-10`). | **PASS:** 100% lead baru punya PIC jelas dalam <5 detik. **EDGE CASE:** Prospek tidak menyebut cabang pada klinik multi-cabang → sistem bertanya pilihan cabang dulu atau rute ke *default central queue*. |
| `FR-01-06` | Follow-up Automation | **Scheduler Sistem** mengecek lead berstatus `Contacted`, `Qualified`, atau `Offer` yang tidak beraktivitas selama N hari (`followup_cadence_days`). | Cek `BR-01-04` (tidak opt-out), `BR-01-05` (gunakan *Meta pre-approved template* karena >24 jam), dan `BR-01-06` (jam sopan `09:00–20:00`, belum lewat `max_followup_attempts`). | Pesan follow-up konsultatif terkirim; `followup_count` bertambah +1; log tercatat di `INTERACTION_LOGS`. | **PASS:** Terkirim hanya di jam sopan & berhenti setelah maks. 3–4x; bila habis tanpa respons, sistem menandai kandidat `Lost (Tidak Merespons)`. **EDGE CASE:** Template Meta ditolak/error API → catat status `Failed` + alert admin tanpa loop retry tak terbatas. |
| `FR-01-07` | Follow-up Automation *(Auto-Stop)* | **Prospek** membalas pesan, mengirim kata *opt-out*, ATAU **Staf** mengaktifkan *Human Takeover*. | Segera batalkan seluruh job follow-up tertunda pada lead tersebut (`BR-01-06`). Jika *opt-out*, terapkan `BR-01-04`. | Semua pending follow-up dibatalkan; `marketing_opt_in = FALSE` (bila opt-out); `bot_paused = TRUE` (bila human takeover). | **PASS:** 0 pesan otomatis terkirim setelah prospek membalas atau *opt-out*. **EDGE CASE:** Balasan prospek masuk 1 detik sebelum scheduler jalan → verifikasi ulang `last_inbound_at` tepat sebelum dispatch API. |
| `FR-01-08` | Consultation Management | **Prospek / Staf** menjadwalkan sesi konsultasi pra-pembelian ringan (slot sales/consultant tanpa multi-resource/deposit). | Cek ketersediaan slot di `CONSULTATION_SLOTS` (`BR-01-07`); buat jadwal konsultasi; jadwalkan reminder H-24 & H-3 via Meta Utility Template. | Record `CONSULTATION_SLOTS` terbuat; `LEADS.status = Consultation`; konfirmasi jadwal terkirim ke prospek. | **PASS:** Slot terkonfirmasi tanpa bentrok jam yang sama untuk PIC sama. **EDGE CASE:** Prospek memilih layanan berbayar/multi-resource (Dokter + Mesin) dan klien punya Package 02 → alihkan ke alur 02 Booking (`BR-01-07`). |
| `FR-01-09` | Consultation Management | **Staf / Consultant** memperbarui hasil konsultasi (`Completed`, `No-Show`, atau `Rescheduled`). | Catat hasil konsultasi & catatan penawaran non-medis; bila `No-Show`, tawarkan 1x opsi reschedule otomatis via WA; bila `Completed`, geser status ke `Offer` (atau `Won`/`Lost`). | `CONSULTATION_SLOTS.status` & `LEADS.status` terbarui; trigger follow-up pasca-konsultasi (bila status `Offer`). | **PASS:** Perubahan status tercatat lengkap dengan timestamp & staf. **EDGE CASE:** Konsultasi `No-Show` 2x berturut-turut → hentikan auto-reschedule, eskalasi ke staf untuk keputusan manual. |
| `FR-01-10` | Sales Pipeline | **Staf / Owner** memindahkan kartu/status lead antar-tahap di UI (`UI-01 Lead Pipeline`) atau menandai `Won` / `Lost`. | Validasi transisi status; jika `Lost`, wajib isi `loss_reason` (`BR-01-08`); jika `Won`, perbarui `CONTACTS.lifecycle_stage = Booked / Active Customer` dan siapkan payload handoff. | `LEADS.status`, `stage_updated_at`, & `estimated_value_myr` terbarui; jika `Won`, tembak event **`lead.converted`** ke Layer 2 / Package 02 Booking. | **PASS:** Event `lead.converted` membawa `contact_id`, `lead_id`, `service_interest`, `preferred_branch`, & `notes`. **EDGE CASE:** Klien membeli 01 *standalone* (tanpa 02) → event `lead.converted` cukup dicatat di log & menutup pipeline sebagai `Won`. |
| `FR-01-11` | Sales Pipeline *(Human Takeover)* | **Staf** membalas chat prospek langsung dari panel Inbox `UI-01`. | Cek jendela 24 jam Meta (`BR-01-05`); kirim balasan lewat WhatsApp Cloud API; otomatis aktifkan `bot_paused = TRUE`; catat `human_first_response_sec` bila ini balasan manusia pertama (`BR-01-09`). | Pesan terkirim ke WA prospek; tampil di `INTERACTION_LOGS` dengan `sender_type = staff`; metrik waktu respon manusia terhitung. | **PASS:** Bot tidak memotong percakapan staf. **EDGE CASE:** Jendela 24 jam sudah lewat saat staf hendak membalas → UI menonaktifkan input teks bebas dan menyediakan pemilih *Meta Approved Template* untuk membuka ulang percakapan. |
| `FR-01-12` | Conversion Reporting | **Owner / Manager** membuka dashboard laporan konversi (`UI-05`) dengan filter periode, cabang, & PIC. | Agregasi data dari `LEADS` & `INTERACTION_LOGS`: volume lead per `acquisition_channel`, median `system_first_response_sec` vs `human_first_response_sec`, rasio konversi tiap tahap, `consultation_show_rate`, & agregasi `loss_reason`. | Kartu KPI & tabel breakdown per sumber tampil akurat sesuai filter RBAC (`BR-01-10`). | **PASS:** Total `Won + Lost + Open` = 100% total lead di periode tersebut (tidak ada lead "hilang"). **EDGE CASE:** Periode tanpa data → tampilkan *empty state* informatif (bukan error pembagian nol `NaN`). |
| `FR-01-13` | Lead Database *(Consent)* | **Prospek** menyetujui atau menolak menerima info/promo di masa depan (via balasan chat atau form web). | Simpan bukti persetujuan bertimestamp pada `CONSENT_RECORDS` (`consent_type = marketing_opt_in`) dan sinkronkan flag `CONTACTS.marketing_opt_in` (`BR-01-04`). | Status opt-in/opt-out teraudit lengkap dengan timestamp & sumber bukti. | **PASS:** Audit trail PDPA 2024 tersimpan jelas. **EDGE CASE:** Prospek opt-out lalu bulan depan chat baru menanyakan layanan → sistem tetap menjawab inquiry baru tersebut (transaksional), namun `marketing_opt_in` tetap `FALSE` kecuali prospek menyetujui ulang secara eksplisit. |
| `FR-01-14` | Lead Capture *(Error & Alert)* | **Sistem** mendeteksi kegagalan koneksi webhook WhatsApp/IG atau lonjakan pesan gagal kirim (>3 gagal beruntun). | Catat error terstruktur ke log monitoring Layer 2 dan kirim peringatan teknis ke saluran monitoring internal (Said FDE) + indikator status di UI. | Insiden terdeteksi proaktif sebelum klien kehilangan banyak lead. | **PASS:** Pesan inbound gagal proses masuk *dead-letter queue* untuk diproses ulang tanpa hilang permanen. |

---

## A.5 Data Entities, Integration Touchpoints & Cross-Package Capabilities

### 1. Entitas Data Utama (Selaras 100% dengan `erDiagram` Layer 2)
- **`CONTACTS` (Read & Write — Pemilik Layer 2):** `contact_id (PK)`, `whatsapp_e164 (UK)`, `full_name`, `preferred_language (EN/BM/CN)`, `lifecycle_stage`, `acquisition_channel`, `preferred_branch`, `marketing_opt_in (bool)`, `last_activity_at`, `created_at`.
- **`LEADS` (Owner: Package 01):** `lead_id (PK)`, `contact_id (FK)`, `status`, `service_interest`, `qualification_answers_json`, `qualification_tier (Hot/Warm/Cold)`, `assigned_staff_id`, `bot_paused (bool)`, `estimated_value_myr`, `loss_reason`, `followup_count`, `system_first_response_sec`, `human_first_response_sec`, `created_at`, `converted_at`.
- **`INTERACTION_LOGS` (Read & Write — Layer 2 Messaging):** `log_id (PK)`, `contact_id (FK)`, `lead_id (FK)`, `channel (WA/IG/Web/Manual)`, `direction (inbound/outbound)`, `sender_type (prospect/system/staff)`, `message_preview`, `external_message_id (UK idempotency)`, `timestamp`.
- **`CONSULTATION_SLOTS` (Owner: Package 01 — khusus konsultasi ringan):** `consult_id (PK)`, `lead_id (FK)`, `staff_id`, `scheduled_at`, `duration_minutes`, `mode (chat/call/onsite_light)`, `status (Scheduled/Completed/No-Show/Cancelled)`, `outcome_notes`.
- **`CONSENT_RECORDS` (Read & Write — Layer 2 PDPA):** `consent_id (PK)`, `contact_id (FK)`, `consent_type`, `granted (bool)`, `needs_human_clearance (bool)`, `evidence_source`, `recorded_at`.

### 2. Kontrak Event Keluar (*Outbound Handoff* ke Package 02 Booking)
```json
{
  "event": "lead.converted",
  "timestamp": "2026-12-15T10:30:00+08:00",
  "payload": {
    "contact_id": "cnt_01J...",
    "lead_id": "ld_01J...",
    "whatsapp_e164": "+60123456789",
    "full_name": "Sarah Lim",
    "preferred_branch": "KL_Bangsar",
    "service_interest": "Pico Laser Pigmentation Package",
    "acquisition_channel": "Meta_Ads_IG",
    "needs_human_clearance": false,
    "qualification_notes": "Prefer weekend morning; interested in doctor consult + 5-session package"
  }
}
```

### 3. Cross-Package Capabilities (Layer 2) & Titik Integrasi Klien
- **Layer 2 yang Digunakan:** `[x] Unified Contact DB` | `[x] Messaging & Comms (Meta WA Cloud API / IG)` | `[x] Workflow Automation` | `[x] AI Assistant (Qualification & FAQ Guardrailed)` | `[x] Integration Layer` | `[x] Reporting & Analytics` | `[x] Access & Role Management`.
- **Titik Integrasi Sistem Existing Klien (Non-Rip-and-Replace):**
  - *Kanal Akuisisi:* Meta Business Suite (WhatsApp Business Cloud API, Instagram Messaging API, Meta Lead Ads webhook), Web Form webhook.
  - *Direktori Lokal MY (Erufu Care / Fave / ClassPass):* Jika tanpa API terbuka, gunakan *email-to-webhook parser* atau formulir quick-entry staf (`FR-01-02`) agar tetap tercatat di `LEADS` tanpa *scraping* rapuh.
  - *CRM/EMR Existing (Opsional jika klien hanya beli 01):* Kontak `Won` dapat diekspor/disinkronkan lewat webhook ke *Plato / Pabau / Mindbody / Momence* atau tabel operasional klien.

---

## A.6 Prerequisites, Dependencies, Deliverables, Exclusions & Customization Guardrails

- **Deliverables Standar ke Klien (Go-Live):**
  1. Unified Lead Inbox & `Contacts` database aktif (deduplikasi E.164 `+60`/`+65`).
  2. Koneksi Official WhatsApp Cloud API (+ hingga 2 kanal tambahan in-scope) + *Instant Acknowledgement*.
  3. Alur Kualifikasi (3–5 pertanyaan), *Transparent Price-Range Card*, & *Safety Escalation Guardrail*.
  4. Aturan *Lead Routing* + *Consultative Follow-Up Sequence* (maks. 3–4 sentuhan, patuh Meta 24h & PDPA).
  5. *Sales Pipeline Board* + modul *Light Consultation Management* (jika diperlukan) + *Conversion & Response Time Dashboard*.
  6. Dual Training (Owner & Front-Desk/Sales) + *1-Page Staff Cheat Sheet* + 14-Day Hypercare.
- **Client Prerequisites (Syarat Wajib Gate 2 sebelum Jam Implementasi Berjalan):**
  - Akses admin **Meta Business Manager** & nomor telepon bersih untuk aktivasi **Official WhatsApp Cloud API** (serta metode pembayaran klien untuk biaya percakapan Meta *Pass-Through* — `DEC-004`).
  - Daftar final layanan, **rentang harga indikatif tertulis**, FAQ, & *approved copy* yang ditandatangani Owner/Dokter (`BR-01-03`).
  - Daftar cabang, jam operasional, aturan pembagian PIC (*routing*), dan penunjukan 1 PIC sales harian.
- **Dependencies:** Layer 2 (*Unified Contact DB, Official Meta WA Cloud API, Workflow Engine, RBAC*); terhubung ke Package 02 Booking via event `lead.converted` apabila dibeli bersama.
- **Explicit Exclusions (TIDAK Termasuk — Salin Langsung ke SOW):**
  - Pengelolaan, pembelian, atau optimasi iklan berbayar (Meta/TikTok/Google Ads) serta pembuatan konten desain/video.
  - Diagnosis medis/klinis oleh AI, rekomendasi obat, atau penulisan klaim iklan yang membutuhkan persetujuan KKLIU tanpa persetujuan tertulis dokter/owner.
  - Pengiriman pesan *cold blast* massal ke nomor yang dibeli atau tanpa persetujuan *opt-in* PDPA.
  - Penjadwalan layanan utama multi-resource (Dokter + Mesin + Ruang) & manajemen deposit/waitlist (masuk **Package 02 Booking Management**).
  - Pembangunan konektor integrasi kustom ke software eksternal tanpa API/webhook resmi.
- **Customization Boundary (Batas Maksimal Konfigurasi Standar):**
  - Maksimal **3 kanal capture** (1 WA Cloud API + 2 tambahan: IG DM / Meta Lead Ads / Web Form).
  - Maksimal **2 bahasa template standar** (mis. English + Bahasa Melayu atau English + Mandarin; bahasa ke-3 = add-on konfigurasi).
  - Maksimal **1 alur kualifikasi utama + 2 variasi per kategori layanan**, dan maks. **2 putaran revisi minor** pada copy template saat UAT.

---

## A.7 Client Config Sheet (20% Lintas 3 Subsektor Tier A) & Cakupan Demo Golden Path (`DEC-008`)

### 1. Client Config Sheet — Bukti 1 Core System Melayani 3 Subsektor Tanpa Fork Kode

| Parameter Konfigurasi (`20%`) | Contoh Konfigurasi: **Aesthetic Clinic (MY)** | Contoh Konfigurasi: **Med Spa / Skin Center (MY)** | Contoh Konfigurasi: **Boutique Pilates Studio (MY)** |
|---|---|---|---|
| `enabled_channels[]` | WhatsApp Cloud API, IG DM/Meta Ads, Manual/Email *Erufu Care* | WhatsApp Cloud API, IG/TikTok Ads, *Fave* Quick-Entry | WhatsApp Cloud API *(Private/Corporate)*, IG DM, *ClassPass* QR Capture |
| `qualification_questions[]` | (1) Keluhan kulit utama, (2) Pernah treatment sebelumnya?, (3) Cabang pilihan, (4) Preferensi hari konsultasi dokter | (1) Kondisi kulit (jerawat/kusam/sensitif), (2) Minat *First-Trial* atau *Ala-Carte*, (3) Cabang/hari pilihan | (1) Tujuan (Grup/Private/Prenatal/Rehab), (2) Pengalaman Pilates, (3) Flag kehamilan/cedera, (4) Jam pilihan |
| `transparent_price_range_card` | Rentang konsultasi dokter + rentang indikatif Pico/Facial *(bukan janji hasil)* | Harga transparan *First-Trial* (RM150–RM250) + badge *"No Hard-Sell"* bila berlaku | Harga *Intro Pack* (RM128–RM220) & *Private Starter* (RM650) + catatan 8% SST |
| `safety_escalation_keywords[]` | *bengkak, infeksi, alergi obat, resep, hamil, keloid, dosis filler/botox* | *suntik/filler/botox/laser medis* (tolak/edukasi non-medis PHFSA), *alergi berat* | *pregnant, mengandung, trimester, post-surgery, slipped disc, cedera punggung* |
| `consultation_mode` | Handoff ke **02 Booking** jika konsultasi Dokter LCP + ruang/deposit; slot ringan 01 jika chat/pre-consult | Slot *Trial Skin Analysis* (handoff ke **02 Booking** bila butuh ruang + deposit) | Triage & jadwal *Private/Prenatal Assessment* di 01; kelas grup reguler arahkan ke link *Vibefam/Momence* |
| `followup_cadence_days[]` | H+1 (ringkas info dokter & FAQ), H+3 (cek kesiapan jadwal), H+7 (tutup sopan) | H+1 (info slot akhir pekan), H+3 (edukasi kulit ringan), H+6 (pengingat promo trial) | H+1 (info slot Private/Intro), H+3 (jawab pertanyaan pemula), H+7 (tutup sopan) |

### 2. Pemetaan Cakupan **Demo 40 Hari (`DEC-008`: Independent LCP Aesthetic Clinic KL)**
*Input langsung untuk `unified-demo-prd.md` Tahap 3 (Screen `UI-01 Lead Inbox & Pipeline` + ringkasan di `UI-05 Owner Dashboard`):*

| Cakupan | FR-ID yang Masuk | Perilaku di Demo 40 Hari (*Golden Path — "Sarah Lim"*) |
|---|---|---|
| **IN-SCOPE DEMO (Wajib Berjalan di Backend Said + GUI D3)** | `FR-01-01`, `FR-01-03`, `FR-01-04`, `FR-01-05`, `FR-01-06` *(simulasi)*, `FR-01-10`, `FR-01-11`, `FR-01-12` | (1) Simulasi inquiry *Sarah Lim* dari IG/WA masuk real-time ke `UI-01` → balasan otomatis + kualifikasi + *Response Time* <60 dtk; (2) Simulasi 1 contoh eskalasi klinis (`Needs_Human_Clearance`) sebagai bukti *Safety Guardrail*; (3) Routing cabang KL + *Human Takeover* + jadwal follow-up tampil jelas; (4) Klik **Convert to Booking (`Won`)** → menembakkan `lead.converted` langsung ke `UI-02 Booking`; (5) Metrik Response Time & Lead Conversion muncul di `UI-05`. |
| **DEFERRED KE FULL PRODUCTION (Ada di Spec, Tidak Perlu Live di Demo 40 Hari)** | `FR-01-02` *(bulk CSV)*, `FR-01-08/09` *(kalender consult terpisah — di Demo langsung ke Booking Dokter 02)*, `FR-01-10` *(Meta live template approval penuh — pakai simulasi)*, `FR-01-13/14` *(dead-letter queue infra penuh)* | Tetap terdokumentasi di spesifikasi ini agar arsitektur backend Said sejak awal sudah menyiapkan tabel & hook-nya, tetapi tidak menghambat penyelesaian Demo Video di Hari ke-40. |

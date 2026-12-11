# Package Specification 03: Service Operations

**Kode & Nama Package:** `03 — Service Operations`  
**Versi & Status:** `Spec v1.1 — Siap Technical Review Said (D2) & Market Validation`  
**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [`product-packaging-v1.md`](./product-packaging-v1.md) (§4.3 & §7.3) | [`02-booking-management-spec.md`](./02-booking-management-spec.md) | [`cross-subsector-common-patterns.md`](../01-Market-and-Subsectors/cross-subsector-common-patterns.md) | [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`, `DEC-006`, `DEC-008`)

---

## A.1 Package Header, Scope Boundary & Visit State Machine

- **Tujuan Bisnis:** Menghubungkan dan menertibkan seluruh proses operasional di lokasi (*on-site*) sejak pelanggan tiba (*check-in*) hingga layanan selesai, checkout tuntas, dan pemotongan paket/transaksi tercatat akurat — tanpa mengacaukan pembukuan *Cash Collected* vs *Service Redemption* dan tanpa menggantikan paksa EMR medis atau POS kasir/pajak existing klien.
- **Business Outcome Utama:** Peningkatan **Operational Efficiency** (memangkas waktu tunggu & koordinasi manual *prep/numbing → praktisi*), **100% Akurasi Saldo Paket (*Package Redemption Integrity*)**, dan **Transparansi Transaksi Operasional**.
- **Dua Mode Deployment Resmi (`service_ops_deployment_mode` — Menjaga Prinsip `DEC-001`):**
  1. **`POS_EMR_Overlay` *(Default Mayoritas Klien Malaysia)*:** Klien tetap memakai POS/EMR existing (*Kreloses, Aoikumo, Plato Medical, Pabau, TunaiPro, LABÉAU POS, MyBMS Pro, Vibefam*) untuk **EMR medis/batch NPRA, komisi terapis, pajak SST 8%, & LHDN MyInvois e-Invoicing**. Package 03 melapis *Digital Intake & Waiver*, *Service Queue & Prep/Numbing Status Board*, *Atomic Redemption Ledger*, & *Instant WhatsApp Transparent Balance Receipt*.
  2. **`Full_Operational_Desk` *(Khusus SMB yang Masih Manual Buku/Excel)*:** Mengaktifkan penuh seluruh 11 modul termasuk *Operational Checkout, Deposit Offset, Payment Recording, & Operational Receipt*.
- **Ruang Lingkup Proses (`Entry → Exit Trigger`):**
  - **Alur E2E:** `Check-in → Digital Intake & Waiver → Queue & Resource Coordination → Service Status Tracking → Service Records → Checkout, Deposit Offset, Payment & Package Redemption → Transaction Records`
  - **Entry Trigger (Mulai):** Mengonsumsi single event **`appointment.checked_in`** dari **02 Booking Management** (`DEC-006`), ATAU klik tombol **`Walk-in / Manual Check-in`** ringan di `UI-03` (khusus klien tanpa Package 02 / tamu *walk-in*), ATAU webhook kedatangan dari aplikasi existing.
  - **Exit Trigger (Selesai):** Status kunjungan mencapai `Completed` (layanan & checkout/redemption tuntas) → menembakkan **single event `visit.completed`** ke **04 Customer Lifecycle** untuk memicu *aftercare*, *feedback/review*, & siklus *rebooking*.
- **Resolusi 4 *Cross-Package Seams* (`DEC-006`) yang Berlaku pada Package 03:**
  - **Check-in Seam (Consumer):** Tidak membuat sistem check-in kedua yang bentrok dengan 02 Booking — cukup mengonsumsi `appointment.checked_in` (idempoten berdasarkan `appointment_id`) untuk otomatis membentuk `SERVICE_VISITS (Waiting)`.
  - **Package Entitlement Seam (Consumption Executor):** **04 Customer Lifecycle** adalah pemilik *Entitlement Ledger* (`PACKAGE_ACCOUNTS`), sedangkan **03 Service Operations** mengeksekusi transaksi pemotongan atomik **`REDEMPTION_TRANSACTIONS (-1)`** saat checkout (atau menyinkronkan ke tabel saldo minimal / POS existing bila klien belum membeli Package 04), sambil menjaga tegas **`Cash_Collected ≠ Redemption ≠ Revenue Recognition`**.
  - **Identity Seam:** Seluruh catatan kunjungan dan intake tertaut ke `CONTACTS.contact_id` terpusat di Layer 2.

### Diagram Transisi Status Kunjungan (`Service Visit State Machine`)

```mermaid
stateDiagram-v2
    [*] --> Waiting : Consume appointment.checked_in or Walk-in Check-in
    Waiting --> Intake_Completed : Digital Intake and Consent Verified
    Intake_Completed --> Prep_Numbing : Optional Prep or Numbing Stage (BR-03-04)
    Intake_Completed --> Ready_For_Practitioner : Skip Prep (0m Prep Buffer)
    Prep_Numbing --> Ready_For_Practitioner : Prep Done and Practitioner Notified
    Ready_For_Practitioner --> In_Progress : Treatment or Class Started
    In_Progress --> Ready_For_Checkout : Service Completed by Practitioner
    Ready_For_Checkout --> Completed : Checkout, Deposit Offset, Payment or Redemption Done
    Waiting --> Cancelled_OnSite : Client Left Before Service
    Intake_Completed --> Cancelled_OnSite : Clinically Unsuitable After Review (BR-03-02)
    Completed --> [*] : Emit visit.completed to 04 Customer Lifecycle
    Cancelled_OnSite --> [*] : Log Reason and Deposit Handling
```

---

## A.2 Katalog 11 Modul & Klasifikasi Fitur (Standarisasi 80/20)

Seluruh **11 modul** dari [`product-packaging-v1.md`](./product-packaging-v1.md) §4.3 dirinci ke dalam fitur granular bertag `Core Standard (~80%)`, `Configurable (~20%)`, atau `Out-of-Scope`:

| No. | Modul (`product-packaging-v1.md`) | ID Fitur | Fitur Spesifik | Klasifikasi (`Core / Config / Out-of-Scope`) | Parameter Konfigurasi Klien (Jika `Config`) | Masuk Demo Golden Path (`DEC-008`)? |
|---|---|---|---|---|---|---|
| 1 | **1. Customer Check-in** | `SO-01` | Konsumsi otomatis event **`appointment.checked_in`** dari 02 Booking + tombol **`Walk-in / Manual Check-in`** untuk mode *standalone* / tamu *walk-in* | `Core Standard` | `allow_walkin_checkin (bool)` | **Ya** *(otomatis dari `UI-02`)* |
| 2 | **2. Customer Intake** | `SO-02` | **Pre-Visit / On-Site Digital Intake & Consent Form** (via link WA sebelum datang atau QR meja resepsionis) dengan pemisahan wajib *Treatment/Health Waiver* vs *PDPA `marketing_opt_in`* + *Safety Flag* (hamil/alergi/cedera) | `Configurable` | `intake_form_schema` (Klinik/Med Spa vs Pilates PAR-Q), teks *consent* disetujui klien, bahasa (EN/BM/CN) | **Ya** *(status Intake Done)* |
| 3 | **3. Service Queue Management** | `SO-03` | Papan antrean *real-time* per cabang & penandaan **Wait-Time SLA Alert** bila pelanggan menunggu terlalu lama di tahap `Waiting` atau `Prep_Numbing` | `Core Standard` | `wait_alert_threshold_minutes` (mis. 15 mnt *Waiting*, 45 mnt *Numbing*) | **Ya** *(`UI-03 Service Queue`)* |
| 4 | **4. Staff & Resource Coordination** | `SO-04` | Penugasan & serah terima lintas staf di lokasi (mis. Perawat oles *numbing* → notifikasi **Dokter LCP Siap** → ruangan & mesin terkonfirmasi) | `Configurable` | `coordination_roles[]` (`nurse`, `doctor_lcp`, `therapist`, `front_desk`) & notifikasi internal | **Ya** *(badge Dokter & Ruang)* |
| 5 | **5. Service Status Tracking** | `SO-05` | Papan pelacakan status 1-klik (`Waiting → Intake_Completed → Prep_Numbing → Ready_For_Practitioner → In_Progress → Ready_For_Checkout → Completed`) dengan timestamp durasi tiap tahap | `Configurable` | `visit_status_stages[]` (bisa aktif/nonaktifkan tahap `Prep_Numbing` sesuai subsektor) | **Ya** *(`UI-03`)* |
| 6 | **6. Service Records** | `SO-06` | Pencatatan riwayat kunjungan **operasional non-klinis** (layanan diberikan, praktisi penanggung jawab, produk retail dibeli, catatan preferensi non-medis seperti sensitivitas/ruangan favorit) | `Core Standard` | `operational_note_fields[]` *(dilarang menyimpan diagnosis klinis/EMR penuh!)* | **Ya** |
| 7 | **7. Checkout Management** | `SO-07` | Layar checkout terstruktur: agregasi layanan + add-on retail, **rekonsiliasi otomatis Deposit dari Package 02 (`Deposit Offset`)**, dan dukungan ***Split Payment*** (mis. 1 sesi Paket + DuitNow QR untuk skincare retail) | `Core Standard` *(Full Desk)* / `Optional` *(Overlay)* | `service_ops_deployment_mode` (`POS_EMR_Overlay` \| `Full_Operational_Desk`), `retail_catalog[]` | **Ya** *(modal Checkout `UI-03`)* |
| 8 | **8. Payment Management** | `SO-08` | Pencatatan metode pembayaran operasional (`Cash`, `Card`, `DuitNow_QR`, `Bank_Transfer`, `Package_Credit`, `Deposit_Offset`) & status pelunasan (`Paid / Partial / Unpaid`) | `Configurable` | `enabled_payment_methods[]` & sinkronisasi webhook POS existing (bila *Overlay*) | **Ya** *(pilihan Package Credit vs Cash/QR)* |
| 9 | **9. Package Redemption** | `SO-09` | Validasi saldo & masa berlaku `PACKAGE_ACCOUNTS`, eksekusi pemotongan atomik **`REDEMPTION_TRANSACTIONS (-1)`** tanpa menggandakan *Cash Collected*, & pengiriman otomatis **WhatsApp Transparent Balance Receipt** (`BR-UNI-03`) | `Core Standard` *(Wajib Aktif)* | `send_wa_balance_receipt (bool)`, `allow_mix_and_match_units (bool)` | **Ya** *(redemption `-1` + sisa saldo di `UI-03`)* |
| 10 | **10. Transaction Records** | `SO-10` | Penyimpanan resit operasional, riwayat pembayaran, & mekanisme **Void / Adjustment terkontrol** (wajib alasan + persetujuan *Manager/Owner RBAC*, tanpa *hard-delete*) | `Core Standard` | Format nomor resit operasional (`OPR-YYYY-XXXX`), `manager_approval_required_for_void (bool)` | **Fase 2** *(ringkas di Demo)* |
| 11 | **11. Operational Reporting** | `SO-11` | Laporan operasional harian/bulanan: Volume Layanan, Rata-rata Durasi Tunggu vs Layanan, Produktivitas Praktisi, & **Pemisahan Tegas *Cash Collected* vs *Redeemed Service Value*** | `Core Standard` | Filter cabang, praktisi, & kategori layanan | **Ya** *(ringkas di `UI-05`)* |
| 12 | *(Di Luar Scope)* | `SO-EX` | **EMR medis bersertifikasi, foto klinis sensitif & pelacakan lot/batch NPRA**, **LHDN MyInvois e-Invoicing / pemotongan pajak SST 8%**, **perhitungan komisi terapis & payroll**, serta manajemen inventori gudang/ERP | **`Out-of-Scope`** | — | **Tidak** |

---

## A.3 Business Rules (`BR-03-01` s.d. `BR-03-10`)

Seluruh aturan bisnis berikut wajib ditegakkan pada backend Said (D2) dan UI operasional:

| ID Rule | Kategori | Pernyataan Aturan Bisnis (Tegas & Terukur) | Konsekuensi / Perilaku Sistem Jika Terpicu |
|---|---|---|---|
| `BR-03-01` | `Data Integrity` *(Check-in Seam `DEC-006`)* | Konsumsi event `appointment.checked_in` wajib **idempoten** berdasarkan `appointment_id`. Satu appointment hanya boleh menghasilkan tepat **1 record `SERVICE_VISITS`** aktif. | Pengiriman ulang webhook atau klik ganda staf tidak akan pernah menciptakan dua kartu antrean ganda pada papan `UI-03`. |
| `BR-03-02` | `Compliance` & `Human-Boundary` *(`BR-UNI-01`, `BR-UNI-04`)* | Form *Digital Intake* wajib memisahkan kotak persetujuan *Treatment/Health Waiver* dari *Marketing Opt-In (`marketing_opt_in`)*. Jika pelanggan menandai kondisi risiko tinggi (hamil/*prenatal*, alergi anestesi, keloid/komplikasi, cedera akut), layanan **tidak boleh** langsung masuk `In_Progress` sebelum konfirmasi manusia. | Sistem memicu banner peringatan merah `Needs Practitioner/Doctor Clearance` di `UI-03` dan menyinkronkan flag ke `CONSENT_RECORDS`; hanya Dokter/Instruktur Senior/Manager yang dapat menandai `Cleared` atau membatalkan on-site (`Cancelled_OnSite`). |
| `BR-03-03` | `Compliance` *(Non-EMR Boundary `BR-UNI-06`)* | Modul `Service Records` hanya menyimpan catatan **operasional non-klinis** (nama layanan standar, praktisi, durasi, retail add-on, preferensi ruang). Dilarang menyimpan diagnosis klinis rinci, catatan resep obat, foto klinis *before-after*, atau *batch/lot number* NPRA di database operasional kita. | Menjaga kepatuhan PHFSA/MDA/PDPA 2024 (meminimalkan paparan *Sensitive Personal Data* pada Layer 2 kita sebagai *Data Processor*) dan memastikan EMR existing klien tetap menjadi sumber medis tunggal. |
| `BR-03-04` | `Workflow` *(Prep/Numbing SLA)* | Apabila layanan memiliki `prep_buffer_minutes > 0` (mis. *numbing* 30 mnt pada Klinik Estetika), perpindahan ke status `Prep_Numbing` menyalakan timer mundur otomatis. | Saat waktu prep tersisa 5 menit, sistem mengirim notifikasi `Practitioner Ready Soon` ke staf/dokter; jika melewati `prep_buffer_minutes + 15 mnt`, papan antrean memunculkan badge peringatan *Overdue Prep* untuk mencegah keluhan pasien. |
| `BR-03-05` | `Data Integrity` *(Atomic Package Redemption `DEC-006`)* | Pemotongan saldo paket (`REDEMPTION_TRANSACTIONS`) wajib dieksekusi dalam **transaksi database atomik** dengan syarat keras: `PACKAGE_ACCOUNTS.remaining_units >= units_required` DAN `expiry_date >= today()` (kecuali ada *Owner Override* tercatat). | Jika saldo = `0` atau paket sudah `Expired`, sistem **menolak redemption**, menampilkan saldo aktual (`0`), dan menyarankan opsi pembayaran reguler (`Cash/QR/Card`) atau pembelian perpanjangan paket baru. |
| `BR-03-06` | `Keuangan` *(Strict Cash vs Redemption vs Deposit Integrity `BR-UNI-02`)* | Sistem wajib memisahkan 3 arus nilai pada setiap checkout: (1) **`cash_collected_myr`** = uang tunai/QR/kartu baru yang diterima **saat checkout** (mis. beli retail, layanan baru, atau beli paket baru); (2) **`deposit_applied_myr`** = potongan dari deposit yang **sudah dicatat sebagai kas masuk saat booking di Package 02** (TIDAK boleh dihitung *Cash Collected* kedua kalinya!); (3) **`redeemed_service_value_myr`** = nilai layanan dari sesi paket yang ditebus (`cash_collected = 0` untuk porsi ini!). | Memenuhi 100% [`product-packaging-v1.md`](./product-packaging-v1.md) §7.3: laporan keuangan operasional bebas dari *double-counting* kas deposit maupun ilusi kas masuk saat pemotongan paket prabayar. |
| `BR-03-07` | `Compliance` *(CPA 1999 Transparent Receipt `BR-UNI-03`)* | Setiap eksekusi `REDEMPTION_TRANSACTIONS` yang berhasil (selama `send_wa_balance_receipt = TRUE`) wajib mengirim **1 pesan WhatsApp transaksional (Utility Template)** berisi: nama layanan yang ditebus, jumlah unit terpakai (`-1`), **sisa saldo terbaru**, dan **tanggal masa berlaku paket**. | Membangun kepercayaan pelanggan secara instan dan menciptakan bukti audit tertulis transparan untuk memitigasi risiko sengketa paket di bawah **Section 17 Consumer Protection Act 1999 / TTPM**. |
| `BR-03-08` | `Security` *(Immutable Ledger & Void Audit)* | Record `PAYMENT_TRANSACTIONS` dan `REDEMPTION_TRANSACTIONS` bersifat **append-only (tidak boleh di-*hard-delete*)**. Koreksi akibat salah klik staf wajib dilakukan melalui transaksi penyeimbang (`event_type = manual_adjust / void_reversal`) oleh peran `Manager/Owner` dengan wajib mengisi `adjustment_reason`. | Mencegah kecurangan internal kasir/staf dan menjaga jejak audit 100% utuh jika terjadi selisih saldo paket. |
| `BR-03-09` | `Compliance` *(Non-Replace Tax & Payroll `BR-UNI-06`)* | Resit yang diterbitkan oleh Package 03 berlabel **"Operational Service & Balance Summary"** — **bukan** faktur pajak resmi **LHDN MyInvois e-Invoice** dan tidak menghitung payroll/komisi terapis. | Menghindari tanggung jawab kepatuhan perpajakan yang berada di luar cakupan produk (`DEC-001`); jika klien berada pada mode `POS_EMR_Overlay`, faktur pajak resmi tetap dicetak dari POS existing klien. |
| `BR-03-10` | `Architecture` *(Outbound Handoff ke 04)* | Perpindahan kunjungan ke status `Completed` hanya diizinkan bila `checkout_status = Settled` (baik via Cash/QR, Deposit Offset, maupun Redemption) dan **wajib** menembakkan tepat 1 event idempoten **`visit.completed`** ke Package 04 Customer Lifecycle. | Menjamin alur *aftercare*, permintaan *review*, dan *rebooking* di Package 04 hanya terpicu untuk kunjungan yang benar-benar tuntas (bukan kunjungan batal). |

---

## A.4 Functional Requirements (`FR-03-01` s.d. `FR-03-15` — Format 5-Elemen Siap Coding Said D2)

| FR-ID | Modul | Aktor & Trigger | Perilaku Sistem & Rule Terkait | Expected Output / State Change | Acceptance Criteria (Pass/Fail) & Edge Case |
|---|---|---|---|---|---|
| `FR-03-01` | Customer Check-in | **Sistem** menerima event `appointment.checked_in` dari 02 Booking ATAU **Staf** menekan `Walk-in Check-in` di `UI-03`. | Cek idempotensi `appointment_id` (`BR-03-01`); buat record `SERVICE_VISITS (status=Waiting)`; tarik info kontak (`CONTACTS`), layanan, alokasi resource, deposit terbayar (`DEPOSIT_RECORDS`), & ringkasan saldo paket aktif (`PACKAGE_ACCOUNTS`). | Kartu kunjungan muncul real-time di papan antrean `UI-03` (<2 detik) beserta badge `Deposit Paid` / `Active Package` / `Intake Pending`. | **PASS:** 0 kartu duplikat walau event datang 2x. **EDGE CASE:** Tamu *walk-in* baru belum ada di `CONTACTS` → quick-form wajib isi nama + nomor WA E.164 (`+60`) yang langsung terdedup ke Layer 2. |
| `FR-03-02` | Customer Intake | **Pelanggan** mengisi *Digital Intake & Consent Form* via link WA pra-kunjungan atau QR meja resepsionis. | Validasi field wajib & dua kotak centang terpisah (`treatment_waiver` vs `marketing_opt_in`) (`BR-03-02`); evaluasi flag risiko (hamil/alergi/cedera); simpan ke `INTAKE_SUBMISSIONS` & `CONSENT_RECORDS`; perbarui `CONTACTS.marketing_opt_in`. | Status intake berubah `Completed`; jika `SERVICE_VISITS` masih `Waiting`, otomatis siap ke tahap berikutnya; bila terdeteksi risiko tinggi, tampilkan banner merah `Needs Clearance`. | **PASS:** Persetujuan *waiver* & *marketing* tercatat terpisah dengan timestamp PDPA. **EDGE CASE:** Pengunjung **ClassPass / Fave** mengisi QR Intake → otomatis terdaftarkan ke `CONTACTS` bertag `acquisition_channel = ClassPass / Fave` untuk alur konversi 04 Lifecycle (hanya jika `marketing_opt_in = TRUE`). |
| `FR-03-03` | Service Queue Management | **Staf Front-Desk / Manager** melihat papan antrean harian `UI-03` dan **Scheduler** memantau durasi tunggu. | Urutkan antrean berdasarkan jam kedatangan/prioritas jadwal; hitung waktu tunggu berjalan per kartu; tampilkan highlight warna kuning/merah jika melewati `wait_alert_threshold_minutes` (`BR-03-04`). | Papan antrean menampilkan daftar *Waiting, Prep/Numbing, In Progress, Ready for Checkout* dengan indikator durasi real-time. | **PASS:** Antrean >15 menit otomatis disorot; staf dapat memfilter tampilan per cabang atau per praktisi. |
| `FR-03-04` | Staff & Resource Coordination | **Staf / Perawat** menugaskan atau mengganti praktisi/ruangan/mesin pada kartu kunjungan aktif. | Perbarui `assigned_practitioner_id`, `assigned_room_id`, & `prep_staff_id`; kirim notifikasi ringkas ke staf terkait saat tahap berpindah ke `Ready_For_Practitioner` (mis. *"Room A — Prep Numbing Selesai"*). | Koordinasi ruang & praktisi terekam tanpa perlu panggil manual berulang. | **PASS:** Perubahan ruangan/dokter di hari-H tercatat dengan timestamp & user pelaksana. **EDGE CASE:** Pelanggan pindah ruangan mendadak → perbarui alokasi tanpa merusak riwayat booking asli. |
| `FR-03-05` | Service Status Tracking | **Staf / Perawat / Praktisi** mengklik tombol transisi status pada `UI-03` (`Intake → Prep_Numbing → Ready_For_Practitioner → In_Progress → Ready_For_Checkout`). | Validasi gerbang keselamatan (`BR-03-02`: tolak masuk `In_Progress` jika `needs_human_clearance = TRUE` belum disetujui); catat timestamp masuk & keluar tiap status; jalankan timer mundur saat `Prep_Numbing` (`BR-03-04`). | `SERVICE_VISITS.visit_status` & durasi aktual tiap tahap (`wait_minutes`, `prep_minutes`, `service_minutes`) terhitung otomatis. | **PASS:** Jika layanan memiliki `prep_buffer_minutes = 0`, UI menyediakan tombol langsung `Start Service` (melompati `Prep_Numbing`). **EDGE CASE:** Pelanggan batal di tempat setelah konsultasi → ubah ke `Cancelled_OnSite` dengan wajib isi alasan. |
| `FR-03-06` | Service Records | **Staf / Praktisi** melengkapi item layanan yang benar-benar diberikan & produk retail/add-on saat layanan selesai. | Simpan item ke `SERVICE_LINE_ITEMS` (`service` / `retail_addon`) beserta praktisi pelaksana & catatan preferensi operasional non-klinis (`BR-03-03`). | Riwayat operasional kunjungan tersimpan utuh di bawah `contact_id` (bebas data EMR sensitif). | **PASS:** Penambahan add-on (mis. *soothing serum* atau *grip socks*) langsung masuk ke ringkasan tagihan `Checkout Management`. |
| `FR-03-07` | Checkout Management *(Deposit Offset)* | **Kasir / Front-Desk** membuka layar Checkout pada kunjungan berstatus `Ready_For_Checkout`. | Hitung `subtotal` seluruh `SERVICE_LINE_ITEMS`; cek apakah appointment memiliki `DEPOSIT_RECORDS (status=Paid)` → tampilkan otomatis sebagai baris pengurang **`Deposit Applied (-RM X)`** (`BR-03-06`); tampilkan pilihan *Redeem Package* jika `PACKAGE_ACCOUNTS` aktif. | Rincian tagihan bersih (`Net Payable Cash/QR`) terhitung akurat tanpa meminta pelanggan membayar ulang deposit. | **PASS:** Jika total layanan RM300 dan deposit booking RM100 sudah dibayar di 02, tagihan kas baru di checkout = **RM200** (dan `cash_collected_myr` checkout = RM200, bukan RM300!). **EDGE CASE:** Deposit > total tagihan (mis. pelanggan hanya ambil konsultasi lebih murah) → tampilkan sisa kredit deposit untuk *carry-forward* atau keputusan refund manual owner. |
| `FR-03-08` | Package Redemption *(Atomic)* | **Kasir / Front-Desk** memilih metode **Redeem Package** untuk 1 atau lebih baris layanan pada layar Checkout. | Jalankan validasi & pemotongan atomik (`BR-03-05`): cek `remaining_units >= required` & `expiry_date >= today()`; buat record `REDEMPTION_TRANSACTIONS (-N)`; kurangi `PACKAGE_ACCOUNTS.remaining_units`; set `cash_collected_myr = 0` untuk baris layanan tersebut (`BR-03-06`). | Saldo paket berkurang secara atomik (mis. `5 → 4 sesi`); `redeemed_service_value_myr` tercatat terpisah dari `cash_collected_myr`. | **PASS:** Saldo berkurang tepat `-1` dan `cash_collected = 0` pada baris redemption. **EDGE CASE:** Saldo paket = `0` atau kadaluwarsa → sistem menolak pemotongan dengan pesan jelas & menawarkan opsi bayar reguler atau perpanjangan paket (kecuali *Owner Override* tercatat). |
| `FR-03-09` | Package Redemption *(CPA 1999 WA Receipt)* | **Sistem** segera setelah `REDEMPTION_TRANSACTIONS` berhasil disimpan pada checkout selesai. | Kirim 1 pesan WhatsApp (*Meta Utility Template*) ke `whatsapp_e164` pelanggan berisi layanan yang baru dipakai, unit terpotong (`-1`), **sisa saldo terbaru**, dan tanggal masa berlaku paket (`BR-03-07`). | `REDEMPTION_TRANSACTIONS.wa_receipt_sent = TRUE`; pelanggan memegang bukti saldo transparan secara real-time. | **PASS:** Pesan diterima <30 detik pasca checkout. **EDGE CASE:** Jika `remaining_units <= 1` setelah pemotongan, sertakan flag `low_balance = TRUE` pada event `visit.completed` agar Package 04 langsung memicu alur perpanjangan! |
| `FR-03-10` | Payment Management *(Split Payment)* | **Kasir / Front-Desk** menyelesaikan pembayaran sisa tagihan (mis. pembelian retail add-on, paket baru, atau layanan *ala-carte*). | Dukung pembayaran tunggal maupun ***Split Payment*** (mis. 1 sesi `Package_Credit` + RM180 `DuitNow_QR` untuk serum); buat record `PAYMENT_TRANSACTIONS` per metode; jika item adalah **Pembelian Paket Baru**, catat penuh di `cash_collected_myr` & buat/isi `PACKAGE_ACCOUNTS` (04). | Seluruh tagihan berstatus `Settled`; `SERVICE_VISITS.status = Completed`. | **PASS:** `Deposit_Applied + Cash/QR/Card + Package_Redemption_Value = Total Bill` 100% seimbang. |
| `FR-03-11` | Checkout Completion *(Outbound Event)* | **Sistem** saat `SERVICE_VISITS.status` resmi berubah ke `Completed`. | Perbarui `CONTACTS.last_activity_at` & `lifecycle_stage = Active Customer` (atau `Repeat`); tembak **1 single event idempoten `visit.completed`** (`BR-03-10`) ke Package 04 Customer Lifecycle. | Event `visit.completed` terkirim membawa data layanan, nilai transaksi terpisah, sisa saldo paket, & status `marketing_opt_in`. | **PASS:** Kunjungan `Cancelled_OnSite` tidak pernah menembakkan `visit.completed`. |
| `FR-03-12` | Transaction Records *(Operational Receipt)* | **Sistem / Kasir** menerbitkan ringkasan transaksi setelah checkout tuntas. | Hasilkan `OPERATIONAL_RECEIPTS` bernomor urut (`OPR-YYYY-XXXX`) berlabel *"Operational Service & Balance Summary"* (`BR-03-09`) yang dapat dilihat/unduh PDF atau dikirim ringkas via WA. | Bukti operasional tersimpan permanen & mudah ditelusuri per pelanggan. | **PASS:** Label jelas membedakan dari faktur pajak LHDN e-Invoice. |
| `FR-03-13` | Transaction Records *(Void / Adjustment)* | **Manager / Owner** melakukan pembatalan (*void*) atau koreksi salah potong paket/pembayaran. | Verifikasi hak akses RBAC `Manager/Owner` (`BR-03-08`); wajib isi `adjustment_reason`; buat transaksi balik (`event_type = void_reversal`, mis. `+1` saldo paket) tanpa menghapus record asli. | Saldo paket kembali akurat + jejak audit 100% utuh (*siapa, kapan, mengapa*). | **PASS:** Staf front-desk biasa menerima `403 Forbidden` saat mencoba void transaksi yang sudah `Completed`. |
| `FR-03-14` | Service Operations *(POS Overlay Sync)* | **Webhook POS Existing** (*Plato / Pabau / Mindbody / Momence / Zenoti*) mengirim `invoice.closed` / `payment.create` pada mode `POS_EMR_Overlay`. | Cocokkan ke `SERVICE_VISITS` aktif (atau buat record mirror berdasarkan `contact_id`), tandai `Completed`, sinkronkan nilai `cash_collected` / `redemption`, & tembak `visit.completed` ke Package 04. | Klien tidak perlu input ulang kasir 2x antara POS existing dan sistem kita. | **PASS:** Duplikasi webhook POS ditolak lewat `external_invoice_id` idempotency key. |
| `FR-03-15` | Operational Reporting | **Owner / Manager** membuka ringkasan operasional di `UI-05`. | Hitung: Total Kunjungan Selesai, Rata-rata Waktu Tunggu (`Waiting` & `Prep`), Volume Layanan per Praktisi, **`Total Cash Collected (MYR)`** (dipisah jelas dari **`Total Redeemed Service Value (MYR)`**), & Jumlah *Void/Adjustment*. | Grafik & kartu KPI tampil terpisah dan transparan sesuai filter cabang/periode (`BR-03-06`). | **PASS:** Pemotongan 10 sesi paket tanpa penjualan baru menunjukkan `Cash Collected = RM0` dan `Redeemed Value = RM X` (0 ilusi omzet ganda!). |

---

## A.5 Data Entities, Inbound/Outbound Event Contracts & Cross-Package Capabilities

### 1. Entitas Data Utama (Selaras `erDiagram` Layer 2)
- **`SERVICE_VISITS` (Owner: Package 03):** `visit_id (PK)`, `appointment_id (FK nullable UK → APPOINTMENTS)`, `external_invoice_id (nullable UK — mode Overlay)`, `contact_id (FK → CONTACTS)`, `branch_id`, `visit_status`, `assigned_practitioner_id`, `assigned_room_id`, `prep_staff_id`, `checked_in_at`, `prep_started_at`, `service_started_at`, `completed_at`, `cash_collected_myr`, `deposit_applied_myr`, `redeemed_value_myr`, `operational_notes`.
- **`INTAKE_SUBMISSIONS` (Owner: Package 03):** `intake_id (PK)`, `visit_id (FK)`, `contact_id (FK)`, `form_type`, `answers_json (non-EMR operational & safety flags)`, `has_safety_flag (bool)`, `cleared_by_staff_id (nullable)`, `submitted_at`.
- **`SERVICE_LINE_ITEMS` (Owner: Package 03):** `line_item_id (PK)`, `visit_id (FK)`, `item_type (service/retail/new_package_purchase)`, `service_id`, `item_name`, `qty`, `unit_price_myr`, `settlement_mode (cash_payment/package_redemption/deposit_offset)`, `practitioner_id`.
- **`PAYMENT_TRANSACTIONS` (Owner: Package 03 — Append-Only):** `payment_id (PK)`, `visit_id (FK)`, `amount_myr`, `payment_method (Cash/Card/DuitNow_QR/Bank_Transfer/Deposit_Offset)`, `transaction_type (charge/void_reversal)`, `reason`, `recorded_by`, `created_at`.
- **`REDEMPTION_TRANSACTIONS` (Executor: Package 03 → Ledger Owner: Package 04 — Append-Only):** `redemption_id (PK)`, `package_account_id (FK → PACKAGE_ACCOUNTS)`, `visit_id (FK)`, `event_type (attended/void_reversal/manual_adjust)`, `units_changed (mis. -1 atau +1)`, `balance_after`, `redeemed_value_myr`, `wa_receipt_sent (bool)`, `recorded_by`, `created_at`.
- **`OPERATIONAL_RECEIPTS` (Owner: Package 03):** `receipt_id (PK)`, `receipt_number (OPR-YYYY-XXXX)`, `visit_id (FK)`, `summary_json`, `issued_at`.

### 2. Kontrak Event Keluar (*Outbound Single Event `visit.completed`* → Package 04 Customer Lifecycle)
```json
{
  "event": "visit.completed",
  "idempotency_key": "vis_cmp_01J9ABC...",
  "timestamp": "2026-12-18T11:20:00+08:00",
  "payload": {
    "visit_id": "vis_01J9ABC...",
    "appointment_id": "apt_01J9XYZ...",
    "contact_id": "cnt_01J...",
    "whatsapp_e164": "+60123456789",
    "full_name": "Sarah Lim",
    "branch_id": "KL_Bangsar",
    "acquisition_channel": "Meta_Ads_IG",
    "marketing_opt_in": true,
    "services_delivered": [
      {
        "service_id": "srv_pico_laser",
        "service_name": "Pico Laser Pigmentation",
        "aftercare_template_key": "aftercare_pico_laser_v1",
        "rebooking_interval_days": 30
      }
    ],
    "retail_purchased": [
      { "item_name": "Post-Laser Recovery Cream", "replenishment_days": 45 }
    ],
    "financial_summary": {
      "cash_collected_myr": 180.00,
      "deposit_applied_myr": 0.00,
      "redeemed_service_value_myr": 600.00
    },
    "package_update": {
      "package_account_id": "pkg_01J8DEF...",
      "units_deducted": 1,
      "remaining_units": 4,
      "low_balance": false,
      "expiry_date": "2027-06-18"
    }
  }
}
```

### 3. Cross-Package Capabilities (Layer 2) & Integrasi Klien
- **Layer 2 yang Digunakan:** `[x] Unified Contact DB` | `[x] Messaging & Comms (WA Utility Receipt & Intake Link)` | `[x] Workflow Automation` | `[ ] AI Assistant (TIDAK dipakai di transaksi checkout/klinis)` | `[x] Integration Layer (POS/EMR Webhooks)` | `[x] Reporting & Analytics` | `[x] Access & Role Management (Manager RBAC untuk Void)`.
- **Titik Integrasi Existing:** Mengonsumsi `appointment.checked_in` dari 02 Booking; memperbarui `PACKAGE_ACCOUNTS` & menembakkan `visit.completed` ke 04 Lifecycle; menerima sinkronisasi `invoice.closed / payment.create` dari POS/EMR existing (**Plato, Pabau, Mindbody, Momence, Zenoti**) atau berjalan berdampingan (*overlay*) dengan **Kreloses, Aoikumo, TunaiPro, LABÉAU POS, MyBMS Pro**.

---

## A.6 Prerequisites, Dependencies, Deliverables, Exclusions & Customization Guardrails

- **Deliverables Standar ke Klien (Go-Live):**
  1. Papan Antrean & Pelacakan Status Layanan *real-time* (`UI-03`) terhubung ke `appointment.checked_in` + opsi *Walk-in Check-in*.
  2. Formulir *Digital Intake & Unbundled PDPA/Waiver* (via link WA & QR meja resepsionis) + *Safety Clearance Flag*.
  3. Layar Checkout operasional dengan *Deposit Offset*, *Split Payment*, *Atomic Package Redemption (`-1`)*, & **WhatsApp Transparent Balance Receipt**.
  4. Kontrol *Void/Adjustment* berbasis RBAC Manager + Dashboard Operasional (*Cash Collected* terpisah dari *Redeemed Service Value*).
  5. Dual Training (Front-Desk/Kasir & Owner) + *1-Page Daily Ops Cheat Sheet* + 14-Day Hypercare.
- **Client Prerequisites (Syarat Wajib Gate 2):**
  - Template teks **Form Intake, *Health/Allergy Consent*, & *Liability Waiver*** yang telah disetujui secara hukum/klinis oleh Owner/Dokter klien.
  - Data migrasi awal **Saldo Paket Pelanggan Existing** dalam format CSV standar yang bersih (*nama, WA `+60`, jenis paket, sisa sesi, tanggal expiry*) apabila mengaktifkan *Package Redemption*.
  - Daftar layanan, produk retail add-on, & metode pembayaran aktif + akses webhook POS existing (khusus mode `POS_EMR_Overlay`).
  - Komitmen staf front-desk/kasir untuk mengikuti SOP status kunjungan harian.
- **Dependencies:** Layer 2 (*Unified Contact DB, Messaging, Integration Layer, RBAC, Reporting*); terhubung ke Package 02 (sumber `appointment.checked_in` & `DEPOSIT_RECORDS`) dan Package 04 (pemilik `PACKAGE_ACCOUNTS` & penerima `visit.completed`).
- **Explicit Exclusions (TIDAK Termasuk — Salin Langsung ke SOW):**
  - **Electronic Medical Records (EMR)** bersertifikasi medis penuh, penyimpanan foto klinis *before-after* resolusi tinggi, diagnosis medis, & pelacakan *batch/lot number* produk injeksi NPRA.
  - Penerbitan faktur pajak resmi **LHDN MyInvois e-Invoicing**, pelaporan perpajakan/akuntansi penuh, atau perhitungan **SST 8%**.
  - Perhitungan **komisi terapis/dokter multi-tier** & manajemen *payroll* staf.
  - Manajemen inventori gudang bahan habis pakai/ERP/procurement.
  - Penggantian paksa POS/EMR existing klien (Kreloses/Aoikumo/TunaiPro/LABÉAU/Plato/Vibefam).
- **Customization Boundary (Batas Maksimal Konfigurasi Standar):**
  - Maksimal **2 template formulir intake digital** standar (mis. *New Client Intake* & *Returning Consent*), maksimal **1 papan alur status layanan** per outlet, maksimal **1 file migrasi CSV bersih** untuk saldo paket awal (pembersihan data mentah acak = add-on terpisah), dan maksimal **2 putaran revisi minor** saat UAT.

---

## A.7 Client Config Sheet (20% Lintas 3 Subsektor Tier A) & Cakupan Demo Golden Path (`DEC-008`)

### 1. Client Config Sheet — Bukti 1 Core System Melayani 3 Subsektor Tanpa Fork Kode

| Parameter Konfigurasi (`20%`) | Contoh Konfigurasi: **Aesthetic Clinic (MY)** | Contoh Konfigurasi: **Med Spa / Skin Center (MY)** | Contoh Konfigurasi: **Boutique Pilates Studio (MY)** |
|---|---|---|---|
| `service_ops_deployment_mode` | `POS_EMR_Overlay` *(di samping Kreloses/Plato/Aoikumo)* atau `Full_Operational_Desk` (jika manual) | `POS_EMR_Overlay` *(di samping TunaiPro/LABÉAU/MyBMS/Aoikumo)* | **`POS_EMR_Overlay` (Light Intake Only)** *(kasir/kredit di Vibefam/Momence/Mindbody)* |
| `visit_status_stages[]` | `Waiting → Intake → Prep_Numbing (30–45m) → Ready_For_Doctor → In_Progress → Checkout → Completed` | `Waiting → Skin_Analysis → In_Progress (Facial) → Checkout → Completed` | `Checked_In → Waiver_&_Grip_Socks_Verified → In_Class → Completed` |
| `intake_form_schema` | Alergi obat/anestesi, riwayat kehamilan, riwayat keloid/laser + *Unbundled PDPA Opt-in* | Sensitivitas kulit, alergi bahan skincare, kondisi jerawat + *Unbundled PDPA Opt-in* | **PAR-Q Health Waiver**, flag **Prenatal / Cedera Punggung**, + *ClassPass/Direct PDPA Opt-in* |
| `wait_alert_threshold_minutes` | `Waiting > 15 mnt` & `Prep_Numbing > 45 mnt` | `Waiting > 15 mnt` | `Pre-class check-in < 5 mnt sebelum kelas` |
| `send_wa_balance_receipt` | `TRUE` *(WA transparan sisa sesi laser/facial + expiry — CPA 1999)* | `TRUE` *(WA transparan sisa sesi/kredit mix-and-match — CPA 1999)* | Opsional (`FALSE` jika sudah ditangani penuh oleh app Vibefam/Momence) |
| `allow_mix_and_match_units` | `FALSE` (umumnya *fixed sessions* per jenis laser/treatment) | **`TRUE`** (mendukung *mix-and-match facial packages / credit value*) | `TRUE` (kredit kelas fleksibel, disinkronkan dari app studio) |

### 2. Pemetaan Cakupan **Demo 40 Hari (`DEC-008`: Independent LCP Aesthetic Clinic KL)**
*Input langsung untuk `unified-demo-prd.md` Tahap 3 (Screen `UI-03 Service Ops Queue & Checkout` + ringkasan di `UI-05`):*

| Cakupan | FR-ID yang Masuk | Perilaku di Demo 40 Hari (*Golden Path — "Sarah Lim"*) |
|---|---|---|
| **IN-SCOPE DEMO (Wajib Berjalan di Backend Said + GUI D3)** | `FR-03-01`, `FR-03-02` *(status Intake & PDPA Opt-In Done)*, `FR-03-03`, `FR-03-05` *(transisi `Waiting → Prep_Numbing → In_Progress → Checkout`)*, `FR-03-07`, `FR-03-08`, `FR-03-09` *(simulasi WA Balance Receipt)*, `FR-03-10` *(Split: Package Redemption `-1` + Retail RM180)*, `FR-03-11`, `FR-03-15` | (1) Begitu `UI-02` klik *Check-In*, kartu *Sarah Lim* langsung muncul di papan antrean `UI-03` dengan badge `Intake & PDPA Opt-In: Done`; (2) Staf menggeser status `Prep_Numbing (30m) → In_Progress → Ready_For_Checkout`; (3) Di modal Checkout, staf memilih **Redeem 1 Sesi Pico Laser (`5 → 4 sesi`)** + tambah **Post-Laser Recovery Cream (RM180 DuitNow QR)** → sistem menunjukkan **`Cash Collected = RM180`** terpisah jelas dari **`Redeemed Value = RM600`** + simulasi **WA Balance Receipt** terkirim; (4) Klik *Complete Visit* menembakkan `visit.completed` langsung ke `UI-04 Customer Lifecycle` & memperbarui `UI-05 Owner Dashboard`! |
| **DEFERRED KE FULL PRODUCTION (Ada di Spec, Tidak Perlu Live di Demo 40 Hari)** | `FR-03-04` *(notifikasi internal perawat/dokter multi-device)*, `FR-03-12` *(generate PDF receipt penuh)*, `FR-03-13` *(Manager Void/Reversal flow)*, `FR-03-14` *(live POS webhook Plato/Pabau)* | Skema tabelnya tetap disiapkan di Dokumen Teknis Said agar siap produksi, namun tidak membebani layar GUI Demo 40 Hari. |

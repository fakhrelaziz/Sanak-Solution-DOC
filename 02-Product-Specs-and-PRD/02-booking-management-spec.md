# Package Specification 02: Booking Management

**Kode & Nama Package:** `02 — Booking Management`  
**Versi & Status:** `Spec v1.1 — Siap Technical Review Said (D2) & Market Validation`  
**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [`product-packaging-v1.md`](./product-packaging-v1.md) (§4.2) | [`01-lead-management-spec.md`](./01-lead-management-spec.md) | [`cross-subsector-common-patterns.md`](../01-Market-and-Subsectors/cross-subsector-common-patterns.md) | [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`, `DEC-004`, `DEC-006`, `DEC-008`)

---

## A.1 Package Header, Scope Boundary & Appointment State Machine

- **Tujuan Bisnis:** Mengelola proses penjadwalan appointment, alokasi multi-resource operasional (staf/dokter, mesin, ruangan), deposit, pengingat pra-kunjungan, perubahan jadwal, daftar tunggu, dan pencatatan kedatangan (*check-in*) agar slot kapasitas bernilai tinggi terisi optimal dan tingkat *no-show* maupun antrean panjang (*overbooking*) turun drastis.
- **Business Outcome Utama:** Peningkatan **Booking Conversion Rate**, penurunan **No-Show Rate**, peningkatan **Resource/Slot Utilization**, dan penghapusan bentrok jadwal multi-resource.
- **Dua Mode Deployment Resmi (`booking_deployment_mode` — Menjaga Prinsip `DEC-001`):**
  1. **`Native_Booking` (Default Klinik Estetika & Med Spa tanpa sistem booking kuat):** Menjalankan penuh seluruh 10 modul pada spesifikasi ini.
  2. **`WhatsApp_Overlay_Only` (Khusus Studio Pilates dengan *Vibefam/Momence/Mindbody* atau Klinik dengan *Plato/Pabau*):** **Tidak menggantikan** mesin jadwal existing klien; Package 02 hanya melapis konfirmasi WhatsApp, pengingat pra-kunjungan (*pre-care / grip socks* sebelum *cancellation cut-off*), *1-Tap WhatsApp Waitlist Confirmation*, dan sinkronisasi status kedatangan via webhook/sync.
- **Ruang Lingkup Proses (`Entry → Exit Trigger`):**
  - **Alur E2E:** `Service Selection → Availability Check → Scheduling → Deposit & Confirmation → Reminder / Reschedule / Waitlist → Check-in (Show / No-Show)`
  - **Entry Trigger (Mulai):** Menerima event `lead.converted` dari **01 Lead Management**, tautan rebooking dari **04 Customer Lifecycle**, permintaan booking mandiri pelanggan via WA/web, atau input manual staf front-desk.
  - **Exit Trigger (Selesai):**
    - `Checked_In`: Pelanggan hadir tepat waktu → menembakkan **single event `appointment.checked_in`** ke **03 Service Operations** (`DEC-006`).
    - `No_Show` / `Cancelled`: Slot ditutup dengan pencatatan status penalti/deposit dan menembakkan `appointment.no_show` atau `appointment.cancelled` (memicu *waitlist* dan analitik).
- **Resolusi 4 *Cross-Package Seams* (`DEC-006`) yang Berlaku pada Package 02:**
  - **Check-in Seam (Pemilik Exit Event):** Package 02 adalah pemilik status kedatangan (`Confirmed → Checked_In | No_Show`) dan menembakkan **1 single event `appointment.checked_in`**. Jika klien hanya beli 02, siklus berhenti di pencatatan *Show/No-Show*. Jika klien beli 02 + 03, event tersebut otomatis memicu antrean `Service_Visit (Waiting)` di Package 03 — **0 modul check-in ganda**.
  - **Consultation Seam:** Menerima segala jadwal yang melibatkan **layanan utama berbayar**, **multi-resource allocation** (Dokter LCP + Mesin Laser + Ruangan), **deposit wajib**, atau **waitlist**. Konsultasi pra-pembelian ringan (1 slot sales tanpa deposit/alat) tetap di Package 01.
  - **Identity Seam:** Seluruh booking merujuk pada `CONTACTS.contact_id` terpusat di Layer 2 (`whatsapp_e164`).
  - **Package Entitlement Seam:** Package 02 hanya membaca info opsional apakah pelanggan punya saldo paket aktif (sebagai *badge* informasi saat booking/bebas deposit bila sudah pemegang paket), **tidak** memotong saldo sesi (pemotongan `-1` dilakukan oleh Package 03 saat layanan selesai atau aturan *forfeiture* via sync).

### Diagram Transisi Status Appointment (`Appointment State Machine`)

```mermaid
stateDiagram-v2
    [*] --> Draft : Service and Slot Selected
    Draft --> Pending_Deposit : Deposit Required (BR-02-04)
    Draft --> Confirmed : No Deposit Required or Active Package Holder
    Draft --> Waitlisted : Target Slot Full
    Pending_Deposit --> Confirmed : Deposit Verified Within TTL
    Pending_Deposit --> Expired_Unpaid : Deposit TTL Elapsed (Slot Auto-Released)
    Waitlisted --> Confirmed : Slot Freed and 1-Tap WA Confirmed
    Waitlisted --> Cancelled : Waitlist Expired or Declined
    Confirmed --> Rescheduled : Valid Reschedule Before Cutoff
    Rescheduled --> Confirmed : New Slot Locked and Confirmed
    Confirmed --> Cancelled : Cancelled by Client or Clinic
    Confirmed --> Checked_In : Client Arrived (Emit appointment.checked_in)
    Confirmed --> No_Show : Grace Period Passed Without Arrival
    Checked_In --> [*] : Handoff to 03 Service Operations
    No_Show --> [*] : Emit appointment.no_show
    Cancelled --> [*] : Trigger Waitlist Check
    Expired_Unpaid --> [*] : Slot Freed Immediately
```

---

## A.2 Katalog 10 Modul & Klasifikasi Fitur (Standarisasi 80/20)

Seluruh **10 modul** dari [`product-packaging-v1.md`](./product-packaging-v1.md) §4.2 dirinci ke dalam fitur granular bertag `Core Standard (~80%)`, `Configurable (~20%)`, atau `Out-of-Scope`:

| No. | Modul (`product-packaging-v1.md`) | ID Fitur | Fitur Spesifik | Klasifikasi (`Core / Config / Out-of-Scope`) | Parameter Konfigurasi Klien (Jika `Config`) | Masuk Demo Golden Path (`DEC-008`)? |
|---|---|---|---|---|---|---|
| 1 | **1. Service Catalog** | `BM-01` | Manajemen katalog layanan/kelas: nama, kategori, durasi inti, **`prep_buffer_minutes`** (mis. 30–45 mnt *numbing*), harga indikatif, persyaratan resource, & flag deposit | `Configurable` | `services[]` (durasi, prep buffer, resource requirements, deposit rule, pre-visit instructions) | **Ya** *(katalog Klinik Estetika KL)* |
| 2 | **2. Availability Management** | `BM-02` | Matriks jadwal ketersediaan **Multi-Resource** (`staff/doctor`, `machine/device`, `room/bed`, atau `class_capacity` 4–14 reformer), jam shift, hari libur, & *block-out time* | `Core Standard` | `resources[]`, `shift_schedules[]`, `resource_model` (`3_resource` \| `2_resource` \| `class_capacity`) | **Ya** *(Dokter + Mesin Pico + Ruang)* |
| 3 | **3. Appointment Scheduling** | `BM-03` | Mesin pencarian slot tersedia & penguncian slot **atomik** (anti *double-booking* pada seluruh resource terkait + pemisahan blok *prep buffer* vs waktu praktisi inti) | `Core Standard` | `slot_increment_minutes` (15/30 mnt), `min_advance_booking_hours`, `max_booking_horizon_days` | **Ya** |
| 4 | **3. Appointment Scheduling** | `BM-04` | **Safety Clearance Gate (`BR-02-03`):** Memblokir *self-booking* otomatis apabila `CONSENT_RECORDS.needs_human_clearance = TRUE` (hamil/cedera/kasus klinis) hingga staf menyetujui | `Core Standard` *(Wajib Aktif)* | Daftar kategori layanan yang wajib *clearance* manual | **Ya** *(indikator status)* |
| 5 | **4. Booking Management** | `BM-05` | Tampilan kalender & daftar booking (buat, lihat detail, edit resource, ubah status, catat sumber booking: `From_01_Lead / Direct_WA / Rebooking_04 / Walk_In`) | `Core Standard` | Tampilan per cabang / per praktisi / per ruangan | **Ya** *(`UI-02 Booking Calendar`)* |
| 6 | **5. Booking Confirmation** | `BM-06` | Pengiriman konfirmasi booking instan via Official Meta WhatsApp Cloud API (tanggal, jam, cabang + pin lokasi, layanan, instruksi *pre-care / grip socks*, tombol 1-klik konfirmasi/reschedule) | `Core Standard` | `confirmation_template_id`, `pre_visit_checklist_text` per kategori layanan, bahasa (EN/BM/CN) | **Ya** |
| 7 | **6. Deposit Management** | `BM-07` | Permintaan deposit (tautan payment gateway/DuitNow QR klien), pelacakan status (`Not_Required / Pending / Paid / Waived / Forfeited`), & **Auto-Release Slot jika melewati *Deposit Hold TTL*** | `Configurable` | `deposit_policy` (`none` \| `fixed_myr` \| `percentage`), `waive_for_package_holders (bool)`, `deposit_ttl_hours` (2–6 jam), `payment_link_url` | **Ya** *(status Paid/Pending + TTL)* |
| 8 | **7. Reminder Automation** | `BM-08` | Pengingat otomatis terjadwal sebelum appointment (mis. H-24 jam & H-3 jam, atau H-18 jam sebelum *cut-off* 12 jam di Pilates) via *Meta Pre-Approved Utility Template* dengan tombol respons cepat (`Confirm / Reschedule`) | `Configurable` | `reminder_offsets_hours[]`, `reminder_template_ids[]` | **Ya** *(status reminder terkirim)* |
| 9 | **8. Reschedule & Cancellation** | `BM-09` | Alur perubahan jadwal & pembatalan mematuhi **`cancellation_cutoff_hours`** (mis. 8h/12h/24h), batas maksimal reschedule (mis. 1–2x), & pencatatan alasan batal / dampak deposit | `Configurable` | `cancellation_cutoff_hours`, `max_reschedule_count`, `late_cancel_policy_text` | **Fase 2** *(ringkas di Demo)* |
| 10 | **9. Waitlist Management** | `BM-10` | Daftar tunggu per tanggal/layanan/cabang + penawaran slot otomatis saat terjadi pembatalan dengan **`waitlist_lock_hours`** (mis. tidak auto-enroll dalam 2–4 jam terakhir tanpa **1-Tap WhatsApp Confirm**) | `Configurable` | `waitlist_enabled (bool)`, `waitlist_lock_hours`, `waitlist_offer_expiry_minutes` (mis. 30–60 mnt) | **Fase 2** *(ada di Spec, opsional Demo)* |
| 11 | **10. Check-in Management** | `BM-11` | Pencatatan kedatangan 1-klik (`Checked_In` atau `No_Show` pasca *grace period*) yang menembakkan single event **`appointment.checked_in`** ke 03 Service Ops + laporan *Booking Volume, No-Show Rate, & Utilization* | `Core Standard` | `no_show_grace_minutes` (mis. 15–30 mnt) | **Ya** *(tombol 1-klik Check-in di `UI-02`)* |
| 12 | *(Mode Overlay)* | `BM-12` | Sinkronisasi dua-arah/satu-arah webhook dengan aplikasi booking existing (*Plato, Pabau, Mindbody, Momence, Vibefam*) untuk mode `WhatsApp_Overlay_Only` | `Configurable` | `booking_deployment_mode` & kredensial webhook/API platform klien | **Fase 2** *(arsitektur disiapkan Said)* |
| 13 | *(Di Luar Scope)* | `BM-EX` | Membangun *custom payment gateway* sendiri, pemrosesan *automated bank refund* tanpa persetujuan owner, penggantian paksa Vibefam/Mindbody di Pilates, atau manajemen antrean/tindakan pasca-check-in (masuk 03 Service Ops) | **`Out-of-Scope`** | — | **Tidak** |

---

## A.3 Business Rules (`BR-02-01` s.d. `BR-02-10`)

Seluruh aturan bisnis berikut wajib ditegakkan pada logika backend Said (D2) dan antarmuka operasional:

| ID Rule | Kategori | Pernyataan Aturan Bisnis (Tegas & Terukur) | Konsekuensi / Perilaku Sistem Jika Terpicu |
|---|---|---|---|
| `BR-02-01` | `Data Integrity` *(Concurrency Lock)* | Satu resource eksklusif (`doctor_id`, `machine_id`, `room_id`) **tidak boleh** dialokasikan pada dua appointment berstatus `Pending_Deposit` atau `Confirmed` yang waktunya bertumpuk (*overlapping*). Pada mode kelas (`class_capacity`), jumlah peserta terkonfirmasi tidak boleh melampaui `max_capacity`. | Backend menerapkan *atomic transaction / slot lock* saat menyimpan booking; jika terjadi *race condition* 2 permintaan bersamaan di slot terakhir, permintaan ke-2 ditolak rapi dengan opsi pilih jam lain atau masuk `Waitlisted`. |
| `BR-02-02` | `Workflow` *(Multi-Resource & Prep Buffer)* | Apabila sebuah layanan memiliki `prep_buffer_minutes > 0` (contoh: *numbing cream* 30–45 mnt sebelum Pico Laser 20 mnt), sistem wajib memblokir **Ruang Prep/Bed** pada menit `0..prep`, dan baru memblokir **Dokter LCP + Mesin Laser** pada menit `prep..(prep + core_duration)` — bukan memblokir dokter selama 45 menit *numbing*! | Menghapus keluhan antrean 30–60+ menit sekaligus memaksimalkan utilisasi jam kerja Dokter LCP tanpa *overbooking*. |
| `BR-02-03` | `Human-Boundary` *(`BR-UNI-01`)* | Kontak dengan flag `CONSENT_RECORDS.needs_human_clearance = TRUE` (mis. ibu hamil/prenatal, pasca-operasi, atau kasus klinis tereskalasi dari 01 Lead) **dilarang** menyelesaikan *self-booking* otomatis untuk layanan berisiko/kelas grup reguler. | Sistem menahan status di `Draft / Pending_Staff_Review` dan memberi notifikasi prioritas ke staf/dokter/instruktur senior untuk verifikasi *doctor's clearance* sebelum konfirmasi. |
| `BR-02-04` | `Workflow` *(Deposit Hold TTL)* | Jika layanan mensyaratkan deposit (kecuali di-waive karena pemegang paket aktif atau *override* owner), booking masuk status `Pending_Deposit` dan menahan slot maksimal selama `deposit_ttl_hours` (standar 2–6 jam, tidak melewati H-2 jam sebelum jadwal). | Apabila bukti/status bayar belum terverifikasi saat TTL berakhir, sistem otomatis mengubah status ke `Expired_Unpaid`, **melepas slot**, mengirim notifikasi sopan ke pelanggan, dan mengecek antrean `Waitlisted`. |
| `BR-02-05` | `Keuangan` *(`BR-UNI-02`)* | Deposit yang dibayarkan saat booking dicatat pada `DEPOSIT_RECORDS` sebagai **`Cash_Collected (Prepayment Deposit)`** yang akan diperhitungkan sebagai pengurang tagihan saat checkout di Package 03 — **bukan** sebagai *Earned Revenue* sebelum layanan ditunaikan. | Menjaga 100% integritas pencatatan keuangan `DEC-001` & mencegah pencatatan pendapatan ganda saat checkout. |
| `BR-02-06` | `Workflow` *(Cancellation Cut-Off & Reschedule Limit)* | Pembatalan atau reschedule mandiri diizinkan tanpa penalti hanya jika dilakukan sebelum `cancellation_cutoff_hours` (mis. 8h / 12h / 24h sebelum jadwal) dan belum melebihi `max_reschedule_count` (standar maks. 2x). | Perubahan di dalam jendela *cut-off* otomatis menandai `late_cancellation = TRUE`, menahan status deposit sesuai kebijakan klien (`Forfeited` atau `Pending_Owner_Review`), dan eskalasi ke staf jika pelanggan meminta pengecualian (*refund discretion* selalu di manusia!). |
| `BR-02-07` | `Workflow` *(Waitlist Cut-Off Lock)* | Saat slot kembali tersedia, penawaran diberikan berurutan (*FIFO*) kepada `Waitlisted` via WhatsApp dengan batas waktu konfirmasi `waitlist_offer_expiry_minutes` (mis. 30–60 mnt). Jika jadwal tinggal `< waitlist_lock_hours` (mis. 2–4 jam), sistem **dilarang** melakukan *auto-enroll* paksa tanpa klik konfirmasi eksplisit pelanggan! | Menghindari *auto-enroll* tengah malam yang memicu komplain denda (keluhan nyata komunitas Pilates Malaysia) sekaligus memastikan slot batal terisi cepat oleh peserta yang benar-benar siap datang. |
| `BR-02-08` | `Platform Policy` & `PDPA 2024` | Seluruh reminder otomatis di luar jendela 24 jam WA wajib memakai **Meta Pre-Approved Utility Template** (bukan teks bebas). Isi pesan reminder **dilarang** mencantumkan diagnosis medis sensitif atau nama prosedur klinis memalukan pada pratinjau notifikasi — gunakan label netral disetujui (mis. *"Jadwal kunjungan Anda di [Nama Klinik]"*). | Menjaga kepatuhan Meta WhatsApp Business API & melindungi privasi *Sensitive Personal Data* pasien di bawah PDPA Amendment Act 2024. |
| `BR-02-09` | `Architecture` *(Check-in Seam `DEC-006`)* | Transisi ke `Checked_In` hanya boleh dilakukan dari status `Confirmed` (atau *override* staf pada `No_Show` jika pelanggan datang terlambat) dan **wajib** menembakkan tepat 1 event idempoten `appointment.checked_in`. | Mencegah terciptanya dua antrean `Service_Visit` ganda di Package 03 akibat staf mengklik tombol Check-in dua kali. |
| `BR-02-10` | `Workflow` *(Non-Rip-and-Replace Mode Overlay)* | Apabila klien beroperasi pada mode `WhatsApp_Overlay_Only` (mis. memakai *Vibefam/Momence/Mindbody*), sumber kebenaran jadwal (*Source of Truth*) tetap berada di aplikasi existing klien; Package 02 hanya membaca/menulis lewat webhook/API resmi dan melapis komunikasi WhatsApp. | Mencegah konflik dua kalender terpisah yang tidak sinkron (*split-brain calendar*). |

---

## A.4 Functional Requirements (`FR-02-01` s.d. `FR-02-15` — Format 5-Elemen Siap Coding Said D2)

| FR-ID | Modul | Aktor & Trigger | Perilaku Sistem & Rule Terkait | Expected Output / State Change | Acceptance Criteria (Pass/Fail) & Edge Case |
|---|---|---|---|---|---|
| `FR-02-01` | Service Catalog | **Owner / Admin** membuat atau memperbarui item layanan di katalog (`SERVICES`). | Validasi durasi inti > 0, `prep_buffer_minutes >= 0`, pemetaan resource wajib (`doctor/therapist/machine/room`), kebijakan deposit, dan instruksi *pre-visit*. | Record `SERVICES` tersimpan dan langsung berlaku untuk booking baru (tanpa mengubah booking lama yang sudah terkonfirmasi). | **PASS:** Layanan baru langsung memunculkan slot sesuai aturan resource-nya. **EDGE CASE:** Layanan dinonaktifkan (*archived*) saat masih ada booking masa depan → booking existing tetap utuh, tetapi layanan hilang dari pilihan booking baru. |
| `FR-02-02` | Availability Management | **Admin / Manager** mengatur jam shift staf/dokter, jam operasional cabang, jadwal *maintenance* mesin laser, atau cuti (*block-out*). | Perbarui `AVAILABILITY_RULES`; cek apakah ada appointment `Confirmed` yang terdampak oleh *block-out* mendadak. | Ketersediaan slot real-time terbarui; jika ada bentrok dengan booking existing, tampilkan daftar `Affected Appointments` untuk reschedule massal. | **PASS:** Jam cuti dokter/maintenance mesin langsung hilang dari daftar slot tersedia. **EDGE CASE:** Dokter mendadak sakit di hari-H → sistem menandai seluruh booking dokter tersebut `Needs_Reschedule` dan memudahkan staf memindahkan ke dokter LCP lain atau mengirim pesan reschedule. |
| `FR-02-03` | Appointment Scheduling | **Prospek / Staf** (atau payload `lead.converted` dari 01 Lead / link rebooking 04 Lifecycle) meminta daftar slot tersedia untuk `(branch, service_id, date_range)`. | Kalkulasi irisan ketersediaan seluruh resource yang dibutuhkan layanan dengan memperhitungkan `prep_buffer_minutes` (`BR-02-02`), kapasitas kelas, dan `min_advance_booking_hours`. | Mengembalikan daftar slot waktu valid (`available_slots[]`) dalam <1 detik. | **PASS:** Slot yang muncul 100% bebas konflik pada dokter, mesin, DAN ruangan secara bersamaan. **EDGE CASE:** Tidak ada slot tersedia pada tanggal diminta → kembalikan 3 saran slot terdekat + opsi gabung `Waitlist`. |
| `FR-02-04` | Appointment Scheduling *(Safety & Lock)* | **Prospek / Staf** mengonfirmasi pemilihan slot tertentu. | Cek `BR-02-03` (`needs_human_clearance`), lalu jalankan penguncian atomik (`BR-02-01`) atas seluruh resource terkait; tentukan status awal (`Pending_Deposit` jika wajib deposit & bukan *waived*, atau langsung `Confirmed`). | Record `APPOINTMENTS` tercipta dengan `resource_allocation_json` terkunci; jika berasal dari 01 Lead, tautkan `lead_id`. | **PASS:** 0 *double-booking* saat diuji 2 request bersamaan pada slot yang sama. **EDGE CASE:** Kontak punya `needs_human_clearance = TRUE` → booking ditahan di `Draft` + alert staf (`BR-02-03`). |
| `FR-02-05` | Deposit Management | **Sistem** ketika booking masuk status `Pending_Deposit`. | Buat record `DEPOSIT_RECORDS (status=Pending)`, hitung `expires_at = now() + deposit_ttl_hours` (`BR-02-04`), kirim tautan pembayaran/DuitNow QR + batas waktu bayar via WA. | Pelanggan menerima instruksi deposit jelas; timer TTL aktif. | **PASS:** Nominal & batas waktu bayar tampil konsisten. **EDGE CASE:** Pelanggan sudah memiliki saldo paket aktif dan `waive_for_package_holders = TRUE` → lewati `Pending_Deposit`, langsung `Confirmed`. |
| `FR-02-06` | Deposit Management *(Verify & TTL)* | **Payment Webhook** diterima ATAU **Staf** mengklik `Verify Manual Transfer (DuitNow QR)` ATAU **Scheduler** mendeteksi `now() > expires_at`. | Jika terbayar sebelum TTL: set `DEPOSIT_RECORDS.status = Paid` (`BR-02-05`), ubah `APPOINTMENTS.status = Confirmed`, picu `FR-02-07`. Jika melewati TTL: set `Expired_Unpaid`, lepas kunci resource (`BR-02-04`), picu cek waitlist (`FR-02-11`). | Status deposit & appointment terbarui akurat; slot tak terbayar bebas kembali. | **PASS:** Slot otomatis terbuka kembali tepat setelah TTL habis. **EDGE CASE:** Pelanggan mentransfer DuitNow 15 menit *setelah* TTL habis dan slot sudah terambil orang lain → sistem menandai `Late_Payment_Conflict` + eskalasi ke staf untuk penjadwalan ulang / pengembalian manual (tidak pernah *overwrite* slot orang lain!). |
| `FR-02-07` | Booking Confirmation | **Sistem** segera setelah `APPOINTMENTS.status` berubah ke `Confirmed` (atau pasca `Rescheduled`). | Kirim pesan konfirmasi instan via Official WA Cloud API berisi tanggal, jam, cabang, pin lokasi, instruksi *pre-visit* (mis. *stop retinol / bawa grip socks*), tanpa detail klinis sensitif (`BR-02-08`). | Konfirmasi terkirim & tercatat di `INTERACTION_LOGS`; `confirmation_sent_at` terisi. | **PASS:** Pelanggan menerima konfirmasi <30 detik pasca `Confirmed`. **EDGE CASE:** Nomor WA gagal terima (*invalid/unreachable*) → tandai `Delivery_Failed` di UI `UI-02` agar front-desk menghubungi via telepon. |
| `FR-02-08` | Reminder Automation | **Scheduler Sistem** mengecek appointment `Confirmed` pada setiap titik `reminder_offsets_hours` (mis. H-24 jam & H-3 jam). | Kirim *Meta Pre-Approved Utility Template* (`BR-02-08`) berisi detail jadwal, tombol cepat (`Confirm Hadir` / `Minta Reschedule`), dan pengingat persiapan. | Log reminder tersimpan; jika pelanggan klik `Confirm Hadir`, tampilkan badge `Client Confirmed` hijau di kalender `UI-02`. | **PASS:** 100% appointment `Confirmed` mendapat reminder tepat jadwal; 0 reminder dikirim ke booking yang sudah `Cancelled/Rescheduled`. **EDGE CASE:** Booking dibuat mendadak 2 jam sebelum mulai → lewati reminder H-24, cukup kirim konfirmasi instan. |
| `FR-02-09` | Reschedule & Cancellation | **Pelanggan** (via tombol WA/link) atau **Staf** meminta reschedule atau pembatalan. | Cek `cancellation_cutoff_hours` & `max_reschedule_count` (`BR-02-06`). Jika valid untuk reschedule: cek slot baru (`FR-02-03`), tukar kunci resource secara atomik, kirim konfirmasi baru. Jika batal: lepas resource, catat `cancel_reason` & status deposit, picu `FR-02-11` (waitlist). | Status `APPOINTMENTS` terbarui; slot lama langsung terbuka kembali. | **PASS:** Slot lama tersedia kembali <5 detik pasca batal/reschedule. **EDGE CASE:** Pelanggan batal `< 12 jam` (*late cancel*) → tandai `late_cancellation = TRUE`, deposit berstatus `Forfeited / Pending_Owner_Review`, dan kirim ringkasan sopan sesuai kebijakan tertulis klien. |
| `FR-02-10` | Waitlist Management *(Join)* | **Prospek / Pelanggan / Staf** mendaftar ke daftar tunggu saat slot target penuh. | Simpan record `WAITLIST_ENTRIES (status=Waiting, priority_timestamp)` terkait `(contact_id, branch, service_id, preferred_date/time_window)`. | Pelanggan masuk antrean FIFO dan menerima konfirmasi telah terdaftar di waitlist. | **PASS:** 1 kontak tidak bisa mendaftar ganda di slot/tanggal waitlist yang persis sama. |
| `FR-02-11` | Waitlist Management *(Promote)* | **Sistem** ketika sebuah appointment berstatus `Cancelled` atau `Expired_Unpaid` melepas slot. | Cari entri `WAITLIST_ENTRIES` yang cocok; cek `BR-02-07` (*lock hours*): kirim penawaran slot 1-klik via WA ke urutan #1 dengan `offer_expires_at = now() + waitlist_offer_expiry_minutes`. Jika klik `Ya, Ambil Slot` → jalankan `FR-02-04`; jika ditolak/habis waktu → tawarkan ke urutan #2. | Slot kosong terisi otomatis tanpa *auto-enroll* paksa di luar kesadaran pelanggan. | **PASS:** Pelanggan waitlist #1 menerima tawaran <1 menit setelah pembatalan. **EDGE CASE:** Slot batal 1 jam sebelum mulai (`< waitlist_lock_hours`) → hanya kirim penawaran *opt-in* cepat ("Slot mendadak kosong, klik jika sempat hadir") dan **jangan** otomatis mengunci/mendenda siapa pun. |
| `FR-02-12` | Check-in Management *(Check-In)* | **Staf Front-Desk** mengklik tombol `Check-In` pada `UI-02` saat pelanggan tiba (atau pelanggan scan *QR Arrival Check-in*). | Validasi status = `Confirmed` (atau *staff override*); ubah status ke `Checked_In`; catat `checked_in_at`; tembak **single event idempoten `appointment.checked_in`** (`BR-02-09`, `DEC-006`). | `APPOINTMENTS.status = Checked_In`; jika klien punya Package 03, record `Service_Visit (Waiting)` otomatis tercipta di `UI-03`. | **PASS:** Event `appointment.checked_in` terkirim tepat 1x (idempotency key `appointment_id`). **EDGE CASE:** Staf salah klik Check-in → sediakan aksi `Undo Check-in` (dengan izin *Manager/Owner*) selama `Service_Visit` di 03 belum masuk `In Progress`. |
| `FR-02-13` | Check-in Management *(No-Show)* | **Staf** menandai `No-Show` ATAU **Sistem** memberi peringatan saat `now() > scheduled_at + no_show_grace_minutes` tanpa check-in. | Ubah status menjadi `No_Show`; perbarui status deposit (`Forfeited` jika berlaku); tembak event `appointment.no_show` (untuk laporan & opsional pesan follow-up sopan penjadwalan ulang). | `APPOINTMENTS.status = No_Show`; *No-Show Rate* terbarui; catatan deposit tersimpan. | **PASS:** Pelanggan tidak pernah ditandai `No_Show` sebelum melewati `no_show_grace_minutes`. **EDGE CASE:** Pelanggan datang terlambat 25 menit setelah ditandai `No_Show` dan dokter masih bersedia menerima → staf bisa mengubah status kembali ke `Checked_In` dengan log audit. |
| `FR-02-14` | Booking Management *(Overlay Sync)* | **Webhook Aplikasi Existing** (*Mindbody / Momence / Plato / Pabau / Vibefam*) mengirim event booking dibuat/batal/hadir pada mode `WhatsApp_Overlay_Only`. | Petakan payload eksternal ke `CONTACTS` (dedup E.164) dan mirror `APPOINTMENTS` (`external_booking_id`), lalu jalankan modul Reminder/Confirmation/Waitlist WhatsApp (`BR-02-10`). | Komunikasi WA berjalan mulus di atas jadwal existing klien tanpa input ganda staf. | **PASS:** Perubahan jadwal di aplikasi existing otomatis menyinkronkan/membatalkan jadwal reminder WA terkait. |
| `FR-02-15` | Booking Management *(Reporting)* | **Owner / Manager** membuka ringkasan performa Booking di `UI-05`. | Hitung `Total Bookings`, `Booking Conversion Rate`, `No-Show Rate (%)`, `Late-Cancellation Rate (%)`, `Waitlist Fill Rate (%)`, & `Resource Utilization (%)` per periode & cabang. | Metrik tampil akurat sesuai filter RBAC. | **PASS:** `Checked_In + No_Show + Cancelled + Upcoming` = 100% total booking terkonfirmasi. |

---

## A.5 Data Entities, Inbound/Outbound Event Contracts & Cross-Package Capabilities

### 1. Entitas Data Utama (Selaras `erDiagram` Layer 2)
- **`SERVICES` (Owner: Package 02):** `service_id (PK)`, `branch_id`, `name`, `category`, `core_duration_minutes`, `prep_buffer_minutes`, `indicative_price_myr`, `required_resource_types_json` (mis. `["doctor_lcp", "pico_laser", "room"]`), `requires_deposit (bool)`, `deposit_amount_myr`, `pre_visit_instructions`, `is_active (bool)`.
- **`RESOURCES` (Owner: Package 02):** `resource_id (PK)`, `branch_id`, `resource_type (staff/doctor/therapist/machine/room/class_slot)`, `name`, `max_capacity (default 1; 4–14 untuk kelas)`, `is_active (bool)`.
- **`AVAILABILITY_RULES` (Owner: Package 02):** `rule_id (PK)`, `resource_id (FK)`, `day_of_week / specific_date`, `start_time`, `end_time`, `rule_type (available/blocked_leave/maintenance)`.
- **`APPOINTMENTS` (Owner: Package 02):** `appointment_id (PK)`, `external_booking_id (nullable — mode Overlay)`, `contact_id (FK → CONTACTS)`, `lead_id (FK nullable → LEADS)`, `service_id (FK)`, `branch_id`, `scheduled_start_at`, `prep_start_at`, `scheduled_end_at`, `resource_allocation_json`, `deposit_status`, `status`, `client_confirmed_via_wa (bool)`, `reschedule_count`, `late_cancellation (bool)`, `cancel_reason`, `checked_in_at`, `created_at`.
- **`DEPOSIT_RECORDS` (Owner: Package 02):** `deposit_id (PK)`, `appointment_id (FK)`, `amount_myr`, `payment_method`, `status (Pending/Paid/Waived/Forfeited/Refunded_Manual)`, `expires_at`, `verified_by`, `verified_at`.
- **`WAITLIST_ENTRIES` (Owner: Package 02):** `waitlist_id (PK)`, `contact_id (FK)`, `service_id (FK)`, `branch_id`, `preferred_date`, `preferred_time_window`, `status (Waiting/Offered/Booked/Expired/Cancelled)`, `offer_expires_at`, `created_at`.

### 2. Kontrak Event Keluar (*Outbound Single Event `appointment.checked_in`* → Package 03 Service Ops — `DEC-006`)
```json
{
  "event": "appointment.checked_in",
  "idempotency_key": "chk_apt_01J9XYZ...",
  "timestamp": "2026-12-18T10:02:00+08:00",
  "payload": {
    "appointment_id": "apt_01J9XYZ...",
    "contact_id": "cnt_01J...",
    "whatsapp_e164": "+60123456789",
    "full_name": "Sarah Lim",
    "branch_id": "KL_Bangsar",
    "service_id": "srv_pico_laser",
    "service_name": "Pico Laser Pigmentation",
    "prep_buffer_minutes": 30,
    "resource_allocation": {
      "doctor_id": "res_dr_ong",
      "machine_id": "res_pico_01",
      "room_id": "res_laser_room_a"
    },
    "deposit_paid_myr": 100.00,
    "has_active_package": true,
    "checked_in_by": "staff_frontdesk_01"
  }
}
```

### 3. Cross-Package Capabilities (Layer 2) & Integrasi Klien
- **Layer 2 yang Digunakan:** `[x] Unified Contact DB` | `[x] Messaging & Comms (Meta WA Cloud API)` | `[x] Workflow Automation` | `[ ] AI Assistant (opsional untuk tanya slot natural)` | `[x] Integration Layer` | `[x] Reporting & Analytics` | `[x] Access & Role Management`.
- **Titik Integrasi Existing:** Menerima `lead.converted` dari Package 01; menembakkan `appointment.checked_in` ke Package 03 & `appointment.no_show` ke Package 04/Reporting; sinkronisasi opsional via webhook/API dengan **Plato Medical, Pabau, Mindbody, Momence, Zenoti, & Vibefam** pada mode `WhatsApp_Overlay_Only`.

---

## A.6 Prerequisites, Dependencies, Deliverables, Exclusions & Customization Guardrails

- **Deliverables Standar ke Klien (Go-Live):**
  1. Katalog layanan (`SERVICES`) & matriks ketersediaan Multi-Resource (`RESOURCES` + *prep buffer*) terkonfigurasi.
  2. Alur penjadwalan anti *double-booking* & kalender operasional (`UI-02`) aktif.
  3. Konfirmasi booking otomatis + manajemen permintaan & status deposit (*Hold TTL*) aktif via Official WA Cloud API.
  4. Alur pengingat otomatis (*Meta Utility Templates*), aturan *reschedule/cancel*, *waitlist* 1-klik (jika diaktifkan), & tombol 1-klik *Check-in / No-Show*.
  5. Dashboard performa booking (*Volume, No-Show Rate, Utilization*) + Dual Training + 14-Day Hypercare.
- **Client Prerequisites (Syarat Wajib Gate 2):**
  - Daftar final layanan, durasi inti, durasi *prep/numbing*, harga dasar, dan pemetaan resource (staf/dokter/mesin/ruangan).
  - Jadwal shift staf/praktisi & jam operasional cabang.
  - Kebijakan tertulis mengenai **deposit, *cancellation cut-off*, & *late-cancel*** yang disetujui Owner + tautan payment gateway / QR DuitNow milik klien.
  - Akses akun Meta WhatsApp Cloud API (*Pass-Through*) & kredensial API/webhook booking app existing (khusus mode `WhatsApp_Overlay_Only`).
- **Dependencies:** Layer 2 (*Unified Contact DB, Official Meta WA Cloud API, Workflow Engine, RBAC*); menerima `lead.converted` dari Package 01 (bila ada) dan meneruskan `appointment.checked_in` ke Package 03 (bila ada).
- **Explicit Exclusions (TIDAK Termasuk — Salin Langsung ke SOW):**
  - Pembangunan *custom payment gateway* baru atau pemrosesan *auto-refund* uang ke rekening/kartu pelanggan tanpa otorisasi manual owner.
  - Penggantian paksa software booking kelas khusus yang sudah mapan di studio Pilates (*Vibefam / Momence / Mindbody*).
  - Pengelolaan proses setelah pelanggan *check-in* (intake klinis/waiver, antrean ruang tindakan, checkout kasir, pemotongan saldo paket, & e-Invoice — masuk **Package 03 Service Operations** atau POS existing).
  - Integrasi *scraping UI* rapuh ke software booking tertutup tanpa API/webhook resmi.
- **Customization Boundary (Batas Maksimal Konfigurasi Standar):**
  - Maksimal **1 outlet/cabang** pada paket dasar (cabang tambahan = *add-on*), maksimal **30–50 item katalog layanan** awal (selebihnya diisi mandiri oleh klien lewat template CSV/UI), maksimal **2–3 titik pengingat** per booking, dan maksimal **2 putaran revisi minor** saat UAT.

---

## A.7 Client Config Sheet (20% Lintas 3 Subsektor Tier A) & Cakupan Demo Golden Path (`DEC-008`)

### 1. Client Config Sheet — Bukti 1 Core System Melayani 3 Subsektor Tanpa Fork Kode

| Parameter Konfigurasi (`20%`) | Contoh Konfigurasi: **Aesthetic Clinic (MY)** | Contoh Konfigurasi: **Med Spa / Skin Center (MY)** | Contoh Konfigurasi: **Boutique Pilates Studio (MY)** |
|---|---|---|---|
| `booking_deployment_mode` | `Native_Booking` *(atau Overlay Plato/Pabau)* | `Native_Booking` *(atau Overlay Fresha/Aoikumo)* | **`WhatsApp_Overlay_Only`** *(di atas Vibefam / Momence / Mindbody)* |
| `resource_model` | **3-Resource:** `doctor_lcp + laser_machine + treatment_room` | **2-Resource:** `senior_therapist + facial_room (+ optional machine)` | **Class Capacity (Mirror):** `instructor + 4–14 reformers` *(+ Private 1-on-1)* |
| `prep_buffer_minutes` | **30–45 menit** (*numbing cream* oleh perawat sebelum dokter masuk) | **0–15 menit** (skin analysis / persiapan ruang) | **0–10 menit** (ganti kaus kaki/setup alat antar-kelas) |
| `deposit_policy` & `deposit_ttl_hours` | RM100–RM200 untuk slot Dokter/Laser; *waived* untuk pemegang paket aktif; TTL 4 jam | RM50–RM100 wajib untuk *First-Trial* & slot akhir pekan; TTL 3 jam | Dikelola via *credit deduction* di app studio; deposit hanya untuk *Private/Corporate Buyout* |
| `cancellation_cutoff_hours` | 24 jam sebelum jadwal | 12–24 jam sebelum jadwal | **8–24 jam** (sinkron dengan aturan *credit forfeiture* studio!) |
| `reminder_offsets_hours[]` & `pre_visit_checklist_text` | H-24 & H-3 (*"Hentikan retinol 3 hari sebelumnya; datang tanpa makeup tebal"*) | H-24 & H-3 (*"Tiba 10 menit lebih awal untuk skin check"*) | **H-18** *(sebelum cut-off 12 jam!)* & H-2 (*"Wajib bawa grip socks & datang 10 mnt lebih awal"*) |
| `waitlist_lock_hours` | 3 jam sebelum slot | 2 jam sebelum slot | **2–4 jam** + wajib **1-Tap WhatsApp Confirm** (`BR-02-07`) |

### 2. Pemetaan Cakupan **Demo 40 Hari (`DEC-008`: Independent LCP Aesthetic Clinic KL)**
*Input langsung untuk `unified-demo-prd.md` Tahap 3 (Screen `UI-02 Booking & Capacity Calendar` + ringkasan di `UI-05`):*

| Cakupan | FR-ID yang Masuk | Perilaku di Demo 40 Hari (*Golden Path — "Sarah Lim"*) |
|---|---|---|
| **IN-SCOPE DEMO (Wajib Berjalan di Backend Said + GUI D3)** | `FR-02-01`, `FR-02-03`, `FR-02-04`, `FR-02-05/06` *(status deposit Paid/Pending)*, `FR-02-07`, `FR-02-08` *(tampil badge reminder)*, `FR-02-12` *(1-klik Check-in → `UI-03`)*, `FR-02-15` | (1) Menerima `lead.converted` *Sarah Lim* dari `UI-01` → pilih layanan *Pico Laser* yang otomatis menampilkan **30m Numbing Prep + 20m Doctor LCP + Pico Machine #1 + Room A** tanpa bentrok; (2) Konfirmasi slot + status Deposit `Paid` + badge konfirmasi & reminder WA tampil di `UI-02`; (3) Staf klik **1-Tap `Check-In`** → menembakkan `appointment.checked_in` yang seketika memunculkan *Sarah Lim* di papan antrean `UI-03 Service Operations`! |
| **DEFERRED KE FULL PRODUCTION (Ada di Spec, Tidak Perlu Live di Demo 40 Hari)** | `FR-02-02` *(bulk sick-leave reschedule)*, `FR-02-09` *(self-reschedule limit penuh)*, `FR-02-10/11` *(live waitlist FIFO multi-antrean)*, `FR-02-13` *(auto no-show scheduler)*, `FR-02-14` *(live webhook Mindbody/Plato)* | Disiapkan di skema DB Said sejak awal agar siap untuk Pilot #1, namun tidak menambah kompleksitas layar GUI Demo 40 Hari. |

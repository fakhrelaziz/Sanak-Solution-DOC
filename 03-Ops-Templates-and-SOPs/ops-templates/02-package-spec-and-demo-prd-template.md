# Template 02: Package Specification & Unified Demo PRD Template
## Tahap 2 & Tahap 3 Rencana Kerja 40 Hari Full-Time (4 Package Specs + Tech Doc Said → 1 Unified Demo PRD)

**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [product-business-ops-plan.md](../../00-Strategy-and-Governance/product-business-ops-plan.md) (Bagian 4, 5, 7, & 16) | [product-packaging-v1.md](../../02-Product-Specs-and-PRD/product-packaging-v1.md)

> **Cara Pakai Cepat:**
> - **Bagian A:** Salin (*duplicate*) menjadi **4 dokumen spesifikasi terpisah**:
>   1. `01-lead-management-spec.md`
>   2. `02-booking-management-spec.md`
>   3. `03-service-operations-spec.md`
>   4. `04-customer-lifecycle-spec.md`
>   Serahkan tiap dokumen secara bertahap (*staggered handoff*) ke **Said (D2)** agar Said dapat segera menyusun **1 Dokumen Teknis** tanpa menunggu seluruh 4 dokumen selesai 100%.
> - **Bagian B:** Setelah 4 Package Specs + 1 Dokumen Teknis Said siap, gunakan Bagian B untuk menyusun **1 Unified Demo PRD** (berfokus pada *Thin Vertical Slice / End-to-End Golden Path*) sebagai kontrak kerja paralel antara **Backend Said (D2)** dan **Demo GUI + Video Demo (D3)**.

---

## BAGIAN A — Template Dokumen Spesifikasi Package (Salin 4x)

### A.1 Package Header & Scope Boundary
- **Kode & Nama Package:** `[01 Lead Management / 02 Booking Management / 03 Service Operations / 04 Customer Lifecycle]`
- **Versi & Status:** `Spec v1.1 — Draft untuk Technical Review (Said D2) & Market Validation`
- **Tujuan & Business Outcome Utama:** `[Salin & pertajam dari product-packaging-v1.md]`
- **Ruang Lingkup Proses (Entry → Exit Trigger):**
  - *Entry Trigger (Mulai):* `[Contoh: Inquiry pertama masuk dari channel terhubung]`
  - *Exit Trigger (Selesai):* `[Contoh: Lead berstatus Won/Converted dan diteruskan ke 02 Booking, atau berstatus Lost]`
- **Resolusi 4 Cross-Package Seams (Keputusan Baku Terkunci — `GAP-05`):**
  - *Check-in Seam:* `Appointment.status` (`Scheduled → Confirmed → Checked-In | No-Show`) dimiliki **02 Booking** dan menembakkan single event `appointment.checked_in` yang dikonsumsi **03 Service Ops** untuk memicu `Service_Visit (Waiting)` (jika 03 dibeli standalone, 03 menyediakan tombol `Walk-in / Manual Check-in` ringan).
  - *Identity Seam:* 1 tabel `Contacts` terpusat di Layer 2 (`contact_id` + unique key nomor WA E.164 `+60...` / `+65...`) dengan atribut `lifecycle_stage` (`New Lead → Qualified → Consultation → Booked → Active Customer → Repeat → Dormant`); 01 dan 04 berupa view/relasi di atas `contact_id` yang sama.
  - *Package Entitlement Seam:* **04 Lifecycle** pemilik *Entitlement Ledger* (`Package_Accounts`); **03 Service Ops** mengeksekusi event pemotongan atomik `Redemption_Transactions (-1 sesi)` tanpa menggandakan `Cash_Collected` (jika 03 standalone, tulis ke saldo minimal / sync POS existing).
  - *Consultation Seam:* Konsultasi pra-pembelian ringan (1 slot sales, tanpa deposit/mesin/multi-ruangan) masuk **01 Lead (`Consultation Management`)**; layanan utama berbayar, multi-resource (dokter + alat + ruangan), deposit wajib, atau waitlist masuk **02 Booking (`Appointment Scheduling`)**.

---

### A.2 Katalog Modul & Klasifikasi Fitur (Standarisasi 80/20)
*Tandai setiap fitur secara tegas: `Core Standard` (identik semua klien), `Configurable` (diatur lewat parameter/Config Sheet tanpa ubah kode inti), atau `Out-of-Scope`.*

| No. | Modul (`product-packaging-v1.md`) | Fitur Spesifik | Klasifikasi (`Core / Config / Out-of-Scope`) | Parameter yang Bisa Dikonfigurasi per Klien (Jika `Config`) | Masuk Demo Golden Path? (`Ya / Fase 2`) |
|---|---|---|---|---|---|
| 1 | `[Nama Modul 1]` | `[Fitur 1.1]` | `Core Standard` | `—` | `Ya` |
| 2 | `[Nama Modul 1]` | `[Fitur 1.2]` | `Configurable` | `[Contoh: Bahasa EN/BM/CN, batas waktu follow-up]` | `Ya` |
| 3 | `[Nama Modul 2]` | `[Fitur 2.1]` | `[...]` | `[...]` | `[...]` |

---

### A.3 Business Rules (Aturan Bisnis Wajib yang Harus Diikuti Sistem)
*Aturan bisnis adalah "hukum" operasional yang tidak boleh dilanggar kode backend maupun UI.*

| ID Rule | Kategori (`Workflow / Keuangan / Human-Boundary / Kepatuhan`) | Pernyataan Aturan Bisnis (Tegas & Terukur) | Konsekuensi Jika Kondisi Terjadi |
|---|---|---|---|
| `BR-XX-01` | `Human-Boundary` | `[Contoh: AI/otomatisasi DILARANG memberi diagnosis klinis, rekomendasi obat, atau mengubah instruksi medis.]` | `[Sistem otomatis eskalasi chat ke staf/dokter + beri tag "Needs Human Review".]` |
| `BR-XX-02` | `Keuangan` | `[Contoh: Pemakaian 1 sesi dari paket prabayar dicatat sebagai Service Redemption (-1 saldo), BUKAN pemasukan Cash Collected baru.]` | `[Laporan Cash Collected tetap tidak berubah; saldo paket berkurang 1; event terlog dengan timestamp & staf.]` |
| `BR-XX-03` | `Kepatuhan (PDPA)` | `[Contoh: Pesan promosi/reaktivasi hanya dikirim ke kontak dengan status marketing_opt_in = TRUE.]` | `[Kontak dengan opt-out otomatis dilewati oleh workflow campaign.]` |
| `BR-XX-04` | `Workflow` | `[Isi aturan spesifik package ini...]` | `[...]` |

---

### A.4 Functional Requirements (Format 5-Elemen Siap Pakai oleh Said D2)
*Setiap requirement wajib jelas aktornya, pemicunya, perilaku sistem, perubahan datanya, dan syarat lulus ujinya.*

| FR-ID | Modul | Aktor & Trigger | Perilaku Sistem & Rule Terkait (`BR-xx`) | Expected Output / State Change | Acceptance Criteria (Pass/Fail) & Edge Case |
|---|---|---|---|---|---|
| `FR-XX-01` | `[Modul]` | `[Aktor melakukan aksi / sistem menerima webhook]` | `[Sistem memvalidasi X, menjalankan logika Y sesuai BR-XX-01]` | `[Record baru tercipta / status berubah menjadi Z / notifikasi terkirim]` | `[PASS jika ...; EDGE CASE: jika nomor duplikat, gabungkan ke contact_id existing tanpa buat duplikat]` |
| `FR-XX-02` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |
| `FR-XX-03` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |

---

### A.5 Data Entities, Integration Touchpoints & Cross-Package Capabilities
- **Entitas Data Utama (Dibaca / Ditulis):** `[Contoh: Contact, Lead_Record, Interaction_Log, Appointment, Service_Visit, Package_Ledger, Transaction_Record]`
- **Field Wajib Minimum:** `[Daftar field kunci + tipe data ringkas]`
- **Cross-Package Capabilities (Layer 2) yang Digunakan:** `[ ] Unified Contact DB` | `[ ] Messaging` | `[ ] Workflow Automation` | `[ ] AI Assistant` | `[ ] Integration Layer` | `[ ] Reporting` | `[ ] Access & Role`
- **Titik Integrasi Sistem Existing Klien (Non Rip-and-Replace):** `[Jenis sistem existing + data yang disinkronkan + fallback jika tanpa API]`

---

### A.6 Prerequisites, Dependencies, Deliverables, Exclusions & Customization Guardrails
- **Deliverables Standar ke Klien:** `[Daftar output konkret yang diterima klien saat Go-Live]`
- **Client Prerequisites (Syarat Wajib Klien di Gate 2):** `[Akses akun, katalog layanan, SOP/materi disetujui owner, PIC]`
- **Dependencies:** `[Ketergantungan ke Layer 2 atau package lain]`
- **Explicit Exclusions (TIDAK Termasuk dalam Package):** `[Daftar eksplisit fitur/jasa di luar scope untuk mencegah scope creep]`
- **Customization Boundary (Batas Maksimal Konfigurasi):** `[Contoh: Maks. 3 channel capture, maks. 1 alur utama + 2 variasi, integrasi custom tanpa API = Paid CR / Out-of-Scope]`

---

## BAGIAN B — Template Unified Demo PRD (Penggabungan 4 Package Specs + 1 Tech Doc Said)

### B.1 Demo Objective, Persona & Scope Guardrail (*Thin Vertical Slice*)
- **Dokumen Input:** `01-lead-spec.md`, `02-booking-spec.md`, `03-service-ops-spec.md`, `04-lifecycle-spec.md`, + `1 Dokumen Teknis (Said D2)`.
- **Tujuan Komersial Demo:** Membuktikan secara visual dari sudut pandang pengguna (Owner & Front-Desk) bagaimana keempat package berjalan sebagai 1 **Revenue Infrastructure** end-to-end untuk dipakai Domain 1 dalam *outreach* & *closing Pilot Client #1*.
- **Persona Bisnis Fiktif Demo (Malaysia — Tier A):**
  - *Nama Bisnis Demo:* `[Contoh: Lumière Aesthetic Clinic — Kuala Lumpur (Fiktif)]`
  - *Pelanggan Fiktif dalam Storyline:* `[Contoh: Sarah Lim — bertanya treatment Facial/Laser lewat IG/WA, membeli paket 5 sesi, datang sesi ke-1]`
- **Batas Ketat Demo (*In-Scope Golden Path* vs *Deferred Post-Pilot*):**
  - **IN-SCOPE DEMO (Wajib Berjalan Mulus di Backend Said + GUI D3):**
    1. `[01 Lead]:` Simulasi inquiry masuk → auto-capture & kualifikasi → pipeline view → follow-up otomatis → konversi ke booking.
    2. `[02 Booking]:` Cek ketersediaan slot & resource → konfirmasi booking + status deposit + reminder otomatis → mark *Check-in*.
    3. `[03 Service Ops]:` Check-in memicu intake & antrean → update status (`Waiting → In Progress → Completed`) → checkout & **Package Redemption (-1 sesi)** tercatat bersih (*Cash Collected ≠ Redemption*).
    4. `[04 Lifecycle]:` Trigger aftercare & permintaan review otomatis → saldo paket tersisa & jadwal rebooking muncul → tampilan ringkas **Revenue & Conversion Dashboard**.
  - **DEFERRED (Ada di Package Spec, TIDAK Dibangun di Demo 40 Hari):** `[Contoh: Multi-branch routing kompleks, integrasi live ke 5 POS berbeda, manajemen refund akuntansi kompleks, program referral multi-tier, produksi live WhatsApp Meta approval penuh (cukup simulasi channel/sandbox jika approval belum diperlukan untuk video demo)].`

---

### B.2 End-to-End Demo Storyline (*Golden Path Flow*)

| Langkah | Package | Perspektif Aktor di GUI | Aksi di GUI (D3) | Proses Backend/Logic (Said D2) | Nilai Bisnis yang Ditunjukkan di Video Demo |
|---|---|---|---|---|---|
| **Step 1** | 01 Lead | Pelanggan / Front-Desk | `[Inquiry masuk muncul real-time di Lead Inbox]` | `[Webhook/simulasi buat Contact + Lead_Record + auto-qualify]` | `"Tidak ada lagi chat IG/WA yang tenggelam atau lambat dibalas."` |
| **Step 2** | 01 Lead | Front-Desk / Owner | `[Lead berpindah ke Qualified → Booked; lihat follow-up terjadwal]` | `[State transition + jadwal follow-up otomatis]` | `"Follow-up konsisten tanpa bergantung pada ingatan staf."` |
| **Step 3** | 02 Booking | Front-Desk | `[Pilih layanan & dokter/ruangan → konfirmasi slot + status deposit → klik Check-in]` | `[Cek conflict slot + buat Appointment + trigger reminder + emit Check-in event]` | `"Jadwal rapi, no-show ditekan lewat deposit & reminder otomatis."` |
| **Step 4** | 03 Service Ops | Front-Desk / Kasir | `[Buka Service Queue → lengkapi Intake → ubah status Completed → Checkout dengan Package Credit]` | `[Catat Service_Visit + kurangi Package_Ledger (-1) tanpa menggandakan Cash Collected]` | `"Operasional harian terpantau & saldo paket 100% akurat tanpa buku manual."` |
| **Step 5** | 04 Lifecycle | Owner | `[Lihat auto-aftercare & review terkirim → cek saldo paket & trigger rebooking → buka Revenue Dashboard]` | `[Trigger post-service workflow + hitung KPI ringkas: Response Time, Conversion, No-Show, Retention]` | `"Pelanggan otomatis diarahkan kembali berkunjung & owner punya visibilitas penuh."` |

---

### B.3 Technical & API/Data Contract (Kunci Kerja Paralel Said Backend || D3 GUI)
*Disepakati bersama Said pada Hari 18–20 agar D3 dapat langsung membangun GUI memakai mock data sambil Said membangun backend riil.*

- **Stack Teknis Demo (Merujuk Dokumen Teknis Said):**
  - *Backend / DB / Workflow Engine (Said):* `[Diisi dari Dokumen Teknis Said]`
  - *Demo GUI Stack (D3):* `[Diisi sesuai kesepakatan D3 & Said agar mudah di-wire ke API Said]`
- **Daftar Endpoint / Data Contract Inti:**

| Contract ID | Method & Endpoint / Event | Dipakai pada Screen GUI | Request / Trigger Payload (Ringkas) | Response / Mock JSON Schema (Field Wajib) |
|---|---|---|---|---|
| `API-01` | `[GET /leads & POST /leads/simulate]` | `Lead Pipeline View` | `{ name, phone, source, service_interest }` | `{ contact_id, lead_id, stage, qualification_score, response_time_sec, next_followup_at }` |
| `API-02` | `[GET /slots & POST /bookings & PATCH /bookings/:id/checkin]` | `Booking Calendar View` | `{ contact_id, service_id, resource_id, slot_time, deposit_status }` | `{ booking_id, status, reminder_sent, checked_in_at }` |
| `API-03` | `[GET /service-queue & PATCH /visits/:id/status & POST /visits/:id/checkout]` | `Service Ops & Checkout View` | `{ visit_id, payment_type: "package_credit" \| "cash", package_id }` | `{ visit_status, cash_collected, session_redeemed, remaining_balance }` |
| `API-04` | `[GET /customers/:id/lifecycle & GET /dashboard/summary]` | `Lifecycle & Owner Dashboard` | `{ date_range }` | `{ aftercare_status, review_status, next_rebooking_due, metrics: { response_time, conversion_rate, no_show_rate, repeat_rate } }` |

---

### B.4 GUI Screen Inventory & States (Tanggung Jawab D3)
*Cukup 5 tampilan utama yang bersih, profesional, dan bebas jargon teknis — jangan membuat 20 halaman yang tidak masuk video demo!*

| Screen ID | Nama Layar GUI | Pengguna Utama | Elemen UI Wajib | State UI yang Harus Berfungsi |
|---|---|---|---|---|
| `UI-01` | **Lead Inbox & Pipeline** | Front-Desk / Sales | Kartu lead per stage, sumber lead (WA/IG), badge *Response Time*, panel detail percakapan/kualifikasi, tombol konversi ke Booking. | Empty, Loading, Active, Converted |
| `UI-02` | **Booking & Capacity Calendar** | Front-Desk | Tampilan slot per dokter/terapis/ruangan, status deposit (`Paid/Pending`), status reminder, tombol 1-klik `Check-in` / `No-Show`. | Available, Booked, Checked-In |
| `UI-03` | **Service Ops Queue & Checkout** | Front-Desk / Kasir | Papan antrean (`Checked-In → In Progress → Completed`), status intake, modal Checkout dengan pemisahan jelas **Bayar Tunai/QR** vs **Redeem Paket (-1 sesi)**. | Waiting, In Progress, Redeemed/Completed |
| `UI-04` | **Customer Profile & Lifecycle Timeline** | Owner / Consultant | Profil tunggal `contact_id`, riwayat kunjungan, **Saldo Paket & Masa Berlaku**, log otomatisasi *Aftercare, Review, & Rebooking*. | Active Customer, Low Balance Alert |
| `UI-05` | **Owner Revenue Overview Dashboard** | Business Owner | 4–6 kartu KPI bersih (*Response Time, Lead Conversion, No-Show Rate, Cash Collected vs Redeemed Value, Repeat Rate*) + filter periode. | Populated with Demo Data |

---

### B.5 Demo QA Checklist & User-Perspective Video Storyboard (Hari 34–38)

**Demo Ready-to-Record Checklist:**
- [ ] Seluruh 5 langkah *Golden Path* berjalan mulus dari awal sampai akhir tanpa error konsol/tampilan rusak.
- [ ] Data fiktif terlihat 100% realistis untuk konteks **Beauty & Wellness Malaysia** (nama layanan, mata uang **MYR**, format nomor lokal fiktif, bahasa natural).
- [ ] Pemisahan **Cash Collected** vs **Package Redemption** terlihat jelas saat demo Checkout & Dashboard.
- [ ] Sudah di-review 15 menit oleh **D1** (apakah alur ceritanya tajam untuk prospek?) dan **Said** (apakah klaim kemampuannya akurat secara teknis?).

**Video Demo Storyboard (Target Total Durasi: 3,5 – 5 Menit + Potongan Klip 60–90 Detik untuk Outreach D1):**

| Segmen | Durasi | Layar GUI yang Tampil | Aksi yang Ditunjukkan | Pesan Narasi Sudut Pandang Pengguna (*Outcome-Driven*) |
|---|---|---|---|---|
| **1. Hook Masalah** | 0:00 – 0:30 | Slide/Tampilan ringkas | Tunjukkan 4 kebocoran umum klinik/salon (chat tenggelam, no-show, saldo paket manual, pelanggan hilang). | *"Bisnis Anda sudah punya demand, tapi revenue bocor di 4 titik operasional ini..."* |
| **2. Lead → Booking** | 0:30 – 1:45 | `UI-01` → `UI-02` | Simulasi inquiry masuk → kualifikasi & follow-up → slot booking + deposit + reminder → check-in. | Fokus pada kecepatan respon & slot terjaga tanpa admin kewalahan. |
| **3. Service Ops & Redemption** | 1:45 – 2:50 | `UI-03` | Check-in → intake → status layanan → checkout dengan *Package Redemption (-1 sesi)*. | Fokus pada koordinasi staf & akurasi saldo paket (tanpa ganti paksa POS existing). |
| **4. Lifecycle & Owner Control** | 2:50 – 4:00 | `UI-04` → `UI-05` | Aftercare & review otomatis → pengingat rebooking → dashboard owner 5 menit/hari. | Fokus pada *repeat revenue* & kebebasan waktu owner dari kerja admin rutin. |
| **5. Modular CTA** | 4:00 – 4:30 | Ringkasan 4 Package | Tunjukkan klien bisa mulai dari 1 package paling mendesak dulu, lalu *expand*. | Arahkan ke *Free 30-Min Operational Leakage Audit* bersama tim. |

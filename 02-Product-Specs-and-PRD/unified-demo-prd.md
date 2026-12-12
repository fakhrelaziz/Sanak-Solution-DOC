# Unified Demo PRD — Sanak Solution Revenue System (Demo 40 Hari)

**Versi:** `1.2 — Single Self-Contained Engineering Contract (Said Backend/DB/n8n || Fakhrel Next.js GUI)`  
**Owner PRD:** Fakhrel (D3 — Product & Business Ops) | **Arsitektur & Backend:** Said (D2) | **Review Komersial:** Hanif (D1)  
**Dokumen Sumber (5 Input Resmi):**
1. [`01-lead-management-spec.md`](./01-lead-management-spec.md) (`FR-01-01`–`FR-01-14`)
2. [`02-booking-management-spec.md`](./02-booking-management-spec.md) (`FR-02-01`–`FR-02-15`)
3. [`03-service-operations-spec.md`](./03-service-operations-spec.md) (`FR-03-01`–`FR-03-15`)
4. [`04-customer-lifecycle-spec.md`](./04-customer-lifecycle-spec.md) (`FR-04-01`–`FR-04-16`)
5. [`technical-architecture-and-stack.md`](./technical-architecture-and-stack.md) (Arsip Said v0.2 + Ringkas §11 & Pilot Hard Gates)

**Dokumen Pendamping QA & Video (Untuk D3 & D1):** [`demo-qa-and-video-storyboard.md`](./demo-qa-and-video-storyboard.md)  
**Keputusan Terkunci Terkait:** [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`, `DEC-005`, `DEC-006`, `DEC-008`, `DEC-010`, `DEC-011`, `DEC-012`)

> **Panduan Cepat untuk Said (D2):** Dokumen ini **100% mandiri** untuk memulai eksekusi Demo 40 Hari (Spikes `S-01`–`S-04`, migrasi SQL, 16 RPC, 8 SQL Views, 5 Workflow n8n, & seed database) tanpa perlu membuka file lain. Seluruh jawaban parameter terbuka Anda (`Q-02`, `Q-07`, `Q-08`, `Q-09`, `Q-12`), tambahan kolom/tabel minimum di atas §4 v0.2, Seed Dataset Dummy MY, dan **13 Frozen JSON Fixtures** (strict JSON) sudah dikonsolidasikan di **Bagian 5** dan **Bagian 7**.

---

## 1. Tujuan Komersial, Persona Demo (`DEC-008`) & Scope Guardrail

### 1.1 Tujuan Komersial Demo 40 Hari
Membuktikan secara nyata dan visual — dari sudut pandang **Business Owner**, **Clinic Manager**, dan **Front-Desk Staff** — bahwa keempat package Sanak Solution bekerja sebagai **1 *Productized Revenue Infrastructure* end-to-end** tanpa memaksa klien mengganti EMR/POS yang sudah ada, dengan bukti teknis nyata pada 3 titik tersulit di industri Beauty & Wellness Malaysia:
1. **Kecepatan & Keselamatan Lead (`01 Lead`):** Kualifikasi deterministik berbasis tombol/list + *Approved Price-Range Card* <60 detik tanpa AI rawan halusinasi (`DEC-010`) + *Safety Escalation Guardrail* (`BR-01-02`).
2. **Integritas Jadwal, Deposit & Saldo Paket (`02 Booking` + `03 Service Ops`):** Anti *double-booking* atomik **4 baris lock** (`1 Prep Resource [0..30m]` + `3 Core Resources [30..50m]`) di PostgreSQL, *Deposit Hold TTL* + *Deposit Offset (`-RM100`)*, serta *Atomic Package Redemption (`-1`)* yang memisahkan tegas **`Cash Collected`** vs **`Deposit Applied`** vs **`Redeemed Service Value`** (`DEC-001`) + bukti saldo WhatsApp transparan (**CPA 1999**).
3. **Retensi & Visibilitas Owner (`04 Lifecycle` + `UI-05`):** *Aftercare* disetujui dokter, *Closed-Loop Review Routing* (4–5★ → Google Review; 1–3★ → Private Manager Recovery), *Rebooking H+30 / H+45*, *Expiry Alert*, dan **6 KPI Owner Dashboard** berfilter periode dalam 1 layar bersih.

### 1.2 Persona Bisnis & 4 Karakter Fiktif Realistis (`[DATA DUMMY DEMO]`)
- **Klinik Fiktif Demo (`DEC-008`):** **Lumière Aesthetic Clinic — Kuala Lumpur** (1 cabang independen, LCP-certified, fokus 1 layanan utama multi-resource + 1 produk retail):
  - *Layanan Utama:* **Pico Laser Pigmentation** (`prep_buffer_minutes = 30`, `core_duration_minutes = 20`, ala-carte `RM600`, paket 5 sesi `RM3.000`, deposit `RM100` dengan Hold TTL `4 jam` untuk non-pemegang paket).
  - *4 Baris Resource Lock Atomik (`BR-02-02`):* **1 Prep Resource** (`Prep Bed 1 — Nurse Mei` pada `[T+0, T+30m)`) + **3 Core Resources** (`Dr. Ong Wei Lun [LCP]`, `PicoSure Pro #1`, `Laser Room A` pada `[T+30m, T+50m)`). Dokter **tidak terblokir** selama 30 menit *numbing*.
  - *Retail Add-on:* **Post-Laser Recovery Cream** (`RM180.00`, interval replenishment `45 hari`).
- **4 Karakter Fiktif (0 Plot Hole, Menutup Seluruh Jalur Golden Path & Edge Cases):**
  1. **Sarah Lim (`+60123456789`) — Prospek IG Baru → Deposit RM100 → Deposit Offset (`-RM100`):**
     - `UI-01`: Inquiry IG/WA → 3 langkah kualifikasi tombol/list + *Price-Range Card* → `Convert to Booking` (`won`, emit `lead.converted`).
     - `UI-02`: Pilih slot 10:00 (1 Prep `[10:00–10:30]` + 3 Core `[10:30–10:50]`) → **`Pending_Deposit` RM100 (TTL 4 jam) → `rpc/record_deposit` (`Paid` DuitNow QR)** → konfirmasi WA & reminder H-24/H-3 → **1-Tap `Check-In`** (`appointment.checked_in`).
     - `UI-03`: Pindah `Waiting → Prep Numbing → In Progress → Checkout` → selesai bayar **Ala-Carte Pico Laser (RM600)** dengan **Deposit Offset otomatis (`-RM100`)** → **`Cash Collected = RM500`**, **`Deposit Applied = RM100`**, **`Redeemed Value = RM0`** *(tidak menggandakan deposit RM100 yang sudah diterima saat booking!)*.
  2. **Chloe Tan (`+60165554433`) — Pemegang Paket Aktif Eksisting (`5/5 → 4/5`) → Split Checkout & 5★ Lifecycle:**
     - `UI-03`: Kartu ke-2 aktif di kolom `Ready for Checkout` (pemegang **Pico Laser 5-Session Package**, `remaining_units = 5`, deposit *waived*) → kasir eksekusi **1 transaksi atomik `rpc/complete_checkout`**: **Redeem `-1` (`5 → 4`, `Redeemed Value = RM600`, `Cash = RM0`)** + **Post-Laser Recovery Cream (`RM180 DuitNow QR`, `Cash Collected = RM180`)** + **CPA 1999 WA Balance Receipt (`Q-07`)** + emit `visit.completed`.
     - `UI-04`: Profil *Chloe Tan* menunjukkan saldo `4/5 sesi`, *Aftercare Pico Laser* terkirim, **Review 5★ → Google Review link**, dan jadwal **Rebooking Due (`Pico Laser H+30`, `Recovery Cream H+45`)**.
  3. **Aina Rahman (`+60197654321`) — Bukti Safety Guardrail (`BR-01-02` & `BR-02-03`):**
     - `UI-01`: Menyebut *"5 months pregnant"* di chat WA → sistem seketika set `status = needs_human_clearance`, `bot_paused = true`, route ke Manager `Evelyn Chong` (`Rule 2 Q-02`). Jika dicoba booking sebelum cleared oleh Manager/Owner → backend menolak `PT422 SAFETY_CLEARANCE_REQUIRED`.
  4. **Mei Ling Tan (`+60178889900`) — Bukti Expiring Package & 2★ Private Service Recovery (`Q-08` / `Q-09`):**
     - `UI-04`: Pemegang paket sisa **`1/5 sesi`** yang habis dalam 12 hari (muncul di `v_lifecycle_expiring_packages` & `v_kpi_packages_expiring`) + contoh **Review 2★** yang memicu **Private Manager Service Recovery Alert** (tanpa tautan Google Review) yang diselesaikan oleh Manager.

### 1.3 Batas Keras Demo (*Thin Vertical Slice* — Selaras §7 Said & `DEC-011`)

| Masuk Scope Demo 40 Hari (`IN-SCOPE DEMO`) | Tegas Di Luar Demo (`DEFERRED POST-DEMO / PILOT`) |
|---|---|
| 1 klinik (KL), 1 layanan utama (`1 Prep + 3 Core Resources`), 1 produk retail, 1 alur kualifikasi tombol/list deterministik, 2 aturan routing (`Q-02`), 3 role RBAC (`staff`, `manager`, `owner`). | WhatsApp Meta Cloud API *live* & verifikasi bisnis Meta (`S-06`), integrasi POS/EMR *live* (*Kreloses/Aoikumo/Plato/Pabau/Vibefam*), payment gateway/refund otomatis. |
| Simulasi inbound/outbound WhatsApp memakai **format payload Meta Cloud API** (`queued → sent → delivered`) via **5 Workflow n8n (`WF-01`–`WF-05`)** + Supabase PostgreSQL + **16 SQL RPC** + **8 SQL Views**. | AI/LLM free-text chatbot (`DEC-010`), custom form builder, queue optimizer otomatis, waitlist FIFO live, multi-cabang kompleks, persona Boutique Pilates. |
| 5 layar GUI `Next.js + TypeScript + Tailwind + shadcn/ui` (*mock-first* melawan 13 Frozen JSON Fixtures di Bag. 7) & lulus **Spikes `S-01`–`S-04` (`AC-01-1`, `AC-01-4`, `AC-02-1`, `AC-03-1`, `AC-04-1`)**. | FastAPI layer (`TD-04` di Pilot), enkripsi tingkat kolom, backup/restore drill penuh, Sentry/Uptime Kuma, dan Hard Gate komersial `S-05` / `Q-15` (`DEC-012`). |

---

## 2. Matriks Traceability Lengkap: 60 `FR-ID` → Cakupan Demo 40 Hari

*Status: **`IN-DEMO`** (dibangun penuh sesuai scope 1 klinik), **`SIMPLIFIED`** (berjalan di demo dengan batasan §7 Said), **`DEFERRED`** (skema dasar disiapkan bila murah, tidak dibangun di UI/n8n demo).*

### 2.1 Package 01 — Lead Management (`FR-01-01` s.d. `FR-01-14`)

| FR-ID | Ringkasan Kapabilitas | Status Demo | Beban | Implementasi di Demo 40 Hari (Layar, RPC & Workflow) |
|---|---|---|---|---|
| `FR-01-01` | Webhook capture + E.164 dedup + Instant Ack <60s | `IN-DEMO` | S | `WF-01` (Meta webhook simulator) → `rpc/capture_lead` → muncul di `UI-01`. |
| `FR-01-02` | Input manual / CSV bulk import | `DEFERRED` | — | Tidak bangun importer CSV di Demo; fokus inbound webhook simulator. |
| `FR-01-03` | Kualifikasi tombol/list + Approved Price-Range Card | `IN-DEMO` | M | Panel Simulator WA di `UI-01` + `WF-01` menjalankan 3 langkah tombol/list deterministik (`DEC-010`). |
| `FR-01-04` | Safety / Clinical Escalation (`BR-01-02`) | `IN-DEMO` | S | Keyword medis/hamil (*Aina*) di `rpc/capture_lead` → `needs_human_clearance` + `bot_paused = true`; clear via `rpc/update_lead_status` (`manager`/`owner`). |
| `FR-01-05` | Lead Routing otomatis | `SIMPLIFIED` | S | 2 aturan (`Q-02`) dijalankan otomatis di `rpc/capture_lead`: Standard → `staff`, Safety → `manager`. |
| `FR-01-06` | Follow-up otomatis terjadwal | `IN-DEMO` | S | `WF-03` membaca `followup_tasks` jatuh tempo & mencatat simulasi ke `messages`; selesai via `rpc/complete_followup`. |
| `FR-01-07` | Auto-stop follow-up saat balas / takeover / opt-out | `IN-DEMO` | S | `rpc/human_reply_lead` & `rpc/update_lead_status` otomatis membatalkan `followup_tasks` tertunda. |
| `FR-01-08` | Jadwal konsultasi ringan terpisah | `DEFERRED` | — | Di Demo 1 klinik LCP, lead langsung dikonversi ke `UI-02 Booking`. |
| `FR-01-09` | Update hasil konsultasi ringan | `DEFERRED` | — | Lihat `FR-01-08`. |
| `FR-01-10` | Sales Pipeline + `loss_reason` + event `lead.converted` | `IN-DEMO` | S | `rpc/update_lead_status` di `UI-01` (wajib `loss_reason` jika `lost`); `won` menulis `outbox_events (lead.converted)`. |
| `FR-01-11` | Human Takeover (balas staf dari Inbox) | `IN-DEMO` | S | `rpc/human_reply_lead` di `UI-01` set `bot_paused = true` & catat `human_first_response_sec`. |
| `FR-01-12` | Conversion & Response Time Reporting | `IN-DEMO` | S | View SQL `v_kpi_response_time` & `v_kpi_conversion` (filter `period_key`) di `UI-05`. |
| `FR-01-13` | Audit trail `consent_records` (`marketing_opt_in`) | `IN-DEMO` | S | `consent_records` append-only terisi sejak capture/intake; toggle audit di `UI-04` via `rpc/set_marketing_opt_in`. |
| `FR-01-14` | Dead-letter queue & alerting webhook infra penuh | `DEFERRED` | — | Di Demo cukup structured JSON log + n8n execution history. |

### 2.2 Package 02 — Booking Management (`FR-02-01` s.d. `FR-02-15`)

| FR-ID | Ringkasan Kapabilitas | Status Demo | Beban | Implementasi di Demo 40 Hari (Layar, RPC & Workflow) |
|---|---|---|---|---|
| `FR-02-01` | Katalog layanan (`prep_buffer` + `core_duration`) | `SIMPLIFIED` | S | Seed 1 treatment (*Pico Laser* 30m Prep + 20m Core) + 1 retail (`item_type`) di tabel `services`. |
| `FR-02-02` | Availability rules & bulk sick-leave reschedule | `DEFERRED` | — | Shift dasar ter-seed di DB; bulk reschedule ditunda ke Pilot. |
| `FR-02-03` | Kalkulasi slot tersedia multi-resource + split buffer | `IN-DEMO` | M | `rpc/get_availability` di `UI-02` (1 Prep `[0..30m)` + 3 Core `[30..50m)`). |
| `FR-02-04` | Booking atomik 4 baris lock (`EXCLUDE USING gist`) + Safety block | `IN-DEMO` | **L** | `rpc/create_appointment` → 1 transaksi lock 1 Prep + 3 Core; bentrok → `PT409 SLOT_CONFLICT`; kontak `needs_human_clearance` → `PT422 SAFETY_CLEARANCE_REQUIRED`. |
| `FR-02-05` | Permintaan Deposit & Hold TTL (4 jam) | `SIMPLIFIED` | S | Booking *Sarah* mulai di `pending_deposit` RM100 + `deposit_expires_at` (tanpa payment gateway). |
| `FR-02-06` | Verifikasi Deposit Manual & pelepasan TTL | `SIMPLIFIED` | S | `rpc/record_deposit` di `UI-02` (`pending_deposit → confirmed`); `WF-04` sweeper melepas slot lewat TTL. |
| `FR-02-07` | Booking Confirmation otomatis (WA generik) | `IN-DEMO` | S | `WF-02` konsumsi `appointment.confirmed` → tulis simulasi pesan konfirmasi ke `messages`. |
| `FR-02-08` | Reminder H-24 & H-3 otomatis | `IN-DEMO` | S | `WF-02` jadwalkan `scheduled_messages`; `WF-03` eksekusi; badge reminder & `Client Confirmed` di `UI-02`. |
| `FR-02-09` | Reschedule & Cancellation (lepas kunci resource) | `SIMPLIFIED` | S | `rpc/update_appointment_status` (`reschedule` / `cancel`) menghapus/menukar baris `appointment_resources` secara atomik. |
| `FR-02-10` | Waitlist Join | `DEFERRED` | — | `NOT IN MVP` demo per §7 Said. |
| `FR-02-11` | Waitlist Promote 1-klik | `DEFERRED` | — | `NOT IN MVP` demo per §7 Said. |
| `FR-02-12` | **1-Tap Check-In (`UI-02` → `UI-03`)** (`DEC-006`) | `IN-DEMO` | S | Tombol `Check-In` di `UI-02` memanggil `rpc/check_in` (idempoten) → `appointments.status = 'checked_in'` + buat `service_visits (waiting)` + outbox `appointment.checked_in`. |
| `FR-02-13` | Tandai `No-Show` | `SIMPLIFIED` | S | `rpc/update_appointment_status(..., 'no_show')` di `UI-02` mengisi `v_kpi_noshow`. |
| `FR-02-14` | Overlay Sync webhook Mindbody/Plato/Vibefam | `DEFERRED` | — | Menunggu survei POS `Q-10` & Pilot #1. |
| `FR-02-15` | Booking & No-Show Reporting | `IN-DEMO` | S | View SQL `v_kpi_noshow` di `UI-05`. |

### 2.3 Package 03 — Service Operations (`FR-03-01` s.d. `FR-03-15`)

| FR-ID | Ringkasan Kapabilitas | Status Demo | Beban | Implementasi di Demo 40 Hari (Layar, RPC & Workflow) |
|---|---|---|---|---|
| `FR-03-01` | Konsumsi `appointment.checked_in` + opsi Walk-in | `IN-DEMO` | S | Kartu *Sarah* langsung muncul di papan `UI-03` pasca `rpc/check_in` di `UI-02`; `rpc/check_in` dengan `p_appointment_id = null` mendukung Walk-in. |
| `FR-03-02` | Status Digital Intake & Unbundled PDPA Consent | `SIMPLIFIED` | S | Badge `Intake & PDPA: Done` di kartu `UI-03` (tanpa custom form builder). |
| `FR-03-03` | Papan Antrean Harian (`UI-03`) | `IN-DEMO` | S | 4 kolom status (`Waiting`, `Prep Numbing`, `In Progress`, `Ready for Checkout`) menampilkan *Sarah* & *Chloe*. |
| `FR-03-04` | Notifikasi koordinasi perawat/dokter multi-device | `DEFERRED` | — | Cukup indikator visual di papan `UI-03`. |
| `FR-03-05` | Transisi status kunjungan + tampilan timer prep 30m | `IN-DEMO` | S | `rpc/update_visit_status` pada `UI-03`. |
| `FR-03-06` | Catatan item layanan & retail add-on non-klinis | `SIMPLIFIED` | S | Pilih tambah `Post-Laser Recovery Cream (RM180)` di Modal Checkout `UI-03`. |
| `FR-03-07` | **Checkout + Deposit Offset otomatis (`-RM100`)** | `IN-DEMO` | S | Pada *Sarah Lim* di `UI-03`, `rpc/complete_checkout` otomatis menerapkan `deposit_applied_myr = 100` → `net cash = RM500` (RM600 - RM100). |
| `FR-03-08` | **Atomic Package Redemption (`-1`) & Append-Only Ledger** | `IN-DEMO` | M | Fungsi atomik `rpc/redeem_package` (uji Spike `S-01` & dipanggil di dalam `rpc/complete_checkout`): `5 → 4 sesi`, `balance >= 0`, trigger blokir `UPDATE/DELETE`. |
| `FR-03-09` | **WA Transparent Balance Receipt (CPA 1999)** | `SIMPLIFIED` | S | `rpc/complete_checkout` menulis outbox `receipt.wa_send` → `WF-02` menulis simulasi pesan 5 field (`Q-07`) ke `messages` + preview di modal. |
| `FR-03-10` | **Split Payment Checkout Atomik (`Redeem -1` + Retail RM180)** | `IN-DEMO` | S | Pada *Chloe Tan*, 1 transaksi `rpc/complete_checkout` mencatat `redeemed_value_myr = 600` + `cash_collected_myr = 180` (DuitNow QR) tanpa risiko *partial state*. |
| `FR-03-11` | Outbound event `visit.completed` → 04 Lifecycle | `IN-DEMO` | S | `rpc/complete_checkout` menulis `outbox_events (visit.completed)` secara idempoten. |
| `FR-03-12` | Generate PDF Operational Receipt penuh | `DEFERRED` | — | Di Demo cukup nomor resit `OPR-2026-XXXX`, disclaimer non-LHDN, & preview WA `Q-07`. |
| `FR-03-13` | Manager/Owner Void & Adjustment (`BR-03-08`) | `IN-DEMO` | S | `rpc/adjust_package` (`manager`/`owner` only; `staff` ditolak `PT403 ROLE_NOT_ALLOWED`) menulis baris kompensasi + `audit_log`. |
| `FR-03-14` | POS Overlay Sync webhook live | `DEFERRED` | — | Menunggu Pilot #1 (`S-07` / `Q-10`). |
| `FR-03-15` | Operational & Revenue Integrity Reporting | `IN-DEMO` | S | View SQL **`v_kpi_revenue_integrity`** di `UI-05` (`Cash Collected` vs `Deposit Applied` vs `Redeemed Value` terpisah total). |

### 2.4 Package 04 — Customer Lifecycle (`FR-04-01` s.d. `FR-04-16`)

| FR-ID | Ringkasan Kapabilitas | Status Demo | Beban | Implementasi di Demo 40 Hari (Layar, RPC & Workflow) |
|---|---|---|---|---|
| `FR-04-01` | Profil Customer 360° pasca `visit.completed` | `IN-DEMO` | S | `UI-04` menampilkan profil, riwayat kunjungan, saldo paket, & status opt-in per `contact_id`. |
| `FR-04-02` | Segmentasi pelanggan dinamis dasar | `SIMPLIFIED` | S | Badge segmen (`First Timer`, `Active Repeat`, `Low Balance`, `Expiring Soon`) di `UI-04`. |
| `FR-04-03` | Doctor-Approved Aftercare otomatis (1 template) | `IN-DEMO` | S | `WF-02` konsumsi `visit.completed` → jadwalkan & catat pesan aftercare Pico Laser (Utility). |
| `FR-04-04` | Handler balasan komplikasi aftercare live | `DEFERRED` | — | Bukti safety escalation di Demo sudah diwakili di `UI-01` (`FR-01-04`). |
| `FR-04-05` | Post-Service Follow-up Intro/Trial multi-step | `DEFERRED` | — | Fokus Demo pada *Active Package Holder* (*Chloe*) & *Expiring Package* (*Mei Ling*). |
| `FR-04-06` | **Closed-Loop Review Routing (`Q-08`: 4–5★ vs 1–3★)** | `SIMPLIFIED` | S | `rpc/record_review` di `UI-04`: 5★ (*Chloe*) → Google Review link; 2★ (*Mei Ling*) → Private Manager Alert (resolved via `rpc/manage_lifecycle_task`). |
| `FR-04-07` | Package Account Tracking (`PACKAGE_ACCOUNTS`) | `IN-DEMO` | S | Tampil saldo `4 / 5 sesi` (*Chloe*) & `1 / 5 sesi` (*Mei Ling*) di `UI-04`. |
| `FR-04-08` | Low Balance & Expiry Alerts (`H-30` & `H-14`) | `IN-DEMO` | M | `WF-05` + view `v_lifecycle_expiring_packages` di `UI-04` + `v_kpi_packages_expiring` di `UI-05`. |
| `FR-04-09` | Interval Rebooking Automation (`Q-09`: 30h / 45h) | `IN-DEMO` | M | View `v_lifecycle_rebooking_due` di `UI-04` (`Pico Laser H+30`, `Recovery Cream H+45`) + snooze via `rpc/manage_lifecycle_task`. |
| `FR-04-10` | Dormant Reactivation batch campaign | `DEFERRED` | — | Skema siap, tidak butuh layar campaign builder di Demo. |
| `FR-04-11` | Upsell/Cross-sell ClassPass → Direct | `DEFERRED` | — | Persona Pilates ditunda pasca-Demo. |
| `FR-04-12` | Repeat Purchase Seasonal Campaign Builder | `DEFERRED` | — | Di luar scope Demo 40 hari. |
| `FR-04-13` | Referral Code Generation & Tracking | `DEFERRED` | — | Di luar scope Demo 40 hari. |
| `FR-04-14` | PDPA Opt-In / Opt-Out Toggle & Audit | `IN-DEMO` | S | `rpc/set_marketing_opt_in` di `UI-04` (append baris baru di `consent_records`, bukan menimpa). |
| `FR-04-15` | Standalone CSV/POS Sync | `DEFERRED` | — | Menunggu Pilot #1. |
| `FR-04-16` | Retention, Rebooking & Expiring Liability Dashboard | `IN-DEMO` | S | `v_kpi_rebooking` & `v_kpi_packages_expiring` di `UI-05`. |

**Ringkasan Audit 60 FR:** **32 `IN-DEMO` + 11 `SIMPLIFIED` = 43 FR berjalan nyata di Demo 40 Hari**, dan **17 `DEFERRED`** untuk Pilot #1.

---

## 3. End-to-End Golden Path & Peta Penegakan 15 Business Rules Aktif

### 3.1 Alur Golden Path (5 Langkah + 2 Edge-Case Proof)

```mermaid
flowchart LR
    W["WF-01 Meta WA Simulator (n8n)"] --> U1["UI-01 Lead Inbox + Button Qualification"]
    U1 -- "Sarah: lead.converted" --> U2["UI-02 Booking (1 Prep + 3 Core) + RM100 Deposit"]
    U2 -- "Sarah: 1-Tap Check-In (appointment.checked_in)" --> U3["UI-03 Queue: Sarah (Deposit Offset) + Chloe (Split Redeem -1 + RM180)"]
    U3 -- "Chloe: visit.completed + WA Receipt" --> U4["UI-04 Lifecycle (5-Star Google vs 2-Star Manager Alert + Expiry)"]
    U4 --> U5["UI-05 Owner Dashboard (6 SQL Views + Period Filter)"]
    U1 -. "Aina: Safety Keyword" .-> ESC["Needs Human Clearance (bot_paused=true -> Manager)"]
```

| Langkah | Layar | Aktor & Aksi GUI (D3) | Mekanisme Backend/DB/n8n (Said D2) | Bukti Nilai Bisnis di Video Demo |
|---|---|---|---|---|
| **1. Capture, Buttons & Safety** | `UI-01` | Klik `Simulate Inbound WA` → *Sarah Lim* melewati 3 tombol kualifikasi deterministik + *Price-Range Card* (`qualified`, 7 dtk). Sorot *Aina* (*"5 months pregnant"*) → `needs_human_clearance` + `bot_paused = true`. | `WF-01` → `rpc/capture_lead` (dedup `provider_message_id`, E.164, Rule 1/2 `Q-02`); `rpc/human_reply_lead` saat takeover; `rpc/update_lead_status` (`won` → `lead.converted`). | Respon instan deterministik tanpa risiko halusinasi AI + pagar klinis otomatis bagi dokter LCP. |
| **2. 4-Row Split Lock, Deposit & Check-In** | `UI-02` | Pilih *Pico Laser* 10:00 untuk *Sarah* → sorot split **10:00–10:30 Prep Bed** & **10:30–10:50 Dr. Ong + PicoSure + Room A** → uji 1x bentrok (`PT409 SLOT_CONFLICT`) → booking masuk `pending_deposit` RM100 → klik `Verify Deposit` (`Paid`) → klik **1-Tap `Check-In`**. | `rpc/get_availability` → `rpc/create_appointment` (4 baris `appointment_resources` atomik) → `rpc/record_deposit` (`appointment.confirmed` → `WF-02` WA & reminder) → `rpc/check_in` (`appointment.checked_in`). | Dokter bebas selama 30m numbing, 0 *double-booking*, no-show ditekan via deposit + reminder, check-in 1 klik. |
| **3. Queue, Deposit Offset & Split Redemption** | `UI-03` | Papan `UI-03` menampilkan 2 kartu realistis: (a) **Sarah Lim** (`Waiting → Prep → In Progress → Checkout`: Pico Laser RM600 **− RM100 Deposit = RM500 Cash**); (b) **Chloe Tan** (`Ready for Checkout`, paket `5/5`): **Redeem `-1` (`5→4`, RM600)** + **Recovery Cream RM180 DuitNow QR** → preview **WA Balance Receipt CPA 1999**. | `rpc/update_visit_status` → **1 transaksi atomik `rpc/complete_checkout`** (memanggil internal `redeem_package` + memisah `cash_collected_myr`, `deposit_applied_myr`, `redeemed_value_myr` + outbox `receipt.wa_send` & `visit.completed`); `rpc/adjust_package` menolak `staff` (`PT403`). | Saldo paket 100% akurat & transparan (CPA 1999), deposit tidak terhitung ganda, dan `Cash ≠ Redemption`. |
| **4. Aftercare, Review & Expiry** | `UI-04` | Profil *Chloe*: saldo `4/5`, Aftercare terkirim, simulasikan **Review 5★ → Google Review link**, Rebooking `H+30`/`H+45`. Tab *Action Queue*: *Mei Ling* (`1/5`, 12 hari lagi) + **Review 2★ → Private Manager Alert** diselesaikan oleh Manager. | `WF-02` & `WF-05` + `rpc/record_review` (`Q-08`) + `rpc/manage_lifecycle_task` + `rpc/set_marketing_opt_in` (append `consent_records`). | Retensi otomatis, review buruk ditangani privat sebelum bocor ke publik, paket hampir habis tertangkap dini. |
| **5. Owner Control** | `UI-05` | Switch peran ke **`owner`** → buka Dashboard 6 KPI (pilih filter `30d`) → sorot kartu **`Cash Collected`** vs **`Deposit Applied`** vs **`Redeemed Service Value`**. | Read-only 6 SQL Views (`Q-12`) dengan RLS `tenant_id` & filter `period_key`. | Owner memantau seluruh kesehatan revenue klinik dalam 5 menit/hari tanpa rekap Excel manual. |

### 3.2 Peta Penegakan 15 Business Rules Aktif Demo (Menjaga Prinsip §2 Said)

*Aturan bisnis kritis **tidak boleh** hanya ditegakkan di Next.js UI atau memori n8n.*

| Rule ID | Ringkasan Aturan Wajib | Lapis Penegakan Utama (Source of Truth) | Peran UI / n8n |
|---|---|---|---|
| `BR-01-01` | Normalisasi E.164 & 0 duplikat kontak per tenant | **PostgreSQL Unique** `(tenant_id, whatsapp_e164)` + `rpc/capture_lead` | `WF-01` menormalisasi sebelum panggil RPC |
| `BR-01-02` | Keyword medis/hamil → freeze bot & route ke Manager | **`rpc/capture_lead`** + RBAC `rpc/update_lead_status` | `UI-01` tampil banner merah; `WF-01/WF-03` cek `bot_paused` |
| `BR-01-08` | Status `lost` wajib menyertakan `loss_reason` | **`rpc/update_lead_status`** (tolak jika null/kosong) | `UI-01` modal wajib pilih dropdown `loss_reason` |
| `BR-01-09` | Pisah `system_first_response_sec` vs `human_first_response_sec` | **`rpc/capture_lead`**, **`rpc/human_reply_lead`**, & `v_kpi_response_time` | `UI-01` & `UI-05` tampilkan kedua angka terpisah |
| `BR-02-01` | 0 *double-booking* pada resource eksklusif | **PostgreSQL `EXCLUDE USING gist`** pada `appointment_resources` | `UI-02` tampil toast rapi saat menerima `PT409 SLOT_CONFLICT` |
| `BR-02-02` | Split buffer: 1 Prep `[0..30m)` vs 3 Core `[30..50m)` | **`rpc/get_availability`** & **`rpc/create_appointment`** | `UI-02` render 2 blok warna berbeda pada timeline resource |
| `BR-02-03` | Kontak `needs_human_clearance = true` dilarang booking | **`rpc/create_appointment`** (cek `contacts.needs_human_clearance` → `PT422`) | `UI-02` nonaktifkan tombol & tampil pesan eskalasi manager |
| `BR-02-04` | Deposit Hold TTL (4 jam) melepas slot saat lewat | **`rpc/create_appointment`** + **`rpc/update_appointment_status`** | `WF-04` sweeper memanggil `expire_unpaid` otomatis |
| `BR-02-09` | Check-in tunggal & idempoten (`DEC-006`) | **PostgreSQL Unique** `service_visits.appointment_id` + **`rpc/check_in`** | Tombol utama hanya di `UI-02`; klik ganda aman |
| `BR-03-05` | Redemption atomik, `balance >= 0`, tidak boleh kadaluarsa | **PostgreSQL Check** `remaining_units >= 0` + **`rpc/redeem_package`** | `UI-03` tampil error rapi `PT409 INSUFFICIENT_BALANCE` |
| `BR-03-06` | Pisah tegas `Cash Collected ≠ Deposit Applied ≠ Redeemed` | **`rpc/complete_checkout`** + **`v_kpi_revenue_integrity`** | `UI-03` & `UI-05` dilarang menjumlahkan cash + redeemed |
| `BR-03-07` | WA Balance Receipt generik CPA 1999 (0 teks klinis) | **`rpc/complete_checkout`** → `outbox_events (receipt.wa_send)` | `WF-02` memakai template baku 5 field `Q-07` |
| `BR-03-08` | Ledger append-only & Void/Adjust khusus `manager`/`owner` | **PostgreSQL Trigger** blokir `UPDATE/DELETE` + **`rpc/adjust_package`** | `UI-03` sembunyikan/tampilkan badge locked untuk `staff` (`PT403`) |
| `BR-04-01` | Pesan komersial wajib `marketing_opt_in = true` (PDPA 2024) | **`consent_records`** (append-only) + **`rpc/set_marketing_opt_in`** | `WF-03` cek `marketing_opt_in` tepat sebelum kirim marketing |
| `BR-04-03` | Closed-Loop Review: 4–5★ Google vs 1–3★ Private Manager Alert | **`rpc/record_review`** + tabel `reviews` (`Q-08`) | `UI-04` tampil alert 1–3★ hanya untuk `manager`/`owner` |

---

## 4. Inventaris 5 Layar GUI (`UI-01`–`UI-05`), States & RBAC 3 Role

**Stack GUI Terkunci (`DEC-011`):** `Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui` — dibangun **mock-first** oleh Fakhrel (D3) menggunakan *data adapter* (`NEXT_PUBLIC_USE_MOCK_DATA=true|false`) agar perpindahan dari 13 Frozen JSON Fixtures (Bagian 7) ke Supabase REST/RPC + Webhook n8n Said cukup mengganti `env`.

### 4.1 Spesifikasi 5 Layar Inti

| Screen ID | Nama Layar & Route | Elemen UI Wajib | State UI yang Wajib Berfungsi |
|---|---|---|---|
| **`UI-01`** | **Lead Inbox & Pipeline** (`/leads`) | Filter status (`New`, `Qualified`, `Needs Clearance`, `Won`, `Lost`), badge *System vs Human Response Time*, **Drawer/Panel Simulator WA Deterministik** (kirim webhook *Sarah* / *Aina* + klik 3 tombol kualifikasi + tampil *Price-Range Card* — bukti `FR-01-03` & `DEC-010`), panel chat + tombol `Human Takeover` (`rpc/human_reply_lead`), tombol `Clear Safety Flag` *(Manager/Owner)*, modal `Mark Lost` (wajib `loss_reason`), tombol `Convert to Booking`. | Empty, Loading, Active, `Needs_Human_Clearance` (banner merah), Converted. |
| **`UI-02`** | **Booking & Capacity Calendar** (`/bookings`) | Timeline harian 4 resource (**Prep Bed 1**, **Dr. Ong LCP**, **PicoSure #1**, **Room A**) memperlihatkan 2 warna blok **30m Prep + 20m Core**, modal `New Booking` + tampilan error rapi `SLOT_CONFLICT` (`409`) & `SAFETY_CLEARANCE_REQUIRED` (`422`), badge `Pending Deposit (TTL)` + tombol `Verify Deposit` (`rpc/record_deposit`), badge `WA Reminder H-24/H-3`, tombol **1-Klik `Check-In`** (`rpc/check_in`), aksi `Reschedule`/`Cancel`/`No-Show`. | Available, Slot Conflict (`409`, termasuk saat `Reschedule` ke slot terisi), Pending Deposit, Confirmed, Checked-In, No-Show. |
| **`UI-03`** | **Service Ops Queue & Checkout** (`/operations`) | Papan 4 kolom (`Waiting`, `Prep Numbing`, `In Progress`, `Ready for Checkout`), badge `Intake & PDPA Done`, tombol opsional `Walk-in Check-in`, **Modal Atomic Checkout (`rpc/complete_checkout`)** mendukung 2 mode utama: (1) *Ala-Carte + Deposit Offset `-RM100`* (*Sarah*), (2) *Split Redemption `-1` + Retail RM180* (*Chloe*) dengan pemisahan visual **`Cash Collected`**, **`Deposit Applied`**, **`Redeemed Value`**, dan preview **WA Balance Receipt CPA 1999 (`Q-07`)**, plus tombol `Adjust Package` *(Manager/Owner only)*. | Waiting, In Progress, Insufficient Balance (`409`), Role Blocked (`403`), Completed. |
| **`UI-04`** | **Customer Profile & Lifecycle** (`/lifecycle`) | Tab `Customer 360` (profil, riwayat kunjungan, saldo paket & expiry, toggle `PDPA Marketing Opt-In` + log `consent_records`), Tab `Action Queue` (daftar **Expiring / Low-Balance Packages**, **Rebooking Due H+30/H+45**, & **Private Manager Alerts 1–3★**), aksi `Simulate Review (5★ / 2★)`, `Snooze Reminder`, & `Resolve Alert` *(Manager/Owner)*. | Active Repeat, Low Balance / Expiring Alert, Private Recovery Alert (1–3★), Opted-Out. |
| **`UI-05`** | **Owner Revenue Overview** (`/dashboard`) | Filter periode (`7d` / `30d` / `all`), 6 Kartu KPI bersih (`Q-12`): (1) **Response Time (System vs Human)**, (2) **Lead Conversion Rate**, (3) **No-Show Rate**, (4) **Revenue Integrity (`Cash Collected` vs `Deposit Applied` vs `Redeemed Service Value`)**, (5) **Tier-1 Rebooking Rate**, (6) **Expiring Package Liability (Count & RM)** + tabel breakdown sumber lead. | Loading, Populated Demo Data, Empty Period (0 `NaN`). |

### 4.2 Matriks Hak Akses 3 Role (`RBAC` — Ditegakkan di PostgreSQL RLS & RPC)

| Aksi / RPC | `staff` | `manager` | `owner` |
|---|---|---|---|
| `UI-01`: `capture_lead`, `human_reply_lead`, `complete_followup`, `update_lead_status` *(non-clearance)* | Ya | Ya | Ya |
| `UI-01`: `update_lead_status(..., p_clear_safety_flag = true)` *(Clear *Aina*)* | **Ditolak (`PT403`)** | **Ya** | **Ya** |
| `UI-02`: `get_availability`, `create_appointment`, `record_deposit`, `update_appointment_status`, `check_in` | Ya | Ya | Ya |
| `UI-03`: `update_visit_status`, `redeem_package`, `complete_checkout` | Ya | Ya | Ya |
| `UI-03`: **`adjust_package`** *(Void / Koreksi Ledger append-only)* | **Ditolak (`PT403`)** | **Ya** *(wajib alasan)* | **Ya** *(wajib alasan)* |
| `UI-04`: `record_review`, `set_marketing_opt_in`, `manage_lifecycle_task` (`snooze_reminder`) | Ya | Ya | Ya |
| `UI-04`: `manage_lifecycle_task` (`resolve_service_recovery` — Alert 1–3★) | **Ditolak (`PT403`)** | **Ya** | **Ya** |
| `UI-05`: Baca 6 SQL Views Owner Dashboard (`v_kpi_*`) | **Ditolak (`redirect`)** | Ya | **Ya (Utama)** |

---

## 5. Kontrak Teknis Terpadu: Skema DB, Parameter `Q-xx`, 16 RPC, 8 Views & 5 Workflow n8n

### 5.1 Konvensi Auth, Header & Error Standar
- **Headers Supabase:** `Authorization: Bearer <supabase_jwt>`, `apikey: <supabase_anon_key>`, `Content-Type: application/json`.
- **JWT Claims Wajib:** `tenant_id` (UUID) dan `role` (`staff` | `manager` | `owner`).
- **Format Error Seragam:** `{ "code": "<PTxxx>", "message": "<BUSINESS_CODE>", "details": "<context>", "hint": "<hint_or_null>" }`.
- **4 Error Bisnis Wajib:** `PT409 SLOT_CONFLICT`, `PT422 SAFETY_CLEARANCE_REQUIRED`, `PT409 INSUFFICIENT_BALANCE`, `PT403 ROLE_NOT_ALLOWED`.

### 5.2 Delta Skema DB Minimum (di Atas §4 Said v0.2) & Parameter Terkunci (`Q-02`, `Q-07`, `Q-08`, `Q-09`, `Q-12`)

**A. Tambahan Kolom & Tabel Minimum di Atas 19 Tabel §4 Said v0.2:**

| Tabel (`§4` Said) | Penambahan Kolom / Tabel Baku (`v1.2`) | Tujuan / Ref Spec |
|---|---|---|
| `contacts` | `needs_human_clearance boolean default false`, `marketing_opt_in boolean default false`, `lifecycle_stage text default 'new_lead'` | Disinkronkan oleh RPC saat menulis `consent_records` agar query PostgREST `select=*,contact:contacts(*)` 100% konsisten (`BR-01-02`, `BR-02-03`). |
| `leads` | `bot_paused boolean default false`, `loss_reason text`, `system_first_response_sec int`, `human_first_response_sec int`, `service_interest text`, `qualification_tier text` | `BR-01-02`, `BR-01-08`, `BR-01-09`, `v_kpi_response_time`. |
| `consent_records` | `consent_type text` (`service_waiver` / `marketing_opt_in` / `safety_clearance`), `granted boolean`, `needs_human_clearance boolean default false`, `evidence_source text` | Append-only audit PDPA 2024 & safety clearance. |
| `services` | `item_type text check (item_type in ('service','retail'))`, `core_duration_minutes int`, `prep_buffer_minutes int`, `indicative_price_myr numeric(10,2)`, `deposit_amount_myr numeric(10,2)` | Membedakan treatment (*Pico Laser*) dari retail (*Recovery Cream*) & split buffer (`BR-02-02`). |
| `appointments` | `deposit_status text`, `deposit_amount_myr numeric(10,2)`, `deposit_expires_at timestamptz`, `attribution_source text`, `client_confirmed_via_wa boolean default false` | `BR-02-04`, `BR-04-09`, `v_kpi_rebooking`. |
| `service_visits` | `visit_status text` (`waiting`/`prep_numbing`/`in_progress`/`ready_for_checkout`/`completed`), `intake_completed boolean default false`, `receipt_number text`, `retail_payment_method text`, `cash_collected_myr numeric(10,2) default 0`, `deposit_applied_myr numeric(10,2) default 0`, `redeemed_value_myr numeric(10,2) default 0` | `FR-03-05`, `FR-03-07`, `FR-03-10`, `v_kpi_revenue_integrity` (unique `appointment_id` ketika tidak null). |
| `package_accounts` | `package_name text`, `total_units int`, `unit_value_myr numeric(10,2)`, `expiry_date date`, `status text` (`active`/`depleted`/`expired`) | `FR-04-07`, `FR-04-08`, `v_kpi_packages_expiring`. |
| **`reviews` (Tabel Baru)** | `id uuid pk`, `tenant_id uuid`, `visit_id uuid fk`, `contact_id uuid fk`, `rating int check (rating between 1 and 5)`, `comment text`, `routing_action text` (`google_link_sent`/`private_manager_alert`), `resolved_by_manager boolean default false`, `resolution_note text`, `created_at timestamptz` | Mengunci skema review `Q-08` tanpa ambiguitas (`FR-04-06`). |

**B. Jawaban Final D3 atas 5 Parameter Terbuka Said (`Q-02`, `Q-07`, `Q-08`, `Q-09`, `Q-12`):**

| ID | Pertanyaan Said | Keputusan Terkunci untuk Demo 40 Hari (1 Klinik KL) |
|---|---|---|
| **`Q-02`** | 2 aturan routing lead | **Rule 1 (Standard):** Inquiry Pico Laser / umum → *round-robin* ke `staff` (`Nadia Kamal`). **Rule 2 (Safety — `BR-01-02`):** Keyword medis/hamil (`pregnant`, `mengandung`, `rash`, `bengkak`, `allergy`, `reaction`) → `status = needs_human_clearance`, `bot_paused = true`, route langsung ke `manager` (`Evelyn Chong`). |
| **`Q-07`** | Template WA Receipt CPA 1999 | Zero clinical details; 5 field wajib + Ref: `"Hi [Nama], terima kasih atas kunjungan Anda di Lumière Aesthetic Clinic. Layanan: [Nama Layanan Generik, mis. Laser Session]. Unit dipotong: -1 sesi. Sisa saldo paket Anda: [X/Y] sesi (berlaku s.d. [DD MMM YYYY]). Ref: [OPR-XXXX]."` |
| **`Q-08`** | Aturan review 4–5★ vs 1–3★ | Tanya skor internal 1–5 di WA dulu. **4–5★:** ucapan terima kasih + tautan Google Review. **1–3★:** permintaan maaf sopan + *Private Manager Service Recovery Alert* ke `manager`/`owner` (tanpa melarang review publik). |
| **`Q-09`** | Interval rebooking & expiry | (1) **Pico Laser:** rebooking `H+30 hari`; (2) **Post-Laser Recovery Cream (Retail):** replenishment `H+45 hari`; (3) **Package Alert:** peringatan saat `remaining_units <= 1` ATAU `expiry_date` tinggal `H-30` & `H-14`. |
| **`Q-12`** | Definisi 6 SQL Views `UI-05` | Seluruh view memakai kolom `period_key` (`7d` / `30d` / `all`, atau `current` untuk expiring) dengan definisi rinci pada **§5.4B**. |

### 5.3 Tabel Signature Kontrak 16 SQL RPC (`POST /rest/v1/rpc/<nama>`)

| No. | Layar | Nama RPC | Parameter Input Wajib/Opsional | Idempotency / Role | State Change & Outbox Event |
|---|---|---|---|---|---|
| 1 | `UI-01` | `capture_lead` | `(p_provider_message_id, p_whatsapp_e164, p_full_name, p_source, p_message_text, p_qualification_step?, p_service_interest?)` | Unique `provider_message_id` / `n8n_service`, all roles | Upsert `contacts`, insert `inbound_events` + `leads` + `lead_activities`, cek keyword `BR-01-02` (`needs_human_clearance` + `bot_paused`), auto-assign Rule 1/2 (`Q-02`), hitung `system_first_response_sec`. |
| 2 | `UI-01` | `update_lead_status` | `(p_lead_id, p_new_status, p_loss_reason?, p_clear_safety_flag?)` | `clear_safety_flag`: `manager`/`owner` only (`PT403`) | Validasi `loss_reason` jika `lost`; jika `clear_safety_flag = true` → append `consent_records` & set `contacts.needs_human_clearance = false`; jika `won` → cancel pending follow-ups & emit `lead.converted`. |
| 3 | `UI-01` | `human_reply_lead` | `(p_lead_id, p_message_text, p_pause_bot default true)` | All roles | Set `leads.bot_paused = p_pause_bot`, isi `human_first_response_sec` (jika null), cancel pending `followup_tasks`, tulis ke `lead_activities` & `messages`. |
| 4 | `UI-01` | `complete_followup` | `(p_task_id, p_outcome)` | All roles | Set `followup_tasks.status = 'completed'` + catatan `p_outcome`. |
| 5 | `UI-02` | `get_availability` | `(p_service_id, p_date)` | Read-only / all roles | Kembalikan slot valid bebas bentrok pada 1 Prep Resource `[0..30m)` + 3 Core Resources `[30..50m)`. |
| 6 | `UI-02` | `create_appointment` | `(p_contact_id, p_lead_id?, p_service_id, p_prep_start_at, p_require_deposit, p_attribution_source?)` | All roles | Cek `contacts.needs_human_clearance` (`PT422`); 1 transaksi insert `appointments` + **4 baris `appointment_resources`** (`EXCLUDE USING gist` → `PT409 SLOT_CONFLICT`); jika `p_require_deposit = true` → `pending_deposit` (TTL 4h), else `confirmed` + emit `appointment.confirmed`. |
| 7 | `UI-02` | `record_deposit` | `(p_appointment_id, p_amount_myr, p_payment_method)` | All roles | Set `deposit_status = 'paid'`, `appointments.status = 'confirmed'`, emit `appointment.confirmed`. |
| 8 | `UI-02` | `update_appointment_status` | `(p_appointment_id, p_action, p_new_prep_start_at?, p_reason?)` | `p_action` ∈ `reschedule \| cancel \| no_show \| expire_unpaid` | `cancel`/`expire_unpaid` hapus baris `appointment_resources` atomik; `reschedule` tukar 4 baris lock atomik (`PT409` jika bentrok); `no_show` tandai status. |
| 9 | `UI-02` / `UI-03` | `check_in` | `(p_appointment_id?, p_idempotency_key, p_walkin_contact_id?, p_walkin_service_id?)` | Unique `idempotency_key` & `service_visits.appointment_id` / all roles | Jika `p_appointment_id` ada (1-tap `UI-02`): set `appointments.status = 'checked_in'`, buat `service_visits (waiting)`, emit `appointment.checked_in`. Jika null (`UI-03` walk-in): buat `service_visits (waiting)` tanpa appointment. |
| 10 | `UI-03` | `update_visit_status` | `(p_visit_id, p_new_status)` | All roles | Transisi `waiting → prep_numbing → in_progress → ready_for_checkout` + catat timestamp tahap. |
| 11 | `UI-03` | `redeem_package` | `(p_package_account_id, p_idempotency_key, p_visit_id, p_units default 1)` | Unique `idempotency_key` / Spike `S-01` & dipanggil internal `complete_checkout` | Cek `remaining_units >= p_units` & `expiry_date >= current_date` (`PT409 INSUFFICIENT_BALANCE`), insert append-only `redemption_transactions (-p_units)`, kurangi `package_accounts.remaining_units` atomik. |
| 12 | `UI-03` | **`complete_checkout`** | `(p_visit_id, p_idempotency_key, p_settlement_mode, p_package_account_id?, p_units_to_redeem?, p_retail_items_json?, p_cash_payment_method?)` | Unique `idempotency_key` / all roles | **1 transaksi PostgreSQL atomik:** (a) jika `package_redemption_split` → panggil `redeem_package`, hitung `redeemed_value_myr`; (b) jika `ala_carte_with_deposit` → hitung `deposit_applied_myr` + net `cash_collected_myr`; (c) tambahkan retail ke `cash_collected_myr`; (d) terbitkan `receipt_number (OPR-YYYY-XXXX)`, set `visit_status = 'completed'`, emit `receipt.wa_send` & `visit.completed`. |
| 13 | `UI-03` | `adjust_package` | `(p_package_account_id, p_units_delta, p_reason)` | **`manager` / `owner` ONLY** (`PT403 ROLE_NOT_ALLOWED`) | Wajib `p_reason`; tulis baris kompensasi append-only ke `redemption_transactions`, ubah saldo `package_accounts`, tulis `audit_log`. |
| 14 | `UI-04` | `record_review` | `(p_visit_id, p_rating, p_comment?)` | All roles | Insert ke tabel `reviews`; jika `4–5` → `routing_action = 'google_link_sent'`; jika `1–3` → `routing_action = 'private_manager_alert'` + buat `followup_tasks` khusus `manager`. |
| 15 | `UI-04` | `set_marketing_opt_in` | `(p_contact_id, p_granted, p_source)` | All roles | Append baris baru ke `consent_records` (`consent_type = 'marketing_opt_in'`) + sinkronkan `contacts.marketing_opt_in`. |
| 16 | `UI-04` | `manage_lifecycle_task` | `(p_task_id, p_action, p_note?, p_snooze_until?)` | `resolve_service_recovery`: `manager`/`owner` only (`PT403`) | `snooze_reminder` geser `due_at`; `resolve_service_recovery` tandai review alert 1–3★ selesai + catat `p_note`. |

### 5.4 Kontrak 8 SQL Views (`GET /rest/v1/<nama>`)

**A. 2 Views Operasional `UI-04 Customer Lifecycle`:**
1. **`v_lifecycle_expiring_packages`:** `package_account_id`, `contact_id`, `full_name`, `whatsapp_e164`, `package_name`, `remaining_units`, `total_units`, `at_risk_value_myr`, `expiry_date`, `days_to_expiry`, `alert_stage`.
2. **`v_lifecycle_rebooking_due`:** `task_id`, `contact_id`, `full_name`, `whatsapp_e164`, `rule_name`, `interval_days`, `next_due_date`, `remaining_units`, `status`.

**B. 6 Views KPI `UI-05 Owner Dashboard` (`Q-12` Final — semua mendukung filter `GET /rest/v1/<view>?period_key=eq.30d`):**
3. **`v_kpi_response_time`:** `period_key` (`7d`/`30d`/`all`), `median_system_first_response_sec`, `median_human_first_response_sec`, `total_leads_measured`, `sla_under_60s_pct`.
4. **`v_kpi_conversion`:** `period_key`, `total_leads`, `qualified_leads`, `won_leads`, `lost_leads`, `open_leads`, `conversion_rate_pct`, `breakdown_by_source` (JSONB).
5. **`v_kpi_noshow`:** `period_key`, `confirmed_appointments`, `checked_in_count`, `no_show_count`, `noshow_rate_pct`.
6. **`v_kpi_revenue_integrity`:** `period_key`, `currency`, `total_cash_collected_myr` (retail + ala-carte net + paket baru), `total_deposit_applied_myr` (deposit terpakai saat checkout), `total_redeemed_value_myr` (nilai sesi paket — **terpisah total dari cash!**), `completed_visits_count`.
7. **`v_kpi_rebooking`:** `period_key`, `completed_visits_eligible`, `tier1_attributed_rebookings`, `rebooking_rate_pct`.
8. **`v_kpi_packages_expiring`:** `period_key` (`current`), `as_of_date`, `expiring_accounts_count`, `low_balance_accounts_count`, `at_risk_liability_myr`.

### 5.5 Inventaris 5 Workflow n8n Demo (`WF-01`–`WF-05`) & Wiring Simulator GUI
- **Jalur Tombol `Simulate Inbound WA` di `UI-01`:** Saat `NEXT_PUBLIC_USE_MOCK_DATA=true`, GUI memproses fixture lokal (Bagian 7). Saat `NEXT_PUBLIC_USE_MOCK_DATA=false`, GUI mengirim `POST` payload format Meta Cloud API ke **`NEXT_PUBLIC_N8N_WA_SIMULATOR_URL` (`POST <n8n>/webhook/demo-wa-inbound`)**, lalu `WF-01` memanggil `rpc/capture_lead` menggunakan service key backend (sehingga alur live 100% meniru produksi Meta!).

| Workflow ID | Trigger n8n | `outbox_events` / Tabel Dibaca | Aksi n8n (Stateless — Tidak Menyimpan Master Data) |
|---|---|---|---|
| **`WF-01`** | Webhook `POST /webhook/demo-wa-inbound` | Payload Meta Cloud API | Normalisasi E.164 → panggil `rpc/capture_lead` (`idempotency_key = provider_message_id`) → jika `bot_paused = false`, tulis simulasi balasan tombol kualifikasi / *Price-Range Card* ke `messages` (`queued → sent → delivered`). |
| **`WF-02`** | Polling `outbox_events` (`SKIP LOCKED`, tiap 5–10 dtk) | `lead.converted`, `appointment.confirmed`, `appointment.checked_in`, `receipt.wa_send`, `visit.completed` | (1) `appointment.confirmed`: tulis WA konfirmasi + jadwalkan `scheduled_messages` H-24 & H-3; (2) `receipt.wa_send`: tulis WA Balance Receipt CPA 1999 (`Q-07`); (3) `visit.completed`: jadwalkan Aftercare Pico Laser, Review Survey H+24, & task Rebooking `H+30`/`H+45`. |
| **`WF-03`** | Cron (tiap 1 mnt di Demo) | `scheduled_messages` & `followup_tasks` jatuh tempo | Cek `bot_paused = false`, cek `marketing_opt_in = true` bila kategori `marketing`, cek belum punya booking masa depan untuk `rebooking` → tulis simulasi ke `messages` (dedup `(contact, kind, ref_id)`). |
| **`WF-04`** | Cron (tiap 5 mnt di Demo) | `appointments` (`pending_deposit` & `deposit_expires_at < now()`) | Panggil `rpc/update_appointment_status(..., 'expire_unpaid')` untuk melepas 4 baris `appointment_resources` secara atomik. |
| **`WF-05`** | Cron harian / Trigger manual demo | `v_lifecycle_expiring_packages` | Tulis simulasi WA Utility Alert (`H-30` / `H-14` / `remaining <= 1`) ke `messages` dengan dedup `(contact, kind, ref_id)`. |

---

## 6. Rencana Kerja Paralel, Acceptance Criteria (`AC-01`–`AC-04`) & DoD

### 6.1 Formalisasi 5 Kriteria Penerimaan Teknis (`AC-xx` — Selaras Spike §9 Said)

| AC-ID | Spike Terkait | Kriteria Lulus Wajib (Pass / Fail) |
|---|---|---|
| **`AC-01-1`** | `S-02` | Pengiriman ulang webhook dengan `provider_message_id` sama menghasilkan 0 duplikat `contacts`/`leads`/balasan WA, dan status pesan tidak berurutan (`delivered` sebelum `sent`) ditangani aman tanpa regress status. |
| **`AC-01-4`** | `S-03` | Pengujian dengan 2 `tenant_id` dummy membuktikan JWT Tenant A mengembalikan 0 baris data milik Tenant B pada seluruh tabel & 8 views (RLS aktif 100%). |
| **`AC-02-1`** | `S-01` | ≥50 request paralel `rpc/create_appointment` pada slot yang sama menghasilkan tepat **1 sukses (4 baris `appointment_resources`)** dan **49 error `PT409 SLOT_CONFLICT`**; 0 *double-booking* & 0 baris yatim. |
| **`AC-03-1`** | `S-01` | ≥50 request paralel `rpc/redeem_package` pada akun saldo 1 menghasilkan tepat **1 sukses (`balance = 0`)** dan **49 error `PT409 INSUFFICIENT_BALANCE`** (atau hit idempoten); 0 saldo negatif & trigger menolak `UPDATE/DELETE` ledger. |
| **`AC-04-1`** | QA Gate C | Pada checkout *Sarah* (`Cash RM500`, `Deposit Applied RM100`, `Redeemed RM0`) & *Chloe* (`Cash RM180`, `Redeemed RM600`), `v_kpi_revenue_integrity` memisahkan ketiga nilai 100% akurat; Review 5★ → Google link, 2★ → Private Manager Alert; 0 teks klinis di seluruh `messages`. |

### 6.2 Jadwal Paralel Hari 18–40 & Gates

| Fase | Target Hari | Jalur Kerja Said (D2 — Backend & n8n) | Jalur Kerja Fakhrel (D3 — GUI & Video) | Gate / Checkpoint |
|---|---|---|---|---|
| **3.1 Contract Freeze & Spikes** | Hari 18–22 | Eksekusi **Spikes `S-01`–`S-04`** (lulus `AC-01-1`, `AC-01-4`, `AC-02-1`, `AC-03-1`). Migrasi SQL lengkap (§5.2) + 8 views + seed 4 karakter (§7.1). | Inisialisasi Next.js + TS + Tailwind + shadcn/ui; import 13 Frozen JSON Fixtures (§7.2); bangun *data adapter* (`mock` ↔ `live`). | **Gate A (Hari 22):** Spikes `S-01`–`S-03` PASS & seluruh 16 RPC / 8 Views cocok field-by-field dengan fixture §7.2. |
| **3.2 Parallel Build** | Hari 23–31 | Implementasi **16 SQL RPC** & **5 Workflow n8n (`WF-01`–`WF-05`)**. | Bangun tuntas **`UI-01`–`UI-05`** + Simulator WA + Role Switcher memakai mock data. | **Gate B (Hari 31):** Mock GUI 5 layar lengkap & 16 RPC lolos uji lokal. |
| **3.3 Wiring & QA** | Hari 32–35 | Hubungkan `NEXT_PUBLIC_USE_MOCK_DATA=false` ke Supabase + `WF-01` n8n; bereskan bug integrasi & RBAC. | Jalankan **Demo QA Checklist** ([`demo-qa-and-video-storyboard.md`](./demo-qa-and-video-storyboard.md) Bag. 1) & verifikasi `AC-04-1`. | **Gate C (Hari 35):** End-to-end live tanpa error konsol + review 15 menit bersama Hanif (D1) & Said (D2). |
| **3.4 Video Production** | Hari 36–40 | Pastikan Supabase free / cadangan CLI lokal & n8n Docker siap H-1 (`S-04`). | Rekam **Video Demo 4:00–4:30 menit** + **Klip Outreach 60–90 detik** untuk Hanif (D1) mengikuti [`demo-qa-and-video-storyboard.md`](./demo-qa-and-video-storyboard.md). | **DoD Tahap 3 (Hari 40):** Video Demo + Klip Outreach siap menutup Pilot #1 menjelang transisi part-time (`DEC-005`). |

---

## 7. Lampiran Teknis: Seed Dataset Dummy MY & 13 Frozen JSON Fixtures

*Seluruh blok JSON di §7.2 berformat **strict RFC 8259 JSON** (0 komentar) sehingga dapat langsung di-import ke `src/mocks/` proyek Next.js dan dijadikan acuan exact payload oleh Said (D2).*

### 7.1 Seed Dataset Dummy Realistis Malaysia (`[DATA DUMMY DEMO]`)

| Entitas | ID Baku (UUID Demo) | Nilai Seed Dummy | Peran dalam Demo (Opsi A — 0 Plot Hole) |
|---|---|---|---|
| **Tenant** | `11111111-1111-4111-8111-111111111111` | `Lumière Aesthetic Clinic — Kuala Lumpur` (`Asia/Kuala_Lumpur`, `MYR`) | Tenant utama Demo (`tenant_id` #2 dipakai internal Said untuk uji RLS `S-03`) |
| **User — Staff** | `22222222-2222-4222-8222-222222222201` | `Nadia Kamal` (`staff@lumiere.my`, `role = staff`) | Front-Desk / Aesthetic Consultant (diblokir `PT403` untuk `adjust_package`, clearance, & `UI-05`) |
| **User — Manager** | `22222222-2222-4222-8222-222222222202` | `Evelyn Chong` (`manager@lumiere.my`, `role = manager`) | Clinic Manager (penerima `needs_human_clearance` & 1–3★ Private Alert; boleh `adjust_package`) |
| **User — Owner** | `22222222-2222-4222-8222-222222222203` | `Dr. Ong Wei Lun` (`owner@lumiere.my`, `role = owner`) | Owner & LCP Doctor (pengguna utama `UI-05 Owner Dashboard`) |
| **Service Utama** | `33333333-3333-4333-8333-333333333301` | `Pico Laser Pigmentation` (`item_type = service`, `prep = 30m`, `core = 20m`, ala-carte `RM600`, paket 5 sesi `RM3,000`, deposit `RM100`) | Layanan 4-row split lock (`1 Prep + 3 Core Resources`, `BR-02-02`) |
| **Retail Add-on** | `33333333-3333-4333-8333-333333333302` | `Post-Laser Recovery Cream` (`item_type = retail`, `RM180.00`, replenishment `45 hari`) | Item Split Payment Checkout (`Cash Collected`) |
| **Resource 1 (Prep)** | `44444444-4444-4444-8444-444444444401` | `Prep Bed 1 — Nurse Mei` (`type = prep_bed`) | Terkunci menit `[0..30)` saat booking Pico Laser |
| **Resource 2 (Doctor)** | `44444444-4444-4444-8444-444444444402` | `Dr. Ong Wei Lun (LCP)` (`type = doctor`) | Terkunci menit `[30..50)` — **tidak terblokir saat numbing!** |
| **Resource 3 (Machine)** | `44444444-4444-4444-8444-444444444403` | `PicoSure Pro #1` (`type = machine`) | Terkunci menit `[30..50)` |
| **Resource 4 (Room)** | `44444444-4444-4444-8444-444444444404` | `Laser Room A` (`type = room`) | Terkunci menit `[30..50)` |
| **Contact 1 (New Lead → Deposit Offset)** | `55555555-5555-4555-8555-555555555501` | `Sarah Lim` (`+60123456789`, `marketing_opt_in = true`) | Prospek IG baru → 3 tombol kualifikasi → Booking 4-row lock + Deposit RM100 → 1-Tap Check-In → Checkout Ala-Carte RM600 **− RM100 Deposit = RM500 Cash** |
| **Contact 2 (Package Split Checkout + 5★)** | `55555555-5555-4555-8555-555555555504` | `Chloe Tan` (`+60165554433`, `marketing_opt_in = true`) | Pemegang Paket 5 Sesi eksisting (`5/5`) di kolom `Ready for Checkout` `UI-03` → **Redeem `-1` (`5→4`, RM600)** + **Retail RM180 (`Cash`)** + WA Receipt → Aftercare + **5★ Google Review** + Rebooking `H+30`/`H+45` |
| **Contact 3 (Safety Escalation)** | `55555555-5555-4555-8555-555555555502` | `Aina Rahman` (`+60197654321`, `needs_human_clearance = true`) | Bukti `BR-01-02` & `BR-02-03` (*"5 months pregnant"* → `bot_paused`, route ke Manager, blokir `PT422`) |
| **Contact 4 (Expiring + 2★ Recovery)** | `55555555-5555-4555-8555-555555555503` | `Mei Ling Tan` (`+60178889900`, `marketing_opt_in = true`) | Paket sisa `1/5` habis dalam 12 hari + **Review 2★** Private Manager Alert |

### 7.2 Frozen JSON Fixtures (`FIX-00` s.d. `FIX-05` — Paritas 100% 16 RPC & 8 SQL Views)

#### `FIX-00A` — `WF-01` Inbound Meta Cloud API Simulator (`POST <n8n>/webhook/demo-wa-inbound`)

```json
{
  "sarah_inbound_meta_webhook": {
    "object": "whatsapp_business_account",
    "entry": [
      {
        "id": "WABA_DEMO_LUMIERE_MY",
        "changes": [
          {
            "field": "messages",
            "value": {
              "messaging_product": "whatsapp",
              "metadata": {
                "display_phone_number": "60322801234",
                "phone_number_id": "PHONE_ID_DEMO_01"
              },
              "contacts": [
                {
                  "profile": { "name": "Sarah Lim" },
                  "wa_id": "60123456789"
                }
              ],
              "messages": [
                {
                  "from": "60123456789",
                  "id": "wamid.DEMO_SARAH_20261218_001",
                  "timestamp": "1797588840",
                  "type": "text",
                  "text": {
                    "body": "Hi, saw your IG post on Pico Laser for pigmentation. How much is it and do you have Friday morning slot?"
                  }
                }
              ]
            }
          }
        ]
      }
    ]
  },
  "aina_safety_meta_webhook": {
    "object": "whatsapp_business_account",
    "entry": [
      {
        "id": "WABA_DEMO_LUMIERE_MY",
        "changes": [
          {
            "field": "messages",
            "value": {
              "messaging_product": "whatsapp",
              "metadata": {
                "display_phone_number": "60322801234",
                "phone_number_id": "PHONE_ID_DEMO_01"
              },
              "contacts": [
                {
                  "profile": { "name": "Aina Rahman" },
                  "wa_id": "60197654321"
                }
              ],
              "messages": [
                {
                  "from": "60197654321",
                  "id": "wamid.DEMO_AINA_20261218_002",
                  "timestamp": "1797589200",
                  "type": "text",
                  "text": {
                    "body": "Hi, I am 5 months pregnant and having dark spots, is Pico Laser safe for me?"
                  }
                }
              ]
            }
          }
        ]
      }
    ]
  }
}
```

#### `FIX-00B` — Alur Kualifikasi Tombol/List Deterministik 3 Langkah + Price-Range Card (`FR-01-03`)

```json
{
  "deterministic_qualification_steps": [
    {
      "step": 1,
      "bot_prompt": "Welcome to Lumière Aesthetic Clinic KL! Please select your main skin goal:",
      "interactive_type": "list",
      "options": ["Pigmentation / Dark Spots", "Acne Scars", "General Skin Brightening"],
      "selected_by_sarah": "Pigmentation / Dark Spots"
    },
    {
      "step": 2,
      "bot_prompt": "Here is our doctor-approved indicative guide for Pico Laser Pigmentation: Single Session RM600 | 5-Session Package RM3,000 (RM600/session). Final treatment plan is confirmed after LCP Doctor assessment. Preferred time?",
      "interactive_type": "button",
      "price_range_card_approved": true,
      "options": ["Weekday Morning", "Weekday Afternoon", "Weekend Slot"],
      "selected_by_sarah": "Weekday Morning"
    },
    {
      "step": 3,
      "bot_prompt": "Have you done laser treatment in the last 4 weeks or have any medical/pregnancy precautions?",
      "interactive_type": "button",
      "options": ["No Precautions — Ready to Book", "Yes — Speak to Consultant"],
      "selected_by_sarah": "No Precautions — Ready to Book",
      "result_status": "qualified",
      "qualification_tier": "hot"
    }
  ]
}
```

#### `FIX-01A` — `UI-01` `GET /rest/v1/leads?select=*,contact:contacts(*)`

```json
[
  {
    "id": "66666666-6666-4666-8666-666666666601",
    "tenant_id": "11111111-1111-4111-8111-111111111111",
    "contact_id": "55555555-5555-4555-8555-555555555501",
    "status": "qualified",
    "source": "meta_ads_ig",
    "service_interest": "Pico Laser Pigmentation",
    "qualification_tier": "hot",
    "assignee_id": "22222222-2222-4222-8222-222222222201",
    "assignee_name": "Nadia Kamal",
    "bot_paused": false,
    "loss_reason": null,
    "first_inbound_at": "2026-12-18T02:14:00Z",
    "first_reply_at": "2026-12-18T02:14:07Z",
    "system_first_response_sec": 7,
    "human_first_response_sec": null,
    "next_followup_at": "2026-12-19T02:15:00Z",
    "contact": {
      "id": "55555555-5555-4555-8555-555555555501",
      "full_name": "Sarah Lim",
      "whatsapp_e164": "+60123456789",
      "preferred_language": "EN",
      "lifecycle_stage": "qualified",
      "marketing_opt_in": true,
      "needs_human_clearance": false
    }
  },
  {
    "id": "66666666-6666-4666-8666-666666666602",
    "tenant_id": "11111111-1111-4111-8111-111111111111",
    "contact_id": "55555555-5555-4555-8555-555555555502",
    "status": "needs_human_clearance",
    "source": "whatsapp",
    "service_interest": "Pico Laser Pigmentation",
    "qualification_tier": "warm",
    "assignee_id": "22222222-2222-4222-8222-222222222202",
    "assignee_name": "Evelyn Chong",
    "bot_paused": true,
    "loss_reason": null,
    "first_inbound_at": "2026-12-18T02:20:00Z",
    "first_reply_at": "2026-12-18T02:20:05Z",
    "system_first_response_sec": 5,
    "human_first_response_sec": 210,
    "next_followup_at": null,
    "contact": {
      "id": "55555555-5555-4555-8555-555555555502",
      "full_name": "Aina Rahman",
      "whatsapp_e164": "+60197654321",
      "preferred_language": "EN",
      "lifecycle_stage": "new_lead",
      "marketing_opt_in": false,
      "needs_human_clearance": true
    }
  }
]
```

#### `FIX-01B` — `UI-01` 4 RPC (`capture_lead`, `update_lead_status`, `human_reply_lead`, `complete_followup`)

```json
{
  "rpc_capture_lead": {
    "request": {
      "p_provider_message_id": "wamid.DEMO_SARAH_20261218_001",
      "p_whatsapp_e164": "+60123456789",
      "p_full_name": "Sarah Lim",
      "p_source": "meta_ads_ig",
      "p_message_text": "Hi, saw your IG post on Pico Laser for pigmentation.",
      "p_qualification_step": 3,
      "p_service_interest": "Pico Laser Pigmentation"
    },
    "response": {
      "deduplicated": false,
      "contact_id": "55555555-5555-4555-8555-555555555501",
      "lead_id": "66666666-6666-4666-8666-666666666601",
      "status": "qualified",
      "assigned_to_id": "22222222-2222-4222-8222-222222222201",
      "routing_rule_applied": "Q-02_rule_1_standard",
      "bot_paused": false,
      "system_first_response_sec": 7
    }
  },
  "rpc_update_lead_status_won": {
    "request": {
      "p_lead_id": "66666666-6666-4666-8666-666666666601",
      "p_new_status": "won",
      "p_loss_reason": null,
      "p_clear_safety_flag": false
    },
    "response": {
      "lead_id": "66666666-6666-4666-8666-666666666601",
      "status": "won",
      "followup_tasks_cancelled": 2,
      "outbox_event": {
        "event": "lead.converted",
        "idempotency_key": "ld_conv_66666666-6666-4666-8666-666666666601",
        "payload": {
          "contact_id": "55555555-5555-4555-8555-555555555501",
          "full_name": "Sarah Lim",
          "whatsapp_e164": "+60123456789",
          "service_id": "33333333-3333-4333-8333-333333333301"
        }
      }
    }
  },
  "rpc_update_lead_status_clear_safety": {
    "request": {
      "p_lead_id": "66666666-6666-4666-8666-666666666602",
      "p_new_status": "qualified",
      "p_loss_reason": null,
      "p_clear_safety_flag": true
    },
    "response_manager_ok": {
      "lead_id": "66666666-6666-4666-8666-666666666602",
      "status": "qualified",
      "contact_needs_human_clearance": false,
      "cleared_by": "Evelyn Chong"
    },
    "error_staff_blocked": {
      "code": "PT403",
      "message": "ROLE_NOT_ALLOWED",
      "details": "role=staff cannot clear needs_human_clearance flag",
      "hint": "Switch to Clinic Manager or Owner account"
    }
  },
  "rpc_human_reply_lead": {
    "request": {
      "p_lead_id": "66666666-6666-4666-8666-666666666602",
      "p_message_text": "Hi Aina, Evelyn here (Clinic Manager). Because you are 5 months pregnant, Dr. Ong advises deferring laser treatments until post-delivery. We can book a gentle pregnancy-safe facial review instead.",
      "p_pause_bot": true
    },
    "response": {
      "lead_id": "66666666-6666-4666-8666-666666666602",
      "bot_paused": true,
      "human_first_response_sec": 210,
      "followup_tasks_cancelled": 1,
      "message_status": "delivered"
    }
  },
  "rpc_complete_followup": {
    "request": {
      "p_task_id": "f1111111-1111-4111-8111-111111111101",
      "p_outcome": "Client confirmed Friday 10:00 AM slot"
    },
    "response": {
      "task_id": "f1111111-1111-4111-8111-111111111101",
      "status": "completed",
      "completed_at": "2026-12-18T02:29:00Z"
    }
  }
}
```

#### `FIX-02A` — `UI-02` `POST /rest/v1/rpc/get_availability` (Split 1 Prep + 3 Core)

```json
{
  "request": {
    "p_service_id": "33333333-3333-4333-8333-333333333301",
    "p_date": "2026-12-18"
  },
  "response": {
    "service_id": "33333333-3333-4333-8333-333333333301",
    "service_name": "Pico Laser Pigmentation",
    "prep_buffer_minutes": 30,
    "core_duration_minutes": 20,
    "slots": [
      {
        "slot_id": "slot_20261218_1000",
        "prep_start_at": "2026-12-18T10:00:00+08:00",
        "prep_end_at": "2026-12-18T10:30:00+08:00",
        "core_start_at": "2026-12-18T10:30:00+08:00",
        "core_end_at": "2026-12-18T10:50:00+08:00",
        "available": true,
        "allocated_resources": [
          { "resource_id": "44444444-4444-4444-8444-444444444401", "name": "Prep Bed 1 — Nurse Mei", "phase": "prep_numbing" },
          { "resource_id": "44444444-4444-4444-8444-444444444402", "name": "Dr. Ong Wei Lun (LCP)", "phase": "core_treatment" },
          { "resource_id": "44444444-4444-4444-8444-444444444403", "name": "PicoSure Pro #1", "phase": "core_treatment" },
          { "resource_id": "44444444-4444-4444-8444-444444444404", "name": "Laser Room A", "phase": "core_treatment" }
        ]
      },
      {
        "slot_id": "slot_20261218_1030",
        "prep_start_at": "2026-12-18T10:30:00+08:00",
        "prep_end_at": "2026-12-18T11:00:00+08:00",
        "core_start_at": "2026-12-18T11:00:00+08:00",
        "core_end_at": "2026-12-18T11:20:00+08:00",
        "available": true,
        "allocated_resources": [
          { "resource_id": "44444444-4444-4444-8444-444444444401", "name": "Prep Bed 1 — Nurse Mei", "phase": "prep_numbing" },
          { "resource_id": "44444444-4444-4444-8444-444444444402", "name": "Dr. Ong Wei Lun (LCP)", "phase": "core_treatment" },
          { "resource_id": "44444444-4444-4444-8444-444444444403", "name": "PicoSure Pro #1", "phase": "core_treatment" },
          { "resource_id": "44444444-4444-4444-8444-444444444404", "name": "Laser Room A", "phase": "core_treatment" }
        ]
      }
    ]
  }
}
```

#### `FIX-02B` — `UI-02` `create_appointment` (4-Row Lock + Errors `PT409`/`PT422`) & `record_deposit`

```json
{
  "rpc_create_appointment": {
    "request": {
      "p_contact_id": "55555555-5555-4555-8555-555555555501",
      "p_lead_id": "66666666-6666-4666-8666-666666666601",
      "p_service_id": "33333333-3333-4333-8333-333333333301",
      "p_prep_start_at": "2026-12-18T10:00:00+08:00",
      "p_require_deposit": true,
      "p_attribution_source": "meta_ads_ig"
    },
    "response_pending_deposit": {
      "appointment_id": "77777777-7777-4777-8777-777777777701",
      "contact_id": "55555555-5555-4555-8555-555555555501",
      "status": "pending_deposit",
      "deposit_status": "pending",
      "deposit_amount_myr": 100.00,
      "deposit_expires_at": "2026-12-18T06:30:00Z",
      "resource_locks": [
        { "resource_id": "44444444-4444-4444-8444-444444444401", "during": "[2026-12-18T10:00:00+08:00,2026-12-18T10:30:00+08:00)" },
        { "resource_id": "44444444-4444-4444-8444-444444444402", "during": "[2026-12-18T10:30:00+08:00,2026-12-18T10:50:00+08:00)" },
        { "resource_id": "44444444-4444-4444-8444-444444444403", "during": "[2026-12-18T10:30:00+08:00,2026-12-18T10:50:00+08:00)" },
        { "resource_id": "44444444-4444-4444-8444-444444444404", "during": "[2026-12-18T10:30:00+08:00,2026-12-18T10:50:00+08:00)" }
      ]
    },
    "error_slot_conflict": {
      "code": "PT409",
      "message": "SLOT_CONFLICT",
      "details": "resource=PicoSure Pro #1 (44444444-4444-4444-8444-444444444403) overlaps [10:30,10:50)",
      "hint": "Select another available time slot"
    },
    "error_safety_clearance": {
      "code": "PT422",
      "message": "SAFETY_CLEARANCE_REQUIRED",
      "details": "contact_id=55555555-5555-4555-8555-555555555502 has needs_human_clearance=true",
      "hint": "Clinic Manager or LCP Doctor must clear clinical eligibility before booking"
    }
  },
  "rpc_record_deposit": {
    "request": {
      "p_appointment_id": "77777777-7777-4777-8777-777777777701",
      "p_amount_myr": 100.00,
      "p_payment_method": "duitnow_qr"
    },
    "response": {
      "appointment_id": "77777777-7777-4777-8777-777777777701",
      "status": "confirmed",
      "deposit_status": "paid",
      "deposit_amount_myr": 100.00,
      "client_confirmed_via_wa": true,
      "reminders_scheduled": ["H-24 (delivered)", "H-3 (delivered)"],
      "outbox_event": { "event": "appointment.confirmed" }
    }
  }
}
```

#### `FIX-02C` — `UI-02` `update_appointment_status` & `check_in` (1-Tap `UI-02` → `UI-03`)

```json
{
  "rpc_update_appointment_status": {
    "request_cancel": {
      "p_appointment_id": "77777777-7777-4777-8777-777777777799",
      "p_action": "cancel",
      "p_new_prep_start_at": null,
      "p_reason": "Client requested next week"
    },
    "response_cancel": {
      "appointment_id": "77777777-7777-4777-8777-777777777799",
      "status": "cancelled",
      "resource_locks_released": 4
    },
    "request_reschedule": {
      "p_appointment_id": "77777777-7777-4777-8777-777777777701",
      "p_action": "reschedule",
      "p_new_prep_start_at": "2026-12-18T10:30:00+08:00",
      "p_reason": "Client asked for a later slot"
    },
    "response_reschedule": {
      "appointment_id": "77777777-7777-4777-8777-777777777701",
      "status": "confirmed",
      "prep_start_at": "2026-12-18T10:30:00+08:00",
      "previous_prep_start_at": "2026-12-18T10:00:00+08:00",
      "resource_locks_released": 4,
      "resource_locks": [
        {
          "resource_id": "44444444-4444-4444-8444-444444444401",
          "during": "[2026-12-18T10:30:00+08:00,2026-12-18T11:00:00+08:00)"
        },
        {
          "resource_id": "44444444-4444-4444-8444-444444444402",
          "during": "[2026-12-18T11:00:00+08:00,2026-12-18T11:20:00+08:00)"
        },
        {
          "resource_id": "44444444-4444-4444-8444-444444444403",
          "during": "[2026-12-18T11:00:00+08:00,2026-12-18T11:20:00+08:00)"
        },
        {
          "resource_id": "44444444-4444-4444-8444-444444444404",
          "during": "[2026-12-18T11:00:00+08:00,2026-12-18T11:20:00+08:00)"
        }
      ],
      "outbox_event": {
        "event": "appointment.confirmed"
      }
    },
    "error_slot_conflict": {
      "code": "PT409",
      "message": "SLOT_CONFLICT",
      "details": "resource=PicoSure Pro #1 (44444444-4444-4444-8444-444444444403) overlaps [11:00,11:20)",
      "hint": "Original booking is unchanged — select another available time slot"
    }
  },
  "rpc_check_in": {
    "request_from_ui02": {
      "p_appointment_id": "77777777-7777-4777-8777-777777777701",
      "p_idempotency_key": "chk_apt_77777777-7777-4777-8777-777777777701",
      "p_walkin_contact_id": null,
      "p_walkin_service_id": null
    },
    "response": {
      "appointment_id": "77777777-7777-4777-8777-777777777701",
      "appointment_status": "checked_in",
      "checked_in_at": "2026-12-18T09:56:00+08:00",
      "service_visit_id": "88888888-8888-4888-8888-888888888801",
      "visit_status": "waiting",
      "outbox_event": {
        "event": "appointment.checked_in",
        "idempotency_key": "chk_apt_77777777-7777-4777-8777-777777777701"
      }
    }
  }
}
```

> **Skenario `reschedule` (ditambahkan 2026-12-12, `DEC-013`):** `FIX-02C` kini juga memuat `request_reschedule` / `response_reschedule` / `error_slot_conflict` untuk `p_action = 'reschedule'` pada RPC #8 (tanpa RPC/fixture baru — total tetap 16 RPC & 13 fixture). Contoh: appointment `…701` (*Sarah*) dipindah dari `10:00` ke `10:30`; 4 baris lock lama dilepas & 4 baris baru dikunci dalam satu transaksi, status tetap `confirmed`, emit ulang `appointment.confirmed` (`FR-02-07`). Jika slot tujuan sudah terisi → `PT409 SLOT_CONFLICT` dan booking lama **tidak berubah**. Pada Demo hanya booking `confirmed` yang bisa di-*reschedule*; `cancellation_cutoff_hours` & `max_reschedule_count` (`BR-02-06`) tidak ditegakkan (`DEFERRED`).

#### `FIX-03A` — `UI-03` `GET /rest/v1/service_visits` (*Sarah Lim* & *Chloe Tan*)

```json
[
  {
    "id": "88888888-8888-4888-8888-888888888801",
    "appointment_id": "77777777-7777-4777-8777-777777777701",
    "contact_id": "55555555-5555-4555-8555-555555555501",
    "contact_name": "Sarah Lim",
    "whatsapp_e164": "+60123456789",
    "service_name": "Pico Laser Pigmentation",
    "visit_status": "waiting",
    "intake_completed": true,
    "marketing_opt_in": true,
    "deposit_paid_myr": 100.00,
    "active_package_account": null,
    "checked_in_at": "2026-12-18T09:56:00+08:00"
  },
  {
    "id": "88888888-8888-4888-8888-888888888802",
    "appointment_id": "77777777-7777-4777-8777-777777777702",
    "contact_id": "55555555-5555-4555-8555-555555555504",
    "contact_name": "Chloe Tan",
    "whatsapp_e164": "+60165554433",
    "service_name": "Pico Laser Pigmentation",
    "visit_status": "ready_for_checkout",
    "intake_completed": true,
    "marketing_opt_in": true,
    "deposit_paid_myr": 0.00,
    "active_package_account": {
      "id": "99999999-9999-4999-8999-999999999901",
      "package_name": "Pico Laser 5-Session Package",
      "total_units": 5,
      "remaining_units": 5,
      "unit_value_myr": 600.00,
      "expiry_date": "2027-06-18",
      "status": "active"
    },
    "checked_in_at": "2026-12-18T09:05:00+08:00"
  }
]
```

#### `FIX-03B` — `UI-03` `update_visit_status` & `complete_checkout` Mode 1 (*Sarah*: Deposit Offset `-RM100`)

```json
{
  "rpc_update_visit_status": {
    "request": {
      "p_visit_id": "88888888-8888-4888-8888-888888888801",
      "p_new_status": "prep_numbing"
    },
    "response": {
      "visit_id": "88888888-8888-4888-8888-888888888801",
      "visit_status": "prep_numbing",
      "prep_started_at": "2026-12-18T10:00:00+08:00"
    }
  },
  "rpc_complete_checkout_sarah_deposit_offset": {
    "request": {
      "p_visit_id": "88888888-8888-4888-8888-888888888801",
      "p_idempotency_key": "chkout_vis_88888888-8888-4888-8888-888888888801",
      "p_settlement_mode": "ala_carte_with_deposit",
      "p_package_account_id": null,
      "p_units_to_redeem": 0,
      "p_retail_items_json": [],
      "p_cash_payment_method": "duitnow_qr"
    },
    "response": {
      "visit_id": "88888888-8888-4888-8888-888888888801",
      "visit_status": "completed",
      "receipt_number": "OPR-2026-0141",
      "receipt_disclaimer": "Operational Service & Balance Summary — Not an LHDN MyInvois Tax Invoice",
      "financial_summary": {
        "gross_bill_myr": 600.00,
        "deposit_applied_myr": 100.00,
        "cash_collected_myr": 500.00,
        "redeemed_value_myr": 0.00
      },
      "outbox_events": ["receipt.wa_send", "visit.completed"]
    }
  }
}
```

#### `FIX-03C` — `UI-03` `complete_checkout` Mode 2 (*Chloe*: Split Redemption + Retail), `redeem_package` (`S-01`) & `adjust_package` (`PT403`)

```json
{
  "rpc_complete_checkout_chloe_split_redemption": {
    "request": {
      "p_visit_id": "88888888-8888-4888-8888-888888888802",
      "p_idempotency_key": "chkout_vis_88888888-8888-4888-8888-888888888802",
      "p_settlement_mode": "package_redemption_split",
      "p_package_account_id": "99999999-9999-4999-8999-999999999901",
      "p_units_to_redeem": 1,
      "p_retail_items_json": [
        {
          "service_id": "33333333-3333-4333-8333-333333333302",
          "item_name": "Post-Laser Recovery Cream",
          "qty": 1,
          "unit_price_myr": 180.00
        }
      ],
      "p_cash_payment_method": "duitnow_qr"
    },
    "response": {
      "visit_id": "88888888-8888-4888-8888-888888888802",
      "visit_status": "completed",
      "receipt_number": "OPR-2026-0142",
      "receipt_disclaimer": "Operational Service & Balance Summary — Not an LHDN MyInvois Tax Invoice",
      "financial_summary": {
        "cash_collected_myr": 180.00,
        "deposit_applied_myr": 0.00,
        "redeemed_value_myr": 600.00
      },
      "redemption_ledger_entry": {
        "redemption_id": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaa01",
        "package_account_id": "99999999-9999-4999-8999-999999999901",
        "units_changed": -1,
        "balance_before": 5,
        "balance_after": 4,
        "expiry_date": "2027-06-18"
      },
      "wa_balance_receipt_simulated": {
        "status": "delivered",
        "template_category": "utility",
        "body": "Hi Chloe Tan, terima kasih atas kunjungan Anda di Lumière Aesthetic Clinic. Layanan: Laser Session. Unit dipotong: -1 sesi. Sisa saldo paket Anda: 4/5 sesi (berlaku s.d. 18 Jun 2027). Ref: OPR-2026-0142."
      },
      "outbox_events": ["receipt.wa_send", "visit.completed"]
    }
  },
  "rpc_redeem_package_standalone_s01": {
    "request": {
      "p_package_account_id": "99999999-9999-4999-8999-999999999901",
      "p_idempotency_key": "rdm_s01_test_001",
      "p_visit_id": "88888888-8888-4888-8888-888888888802",
      "p_units": 1
    },
    "error_insufficient_balance": {
      "code": "PT409",
      "message": "INSUFFICIENT_BALANCE",
      "details": "package_account_id=99999999-9999-4999-8999-999999999999 has remaining_units=0",
      "hint": "Collect regular payment or renew package before completing visit"
    }
  },
  "rpc_adjust_package": {
    "request_manager": {
      "p_package_account_id": "99999999-9999-4999-8999-999999999901",
      "p_units_delta": 1,
      "p_reason": "Duplicate click reversal approved by Clinic Manager"
    },
    "response_manager_ok": {
      "redemption_id": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaa02",
      "event_type": "void_reversal",
      "units_changed": 1,
      "balance_after": 5,
      "audit_logged": true
    },
    "error_staff_blocked": {
      "code": "PT403",
      "message": "ROLE_NOT_ALLOWED",
      "details": "role=staff cannot execute rpc/adjust_package",
      "hint": "Switch to Clinic Manager or Owner account to post a compensating ledger entry"
    }
  }
}
```

#### `FIX-04A` — `UI-04` 2 Views (`v_lifecycle_expiring_packages` & `v_lifecycle_rebooking_due`)

```json
{
  "v_lifecycle_expiring_packages": [
    {
      "package_account_id": "99999999-9999-4999-8999-999999999902",
      "contact_id": "55555555-5555-4555-8555-555555555503",
      "full_name": "Mei Ling Tan",
      "whatsapp_e164": "+60178889900",
      "package_name": "Pico Laser 5-Session Package",
      "remaining_units": 1,
      "total_units": 5,
      "at_risk_value_myr": 600.00,
      "expiry_date": "2026-12-30",
      "days_to_expiry": 12,
      "alert_stage": "H-14_sent"
    }
  ],
  "v_lifecycle_rebooking_due": [
    {
      "task_id": "f2222222-2222-4222-8222-222222222201",
      "contact_id": "55555555-5555-4555-8555-555555555504",
      "full_name": "Chloe Tan",
      "whatsapp_e164": "+60165554433",
      "rule_name": "Pico Laser Session (H+30)",
      "interval_days": 30,
      "next_due_date": "2027-01-17",
      "remaining_units": 4,
      "status": "scheduled"
    },
    {
      "task_id": "f2222222-2222-4222-8222-222222222202",
      "contact_id": "55555555-5555-4555-8555-555555555504",
      "full_name": "Chloe Tan",
      "whatsapp_e164": "+60165554433",
      "rule_name": "Post-Laser Recovery Cream Replenishment (H+45)",
      "interval_days": 45,
      "next_due_date": "2027-02-01",
      "remaining_units": null,
      "status": "scheduled"
    }
  ]
}
```

#### `FIX-04B` — `UI-04` 3 RPC (`record_review`, `set_marketing_opt_in`, `manage_lifecycle_task`)

```json
{
  "rpc_record_review_5_star_chloe": {
    "request": {
      "p_visit_id": "88888888-8888-4888-8888-888888888802",
      "p_rating": 5,
      "p_comment": "Smooth check-in, zero waiting after numbing, and transparent WhatsApp balance receipt!"
    },
    "response": {
      "review_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbb01",
      "routing_action": "google_link_sent",
      "wa_reply_simulated": "Thank you so much, Chloe! We are glad you had a great session. If you have a moment, we would love to hear your experience on Google: https://g.page/r/lumiere-kl-demo/review"
    }
  },
  "rpc_record_review_2_star_meiling": {
    "request": {
      "p_visit_id": "88888888-8888-4888-8888-888888888809",
      "p_rating": 2,
      "p_comment": "Waited 25 minutes before numbing cream started today."
    },
    "response": {
      "review_id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbb02",
      "routing_action": "private_manager_alert",
      "manager_task_id": "f3333333-3333-4333-8333-333333333301",
      "assigned_manager": "Evelyn Chong",
      "wa_reply_simulated": "Hi Mei Ling, thank you for letting us know honestly. We are truly sorry for the wait today. Our Clinic Manager Evelyn will reach out to you personally shortly to make this right."
    }
  },
  "rpc_set_marketing_opt_in": {
    "request": {
      "p_contact_id": "55555555-5555-4555-8555-555555555504",
      "p_granted": false,
      "p_source": "wa_stop_command"
    },
    "response": {
      "consent_record_id": "cccccccc-cccc-4ccc-8ccc-cccccccccc01",
      "contact_id": "55555555-5555-4555-8555-555555555504",
      "marketing_opt_in": false,
      "marketing_tasks_cancelled": 1
    }
  },
  "rpc_manage_lifecycle_task": {
    "request_resolve_recovery": {
      "p_task_id": "f3333333-3333-4333-8333-333333333301",
      "p_action": "resolve_service_recovery",
      "p_note": "Called Mei Ling, apologized personally, offered complimentary soothing mask on final session.",
      "p_snooze_until": null
    },
    "response": {
      "task_id": "f3333333-3333-4333-8333-333333333301",
      "status": "resolved",
      "resolved_by": "Evelyn Chong"
    }
  }
}
```

#### `FIX-05` — `UI-05` 6 SQL Views Owner Dashboard (`period_key = 30d` / `current`)

```json
{
  "v_kpi_response_time": {
    "period_key": "30d",
    "median_system_first_response_sec": 8,
    "median_human_first_response_sec": 245,
    "total_leads_measured": 124,
    "sla_under_60s_pct": 98.4
  },
  "v_kpi_conversion": {
    "period_key": "30d",
    "total_leads": 124,
    "qualified_leads": 86,
    "won_leads": 42,
    "lost_leads": 29,
    "open_leads": 15,
    "conversion_rate_pct": 48.8,
    "breakdown_by_source": [
      { "source": "meta_ads_ig", "leads": 68, "won": 24 },
      { "source": "whatsapp", "leads": 41, "won": 14 },
      { "source": "referral", "leads": 15, "won": 4 }
    ]
  },
  "v_kpi_noshow": {
    "period_key": "30d",
    "confirmed_appointments": 96,
    "checked_in_count": 90,
    "no_show_count": 6,
    "noshow_rate_pct": 6.25
  },
  "v_kpi_revenue_integrity": {
    "period_key": "30d",
    "currency": "MYR",
    "total_cash_collected_myr": 38950.00,
    "total_deposit_applied_myr": 4300.00,
    "total_redeemed_value_myr": 27600.00,
    "completed_visits_count": 91,
    "accounting_note": "Cash Collected, Deposit Applied, and Redeemed Service Value are tracked strictly separately (DEC-001)"
  },
  "v_kpi_rebooking": {
    "period_key": "30d",
    "completed_visits_eligible": 78,
    "tier1_attributed_rebookings": 34,
    "rebooking_rate_pct": 43.6
  },
  "v_kpi_packages_expiring": {
    "period_key": "current",
    "as_of_date": "2026-12-18",
    "expiring_accounts_count": 7,
    "low_balance_accounts_count": 11,
    "at_risk_liability_myr": 9600.00
  }
}
```

# Cross-Subsector Common Patterns (Sintesis Gelombang 1 — Tier A Malaysia)
## Cetak Biru Standarisasi 80/20 Menuju Tahap 2 (4 Package Specs) & 1 Dokumen Teknis Said (D2)

**Dokumen:** `cross-subsector-common-patterns.md`  
**Owner:** Domain 3 — Product & Business Operations  
**Status:** `Sintesis Gelombang 1 Selesai (Hipotesis Berbasis 27 Operator Publik MY) — Siap Input Tahap 2`  
**Dokumen Sumber Tier A:**
- [`subsector-aesthetic-clinic.md`](./subsector-aesthetic-clinic.md) *(Tier A #1 — 9 operator KL/Selangor, Penang, JB)*
- [`subsector-med-spa-skin-center.md`](./subsector-med-spa-skin-center.md) *(Tier A #2 — 8 operator KL/Selangor, Penang, JB)*
- [`subsector-boutique-pilates.md`](./subsector-boutique-pilates.md) *(Tier A #3 — 10 operator KL/Selangor, Penang, JB)*

**Dokumen Tata Kelola Terkait:** [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001` s.d. `DEC-009`) | [`product-packaging-v1.md`](../02-Product-Specs-and-PRD/product-packaging-v1.md) | [`02-package-spec-and-demo-prd-template.md`](../03-Ops-Templates-and-SOPs/ops-templates/02-package-spec-and-demo-prd-template.md)

---

## 1. Perbandingan Lintas 3 Arketipe Tier A Malaysia (27 Operator Diaudit Publik)

Ketiga subsektor Tier A telah mencakup **seluruh 3 arketipe operasional utama Beauty & Wellness** (`Consultation/Package`, `Fixed-Capacity Class/Credit`, dan `Recurring Appointment/Ala-Carte`). Ini memastikan bahwa standar produk yang dibangun dari sintesis ini secara arsitektural siap melayani pasar Beauty & Wellness secara luas (`Broad service coverage, narrow acquisition priority`).

| Dimensi Operasional | Tier A #1: Medical Aesthetic Clinic *(9 Operator)* | Tier A #2: Med Spa & Premium Skin Center *(8 Operator)* | Tier A #3: Boutique Fitness & Reformer Pilates *(10 Operator)* |
|---|---|---|---|
| **Arketipe Operasi** | *Consultation-Led & Multi-Session Package* (Dokter LCP) | *First-Trial → Mix-and-Match Package* ATAU *No-Hard-Sell Ala-Carte* | *Fixed-Capacity Class / Credit Pack & Recurring Membership* |
| **Kanal Akuisisi Utama** | IG/TikTok, Meta Ads, Google Maps, **Erufu Care**, WhatsApp | IG/TikTok, Lemon8, Meta Ads, **Fave / ClassPass**, WhatsApp | IG/TikTok, Google Maps, **ClassPass**, App Studio, WhatsApp *(Private/Corporate)* |
| **Kendala Kapasitas (*Resource*)** | **3-Resource Simultan:** Dokter LCP + Mesin Laser/EBD + Ruang + **Numbing Buffer 30–45 mnt** | Terapis Senior + Ruang Facial + Mesin Non-Invasif (*peak weekend* KL & JB) | **Kapasitas Fisik Kaku:** 4–14 Mesin Reformer/kelas + *8–24h cancel lock* |
| **Siklus Repeat Alami** | Laser/Facial: 3–4 mgg; Botox: 4–6 bln; Filler/HIFU: 9–12 bln | Facial rutin: **3–4 mgg (28 hari)**; Skincare retail: 6–10 mgg | **1–3x/mgg** (pasif >14–21 hari = sinyal *churn*!) + Intro Pack **10–30 hari** |
| **Bentuk *Prepaid Liability*** | Paket 5–10 sesi treatment homogen/kombinasi | Paket 5–12 sesi (*mix-and-match*, *shareable*) | Credit Pack (10–100 kredit, **expiry ketat 3–12 bln**) & Monthly Membership |
| **Software Existing Sticky** | **Kreloses, Aoikumo, Plato Medical, Pabau**, Zenoti *(EMR + NPRA + LHDN)* | **Aoikumo, TunaiPro, LABÉAU POS, MyBMS Pro, Fresha, StoreHub** *(Komisi Terapis + LHDN)* | **Vibefam, Momence, Mindbody, Rezeve, Glofox** *(Jadwal Reformer + Waitlist + Auto-Forfeit)* |
| **Regulasi & Risiko Utama** | PHFSA/CKAPS, LCP/KKM, MMC, MDA/NPRA, **KKLIU**, PDPA 2024, LHDN | **PHFSA Sec 5 (larangan tindakan medis)**, **CPA 1999 Sec 17 (TTPM refund maks. 5% potong)**, PDPA 2024, MOF SST beauty exempt | **SST 8% (ambang RM500k)**, **Prenatal Doctor Clearance & Health Waiver**, PDPA 2024, CPA 1999 |
| **Wedge Package Terkuat** | **01 Lead** (WA + Konsultasi) → ekspansi 02/04 | **04 Lifecycle** (28-day repeat / anti-hardsell) ATAU **01 Lead** (Trial Ads) | **04 Lifecycle** (*Intro 14d, ClassPass→Direct, Credit Expiry*) + **01 Lead** (*Private/Corporate WA*) |

---

## 2. Validasi 4 Package terhadap Risiko `product-packaging-v1.md` §8

Hasil riset 27 operator Malaysia mengonfirmasi secara tajam hipotesis risiko di [`product-packaging-v1.md`](../02-Product-Specs-and-PRD/product-packaging-v1.md) §8 — yang wajib langsung memandu cara D1 menjual dan cara D3 menyusun 4 Package Specs:

| Package | Tingkat Validasi Lintas Tier A | Peran Strategis yang Direkomendasikan | Catatan Kritis dari Pasar Malaysia |
|---|---|---|---|
| **01. Lead Management** | **SANGAT KUAT (Universal)** | **Wedge Package #1 (Akuisisi & Konversi)** | **WhatsApp adalah tulang punggung #1** di seluruh 3 subsektor MY. Keluhan nyata: respon lambat jam malam/sibuk, harga samar (*vague pricing*), nomor WA terpisah antar-cabang, dan *private/consult lead* hilang tanpa follow-up. |
| **04. Customer Lifecycle** | **SANGAT KUAT (Universal)** | **Wedge Package #1B / Expansion #1 (Retensi & LTV)** | Aplikasi klinik/POS/booking lokal mayoritas **email/app-centric** atau hanya kirim *broadcast* kasar. Celah raksasa di **WhatsApp personal berbasis interval** (Aftercare & Botox/Laser 30d–6m di Klinik; 28-day repeat & anti-hardsell di Med Spa; Intro 14d, ClassPass→Direct & *Credit Expiry* di Pilates). |
| **02. Booking Management** | **SELEKTIF / SITUASIONAL** | **Core di Klinik & Med Spa; *Overlay-Only* di Pilates** | Sangat bernilai di Klinik Estetika (3-resource + *numbing buffer* + deposit) & Med Spa (*no-show* promo trial). **DILARANG dijual sebagai pengganti Vibefam/Momence/Mindbody di Pilates** — di Pilates cukup *WhatsApp Waitlist Confirm Overlay*! |
| **03. Service Operations** | **OVERLAY NON-RIP-AND-REPLACE** | **Expansion Package (Terintegrasi, Bukan Ganti POS/EMR)** | **100% memvalidasi `DEC-001`:** Di semua subsektor, POS/EMR existing sangat *sticky* karena menangani EMR/batch NPRA (Klinik), komisi terapis multi-tier (Med Spa), dan LHDN e-Invoice / SST 8%. Package 03 diposisikan sebagai **Digital Intake/Waiver + Service Status Queue + Transparent Redemption Ledger & WA Receipt** yang terhubung ke sistem existing! |

---

## 3. Master Blueprint Standarisasi 80/20 (Input Langsung ke 4 Package Specs)

Tabel ini adalah cetak biru langsung untuk menyusun `01-lead-management-spec.md` s.d. `04-customer-lifecycle-spec.md` di Tahap 2 sehingga seluruh kode inti **Said (D2)** tetap seragam (~80%) sementara perbedaan 3 subsektor ditangani murni lewat **Config Sheet (~20%)**:

### 3.1 Package 01 — Lead Management
- **Core Standard (~80% — Identik di 3 Subsektor):**
  - Multi-channel lead capture masuk ke 1 `Contacts` (`contact_id` + nomor WA E.164 `+60`/`+65`).
  - Instant WhatsApp acknowledgement (<60 detik) + alur kualifikasi 3–5 pertanyaan (keluhan/tujuan, cabang/lokasi, preferensi waktu).
  - *Human/Safety Escalation Engine* (`BR-UNI-01`): mendeteksi kata kunci medis/diagnosis/hamil/cedera berat → hentikan otomasi & eskalasi instan ke staf.
  - Multi-branch / PIC routing + Sales Pipeline standar (`New → Contacted → Qualified → Consultation → Offer → Won / Lost`).
  - Consultative follow-up sequence (H+1, H+3, H+7, nada sopan anti *hard-sell*) + Conversion & Response Time Reporting.
- **Configurable Parameters (~20% — Variasi per Subsektor):**
  - `lead_sources[]`: *Erufu Care* (Klinik) vs *Fave / Lemon8* (Med Spa) vs *ClassPass / Corporate Inquiry* (Pilates).
  - `qualification_questions[]` & `transparent_price_range_card`: rentang harga indikatif disetujui owner.
  - `consultation_mode`: *Doctor LCP Consult* (Klinik) vs *Trial Skin Analysis* (Med Spa) vs *Private/Prenatal/Trial Assessment* (Pilates).
  - `languages[]`: EN / BM / CN; `safety_escalation_keywords[]`.
- **Universal Exclusions:** Manajemen/optimasi iklan Meta/TikTok, diagnosis medis/resep oleh AI, *cold spam blast* tanpa opt-in.

### 3.2 Package 02 — Booking Management
- **Core Standard (~80%):**
  - Service/Class Catalog + Availability Check + Appointment Creation/Reschedule/Cancel.
  - Instant WhatsApp Booking Confirmation + Deposit Request & Payment Status Tracking.
  - Automated Pre-Visit Reminders (H-24 / H-3 + instruksi persiapan, mis. hentikan retinol / bawa *grip socks*) via Official Meta Utility Templates.
  - Waitlist Queue + Automated Slot Offer + Single Event `appointment.checked_in` (`DEC-006`) + *No-Show & Utilization Reporting*.
- **Configurable Parameters (~20%):**
  - `booking_deployment_mode`: `Native_Booking` (Klinik/Med Spa tanpa booking kuat) vs `WhatsApp_Overlay_Only` (Pilates dengan Vibefam/Momence/Mindbody).
  - `resource_model`: 3-Resource (`doctor + machine + room`) vs 2-Resource (`therapist + room`) vs Fixed Class Capacity (`class_slot + max_reformers`).
  - `prep_buffer_minutes`: mis. **30–45 menit** (*numbing cream* Klinik) vs 0–10 menit (Med Spa/Pilates).
  - `cancellation_cutoff_hours` (mis. 8h / 12h / 24h), `waitlist_lock_hours` (mis. 2–4h), `deposit_policy`, & `pre_visit_checklist_text`.
- **Universal Exclusions:** Menggantikan paksa *Vibefam/Momence/Mindbody* di Pilates; membangun *custom payment gateway*; kebijakan *refund* otomatis tanpa persetujuan owner.

### 3.3 Package 03 — Service Operations
- **Core Standard (~80%):**
  - Konsumsi event `appointment.checked_in` (atau tombol `Walk-in / Manual Check-in` bila standalone) → membuat `Service_Visit`.
  - Pre-Visit / On-Site Digital Intake & Consent Form (**memisahkan** *Treatment/Health Waiver* dari *PDPA `marketing_opt_in`*).
  - Service Status Tracking Board (`Checked-In → Prep/Intake → In Progress → Ready for Checkout → Completed`).
  - Atomic `Redemption_Transactions (-1)` ke `Package_Accounts` + **Instant WhatsApp Transparent Balance Receipt** (mitigasi sengketa CPA 1999) + pemisahan ketat *Cash Collected* vs *Redeemed Value*.
- **Configurable Parameters (~20%):**
  - `visit_status_stages[]`: sisipkan tahap `Numbing (30–45m) → Doctor Ready` untuk Klinik Estetika; atau `Waiver & Grip Socks Check` untuk Pilates.
  - `intake_form_schema`: *Skin/Allergy Intake* (Klinik/Med Spa) vs *PAR-Q Health & Prenatal Clearance Flag* (Pilates).
  - `pos_emr_sync_mode`: `Native_Webhook` (Plato/Pabau/Mindbody/Momence) vs `Overlay_Manual_Sync` (Kreloses/TunaiPro/LABÉAU/MyBMS/Excel).
- **Universal Exclusions:** **EMR klinis & *batch/lot tracking* NPRA**, **LHDN MyInvois e-Invoicing / perhitungan pajak SST 8%**, **perhitungan komisi terapis & payroll**, manajemen inventori gudang/ERP.

### 3.4 Package 04 — Customer Lifecycle
- **Core Standard (~80%):**
  - Unified Customer View & Segmentation (`First-Timer / Trial`, `Active Repeat`, `VIP`, `Low Package Balance`, `Expiring Soon`, `Dormant / At-Risk`, `Aggregator Visitor`).
  - Post-Service Follow-Up & Approved Aftercare Communication (dengan *instant medical/safety escalation* bila pelanggan membalas keluhan!).
  - Feedback & Google Review Routing (cek kepuasan internal dulu sebelum tautan Google Review).
  - **Unified `Package_Accounts` Entitlement Ledger** (kuota, sisa saldo, masa berlaku, pengingat habis/renewal).
  - Automated Interval Rebooking, Dormant Reactivation, Referral Tracking, & Retention/LTV Reporting — **semuanya dikunci oleh gerbang `marketing_opt_in = TRUE` (PDPA 2024)**.
- **Configurable Parameters (~20%):**
  - `package_model_type`: `fixed_sessions` (Klinik) | `mix_and_match_credit` (Med Spa) | `time_bound_class_pack_or_membership` (Pilates).
  - `rebooking_intervals_by_service{}`: 28 hari (Facial), 3–4 mgg (Laser), 4–6 bln (Botox), 9–12 bln (Filler/HIFU), 6–10 mgg (Skincare Retail).
  - `intro_conversion_sequence_days[]`: H+1/3/7 (*Trial Facial* Med Spa) vs H+3/7/11 (*14-Day Intro Pack* Pilates).
  - `dormant_threshold_days`: **14–21 hari** (Pilates) vs **45–60 hari** (Med Spa) vs **90–180 hari** (Klinik Estetika).
  - `expiry_alert_days[]`: H-30, H-14, H-7 + `track_forfeiture_flag` (Pilates).
- **Universal Exclusions:** Spam/blast tanpa `marketing_opt_in`, pesan klaim medis tanpa persetujuan owner/KKLIU, publikasi otomatis foto *before-after* ke media sosial, taktik pesan *hard-sell* memaksa.

---

## 4. Uji Konsistensi 4 *Cross-Package Seams* (`DEC-006`) & Skema Entitas Inti Layer 2 (untuk Said D2)

Hasil pengujian membuktikan bahwa **SATU skema data terpusat di Layer 2** sudah cukup untuk melayani ketiga subsektor Tier A tanpa membuat database berbeda per klien:

```mermaid
erDiagram
    CONTACTS ||--o{ CONSENT_RECORDS : "tracks PDPA & waiver"
    CONTACTS ||--o{ LEADS : "01 Lead view"
    CONTACTS ||--o{ APPOINTMENTS : "02 Booking"
    CONTACTS ||--o{ PACKAGE_ACCOUNTS : "04 Entitlement Ledger"
    APPOINTMENTS ||--o| SERVICE_VISITS : "appointment.checked_in"
    SERVICE_VISITS ||--o{ REDEMPTION_TRANSACTIONS : "03 atomic deduction"
    PACKAGE_ACCOUNTS ||--o{ REDEMPTION_TRANSACTIONS : "updates balance"
    CONTACTS ||--o{ LIFECYCLE_EVENTS : "04 aftercare & rebooking"

    CONTACTS {
        string contact_id PK
        string whatsapp_e164 UK
        string lifecycle_stage
        string acquisition_channel
        string preferred_branch
        boolean marketing_opt_in
        datetime last_activity_at
    }
    CONSENT_RECORDS {
        string consent_id PK
        string contact_id FK
        string consent_type
        boolean granted
        boolean needs_human_clearance
        datetime recorded_at
    }
    APPOINTMENTS {
        string appointment_id PK
        string contact_id FK
        string service_id
        string resource_allocation_json
        int prep_buffer_minutes
        string deposit_status
        string status
    }
    SERVICE_VISITS {
        string visit_id PK
        string appointment_id FK
        string visit_status
        decimal cash_collected_amount
        datetime completed_at
    }
    PACKAGE_ACCOUNTS {
        string package_account_id PK
        string contact_id FK
        string package_model_type
        decimal total_units
        decimal remaining_units
        int forfeited_units
        date expiry_date
        boolean auto_renew_flag
    }
    REDEMPTION_TRANSACTIONS {
        string redemption_id PK
        string package_account_id FK
        string visit_id FK
        string event_type
        decimal units_changed
        boolean wa_receipt_sent
        datetime created_at
    }
```

**Validasi 4 *Seams* (`DEC-006`) pada Skema di Atas:**
1. **Identity Seam:** `CONTACTS.whatsapp_e164` (`+60...`/`+65...`) + `acquisition_channel` menyatukan *Meta Ads, IG DM, Erufu Care, Fave, ClassPass, & Walk-in* di seluruh 3 subsektor tanpa duplikasi.
2. **Check-in Seam:** `APPOINTMENTS.status = Checked-In` menembakkan `appointment.checked_in` yang membuat `SERVICE_VISITS` (untuk Klinik/Med Spa) atau cukup mengonsumsi event `visit.completed` dari webhook *Vibefam/Mindbody* (untuk Pilates).
3. **Package Entitlement Seam:** `PACKAGE_ACCOUNTS` (`package_model_type` + `remaining_units` + `forfeited_units` + `expiry_date`) + `REDEMPTION_TRANSACTIONS` (`event_type = attended | late_cancel_forfeit | expired | manual_adjust`) memisahkan 100% *Cash Collected* (`SERVICE_VISITS.cash_collected_amount`) dari *Redemption*, *Forfeiture*, dan *Expiry* lintas ketiga subsektor!
4. **Consultation Seam:** `LEADS` menyimpan konsultasi pra-pembelian ringan; begitu membutuhkan `resource_allocation_json`, `prep_buffer_minutes`, atau `deposit_status`, transaksi tercatat di `APPOINTMENTS`.

---

## 5. Peta Prioritas Konektor Integrasi & 6 *Universal Business Rules* untuk Dokumen Teknis Said (D2)

### 5.1 Prioritas Konektor Integrasi Layer 2
| Prioritas | Platform / Layer | Cakupan Subsektor | Strategi Teknis yang Direkomendasikan untuk Said (D2) |
|---|---|---|---|
| **Tier 1 (Wajib Day-1 di Demo & Core)** | **Official Meta WhatsApp Business Cloud API** | 100% (Klinik, Med Spa, Pilates) | Wajib API resmi (*24-hour window* + *pre-approved Utility/Marketing Templates*); dilarang *unofficial scraper*; siapkan skema **Pass-Through billing** langsung ke akun klien (`DEC-004`). |
| **Tier 1 (Wajib Day-1 di Core)** | **PDPA Amendment Act 2024 *Data Processor* Baseline** | 100% (Klinik, Med Spa, Pilates) | Enkripsi data *at-rest/in-transit*, RBAC staf vs owner, *audit log* & prosedur notifikasi *data breach* <72 jam, larangan memuat diagnosis medis sensitif di preview WA, serta pemisahan wajib `treatment_consent` vs `marketing_opt_in`. |
| **Tier 2 (High-ROI API/Webhook Connectors)** | **Plato Medical**, **Pabau**, **Mindbody**, **Momence**, **Zenoti** | Klinik Estetika & Pilates | Seluruhnya memiliki dokumentasi API key / Native Webhooks matang — prioritaskan desain *connector abstraction* pada Layer 2 *Integration Layer* saat masuk klien yang memakai salah satunya. |
| **Tier 3 (Overlay / Sync Mode POS Lokal MY)** | **Kreloses**, **Aoikumo**, **Vibefam**, **TunaiPro**, **LABÉAU POS**, **MyBMS Pro**, **Fresha**, **StoreHub** | 3 Subsektor (Dominan di SMB MY) | Jangan mengasumsikan Open API penuh pada semua POS lokal. Bangun **Overlay & Lightweight Sync Pattern** (form *QR Digital Intake/Waiver* untuk tangkap **ClassPass/Fave/Erufu Care**, plus webhook/export berkala) agar `01 Lead` & `04 Lifecycle` tetap berjalan tanpa mengganti POS/EMR existing! |

### 5.2 Enam *Universal Business Rules* (`BR-UNI-01` s.d. `BR-UNI-06`) — Wajib Disalin ke Seluruh 4 Package Specs
| Rule ID | Nama Aturan Universal | Pernyataan Baku |
|---|---|---|
| `BR-UNI-01` | **Human / Clinical / Prenatal Safety Escalation** | AI/otomatisasi dilarang keras mendiagnosis medis, meresepkan tindakan, menanggapi komplikasi *aftercare*, atau menyetujui otomatis peserta hamil/cedera berat → wajib *instant human escalation* & flag `needs_human_clearance = TRUE`. |
| `BR-UNI-02` | **Revenue & Credit Integrity** | Sistem wajib memisahkan pencatatan `Cash_Collected`, `Service_Redemption (-1)`, `Credit_Forfeiture`, dan `Credit_Expiry`; pemakaian sesi paket **tidak pernah** dicatat sebagai pemasukan kas baru. |
| `BR-UNI-03` | **CPA 1999 Transparent Balance Receipt** | Setiap pemotongan saldo paket (`Redemption_Transactions`) direkomendasikan memicu ringkasan sisa saldo & masa berlaku yang transparan via WhatsApp untuk membangun kepercayaan & memitigasi risiko sengketa TTPM. |
| `BR-UNI-04` | **PDPA 2024 Unbundled Marketing Consent** | Setiap alur kampanye promosi, reaktivasi, atau konversi *ClassPass/Fave → Direct* wajib memeriksa `marketing_opt_in = TRUE` yang diperoleh terpisah dari form consent perawatan/waiver, disertai mekanisme *opt-out* instan. |
| `BR-UNI-05` | **KKLIU & Consultative Anti-Hard-Sell Tone** | Seluruh template pesan wajib bebas klaim hasil 100%/berlebihan, tidak memublikasikan foto *before-after* otomatis, bebas tekanan *hard-sell*, dan disetujui tertulis oleh Owner/Dokter sebelum aktif. |
| `BR-UNI-06` | **Non-Rip-and-Replace EMR / Tax / Payroll** | Sistem kita tidak menggantikan EMR/NPRA batch tracking, perhitungan pajak SST 8% / LHDN MyInvois e-Invoice, maupun payroll/komisi staf pada POS existing klien. |

---

## 6. Keputusan Final: Persona Demo 40 Hari (`DEC-008`) & Strategi *Wedge* Pilot #1

### 6.1 Persona Demo 40 Hari Terkunci (`DEC-008`)
- **Persona Terpilih:** **Independent LCP Medical Aesthetic Clinic (1–2 cabang, Klang Valley — Malaysia)** *(mis. klinik fiktif "Lumière Aesthetic Clinic KL")*.
- **Alasan Tervalidasi:** Satu-satunya subsektor Tier A yang secara alami, realistis, dan bernilai jual tinggi menampakkan **keempat package bekerja bersama dalam 1 *Golden Path*** (*WA Inquiry + Erufu/IG Lead → Kualifikasi & Konsultasi Dokter → Booking 3-Resource + Numbing Buffer + Deposit → Check-in, Service Status & Package Redemption `-1` → Aftercare Disetujui Dokter, Review & Rebooking + Owner Revenue Dashboard*). Selain itu, ~85% alur visualnya langsung relevan pula saat didemokan ke prospek **Med Spa**!

### 6.2 Panduan Pemilihan *Wedge Package* untuk Pilot Client #1 (Selaras Mode Part-Time `DEC-005`)
Karena pasca-40 hari tim masuk **mode part-time**, Pilot #1 wajib dimulai dari **1 *Wedge Package* terlebih dahulu** (durasi 4–6 minggu) sesuai profil prospek pertama yang berhasil di-closing D1:
- Jika Pilot #1 adalah **Aesthetic Clinic** → Mulai dengan **`01 Lead Management`** *(risiko integrasi EMR nol, ROI Response Time & Consultation Booking tercepat)*, lalu ekspansi ke `02 Booking` atau `04 Lifecycle`.
- Jika Pilot #1 adalah **Med Spa / Skin Center** → Mulai dengan **`04 Customer Lifecycle`** *(jika punya database lama / model Ala-Carte)* ATAU **`01 Lead Management`** *(jika aktif Meta/TikTok Ads promo First-Trial)*.
- Jika Pilot #1 adalah **Boutique Pilates Studio** → Mulai dengan **`04 Customer Lifecycle`** *(Intro Pack 14 hari + ClassPass→Direct + Credit Expiry/Dormant WA)* — **jangan** mulai dari `02 Booking`!

---

## 7. Readiness Gate Menuju Tahap 2 (4 Dokumen Spesifikasi Package) (`DEC-009`)

Sesuai keputusan **`DEC-009` (Opsi A Disetujui)**, **Gelombang 1 Riset Subsektor (Tier A) resmi selesai** dan tim langsung melangkah ke **Tahap 2 (Penulisan 4 Dokumen Spesifikasi Package)** demi memaksimalkan sisa jendela 40 hari full-time. Riset subsektor **Tier B** (*Premium Hair Salons, Wellness Spas*) akan dibuat *on-demand* hanya apabila ditarik oleh hasil pipeline Apify Domain 1.

### Checklist Kesiapan & Urutan Eksekusi Tahap 2 (*Staggered Handoff* ke Said D2)
- [x] 3 Subsektor Tier A (mewakili 3 arketipe Beauty & Wellness MY) terdokumentasi & terverifikasi.
- [x] 4 *Cross-Package Seams* (`DEC-006`) teruji kompatibel lintas 3 subsektor dalam 1 skema Layer 2.
- [x] 6 *Universal Business Rules* (`BR-UNI-01`–`BR-UNI-06`) siap disalin ke setiap Package Spec.
- [x] Persona Demo 40 Hari (`DEC-008`) & strategi *wedge* part-time (`DEC-005`) terkunci.
- [ ] **Langkah Tahap 2 — Urutan *Staggered Handoff* di `02-Product-Specs-and-PRD/` (Salin Bagian A Template 02):**
  1. `01-lead-management-spec.md` *(selesai → langsung serahkan ke Said untuk mulai riset stack!)*
  2. `02-booking-management-spec.md` *(selesai → serahkan ke Said)*
  3. `03-service-operations-spec.md` *(selesai → serahkan ke Said)*
  4. `04-customer-lifecycle-spec.md` *(selesai → Said menuntaskan `technical-architecture-and-stack.md`)*
  5. Penggabungan 5 dokumen → **`unified-demo-prd.md`** (Persona: *Independent LCP Aesthetic Clinic KL*).

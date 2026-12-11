# Package Boundary Quick-Reference Sheet (1-Page Commercial & QC-1 Guardrail)

**Pengguna Utama:** Domain 1 (*Commercial & Sales*) & Domain 3 (*QC-1 Pre-Proposal / SOW Review*)  
**Basis Spesifikasi:** [`01-lead-management-spec.md`](./01-lead-management-spec.md) | [`02-booking-management-spec.md`](./02-booking-management-spec.md) | [`03-service-operations-spec.md`](./03-service-operations-spec.md) | [`04-customer-lifecycle-spec.md`](./04-customer-lifecycle-spec.md)  
**Aturan Keputusan Terkait:** [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`, `DEC-004`, `DEC-005`, `DEC-006`, `DEC-011`, `DEC-012`) | **Input Teknis & Biaya:** [`technical-architecture-and-stack.md`](./technical-architecture-and-stack.md) (§6 & §8)

---

## 1. Ringkasan Batas 4 Package (*What's IN vs What's Strictly OUT*)

| Package & Outcome | **IN-SCOPE (Core 80% + Config 20%)** | **STRICTLY OUT-OF-SCOPE (Dilarang Dijanjikan!)** | **Syarat Wajib Klien (Gate 2)** |
|---|---|---|---|
| **01. Lead Management** *(Lead Conversion & Speed)* | Capture WA Cloud API (+ maks. 2 kanal: IG/Web/Lead Ads), 1 DB kontak E.164, kualifikasi 3–5 tanya + *Price-Range Card*, *Safety Escalation*, routing PIC/cabang, follow-up konsultatif (maks. 3–4x), konsultasi pra-beli ringan, pipeline, & laporan konversi. | Jasa kelola/optimasi iklan Meta/TikTok, desain konten sosmed, diagnosis medis/dosis oleh AI, *cold spam blast* tanpa opt-in, jadwal treatment multi-resource/deposit. | Akses Meta Business Manager (WA Cloud API *Pass-Through*), daftar layanan & rentang harga tertulis disetujui Owner, PIC sales. |
| **02. Booking Management** *(Appointment Efficiency)* | Katalog layanan + *prep/numbing buffer*, jadwal Multi-Resource (Dokter+Mesin+Ruang) anti *double-booking*, konfirmasi WA, deposit tracking (*Hold TTL*), reminder *Meta Utility*, *reschedule/cancel cut-off*, *waitlist* 1-klik, & *Check-in / No-Show*. *(Mode Overlay di Pilates!)* | Bikin *custom payment gateway*, *auto-refund* uang tanpa owner, mengganti paksa *Vibefam/Momence/Mindbody* di Pilates, aktivitas setelah pelanggan check-in. | Daftar final layanan/durasi/resource, shift staf, kebijakan tertulis deposit/cancel, payment link/QR DuitNow klien. |
| **03. Service Operations** *(Operational Efficiency)* | Konsumsi event *Check-in* (+ *Walk-in*), *Digital Intake & Unbundled PDPA/Waiver*, papan antrean & status (*Numbing → Ready → Checkout*), catatan layanan non-klinis, checkout (*Deposit Offset + Split Payment*), **Atomic Package Redemption (`-1`) + WA Balance Receipt (CPA 1999)**, & laporan *Cash vs Redeemed*. | **EMR medis penuh, foto klinis & batch NPRA**, **LHDN MyInvois e-Invoice / pajak SST 8%**, **komisi terapis & payroll**, ERP inventori gudang, ganti paksa POS existing. | Form intake/waiver sah secara hukum dari klien, file CSV saldo paket existing bersih, komitmen SOP staf front-desk. |
| **04. Customer Lifecycle** *(Retention & LTV Growth)* | Profil pelanggan 360°, segmentasi dinamis, *Aftercare* disetujui dokter (+ eskalasi komplikasi), *Closed-Loop Review Routing* (4–5★ → Google; 1–3★ → Owner), **Ledger Paket/Membership (`PACKAGE_ACCOUNTS`) + Alert Low-Balance/Expiry**, *Interval Rebooking*, *Intro/ClassPass→Direct*, *Dormant Reactivation*, *Referral*, & laporan *Tier-1 ROI*. | Desain grafis/video promo bulanan, blast tanpa *PDPA marketing opt-in*, publikasi foto *before-after* otomatis (KKLIU), penulisan panduan medis tanpa dokter, app mobile khusus klien. | Teks *aftercare* disetujui tertulis Dokter/Owner, tautan Google Review, data historis + status PDPA jelas, WA Cloud API (*Pass-Through*). |

---

## 2. Panduan Cepat Pilih *Wedge Package* Pilot #1 (Mode Part-Time `DEC-005`: 1 Package Dulu, 4–6 Minggu)

| Subsektor Prospek | **Wedge #1 (Rekomendasi Utama)** | **Wedge Alternatif** | **JANGAN Mulai Dari Ini!** |
|---|---|---|---|
| **Medical Aesthetic Clinic (LCP)** | **`01 Lead Management`** *(nol risiko integrasi EMR; ROI Response Time & Consult Booking paling cepat terlihat)* | `04 Customer Lifecycle` *(jika punya ribuan database lama di Kreloses/Aoikumo)* | Jangan paksa ganti EMR/POS (`03` penuh) di transaksi pertama. |
| **Med Spa & Premium Skin Center** | **`04 Customer Lifecycle`** *(siklus 28 hari facial + anti-hardsell follow-up)* ATAU **`01 Lead`** *(jika gencar iklan First-Trial)* | Bundel ringan `01 Lead` + Deposit/Reminder `02 Booking` | Jangan ganti POS komisi terapis (*TunaiPro/LABÉAU/MyBMS/Aoikumo*). |
| **Boutique Fitness / Pilates** | **`04 Customer Lifecycle`** *(Intro Pack 14h, ClassPass→Direct, Credit Expiry & Dormant >14h via WA)* | **`01 Lead Management`** *(khusus studio kuat di Private 1-on-1 / Prenatal / Corporate WA)* | **JANGAN jual `02 Booking` pengganti *Vibefam / Momence / Mindbody*!** |

---

## 3. Empat Garis Batas Terkunci (`DEC-006`) & 3 Kalimat Anti-Overpromising untuk D1

- **4 Seams (`DEC-006`):** (1) **Check-in** milik 02 → dikonsumsi 03; (2) **Identity** = 1 tabel `Contacts` (WA `+60`/`+65`) untuk semua package; (3) **Package Balance** dimiliki 04 → dipotong `-1` oleh 03 (*Cash ≠ Redemption*); (4) **Konsultasi** ringan di 01 → multi-resource/deposit di 02.
- **3 Kalimat Pegangan D1 Saat Negosiasi:**
  1. **Soal Software Existing:** *"Kami tidak memaksa klinik/studio Anda membuang POS atau EMR yang sudah nyaman dipakai (Kreloses/Aoikumo/Vibefam/dll.) — sistem kami bekerja sebagai lapisan Revenue Operations yang menutup kebocoran WhatsApp, konversi, dan retensi di atasnya."*
  2. **Soal Biaya WhatsApp / AI:** *"Kami menggunakan Official Meta WhatsApp Cloud API agar nomor bisnis Anda aman dari blokir & patuh PDPA 2024; biaya pemakaian percakapan Meta dibayar langsung ke akun Meta Anda (Pass-Through) agar transparan tanpa markup."*
  3. **Soal Permintaan Custom di Luar Scope:** *"Untuk menjaga sistem tetap cepat Go-Live, stabil, dan mudah dirawat, kami memulai dari konfigurasi standar paket ini dulu; kebutuhan khusus di luar katalog akan dicatat terpisah lewat Change Request setelah fase inti berjalan."*

---

## 4. Input Teknis Said untuk Discovery POS & Pricing Floor D1 (`Q-10`, `GAP-03`, `Q-17`)

### 4.1 Estimasi Biaya Infrastruktur & Pass-Through WA (`GAP-03` — Input Awal *Pricing Floor* `Q-17`)
> **Peringatan Status Data (`[ASUMSI / BELUM DIVERIFIKASI ULANG]`):** Seluruh angka di bawah ini bersumber dari [`technical-architecture-and-stack.md`](./technical-architecture-and-stack.md) §8 (kurs patokan Rp4.430/MYR) dan **bukan harga jual**. Wajib diverifikasi ulang pada halaman pricing resmi vendor & rate card Meta Malaysia (`Q-11`) sebelum mengunci proposal Pilot #1 (`DEC-012`). Belum termasuk gaji/waktu tim, pajak, implementasi, support, dan lonjakan pemakaian.

| Komponen Biaya | Estimasi Bulanan (RM) | Estimasi Bulanan (Rp) | Siapa yang Menanggung & Catatan Komersial |
|---|---:|---:|---|
| **Infra Demo 40 Hari (Lokal / Vercel Hobby)** | RM0 | Rp0 | Internal Sanak Solution — **hanya Demo non-komersial** (`DEC-012`). |
| **Infra Pilot #1 Awal (VPS 4 GB + domain + backup)** | ≈ RM124–203 | Rp550k–900k | Masuk *COGS* **Monthly Retainer** Sanak Solution. |
| **Infra Pilot #1 Lebih Aman (VPS + Managed PG)** | ≈ RM192–316 | Rp850k–1.400k | Direkomendasikan untuk klinik ber-volume tinggi; masuk *COGS* Retainer. |
| **Opsional: n8n Cloud Starter** | +RM90 | +Rp400k | Jika tim memilih mengurangi beban self-host n8n saat mode part-time (`DEC-005`). |
| **Meta WA Cloud API — Pesan Utility/Auth** | ±RM0,0564 / pesan | ±Rp250 / pesan | **Pass-Through ke Klien (`DEC-004`).** Ilustrasi: 1.000 pesan/bln ≈ RM56. |
| **Meta WA Cloud API — Pesan Marketing** | ±RM0,3467 / pesan | ±Rp1.536 / pesan | **Pass-Through ke Klien (`DEC-004`).** Ilustrasi: 200 pesan/bln ≈ RM69. |

### 4.2 Empat Pertanyaan Wajib Survei POS / EMR Saat Discovery Call (`Q-10`)
*Tanyakan 4 hal singkat ini pada setiap prospek Malaysia agar Said (D2) dapat langsung menentukan tingkat integrasi Pilot #1 (**Level 1:** CSV/Manual | **Level 2:** Read-only API/Export | **Level 3:** Write-back resmi):*
1. **Nama Software & Paket Langganan:** *"Software POS/EMR/Booking apa yang sedang dipakai sekarang (mis. Kreloses, Aoikumo, Plato, Pabau, TunaiPro, LABÉAU, Fresha, Vibefam, Momence, Mindbody) dan plan/tier apa yang diambil?"*
2. **Akses Export Data Harian:** *"Apakah staf Anda bisa mengekspor daftar pelanggan, booking, dan saldo paket ke CSV/Excel secara mandiri tanpa meminta vendor?"*
3. **Ketersediaan API / Webhook Resmi:** *"Apakah vendor software tersebut menyediakan API/webhook resmi pada plan Anda saat ini, atau mengenakan biaya tambahan untuk akses API?"*
4. **Nomor WhatsApp Bisnis:** *"Apakah nomor WhatsApp utama klinik sudah terverifikasi di Meta Business Manager, atau masih memakai aplikasi WhatsApp Business biasa di HP staf?"* *(Menentukan lead time spike `S-06`).*

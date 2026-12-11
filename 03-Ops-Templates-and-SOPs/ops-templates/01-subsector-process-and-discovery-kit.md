# Template 01: Subsector Process Research & Business Discovery Kit
## Tahap 1 Rencana Kerja 40 Hari Full-Time → Validasi Prospek Apify (Malaysia → Singapore)

**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [product-business-ops-plan.md](../../00-Strategy-and-Governance/product-business-ops-plan.md) (Bagian 3 & 6) | [ICP.md](../../00-Strategy-and-Governance/ICP.md) | [product-packaging-v1.md](../../02-Product-Specs-and-PRD/product-packaging-v1.md)

> **Cara Pakai Cepat:**
> - **Bagian A:** Salin (*duplicate*) menjadi 1 file baru per subsektor (mis. `subsector-aesthetic-clinic.md`, `subsector-boutique-pilates.md`, `subsector-premium-salon.md`). Mulai dari **Tier A** terlebih dahulu.
> - **Bagian B:** Pakai 10 menit sebelum *Pre-Sale Discovery Call* pada setiap prospek terfilter dari **Apify** (Domain 1).
> - **Bagian C:** Pakai saat *Live Discovery Call* (Lapis 1 Pre-Sale & Lapis 2 Post-Close) untuk menguji hipotesis Bagian A dan menangkap *Baseline Metrics*.

---

## BAGIAN A — Template Dokumen Riset Proses Bisnis per Subsektor

### A.1 Metadata & Status Epistemik
- **Nama Subsektor:** `[Contoh: Aesthetic & Medical Aesthetic Clinics]`
- **Tier ICP (`ICP.md` §5.3):** `[Tier A / Tier B / Tier C]`
- **Arketipe Operasi Dominan:** `[Consultation-Led Multi-Session / Class-Credit Membership / Recurring Appointment]`
- **Pasar Target:** `[Malaysia — sebutkan kota sampel dari Apify, mis. Klang Valley / Penang / JB]`
- **Status Dokumen:** `[ ] Hipotesis Awal v1 (Desk + Apify Audit)` → `[ ] Tervalidasi Lapangan v2 (≥ 5 Discovery Calls)`
- **Jumlah Prospek Apify Diaudit (Publik):** `[N prospek]` | **Jumlah Discovery Call Nyata:** `[N calls]`
- **Tanggal Dibuat / Diperbarui:** `[YYYY-MM-DD]` | **Disusun oleh:** `[D3]`

---

### A.2 Profil Bisnis, Daftar Layanan Utama & Struktur Resource
*Bedakan secara tegas antara `[Observasi Lapangan]` (terlihat langsung di IG/TikTok/website/menu harga prospek) dan `[Hipotesis]`.*

| Kategori Layanan | Contoh Layanan Spesifik | Estimasi Durasi | Model Pembelian (`Single / Package Sesi / Membership / Retail`) | Resource Kunci (`Dokter / Terapis / Ruangan / Mesin Khusus`) | Catatan Sumber (`Observasi / Hipotesis`) |
|---|---|---|---|---|---|
| `[Contoh: Konsultasi Awal]` | `[Skin Analysis / Doctor Consult]` | `[30 mnt]` | `[Gratis / Berbayar / Deductible]` | `[Dokter / Consultant + Ruang Konsultasi]` | `[Observasi / Hipotesis]` |
| `[Layanan Inti 1]` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |
| `[Layanan Inti 2]` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |
| `[Add-on / Retail]` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |

---

### A.3 Alur Operasional & Customer Journey End-to-End
*Petakan langkah nyata dari inquiry pertama hingga pelanggan kembali lagi.*

| Tahap Journey | Aktor Internal Terlibat | Channel / Titik Sentuh Pelanggan | Aktivitas Operasional Umum (`AS-IS Hipotesis`) | Titik Rawan Manual / Friksi |
|---|---|---|---|---|
| **1. Acquisition & Inquiry** | `[Admin / Front-Desk / Owner]` | `[IG DM / TikTok / Meta Ads → WhatsApp]` | `[...]` | `[...]` |
| **2. Qualification & Consultation** | `[Consultant / Dokter / Admin]` | `[WhatsApp / Telepon / Walk-in]` | `[...]` | `[...]` |
| **3. Booking & Pre-Visit Prep** | `[Front-Desk / Admin]` | `[WhatsApp / Booking Link / Calendar]` | `[...]` | `[...]` |
| **4. Check-in, Service & Checkout** | `[Front-Desk / Terapis / Dokter / Kasir]` | `[On-site / Form Intake / POS]` | `[...]` | `[...]` |
| **5. Post-Service, Retention & Rebooking** | `[Admin / Consultant / Owner]` | `[WhatsApp / Google Review / Promo]` | `[...]` | `[...]` |

---

### A.4 Revenue Model, Cash-Flow & Transaction Integrity Mechanics
*Wajib mengacu pada prinsip pemisahan transaksi di `product-packaging-v1.md` §7.3 & `ICP.md` §5.4.*

- **Sumber Pendapatan Utama:** `[Single visit / Prepaid treatment package (mis. 5–10 sesi) / Monthly membership / Credit pack / Retail skincare/produk]`
- **Pemicu Transaksi Pertama (*Entry Hook*):** `[Contoh: Promo first-trial treatment / free skin consultation]`
- **Pola Cash Collected vs Service Redemption vs Revenue Recognition:**
  - *Kapan uang diterima (`Cash Collected`):* `[Contoh: Deposit saat booking, atau pembayaran penuh paket di muka]`
  - *Kapan hak layanan dipakai (`Service Redemption`):* `[Contoh: Setiap kedatangan sesi dikurangi 1 kredit/sesi]`
  - *Risiko pencatatan & kewajiban (`Deferred Liability`):* `[Contoh: Saldo paket belum terpakai sering tidak akurat antara buku manual & POS]`
- **Siklus Repeat Visit / Renewal Alami:** `[Contoh: Setiap 3–6 minggu untuk facial/laser; bulanan untuk membership Pilates]`
- **Peluang Upsell & Cross-Sell Alami:** `[Contoh: Dari trial tunggal → paket 6 sesi; dari treatment → retail aftercare]`

---

### A.5 Peta Software & Tools Existing (Berbasis Observasi Prospek Malaysia)
*Jangan mengarang nama software — catat yang benar-benar terlihat pada sampel prospek Apify atau terkonfirmasi saat discovery.*

| Kategori Tool | Software/Platform yang Ditemukan di Lapangan | Cara Penggunaan Umum | Pola Fragmentasi Data yang Terlihat | Catatan Integrasi untuk Said (D2) |
|---|---|---|---|---|
| **Messaging & Inquiry** | `[WhatsApp Business / Personal WA / IG DM]` | `[...]` | `[...]` | `[...]` |
| **Booking & Jadwal** | `[Linktree → WA / Fresha / Mindbody / Buku / Google Calendar / ...]` | `[...]` | `[...]` | `[...]` |
| **POS / Clinic / Studio Software** | `[Nama software yang terobservasi / Belum terverifikasi]` | `[...]` | `[...]` | `[...]` |
| **Payment & Deposit** | `[DuitNow QR / Transfer Bank / Payment Link / Terminal Kartu]` | `[...]` | `[...]` | `[...]` |
| **Database & Follow-up** | `[Excel / Google Sheets / Chat history saja]` | `[...]` | `[...]` | `[...]` |

---

### A.6 Hipotesis Kendala Operasional, Revenue Leakage & Pemetaan ke 4 Package

| ID | Hipotesis Masalah / Revenue Leakage | Bukti Awal (`Google Reviews / Audit WA / Hipotesis`) | Estimasi Dampak Bisnis (`Conversion / Capacity / Efficiency / Retention`) | Package Terkait (`01/02/03/04`) | Batas Otomasi (`Automation Boundary` — Apa yang Tetap Manusia?) |
|---|---|---|---|---|---|
| `PAIN-01` | `[Contoh: Chat WA lambat dibalas di luar jam operasional/jam sibuk]` | `[...]` | `[Conversion]` | `01 Lead` | `[AI/auto-reply tangkap info & FAQ; saran klinis tetap oleh Dokter/Consultant]` |
| `PAIN-02` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |
| `PAIN-03` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |
| `PAIN-04` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |

- **Catatan Regulasi & Kepatuhan Subsektor (Wajib Cek):**
  - **PDPA Malaysia:** `[Persetujuan pengumpulan data pelanggan, kebijakan opt-in pesan promosi/reaktivasi]`
  - **Kepatuhan Medis/Klinis (Jika Aesthetic/Medical Clinic):** `[Batasan KKM/PHFSA — sistem kita hanya koordinasi operasional & aftercare yang disetujui praktisi, BUKAN rekam medis/EMR atau diagnosis otomatis]`
  - **Bahasa Operasional Pasar Malaysia:** `[Inggris / Bahasa Melayu / Mandarin — sesuaikan preferensi pelanggan subsektor]`

---

### A.7 Daftar Pertanyaan Validasi (Hypothesis-to-Discovery Bridge)
*Diserahkan ke Domain 1 & dipakai D3 saat Pre-Sale Discovery untuk menguji hipotesis di atas:*

1. **Validasi 01 Lead:** *"Saat ini inquiry dari IG/TikTok/iklan masuk ke mana saja, berapa kira-kira per minggu, dan apa yang terjadi jika ada chat masuk pukul 8 malam atau saat front-desk sedang melayani pelanggan?"*
2. **Validasi 02 Booking:** *"Software/cara apa yang dipakai mengatur jadwal dokter/terapis/ruangan hari ini? Seberapa sering terjadi no-show atau reschedule mendadak, dan apakah sudah menerapkan deposit?"*
3. **Validasi 03 Service Ops:** *"Ketika pelanggan datang hingga checkout, bagaimana tim mencatat form intake, perpindahan ruangan/staf, dan pemotongan saldo sesi paket jika mereka membeli paket 5–10 sesi?"*
4. **Validasi 04 Lifecycle:** *"Setelah pelanggan selesai layanan, bagaimana tim memastikan mereka menerima aftercare, memberi ulasan Google, dan kembali booking pada siklus berikutnya? Apakah ada cara melacak pelanggan yang tidak kembali >60 hari?"*
5. **Validasi Prioritas & WTP:** *"Dari seluruh kebocoran proses di atas, satu masalah mana yang jika beres dalam 30 hari ke depan paling cepat terasa di omzet atau paling meringankan beban waktu Anda?"*

### A.8 Log Validasi Lapangan (Diisi Setelah Setiap Discovery Call Nyata)
| Tanggal | Kode Prospek | Hipotesis Terkonfirmasi | Hipotesis Berbeda / Salah | Temuan Baru (Software / Pain / Harga) |
|---|---|---|---|---|
| `[YYYY-MM-DD]` | `[PROS-001]` | `[...]` | `[...]` | `[...]` |

---

## BAGIAN B — Pre-Call Rapid Audit Checklist (10 Menit untuk Prospek Apify)

*Jalankan sebelum setiap Pre-Sale Discovery Call agar tim masuk ruangan dengan kredibilitas konsultatif tinggi:*

- [ ] **Verifikasi ICP Dasar (`ICP.md` §12):** Lokasi kota Malaysia, usia bisnis ≥ 3 tahun (cek tahun posting pertama IG/Google Reviews/SSM jika publik), independen (bukan franchise korporat besar), owner tampak terlibat.
- [ ] **Audit IG / TikTok (3 menit):** Frekuensi konten, jenis layanan unggulan yang dipromosikan, sinyal harga/paket/membership, apakah menjalankan Meta Ads (cek *Meta Ad Library* publik).
- [ ] **Audit Alur Klik Booking / Inquiry (3 menit):** Klik tautan di bio — diarahkan ke WhatsApp langsung, Linktree, website, atau software booking (catat nama softwarenya!). Cek apakah ada auto-reply WA/katalog layanan.
- [ ] **Audit Google Maps Reviews — Bintang 1 sampai 3 (4 menit):** Cari pola keluhan operasional nyata (mis. *"susah booking"*, *"WA lama dibalas"*, *"antre lama padahal sudah janji"*, *"salah hitung paket"*, *"tidak ada reminder"*). Catat 1–2 kutipan netral sebagai sinyal diagnosis.
- [ ] **Hipotesis Wedge Package Awal:** Berdasarkan audit 10 menit, tandai kandidat *entry package* paling relevan: `[ ] 01 Lead` | `[ ] 02 Booking` | `[ ] 03 Service Ops` | `[ ] 04 Lifecycle`.

---

## BAGIAN C — Live Discovery Worksheet (AS-IS → Leakage → TO-BE & Baseline Metrics)

*Dipakai pada Lapis 1 (ringkas) dan dilengkapi penuh pada Lapis 2 (Post-Close Deep Discovery).*

### C.1 Identitas Prospek / Klien & Stack Existing
- **Nama Bisnis & Subsektor:** `[...]` | **Jumlah Cabang & Staf:** `[...]`
- **PIC Owner:** `[...]` | **PIC Harian (Front-Desk/Manager):** `[...]`
- **Software Existing Saat Ini:** CRM/Chat: `[...]` | Booking: `[...]` | POS/Clinic: `[...]` | Payment: `[...]`
- **Catatan Kelayakan Teknis (Diisi Said D2-FDE):** `[API tersedia / Webhook / Export manual / Overlay saja / Red flags]`

### C.2 Peta Proses Ringan: AS-IS vs Bottleneck vs TO-BE Standar
*(Hindari BPMN berat — fokus pada langkah nyata, aktor, kebocoran, dan pemetaan ke package standar)*

| No. | Tahap Proses | Kondisi AS-IS Aktual (Aktor + Tool + Langkah Nyata) | Bottleneck / Revenue Leakage Teridentifikasi | Desain TO-BE (Tempel ke Core 80% + Config 20%) | Package & Klasifikasi (`Core / Config / Out-of-Scope`) |
|---|---|---|---|---|---|
| 1 | `[Contoh: Inquiry masuk dari IG Ads]` | `[Admin balas manual di HP klinik jika sempat; malam hari dibalas besok siang]` | `[Speed Leakage: respon >12 jam; 0 follow-up kedua]` | `[Auto-capture ke Unified DB + instant WA ack + 3 pertanyaan kualifikasi + auto-reminder H+1/H+3]` | `01 Lead — Core + Config` |
| 2 | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |
| 3 | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |
| 4 | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |

### C.3 Baseline Metrics Capture Sheet (Wajib Dikunci Sebelum Build — Fase 3)
*Jika klien tidak memiliki data 14–30 hari historis, aktifkan **7-Day Manual Tally** selama minggu pertama implementasi.*

| Metrik Baseline | Relevan untuk Package | Nilai Baseline Saat Ini | Periode & Sumber Data (`30d POS / 14d Chat / 7d Tally / Estimasi Owner`) | Target Peningkatan Realistis *(Bukan Janji Garansi Kontrak)* |
|---|---|---|---|---|
| Jumlah Inquiry Masuk / Minggu | 01 Lead | `[...]` | `[...]` | `[Visibilitas 100% tercatat]` |
| Median Response Time (Menit/Jam) | 01 Lead | `[...]` | `[...]` | `[...]` |
| Lead-to-Consultation / Booking Rate (%) | 01 → 02 | `[...]` | `[...]` | `[...]` |
| Jumlah Appointment / Minggu | 02 Booking | `[...]` | `[...]` | `[...]` |
| No-Show Rate (%) | 02 Booking | `[...]` | `[...]` | `[...]` |
| Estimasi Jam Admin Manual / Minggu | 02 & 03 | `[...]` | `[...]` | `[...]` |
| Error / Selisih Pencatatan Paket | 03 & 04 | `[...]` | `[...]` | `[0 selisih tercatat]` |
| Repeat Visit / Rebooking Rate (%) | 04 Lifecycle | `[...]` | `[...]` | `[...]` |
| Cash Collected vs Redeemed Value / Bulan | Semua | `[...]` | `[...]` | `[Pelacakan terpisah akurat]` |

- **Persetujuan Baseline (Fase 3):** Disepakati oleh Owner Klien `[Nama]` & D3 `[Nama]` pada tanggal `[YYYY-MM-DD]`.

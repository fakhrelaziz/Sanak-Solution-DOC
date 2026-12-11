# Template 03: Productized Scope of Work (SOW) & Change Request Form
## Pelindung Margin & Scope untuk Pilot Client #1 dan Multi-Client Delivery

**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [product-business-ops-plan.md](../../00-Strategy-and-Governance/product-business-ops-plan.md) (Bagian 5, 7, 9, & 15)

> **Cara Pakai Cepat:**
> - **Bagian A (SOW):** Wajib disiapkan D3 & ditinjau Said (D2) sebelum proposal final/kontrak dikirim D1 kepada klien (**QC-1**). Tidak ada proyek yang masuk jadwal implementasi tanpa SOW bertanda tangan & DP setup masuk.
> - **Bagian B (Change Request Form):** Wajib diterbitkan D3 setiap kali klien meminta perubahan atau penambahan di luar Bagian A selama implementasi berlangsung. **Aturan keras:** Said (D2) tidak mengeksekusi permintaan tambahan dari chat klien tanpa CR disetujui.

---

## BAGIAN A — Productized Scope of Work (SOW) Template

### A.1 Informasi Proyek & Para Pihak
- **Nomor SOW:** `SOW-[YYYY]-[001]` | **Tanggal:** `[YYYY-MM-DD]`
- **Nama Bisnis Klien:** `[Nama Klinik / Salon / Studio]` | **Subsektor:** `[...]` | **Lokasi:** `[Kota, Malaysia/Singapore]`
- **PIC Owner (Pengambil Keputusan):** `[Nama, Jabatan, Email/WA]`
- **PIC Operasional Harian (Front-Desk / Manager):** `[Nama, Jabatan, WA]`
- **Tim Pelaksana:** Delivery & Product Lead (`D3`) | Technical Lead (`Said — D2`) | Commercial Lead (`D1`)
- **Status Proyek:** `[ ] Pilot Client` | `[ ] Standard Client` | `[ ] Expansion Package`

---

### A.2 Package & Ruang Lingkup Fungsional (*In-Scope*)
*Merujuk langsung pada ID modul & spesifikasi standar di Dokumen Spesifikasi Package v1.1.*

| Package Dipilih (`[x]`) | Modul Termasuk (*In-Scope*) | Referensi Spec | Target Business Outcome |
|---|---|---|---|
| `[ ] 01 Lead Management` | `[Sebutkan modul yang diaktifkan, mis. Lead Capture, DB, Qualification, Routing, Follow-up, Pipeline, Reporting]` | `01-lead-spec.md` | `[Konsistensi tangkap & konversi prospek]` |
| `[ ] 02 Booking Management` | `[Sebutkan modul yang diaktifkan...]` | `02-booking-spec.md` | `[Efisiensi jadwal & penurunan no-show]` |
| `[ ] 03 Service Operations` | `[Sebutkan modul yang diaktifkan...]` | `03-service-ops-spec.md` | `[Koordinasi layanan & akurasi redemption]` |
| `[ ] 04 Customer Lifecycle` | `[Sebutkan modul yang diaktifkan...]` | `04-lifecycle-spec.md` | `[Retensi, rebooking & repeat revenue]` |

---

### A.3 Parameter Konfigurasi Klien (*Configurable 20%*)
*Mengunci batas kuantitatif konfigurasi agar tidak berkembang tanpa kendali.*

| Parameter | Nilai yang Disepakati dalam SOW Ini | Batas Standar |
|---|---|---|
| **Jumlah Cabang / Outlet** | `[1 outlet]` | `[Tambahan outlet = add-on]` |
| **Channel Komunikasi / Lead Capture** | `[Contoh: WhatsApp Business + Instagram DM]` | `[Maks. 2–3 channel]` |
| **Bahasa Template Pesan** | `[Contoh: English + Bahasa Melayu]` | `[Maks. 2 bahasa standar]` |
| **Integrasi Sistem Existing** | `[Nama POS/Booking existing + metode integrasi (API/Webhook/Overlay)]` | `[Hanya sistem yang diaudit Said]` |
| **Jumlah Alur Otomasi Utama** | `[Contoh: 1 alur kualifikasi + 3 follow-up + 2 reminder booking]` | `[Sesuai Package Spec]` |
| **Migrasi Data Historis** | `[Contoh: Maks. 1 file CSV bersih sesuai template standar]` | `[Pembersihan data acak = di luar scope]` |
| **Putaran Revisi Minor (Template/UI/Config)** | `[Maks. 2 putaran revisi minor saat UAT]` | `[Putaran ke-3+ = Change Request]` |

---

### A.4 Explicit Exclusions (*DI LUAR RUANG LINGKUP — Out-of-Scope*)
Segala sesuatu yang **tidak tertulis eksplisit** pada Bagian A.2 dan A.3 dianggap di luar ruang lingkup SOW ini. Secara khusus, SOW ini **TIDAK mencakup**:
1. Jasa pemasangan/optimasi iklan (Meta/TikTok/Google Ads), desain grafis, atau produksi konten media sosial.
2. Pembuatan keputusan klinis, diagnosis medis, rekam medis bersertifikasi (*Electronic Medical Records / EMR*), atau penyusunan konten instruksi medis/aftercare tanpa persetujuan tertulis tenaga profesional klien.
3. Penggantian sistem POS/akuntansi resmi klien, pelaporan pajak/LHDN/e-Invoice, manajemen payroll/komisi staf kompleks, atau manajemen inventori gudang/ERP.
4. Pembangunan integrasi *custom* ke software pihak ketiga yang tidak memiliki API resmi/stabil atau tidak tercantum pada Bagian A.3.
5. Pengiriman pesan promosi massal (*blast*) kepada kontak tanpa persetujuan *opt-in* yang mematuhi **PDPA** dan kebijakan **Meta WhatsApp Business API**.

---

### A.5 Struktur Komersial Hybrid, Biaya Pihak Ketiga & Termin Pembayaran
*Model Hybrid: One-Time Setup/Implementation Fee + Monthly Retainer.*

| Komponen Komersial | Nominal (`MYR / SGD`) | Cakupan & Ketentuan |
|---|---|---|
| **1. One-Time Setup / Implementation Fee** | `[MYR / SGD ____]` | Discovery mendalam, konfigurasi, integrasi in-scope, UAT, training Owner & Front-Desk, Go-Live, + **14-Day Hypercare**. |
| **2. Termin Pembayaran Setup Fee** | `[Contoh: 50% DP saat SOW ditandatangani; 50% saat Go-Live / UAT Sign-Off]` | Proyek baru dijadwalkan & dimulai setelah DP diterima. |
| **3. Monthly Retainer** *(aktif setelah 14-Day Hypercare)* | `[MYR / SGD ____ / bulan]` | Monitoring kestabilan workflow/integrasi, perbaikan bug sistem in-scope, minor adjustment template (maks. `[X]` jam/bulan, *non-rollover*), dan review performa bulanan/kuartalan. |
| **4. SLA Support Retainer** *(Mode Part-Time Realistis)* | `[P1 Sistem Mati/Kritis: respon maks. 1 hari kerja / jendela support harian terjadwal (mis. 4–8 jam operasional support); P2 Bug Minor: 2–3 hari kerja]` | Permintaan fitur baru masuk skema *Change Request (Bagian B)*; komunikasi *async-first* + 1 jadwal call rutin bila diperlukan. |
| **5. Kebijakan Biaya Pihak Ketiga (*Pass-Through Policy*)** | **Ditanggung Langsung oleh Klien** | Biaya variabel pihak ketiga yang tumbuh sesuai volume pemakaian (**WhatsApp Business API conversation fee, AI/LLM API token usage, SMS, biaya langganan POS/booking existing klien**) dibayar langsung menggunakan akun/metode pembayaran klien *(atau ditagih ulang sesuai bukti pemakaian aktual)*. |

---

### A.6 Tanggung Jawab Klien, Jadwal & *Client-Blocked Clock Rule*
- **Estimasi Durasi Implementasi:** `[Contoh: 4–6 minggu kerja untuk 1–2 package pada kapasitas operasional saat ini]` terhitung sejak **Gate 2 (Seluruh Akses & Prasyarat Klien Diterima)** — bukan sejak tanggal tanda tangan SOW.
- **Prasyarat Wajib Klien (Gate 2):**
  - [ ] Memberikan akses admin yang dibutuhkan (WhatsApp Business / Meta Business Suite / sistem booking atau POS existing).
  - [ ] Menyerahkan daftar final layanan, durasi, harga, kebijakan deposit/reschedule, & materi aftercare yang disetujui owner/praktisi.
  - [ ] Menunjuk 1 PIC operasional harian yang responsif & mengikuti sesi UAT + Training.
- **Aturan *Client-Blocked Clock*:** Apabila pekerjaan tertahan lebih dari **48 jam kerja** karena keterlambatan akses, data, atau persetujuan dari pihak klien, target tanggal Go-Live otomatis bergeser sesuai jumlah hari keterlambatan tersebut.

---

### A.7 Acceptance Criteria (Kriteria Penerimaan & Tanda Tangan)
Implementasi dinyatakan selesai dan siap masuk *Go-Live* apabila:
1. Seluruh skenario uji utama pada *UAT Test Script* (mengacu pada Bagian A.2 & A.3) berstatus **PASS** tanpa bug kritikal (*blocker*).
2. Sesi training untuk Owner dan Staf Front-Desk telah terlaksana beserta penyerahan *Handover Pack* (*1-Page Cheat Sheet* & rekaman video training).
3. Apabila klien tidak memberikan tanggapan atau daftar isu UAT dalam waktu **5 hari kerja** setelah sistem diserahkan untuk UAT, sistem dianggap disetujui (*deemed accepted*) untuk lanjut ke Go-Live.

| Disetujui oleh Klien (Owner) | Disetujui oleh Pelaksana (Sanak Solution) |
|---|---|
| Nama & Tanda Tangan: `______________________` | Nama & Tanda Tangan (D1 / D3): `______________________` |
| Tanggal: `YYYY-MM-DD` | Tanggal: `YYYY-MM-DD` |

---

## BAGIAN B — 1-Page Change Request (CR) & Scope Guardrail Form

*Diterbitkan D3 dalam <24 jam sejak klien menyampaikan permintaan di luar SOW.*

- **ID CR:** `CR-[ClientID]-[001]` | **Tanggal:** `[YYYY-MM-DD]` | **Ref SOW:** `SOW-[YYYY]-[001]`
- **Nama Klien:** `[...]` | **Diminta oleh:** `[Nama PIC Klien]` via `[WA / Email / Meeting]`
- **Deskripsi Permintaan Perubahan:** `[Uraikan permintaan klien secara objektif dalam 2–3 kalimat]`

### Evaluasi D3 & Said (D2) — Klasifikasi 3-Bucket
- [ ] **Tipe A — Minor Config Adjustment (< 30 menit, dalam batas spec):** Tidak ada tambahan biaya; jadwal tetap; dicatat di log proyek.
- [ ] **Tipe B — Paid Change Request (Di luar SOW namun layak teknis & tidak merusak arsitektur core):** Memerlukan persetujuan biaya & jadwal tambahan di bawah ini sebelum dikerjakan.
- [ ] **Tipe C — Out-of-Scope / Ditolak (Bespoke ekstrem / di luar fokus Revenue Ops / risiko maintenance tinggi):** Ditolak sopan dengan saran workaround `[jelaskan workaround]`; dicatat ke *Product Backlog* bila berpotensi relevan lintas klien (`[ ] Ya / [ ] Tidak`).

### Dampak Perubahan (Wajib Diisi Jika Tipe B)
| Dimensi Dampak | Rincian |
|---|---|
| **Estimasi Effort Tambahan (D3 + Said FDE)** | `[X jam D3 + Y jam Said]` |
| **Biaya Setup Tambahan (One-Time)** | `[MYR / SGD ____]` |
| **Dampak ke Monthly Retainer (Jika Ada)** | `[Tidak ada / + MYR ____ per bulan]` |
| **Pergeseran Target Tanggal Go-Live** | `[+ ___ hari kerja → Target baru: YYYY-MM-DD]` |
| **Acceptance Criteria Tambahan** | `[Kondisi objektif lulus uji CR ini]` |

### Persetujuan Eksekusi
- **Status Klien:** `[ ] Disetujui untuk dieksekusi` | `[ ] Ditunda ke Fase Berikutnya` | `[ ] Dibatalkan`
- **Konfirmasi Tertulis Owner Klien:** `[Nama, Tanggal, & bukti persetujuan tertulis via Email/WA diarsipkan di folder klien]`
- **Otorisasi Masuk Antrean Kerja Said (D2):** D3 `[Nama]` — `[YYYY-MM-DD]`

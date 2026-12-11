# Template 04: End-to-End Delivery, Unit Economics & Client Success Tracker
## Alat Kendali Operasional Mulai Pilot Client #1 hingga Multi-Client

**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [product-business-ops-plan.md](../../00-Strategy-and-Governance/product-business-ops-plan.md) (Bagian 9, 10, 12, 13, 15, & 18)

> **Cara Pakai Cepat:**
> - Salin (*duplicate*) file ini ke folder `/04-Clients/Client-XXX-[Nama]/` untuk setiap klien baru.
> - **Bagian A** mengendalikan seluruh proses delivery 8 fase beserta *Hard Gates* dan *Client-Blocked Log*.
> - **Bagian B** mencatat jam kerja & biaya aktual untuk menghitung **Real Hybrid Unit Economics** (*Setup Margin* & *Retainer Margin*).
> - **Bagian C** memandu review **30/60/90 Hari** dengan pemisahan **3-Tier Attribution** serta sinyal ekspansi ke package berikutnya untuk Domain 1.

---

## Header Klien
- **Client ID & Nama:** `Client-[001] — [Nama Bisnis]` | **Subsektor:** `[...]`
- **Package Aktif:** `[ ] 01 Lead` | `[ ] 02 Booking` | `[ ] 03 Service Ops` | `[ ] 04 Lifecycle`
- **Ref SOW:** `SOW-[YYYY]-[001]` | **Status Proyek:** `[Green / Amber / Red / Blocked-Client / Retainer Active]`
- **Target Go-Live (SOW):** `[YYYY-MM-DD]` | **Target Go-Live Terkoreksi (*Client-Blocked*):** `[YYYY-MM-DD]`

---

## BAGIAN A — End-to-End 8-Stage Delivery Checklist & Gate Tracker

### A.1 Checklist 8 Fase Delivery
| Fase | Item Kerja Wajib & Gate Sign-Off | Owner | Terlibat | Target | Aktual | Status (`[ ] / [x]`) |
|---|---|---|---|---|---|---|
| **1. Commercial Handoff** | SOW bertanda tangan diterima, DP Setup masuk, *Handoff Brief 1-Pager* dari D1 selesai, 0 janji lisan di luar SOW. | D1 → D3 | Said | `[Tgl]` | `[Tgl]` | `[ ]` |
| **2. Client Onboarding** | Kickoff call 45 mnt terlaksana; *Welcome Pack* & jadwal dikirim; pengajuan verifikasi Meta WA (jika relevan) dimulai. | D3 | Klien | `[Tgl]` | `[Tgl]` | `[ ]` |
| **HARD GATE 2** | **Seluruh akses akun, katalog layanan, kebijakan deposit/aftercare, & PIC klien telah diterima 100%.** *(Jam implementasi mulai berjalan di sini).* | D3 | Klien | `[Tgl]` | `[Tgl]` | `[ ]` |
| **3. Deep Discovery & Baseline** | Peta AS-IS/TO-BE final, audit teknis stack existing oleh Said, **Baseline Metrics 14–30 hari (atau 7-day tally)** dikunci & disetujui klien. | D3 | Said FDE, Klien | `[Tgl]` | `[Tgl]` | `[ ]` |
| **4. Scope Validation (HARD GATE 4)** | *Config Sheet*, *Implementation Brief*, & *Acceptance Criteria* disetujui tertulis oleh owner (**Scope Frozen** — QC-2 selesai). | D3 | Said FDE, Klien | `[Tgl]` | `[Tgl]` | `[ ]` |
| **5. Technical Build & Integration** | Said (FDE) membangun konfigurasi modul, integrasi existing, template pesan, & dashboard di staging + lulus *Internal Tech QA*. | Said FDE | D3 | `[Tgl]` | `[Tgl]` | `[ ]` |
| **6. Internal QA & Client UAT** | D3 uji skenario E2E (termasuk uji *Cash vs Redemption* & batas PDPA/klinis — QC-3); UAT bersama PIC klien **PASS 100%** (0 bug kritis). | D3 | Said FDE, Klien | `[Tgl]` | `[Tgl]` | `[ ]` |
| **7. Dual Training** | Training Track A (Front-Desk + *1-Page Cheat Sheet*) & Track B (Owner Dashboard) tuntas + rekaman video training diserahkan. | D3 | Klien | `[Tgl]` | `[Tgl]` | `[ ]` |
| **8. Go-Live & 14-Day Hypercare** | Aktivasi produksi, monitoring Hari ke-7 & Hari ke-14, *Handover Pack* diserahkan, CSAT awal terkumpul, pelunasan setup diterima, transisi ke *Monthly Retainer*. | D3 | Said FDE, D1 | `[Tgl]` | `[Tgl]` | `[ ]` |
| **Post-Mortem (Internal)** | Sesi *45-Min Productization Retro* (D3 + Said): ekstrak pola *Rule of Three* ke backlog MTS & hitung *Setup Unit Economics* aktual. | D3 | Said | `[Tgl]` | `[Tgl]` | `[ ]` |

### A.2 Client-Blocked Dependency Log (Untuk Penyesuaian Jadwal Go-Live)
| No. | Tanggal Mulai Tertahan | Item yang Ditunggu dari Klien | Tanggal Terpenuhi | Total Hari Tertahan | Notifikasi Pergeseran Jadwal Dikirim? |
|---|---|---|---|---|---|
| 1 | `[YYYY-MM-DD]` | `[Contoh: Akses admin Meta Business Suite belum di-approve]` | `[YYYY-MM-DD]` | `[X hari]` | `[ ] Ya` |

---

## BAGIAN B — Implementation Effort & Hybrid Unit Economics Log

*Catat jam kerja dalam blok 30 menit (0,5 jam) per fase setiap akhir minggu. Tetapkan `Internal Shadow Hourly Rate` bersama 3 founder agar margin riil terlihat bahkan sebelum mengambil gaji penuh.*

- **Asumsi Shadow Rate Internal (Disepakati Founder):** D3 = `[MYR ___ / jam]` | Said D2 = `[MYR ___ / jam]`
- **Nilai Komersial Klien Ini:** Setup Fee = `[MYR ___]` | Monthly Retainer = `[MYR ___ / bulan]` | Kebijakan Biaya WA/LLM/API = `[Pass-Through ke Klien / Cap: ___]`

### B.1 Log Jam & Biaya Implementasi (*Setup COGS*)
| Fase / Kategori | Jam D3 | Jam Said (FDE — Klien) | Jam Said (MTS — Reusable)* | Tag Rework? (`Ya/Tidak`) | Catatan Sumber Rework / Hambatan |
|---|---|---|---|---|---|
| Fase 1–2: Handoff & Onboarding | `[0.0]` | `[0.0]` | `[0.0]` | `Tidak` | `[...]` |
| Fase 3–4: Deep Discovery, Baseline & Config | `[0.0]` | `[0.0]` | `[0.0]` | `Tidak` | `[...]` |
| Fase 5: Technical Build & Integration | `[0.0]` | `[0.0]` | `[0.0]` | `Tidak` | `[...]` |
| Fase 6: QA, UAT & Bug Fixing | `[0.0]` | `[0.0]` | `[0.0]` | `[Ya/Tidak]` | `[...]` |
| Fase 7–8: Training, Go-Live & 14d Hypercare | `[0.0]` | `[0.0]` | `[0.0]` | `[Ya/Tidak]` | `[...]` |
| **TOTAL JAM SETUP** | **`[Σ D3]`** | **`[Σ FDE]`** | **`[Σ MTS]`** | **Total Jam Rework: `[Σ]`** | — |

*\*Catatan: Jam Said yang membangun aset inti reusable lintas klien (`MTS`) dicatat terpisah agar tidak mendistorsi biaya spesifik 1 klien, namun tetap dipantau total jamnya.*

### B.2 Ringkasan Profitabilitas Setup & Retainer Bulanan
| Metrik Unit Economics | Rumus | Hasil Aktual Klien Ini | Catatan Evaluasi |
|---|---|---|---|
| **Total Jam Delivery Klien (FDE + D3)** | `Σ Jam D3 + Σ Jam Said FDE` | `[___ jam]` | `[Bandingkan dengan klien sebelumnya]` |
| **Rework Rate (%)** | `(Total Jam Rework ÷ Total Jam Delivery) × 100%` | `[___ %]` | `[Indikatif sehat < 15%]` |
| **Setup COGS** | `(Σ D3 × Rate D3) + (Σ FDE × Rate D2) + Biaya Setup Terabsorbsi` | `[MYR ___]` | — |
| **Setup Gross Margin (%)** | `((Setup Fee - Setup COGS) ÷ Setup Fee) × 100%` | `[___ %]` | `[Target progresif ≥ 60% pasca-pilot]` |
| **Effective Hourly Rate (Setup)** | `(Setup Fee - Biaya 3P Terabsorbsi) ÷ Total Jam Delivery` | `[MYR ___ / jam]` | — |
| **Product Standardization Rate (%)** | `(Komponen Core+Config ÷ Total Komponen Klien) × 100%` | `[___ %]` | `[Target progresif ≥ 80%]` |

**Pelacakan Bulanan *Monthly Retainer Cost-to-Serve*:**
| Bulan Retainer | Jam CS/Support D3 | Jam Maintenance Said | Biaya Infra Terabsorbsi | Monthly Cost-to-Serve | Retainer Gross Margin (%) | Status (`Sehat / Maintenance Trap`) |
|---|---|---|---|---|---|---|
| Bulan 1 (Hari 15–45) | `[0.0]` | `[0.0]` | `[MYR ___]` | `[MYR ___]` | `[___ %]` | `[...]` |
| Bulan 2 (Hari 46–75) | `[0.0]` | `[0.0]` | `[MYR ___]` | `[MYR ___]` | `[___ %]` | `[...]` |
| Bulan 3 (Hari 76–105) | `[0.0]` | `[0.0]` | `[MYR ___]` | `[MYR ___]` | `[___ %]` | `[...]` |

---

## BAGIAN C — 30 / 60 / 90-Day Adoption, Revenue Impact & Expansion Review

### C.1 Adoption & CSAT Checkpoints
| Checkpoint | Product Adoption Rate (%) *(aktivitas lewat sistem vs total)* | Skor CSAT (1–5) | Isu / Friksi Staf yang Ditemukan | Aksi Perbaikan Cepat |
|---|---|---|---|---|
| **Hari ke-7 (Hypercare)** | `[___ %]` | `—` | `[...]` | `[...]` |
| **Hari ke-14 (Handover)** | `[___ %]` | `[__/5]` | `[...]` | `[...]` |
| **Hari ke-30 (Snapshot 1)** | `[___ %]` | `—` | `[...]` | `[...]` |
| **Hari ke-60 / 90 (QBR)** | `[___ %]` | `[__/5]` | `[...]` | `[...]` |

**Survei CSAT 3-Pertanyaan (Dikirim Hari ke-14 & Hari ke-90):**
1. *Dari skala 1–5, seberapa puas Anda dengan proses implementasi dan kegunaan sistem ini bagi operasional harian tim Anda?*
2. *Bagian mana dari sistem ini yang paling membantu Anda atau staf minggu ini?*
3. *Satu hal apa yang masih terasa merepotkan atau ingin Anda perbaiki?*

---

### C.2 Revenue Impact Scorecard & **3-Tier Attribution** (Baseline vs Pasca-Implementasi)
*Dilarang mengklaim kenaikan omzet eksternal sebagai dampak langsung sistem. Pisahkan secara jujur ke Tier 1, Tier 2, dan Tier 3.*

| Indikator Kinerja | Tier Atribusi (`Tier 1 Direct / Tier 2 Co-Influenced`) | Baseline Pra-Implementasi | Bulan 1 (Hari-30) | Bulan 3 (Hari-90) | Delta / Perubahan | Bukti Sumber Data |
|---|---|---|---|---|---|---|
| **Median Response Time** | `Tier 1 (Direct)` | `[...]` | `[...]` | `[...]` | `[...]` | `[Log Messaging]` |
| **Follow-up / Reminder Execution Rate** | `Tier 1 (Direct)` | `[...]` | `[...]` | `[...]` | `[...]` | `[Log Automation]` |
| **Booking dari Automated Follow-up / Waitlist / Reactivation** | `Tier 1 (Direct)` | `[0]` | `[...]` | `[...]` | `[...]` | `[Tag/UTM Sistem]` |
| **Akurasi Pencatatan Package Redemption** | `Tier 1 (Direct)` | `[...]` | `[...]` | `[...]` | `[...]` | `[Audit Ledger]` |
| **Lead Conversion Rate (%)** | `Tier 2 (Co-Influenced)` | `[...]` | `[...]` | `[...]` | `[...]` | `[Pipeline Report]` |
| **No-Show Rate (%)** | `Tier 2 (Co-Influenced)` | `[...]` | `[...]` | `[...]` | `[...]` | `[Check-in Log]` |
| **Repeat Visit / Rebooking Rate (%)** | `Tier 2 (Co-Influenced)` | `[...]` | `[...]` | `[...]` | `[...]` | `[Customer DB]` |
| **Cash Collected vs Redeemed Service Value** | `Tier 2 (Co-Influenced)` | `[...]` | `[...]` | `[...]` | `[...]` | `[POS / Ledger]` |

**Catatan Konteks Tier 3 (*External Business Factors* — Wajib Dicatat Saat Review):**
- Perubahan *Ad Spend* / aktivitas marketing klien bulan ini: `[Naik / Tetap / Turun — catat konteks]`
- Faktor musiman / promo besar (Raya, CNY, 11.11, diskon khusus): `[...]`
- Perubahan operasional internal klien (staf/dokter baru/resign, ubah harga, renovasi): `[...]`

---

### C.3 Expansion, Case Study & Referral Handoff (D3 → D1 pada Hari ke-60/90)
- **Kelayakan Studi Kasus / Testimoni:** `[ ] Belum siap` | `[ ] Siap Studi Kasus Anonim` | `[ ] Siap Testimoni Bernama`
- **Sinyal Bottleneck Baru yang Terdeteksi untuk Expansion Package:**
  - `[ ]` *01 Lead sukses → butuh **02 Booking** (no-show / konflik slot meningkat)*
  - `[ ]` *02 Booking sukses → butuh **03 Service Ops** (pencatatan intake & saldo paket masih manual)*
  - `[ ]` *03 Service Ops sukses → butuh **04 Customer Lifecycle** (database rapi tapi belum ada rebooking/reaktivasi otomatis)*
- **Rekomendasi Handoff ke Domain 1:** `[Ringkasan 2 kalimat konteks hangat agar D1 dapat menjadwalkan sesi ekspansi / permintaan referral]`
- **Tanggal Handoff ke D1:** `[YYYY-MM-DD]`

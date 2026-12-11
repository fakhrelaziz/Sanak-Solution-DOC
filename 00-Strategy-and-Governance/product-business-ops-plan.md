# Product & Business Operations Strategic & Execution Plan
## B2B Productized Revenue System & Infrastructure Provider — Beauty & Wellness SMBs

**Owner Dokumen:** Domain 3 — Product & Business Operations  
**Status:** Operating Playbook v1.0 (Stage 0: 40-Day Full-Time Sprint → Scaling)  
**Dokumen Referensi Utama:**
- [founder_scope_ownership.md](./founder_scope_ownership.md)
- [ICP.md](./ICP.md) (ICP v1.0)
- [product-packaging-v1.md](../02-Product-Specs-and-PRD/product-packaging-v1.md) (Product Packaging v1 — Draft for Market Validation)
- [Decision-Log.md](./Decision-Log.md) (Log Keputusan Terkunci Tim 3 Founder)

**Kit Template Pendukung (Siap Pakai):**
- [01-subsector-process-and-discovery-kit.md](../03-Ops-Templates-and-SOPs/ops-templates/01-subsector-process-and-discovery-kit.md)
- [02-package-spec-and-demo-prd-template.md](../03-Ops-Templates-and-SOPs/ops-templates/02-package-spec-and-demo-prd-template.md)
- [03-sow-and-change-request-template.md](../03-Ops-Templates-and-SOPs/ops-templates/03-sow-and-change-request-template.md)
- [04-delivery-client-success-and-economics-tracker.md](../03-Ops-Templates-and-SOPs/ops-templates/04-delivery-client-success-and-economics-tracker.md)

---

## Cara Menggunakan Dokumen Ini

Dokumen ini **bukan buku teks teori** Product Management atau Operations Management, melainkan **panduan operasional langsung** bagi Domain 3 Owner dalam tim **3 founder** yang sedang menjalani **periode 40 hari full-time** pada tahap pra-validasi (0 klien) untuk membangun fondasi produk, demo, validasi pasar, dan sistem delivery menuju klien pertama hingga tahap scaling.

Tiga aturan baku diterapkan di seluruh 20 bagian dokumen ini:
1. **Disiplin Epistemik:** Setiap bagian membedakan secara tegas antara **[FAKTA]** (terkunci dalam 3 dokumen referensi atau klarifikasi founder), **[ASUMSI]** (kondisi operasional yang dianggap berlaku sementara sampai diuji), **[HIPOTESIS]** (dugaan bisnis/produk/pasar yang wajib divalidasi), dan **[REKOMENDASI]** (langkah eksekusi yang disarankan).
2. **Anti-Overhead (*Stage-Gate Discipline*):** Setiap proses, SOP, metrik, dan tool selalu diberi label kapan harus dibangun:
   - **Stage 0 (40 Hari Full-Time — Pra-Klien #1):** Wajib sekarang, sangat ringan, fokus pada riset subsektor → 4 Package Specs → Tech Doc (Said) → Demo PRD → Demo GUI & Video → validasi discovery & closing Pilot #1.
   - **Stage 1 (Pilot Client #1):** Diaktifkan saat kontrak pilot pertama berjalan.
   - **Stage 2 (Multi-Client Awal: Klien #2–#5):** Diaktifkan saat delivery berjalan paralel untuk beberapa klien.
   - **Stage 3 (Tervalidasi: Klien #6–#15):** Diaktifkan saat pola produk & unit economics tervalidasi.
   - **Stage 4 (Growth & Scaling):** Diaktifkan saat perekrutan peran khusus (FDE, MTS, Ops/CS) & ekspansi Singapore.
3. **Standar 10 Dimensi Eksekusi:** Setiap bagian dilengkapi **Matriks Eksekusi 10-Dimensi** yang menjawab seluruh pertanyaan operasional kunci (*Apa, Mengapa, Bagaimana, Kapan, Kompetensi & Sumber Daya, Output/Deliverables, Indikator Keberhasilan, Penanggung Jawab & Pihak Terlibat, Risiko jika Diabaikan, dan Kontribusi terhadap Pertumbuhan & Profitabilitas*).

---

## 0. Context Audit, Klasifikasi Epistemik & Information Gap Register

Sebelum menetapkan strategi produk maupun sistem operasional, seluruh fakta dari tiga dokumen workspace dan klarifikasi kondisi tim harus dipisahkan dari asumsi, hipotesis, dan kekurangan informasi (*information gaps*).

### 0.1 Fakta Terkunci `[FAKTA]`

| Area | Fakta Terverifikasi | Sumber |
|---|---|---|
| **Model Bisnis** | B2B Productized Revenue System & Infrastructure Provider — bukan general automation agency atau marketing agency yang menjual layanan *bespoke* tanpa batas. | `ICP.md` §1, §2.1 |
| **Prinsip Produk** | *Business-outcome oriented*, *process-based*, *modular & integrable*, *technology-agnostic*, *compatible with existing systems* (bukan default mengganti software existing klien), dan *human-centered service delivery* (otomasi hanya untuk kerja repetitif/administratif/berbasis aturan; keputusan klinis/diagnosis/relasi manusia tetap di pihak kompeten). | `product-packaging-v1.md` §2, §7.1–7.2 |
| **Integritas Transaksi** | Sistem wajib memisahkan 5 konsep: *Cash Collected*, *Sales Transaction*, *Package/Membership Balance*, *Service Redemption*, dan *Revenue Recognition*. | `product-packaging-v1.md` §7.3; `ICP.md` §5.4 |
| **Target Pasar (ICP v1.0)** | Beauty & Wellness service-based SMBs; usia operasional ≥ 3 tahun; independen (*owner-led/owner-involved*); mengecualikan korporasi besar & jaringan franchise besar; sinyal digital awal = aktif IG/TikTok; Phase 1 = Malaysia, Phase 2 = Singapore; prinsip *Broad service coverage, narrow acquisition priority*. | `ICP.md` §3–§11, §14.1 |
| **Struktur Produk Awal** | 4 Package (*01 Lead Management*, *02 Booking Management*, *03 Service Operations*, *04 Customer Lifecycle*) + 7 *Cross-Package Capabilities* (*Customer Identity & Database, Messaging & Communication, Workflow Automation, AI Assistant/Agent, Integration Layer, Reporting & Analytics, Access & Role Management*). Total 41 modul awal masih berstatus **Draft Hipotesis v1**, dengan **4 *Cross-Package Seams* (`GAP-05`) telah dikunci** (lihat Bagian 4.3). | `product-packaging-v1.md` §3–§6, §8–§9; Keputusan D3 |
| **Struktur Tim & Ownership** | 3 founder, 1 owner per domain: **Domain 1** (*Commercial & Market Development*), **Domain 2 — Said** (*Solution Architecture & Technology*, saat ini **dual-hat FDE & MTS**, baru dipisah saat scaling), **Domain 3 — Anda** (*Product & Business Operations*). Terdapat 7 area kolaborasi lintas-domain. | `founder_scope_ownership.md` §1–§5; Klarifikasi Founder |
| **Status & Jendela Kerja** | Tahap pra-validasi (0 klien); tim memiliki **periode 40 hari full-time**, lalu **bertransisi ke mode part-time setelah periode 40 hari berakhir**; Domain 1 sudah menjalankan *market discovery* dan memfilter prospek Malaysia menggunakan **Apify**; gaya belajar Domain 3 = *learning by doing*. | Klarifikasi Founder |
| **Rencana Kerja Produk & Demo** | Dimulai hari ini: (1) Riset proses bisnis tiap subsektor Beauty & Wellness → 1 dokumen/subsektor sebagai hipotesis validasi *discovery*; (2) 4 dokumen spesifikasi rinci untuk 4 package (modul, fitur, *business rules*, *functional requirements*); (3) Said (D2) menyusun 1 dokumen teknis (*tech stack*, *tools*, arsitektur) → 5 dokumen digabung jadi 1 PRD Demo → Said membangun backend/database/logika bisnis → D3 membangun antarmuka (GUI) → D3 membuat video demo dari sudut pandang pengguna. | Klarifikasi Founder |

### 0.2 Hipotesis & Asumsi Kerja `[HIPOTESIS]` / `[ASUMSI]`

| Label | Pernyataan | Status Validasi |
|---|---|---|
| `[HIPOTESIS]` | **Model Komersial Hybrid:** *One-time Setup/Implementation Fee* + *Monthly Retainer* (maintenance, monitoring, support). | Belum diuji harga (MYR/SGD), termin, & SLA ke prospek Malaysia. |
| `[HIPOTESIS]` | **Subsector Tiers:** Tier A (Aesthetic/Medical Clinics, Med Spas/Skin Centers, Boutique Fitness/Pilates), Tier B (Premium Hair Salons, Spas, Facial Studios, Recovery Centers), Tier C (Basic Nail/Lash/Brow, Budget Massage). | Working hypotheses (`ICP.md` §5.3), wajib diuji lewat riset & discovery. |
| `[HIPOTESIS]` | **Core Operational Pain:** Prospek punya demand & revenue, tetapi proses lead, booking, service ops, & retention masih manual/terfragmentasi/bergantung pada owner. | Wajib dibuktikan per prospek (`ICP.md` §9.2), dilarang diasumsikan pasti ada. |
| `[HIPOTESIS]` | **4 Package Standalone & Expandable:** Setiap package bernilai jika dibeli terpisah dan membuka peluang ekspansi ke package lain. | Wajib diuji pada 7 parameter validasi (`product-packaging-v1.md` §8). |
| `[ASUMSI]` | Kapasitas kerja efektif tiap founder selama 40 hari full-time sekitar 35–40 jam produktif/minggu (setelah dikurangi koordinasi & administrasi dasar). | Perlu dikalibrasi aktual pada Minggu 1. |
| `[ASUMSI]` | Selama fase demo, D3 mampu merakit GUI fungsional (dengan bantuan *AI-assisted coding*/komponen UI modern atau *low-code*) di atas API/backend yang disiapkan Said (D2). | Perlu disepakati stack GUI & kontrak API bersama Said di akhir tahap Package Spec. |

### 0.3 Information Gap Register (Kekurangan Informasi yang Wajib Ditutup)

| ID | Gap Informasi | Dampak Jika Dibiarkan | Pemilik & Target Penutupan |
|---|---|---|---|
| **GAP-01** | **Kapasitas tim pasca-40 hari full-time — `[TERKONFIRMASI: TRANSISI PART-TIME]`** *(sub-gap tersisa: jumlah jam produktif aktual per minggu per founder saat part-time, asumsi awal ~15–20 jam/minggu).* | Jika jadwal & SLA SOW tetap memakai asumsi full-time, Pilot #1 berisiko telat dan melanggar SLA support. | Ketiga Founder — kalibrasi angka jam aktual part-time pada Minggu 6 sebelum SOW Pilot #1. |
| **GAP-02** | **Tech stack, arsitektur core, & komponen reusable Domain 2** (CRM/DB/automation/messaging/AI engine). | Tidak bisa mengestimasi *delivery effort*, biaya infrastruktur, dan batas teknis konfigurasi. | Said (D2) — ditutup saat 1 Dokumen Teknis selesai (Tahap 3 rencana 40 hari). |
| **GAP-03** | **Angka pricing, termin pembayaran, & kebijakan pass-through biaya pihak ketiga** (WhatsApp Business API, LLM token, hosting, lisensi SaaS). | Unit economics & margin package bisa negatif jika biaya variabel terserap ke retainer. | D1 (WTP) + D3 (Effort/Cost) + Said (Biaya Teknis) — sebelum proposal Pilot #1. |
| **GAP-04** | **Peringkat kota Malaysia, benchmark ekonomi subsektor, & tingkat adopsi software lokal** (mis. software klinik/salon populer di MY). | Salah memilih persona demo & prioritas integrasi. | D1 (Market Research) + D3 (Subsector Process Research) — Minggu 1–2. |
| **GAP-05** | **4 Cross-Package Seams** di `product-packaging-v1.md` (*Check-in*, *Lead vs Customer Identity*, *Package Redemption vs Membership Mgmt*, *Consultation vs Appointment*) — **`[DIKUNCI — SIAP DITUANGKAN KE 4 PACKAGE SPECS]`:** (1) *Check-in* = single event (`appointment.checked_in`) dari 02 → dikonsumsi 03; (2) *Identity* = 1 tabel `Contacts` (`contact_id` + nomor WA E.164) di Layer 2 dengan `lifecycle_stage`; (3) *Package* = 04 pemilik `Package_Accounts` ledger, 03 eksekusi event `Redemption (-1)`; (4) *Consultation* = pra-pembelian ringan di 01, multi-resource/deposit/layanan utama di 02. *(Rincian lengkap & skenario standalone di **Bagian 4.3**).* | Ditutup — mencegah duplikasi fitur, konflik skema database Said, dan celah *scope creep* di SOW. | D3 — telah dikunci; siap dituangkan langsung ke 4 Dokumen Spesifikasi Package (Tahap 2) & disinkronkan ke skema DB Said. |
| **GAP-06** | **Regulasi lokal MY/SG & kebijakan platform:** PDPA Malaysia (termasuk amandemen kepatuhan data pribadi), PDPA Singapore (Phase 2), batasan klinik medis/estetika di Malaysia (KKM / PHFSA untuk rekam medis, intake, consent, aftercare), serta kebijakan opt-in & *template approval* Meta WhatsApp Business API. | Risiko legal bagi klien (terutama Tier A Aesthetic Clinic), pemblokiran akun WA bisnis klien, atau sistem ditolak dokter/owner. | D3 (identifikasi aturan bisnis & batas fitur) + Said (keamanan & privasi data) — diverifikasi selama riset Tier A & sebelum Pilot #1. |
| **GAP-07** | **Tool operasional internal & 1 *Single Source of Truth* (SSoT) — `[DITUTUP — AKTIF]`:** Struktur 6 folder SSoT + [`Decision-Log.md`](./Decision-Log.md) telah diaktifkan di workspace dengan *relative Markdown links*. | Ditutup — mencegah *tool sprawl* dan duplikasi penyimpanan dokumen. | D3 — aktif dan siap disinkronkan ke D1 & Said. |

---

## 1. Domain Ownership & Responsibilities

### 1.1 Mandat Inti & Kontribusi Bisnis Domain 3
- `[FAKTA]` Berdasarkan `founder_scope_ownership.md` §3, Domain 3 memiliki *end-to-end ownership* atas **struktur produk, definisi package, desain proses implementasi, dan koordinasi operasional delivery dari awal hingga evaluasi hasil**.
- `[REKOMENDASI]` Dalam model **B2B Productized Revenue System & Infrastructure Provider**, Domain 3 berperan sebagai **"Productization & Margin Engine"**. Tanpa Domain 3 yang disiplin, agensi akan otomatis tergelincir menjadi *custom agency* (Domain 1 menjual janji apa saja agar closing; Domain 2 membangun dari nol di setiap klien; margin tergerus *rework* dan tim 3 orang langsung *burnout* di klien ke-3).
- **Kontribusi nyata Domain 3 terhadap pertumbuhan bisnis:**
  1. **Melindungi Gross Margin:** Mengunci batas *Core vs Configurable vs Out-of-Scope* agar jam kerja implementasi turun dari klien ke klien.
  2. **Menaikkan Konversi Penjualan D1:** Menghasilkan spesifikasi package yang jernih, *business process insight*, dan **Demo GUI + Video Demo dari sudut pandang pengguna** sebagai bukti nilai konkret.
  3. **Melindungi Fokus Teknis Said (D2):** Menyaring permintaan klien yang mentah menjadi *functional requirements* dan *acceptance criteria* yang bebas ambigu, sehingga *rework* teknis minimal dan Said punya waktu membangun aset *reusable* (mode MTS).
  4. **Menjaga Retainer & Ekspansi LTV:** Memastikan klien benar-benar mengadopsi sistem dan merasakan dampak bisnis terukur sehingga memperpanjang *Monthly Retainer* dan membeli package berikutnya.

### 1.2 Batas Tanggung Jawab Lintas 3 Domain (Anti-Overlap Map)

| Dimensi | Domain 1 — Commercial & Market Dev | Domain 2 — Said (Solution Arch & Tech) | Domain 3 — Anda (Product & Business Ops) |
|---|---|---|---|
| **Fokus Utama** | *Who buys, why they buy, how we win deals & expand accounts.* | *How the system is architected, built, integrated, secured, and kept reliable.* | *What the product is, how client business workflows map into it, and how we deliver profitably & repeatably.* |
| **Riset & Discovery** | Riset pasar/kota, Apify scraping, outreach, discovery tujuan komersial & *buying context*. | Evaluasi kelayakan integrasi, API sistem existing klien, kendala keamanan & teknis. | Riset proses bisnis subsektor, pemetaan AS-IS/TO-BE, identifikasi bottleneck & *revenue leakage*, penentuan kebutuhan fungsional. |
| **Produk & Demo 40 Hari** | Memberi masukan *buyer pain* & sudut pandang pitch untuk skrip video demo; menggunakan video demo untuk penjualan. | Menyusun 1 Dokumen Teknis (*tech stack/tools*), membangun backend, database, & logika bisnis demo, serta seluruh sistem produksi klien. | Menyusun 4 Package Specs, memimpin 1 PRD Demo, membangun **Demo GUI** (taktis fase awal) & **Video Demo sudut pandang pengguna**. |
| **Pricing & Scope** | Membawa WTP pasar, menyusun proposal komersial, negosiasi & closing. | Mengestimasi effort teknis & biaya infrastruktur/API pihak ketiga. | Mengunci batas scope package, menghitung total delivery effort, menyusun SOW & *acceptance criteria*, menyetujui/menolak *Change Request*. |
| **Delivery & Pasca Go-Live** | Menjaga relasi eksekutif & membuka peluang upsell/referral berdasarkan sinyal dari D3. | Eksekusi konfigurasi/integrasi/testing teknis, deployment, monitoring, & bug fixing (FDE) + membangun modul reusable (MTS). | Memimpin koordinasi proyek, onboarding, UAT sisi bisnis, training owner/staff, handover, adopsi, pengukuran dampak bisnis, & backlog produk. |

> **Klarifikasi Penting Batas Demo GUI (Taktis Stage 0 vs Produksi Stage 1+):**  
> `[REKOMENDASI]` Membangun **Demo GUI** oleh D3 pada periode 40 hari adalah keputusan taktis yang cerdas untuk mempercepat *time-to-demo* dan membebaskan Said (D2) fokus pada backend/database/logika bisnis. Namun, tetapkan garis tegas sejak awal: **D3 memiliki *Demo Prototype UI & User Walkthrough***, sedangkan untuk **sistem produksi klien berbayar (*production frontend, auth, security, integration reliability*)**, kepemilikan arsitektur dan kualitas teknis tetap berada di **Said (D2)** (dengan D3 sebagai pemilik spesifikasi UX/flow dan *acceptance testing*).

### 1.3 Kewenangan Pengambilan Keputusan (*Decision Rights* Domain 3)

| Keputusan | Kewenangan D3 | Syarat / Eskalasi |
|---|---|---|
| Definisi batas scope antar-package, *business rules*, *functional requirements*, & *acceptance criteria* | **DECIDE** | Konsultasi D1 (relevansi pasar) & Said (kelayakan teknis). |
| Menahan/menolak permintaan *custom* di luar spesifikasi package atau mewajibkan *Change Request* berbayar | **VETO / DECIDE** | Jika D1 ingin pengecualian strategis (mis. untuk Pilot #1), wajib keputusan bersama 3 founder + dicatat eksplisit sebagai *one-time pilot exception*. |
| Prioritas backlog produk, urutan rilis perbaikan SOP, & jadwal milestone implementasi klien | **DECIDE** | Mempertimbangkan kapasitas teknis Said & urgensi komersial D1. |
| Pemilihan *tech stack*, arsitektur database, & metode integrasi backend | **CONSULTED** | Keputusan akhir di **Said (D2)**; D3 hanya berhak menuntut kesesuaian terhadap *functional requirements*, *cost-to-serve*, dan kemudahan konfigurasi ulang. |
| Penentuan harga jual akhir, diskon, & struktur kontrak komersial | **RECOMMEND / CO-DECIDE** | D1 memimpin; D3 wajib memberi *floor cost* & batas effort agar deal tidak rugi. |

### 1.4 Matriks RACI pada 7 Area Kolaborasi (`founder_scope_ownership.md` §4)

*(R = Responsible / Eksekutor utama, A = Accountable / Pemilik keputusan akhir, C = Consulted, I = Informed)*

| Area Kolaborasi | Domain 1 | Domain 2 (Said) | Domain 3 (Anda) |
|---|---|---|---|
| 1. Company strategy & business planning | R/A | R/A | R/A |
| 2. Market validation & customer discovery | **A/R** (akuisisi insight) | C (feasibility) | **R** (riset & pemetaan proses) |
| 3. Product direction & prioritization | C (market demand) | C (feasibility & effort) | **A/R** (koordinasi & roadmap) |
| 4. Pricing & packaging | **A/R** (WTP & harga) | C (biaya teknis) | **R** (scope & delivery effort) |
| 5. Client discovery | **R** (tujuan & buying context) | **R** (sistem & constraints) | **A/R** (workflow & baseline) |
| 6. Client implementation | I/C (relasi komersial) | **R** (eksekusi teknis) | **A/R** (scope, koordinasi, UAT, handover) |
| 7. Hiring & team development | A/R (tim komersial) | A/R (FDE/MTS) | A/R (Ops/Delivery/CS) |

### 1.5 Matriks Eksekusi 10-Dimensi — Bagian 1

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Mengunci *Domain 3 Charter* 1 halaman bersama D1 & Said: hak keputusan (terutama *scope veto* dan batas Demo GUI vs Production UI) serta protokol eskalasi 3 founder. |
| **2. Mengapa diperlukan** | Mencegah *founder friction*, janji penjualan di luar kapasitas teknis, dan jebakan "D3 jadi admin serabutan" alih-alih pengelola produk & profitabilitas. |
| **3. Bagaimana caranya** | Lakukan sesi penyelarasan 45 menit bersama D1 & Said menggunakan tabel 1.2–1.4; tanda tangani kesepakatan tertulis di *Decision Log* internal (tidak perlu dokumen hukum formal). |
| **4. Kapan dilakukan** | **Stage 0 — Hari 1–2** dari periode 40 hari full-time; ditinjau ulang saat masuk Stage 2 (Klien #2–#5) dan Stage 4 (Hiring pertama). |
| **5. Kompetensi & SDA** | Komunikasi asertif berbasis data, negosiasi lintas-fungsi, 45 menit waktu 3 founder. |
| **6. Output / Deliverables** | *Domain 3 Decision Rights & Escalation Agreement* (1 halaman di workspace internal). |
| **7. Indikator keberhasilan** | 0 konflik kepemilikan tugas saat fase 40 hari; 100% proposal/SOW Pilot #1 ditinjau D3 sebelum dikirim ke prospek. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** D1 & Said (D2) untuk persetujuan bersama. |
| **9. Risiko jika diabaikan** | D1 menjual solusi custom yang tidak standar; Said dibebani permintaan ad-hoc langsung dari klien; margin pilot hancur karena tidak ada penjaga scope. |
| **10. Kontribusi ke Growth & Profitabilitas** | Menciptakan disiplin tata kelola yang membuat tim 3 orang mampu beroperasi seperti mesin terstruktur tanpa overhead rapat berkepanjangan. |

---

## 2. Competency & Learning Roadmap (*Learning-by-Doing Edition*)

### 2.1 Prinsip Belajar Domain 3 di Periode 40 Hari Full-Time
- `[FAKTA]` Gaya belajar Anda adalah ***learning by doing***, dan tim memiliki **40 hari full-time** dengan jadwal konkret (Riset Subsektor → 4 Package Specs → Tech Doc Said & PRD Demo → Backend Said + GUI & Video Demo D3 → Validasi Discovery & Pilot #1).
- `[REKOMENDASI]` **Dilarang mengambil kursus teori panjang atau membaca buku secara pasif sebelum berproduksi.** Terapkan aturan **80/20 Applied Learning**: 20% referensi ringkas *just-in-time* (30–60 menit mencari pola/template saat mentok) dan 80% mempraktikkan langsung pada artefak bisnis nyata milik perusahaan.

### 2.2 Peta 8 Kompetensi Inti + Keterampilan Taktis 40 Hari (Diurutkan Berdasarkan Prioritas)

| Prioritas | Kompetensi | Fokus Spesifik B2B Productized Revenue Infra | Praktik Langsung (*Learning-by-Doing Drill*) | Kapan Dikuasai |
|---|---|---|---|---|
| **P1 (Wajib Minggu 1)** | **Business Analysis & BPM (Process Mapping)** | Membedah alur operasional, aktor, *handoff*, *bottleneck*, *revenue leakage*, aturan bisnis (*business rules*), dan *functional requirements* tanpa notasi BPMN berlebihan. | Menyusun dokumen proses bisnis **Tier A Beauty & Wellness** (Aesthetic Clinic, Med Spa, Pilates) lalu menguji hipotesisnya lewat *audit IG/WA* 10 prospek hasil Apify D1. | Stage 0 (Minggu 1) |
| **P2 (Wajib Minggu 1–2)** | **Revenue Operations (RevOps) Fundamentals** | Memahami *funnel* E2E (Lead → Qualification → Booking → Show → Checkout → Package Redemption → Rebooking → LTV), *conversion math*, dan integritas *cash collected vs earned revenue*. | Merancang aturan bisnis dan metrik di **4 Dokumen Spesifikasi Package** serta mengunci resolusi 4 *cross-package seams*. | Stage 0 (Minggu 1–2) |
| **P3 (Wajib Minggu 2–3)** | **Product Management (Productized B2B & PRD)** | Menentukan batas *Core vs Configurable vs Out-of-Scope*, menulis PRD yang dapat dieksekusi engineer (kontrak data, *edge cases*, *acceptance criteria*), dan prioritisasi *Thin Vertical Slice*. | Menggabungkan 4 Package Specs + 1 Tech Doc Said menjadi **1 Unified Demo PRD** dan memvalidasi kontrak API/data bersama Said. | Stage 0 (Minggu 2–3) |
| **P4 (Taktis Minggu 3–5)** | **Demo GUI Assembly & Value Storytelling** | Menerjemahkan alur bisnis menjadi antarmuka pengguna (*dashboard/workflow UI*) yang bersih, menyambungkan ke backend Said, dan merekam video demo berbasis *business outcome* (bukan sekadar klik tombol). | Membangun **Demo GUI** fungsional dan merekam **Video Demo 3–5 menit** dari sudut pandang Owner/Front-desk Beauty & Wellness, lalu uji responsnya ke D1 & prospek. | Stage 0 (Minggu 3–5) |
| **P5 (Wajib Minggu 5–6 → Pilot #1)** | **Project Management & Scope Control** | Estimasi durasi, *critical path*, *dependency tracking* (terutama ketergantungan akses dari klien), penulisan SOW anti-celah, dan pengelolaan *Change Request*. | Menggunakan *SOW Template* & *8-Stage Delivery Tracker* untuk menutup dan mengeksekusi **Pilot Client #1** tepat waktu dan sesuai scope. | Stage 0 Akhir → Stage 1 |
| **P6 (Wajib Pilot #1)** | **Client Success & Change Management (SMB)** | Onboarding pemilik bisnis yang sibuk dan staf front-desk yang terbiasa kerja manual di WhatsApp/buku catatan; memastikan adopsi nyata pasca Go-Live. | Memimpin training Owner + Staff pada Pilot #1, menyusun *1-page cheat sheet* operasional untuk staf klien, dan menjalankan review adopsi Hari ke-7 & ke-30. | Stage 1 |
| **P7 (Wajib Pilot #1 → Multi-Client)** | **Business Analytics & Attribution** | Menangkap *baseline* pra-implementasi meski data klien berantakan, menghitung metrik konversi/no-show/repeat, dan memisahkan dampak sistem vs faktor eksternal. | Menyusun **30-Day Revenue Impact Report** pertama untuk Pilot Client #1 menggunakan data aktual pra- vs pasca-implementasi. | Stage 1–2 |
| **P8 (Wajib Multi-Client #2–#5)** | **Operations Management & Unit Economics** | *Time & effort accounting*, *cost-to-serve*, *gross margin* per package, penulisan SOP ringkas (*MV-SOP*), *WIP Limit*, dan standardisasi proses. | Mencatat seluruh jam kerja D3 + Said pada Pilot #1–#3 untuk menghitung *Setup Margin* & *Retainer Margin* aktual lalu memangkas *rework* ≥ 30%. | Stage 1 Akhir → Stage 2 |

### 2.3 Ritual Mingguan *Learning-by-Doing* (30 Menit/Minggu)
Setiap akhir minggu selama 40 hari dan masa pilot, lakukan refleksi operasional 3 pertanyaan di 1 dokumen log:
1. *Artefak apa yang saya hasilkan minggu ini, dan di bagian mana Said (D2) atau D1 sempat bingung/bertanya balik?* (Mengukur kualitas *Business Analysis & PRD*).
2. *Asumsi bisnis mana yang terbukti salah setelah berbicara dengan prospek/riset lapangan?* (Mengukur ketajaman *Industry & RevOps*).
3. *Langkah manual apa yang memakan waktu paling lama dan bisa dijadikan template minggu depan?* (Melatih otot *Operations & Productization*).

### 2.4 Matriks Eksekusi 10-Dimensi — Bagian 2

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menjalankan jalur belajar terapan 8 kompetensi + skill demo yang diikat langsung ke deliverable 40 hari & Pilot #1 (menggunakan urutan P1 → P8). |
| **2. Mengapa diperlukan** | Domain 3 merangkum 6 fungsi besar (*PM, BA, BizOps, ProjMgmt, Delivery, CS*); tanpa urutan prioritas berbasis aksi, waktu 40 hari akan habis untuk teori yang belum dipakai. |
| **3. Bagaimana caranya** | Pelajari tiap keterampilan tepat sebelum memproduksi artefaknya (*just-in-time*), gunakan template di `ops-templates/` sebagai *scaffolding*, dan minta kritik tajam dari Said (untuk kualitas spesifikasi teknis) & D1 (untuk relevansi komersial). |
| **4. Kapan dilakukan** | P1–P4: **Stage 0 (Minggu 1–6)**; P5–P7: **Stage 1 (Pilot #1)**; P8: **Stage 1 Akhir–Stage 2**. |
| **5. Kompetensi & SDA** | Disiplin eksekusi harian, akses ke hasil scraping Apify D1, sesi review rutin 30 menit/minggu bersama Said & D1. |
| **6. Output / Deliverables** | Bukan sertifikat, melainkan artefak bisnis nyata: Dokumen Subsektor, 4 Package Specs, 1 Demo PRD, Demo GUI & Video, SOW Pilot #1, Laporan Dampak 30 Hari, dan *Weekly Ops Reflection Log*. |
| **7. Indikator keberhasilan** | Said bisa membangun backend dari PRD dengan revisi asumsi minim; D1 dapat memakai video demo untuk booking *discovery call*; Pilot #1 selesai dengan *rework* terkendali. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Sparring Partner:** Said (review ketajaman spec/PRD) & D1 (review nilai bisnis & demo storytelling). |
| **9. Risiko jika diabaikan** | Spesifikasi package kabur sehingga Said terus mengulang coding; demo terlalu teknis dan tidak menjual ke owner salon/klinik; pilot gagal diadopsi staf klien. |
| **10. Kontribusi ke Growth & Profitabilitas** | Mempercepat kurva pengalaman founder sehingga kualitas produk dan efisiensi delivery meningkat cepat tanpa perlu merekrut manajer senior di tahap awal. |

---

## 3. Business Process & Industry Understanding (Beauty & Wellness MY → SG)

### 3.1 Konteks Pasar & Strategi Riset Subsektor (Tahap 1 Rencana Kerja 40 Hari)
- `[FAKTA]` Target awal adalah **Beauty & Wellness service-based SMBs di Malaysia (usia ≥ 3 tahun, independen, owner-involved, aktif IG/TikTok)** dengan prinsip ***Broad service coverage, narrow acquisition priority*** (`ICP.md` §5.1). Anda memulai **hari ini** dengan riset proses bisnis per subsektor untuk menghasilkan **1 dokumen per subsektor sebagai hipotesis awal** yang nanti divalidasi lewat *business discovery*.
- `[REKOMENDASI]` Jangan meriset 10+ subsektor dengan kedalaman yang sama sekaligus sebelum bergerak ke Tahap 2 (*4 Package Specs*). Gunakan **Priority-Tiered Research Wave** agar sinkron dengan pipeline Apify D1 dan tidak menghabiskan jendela 40 hari:
  - **Gelombang 1 — Prioritas Utama (Hari 1–4, Riset Mendalam):** 3 subsektor **Tier A** dari `ICP.md` §5.3:
    1. *Aesthetic & Medical Aesthetic Clinics*
    2. *Med Spas & Premium Skin Treatment Centers*
    3. *Boutique Fitness & Pilates Studios*
  - **Gelombang 2 — Selektif (Hari 5–6, Riset Terfokus):** 2 subsektor **Tier B** paling padat di hasil Apify D1 (mis. *Premium Hair Salons* & *Premium Facial/Wellness Spas*).
  - **Gelombang 3 — On-Demand (Hanya Jika Ditarik Pipeline D1):** Subsektor Tier B lain & Tier C (*nail/lash/brow*, *budget massage*) cukup dibuat ringkasan 1 halaman kecuali D1 menemukan klaster prospek bernilai tinggi.

### 3.2 Tiga Arketipe Operating Model di Beauty & Wellness `[HIPOTESIS — Untuk Diuji Riset]`
Meskipun nama subsektornya beragam, secara proses bisnis hampir seluruh Beauty & Wellness SMB jatuh ke dalam **3 arketipe operasional** (satu klinik/studio bisa menggabungkan 2 arketipe). Memahami ketiga arketipe ini memastikan 4 package tetap terstandarisasi namun mudah dikonfigurasi:

| Arketipe Operasi | Contoh Subsektor | Pola Customer Journey & Revenue Cycle | Sumber Revenue Leakage Umum `[HIPOTESIS]` | Kebutuhan Khusus Sistem |
|---|---|---|---|---|
| **Arketipe 1: Consultation-Led & Multi-Session Package** | Aesthetic/Medical Clinics, Med Spas, Premium Skin Centers | Ads/IG/TikTok → WA Inquiry → **Konsultasi (Dokter/Consultant)** → Pembelian Paket (mis. 5–10 sesi) → Booking Sesi Berkala → Treatment & *Redemption* → Aftercare → Renewal/Upsell | Inquiry lambat dibalas; prospek konsultasi tidak di-follow-up; saldo paket dicatat manual di buku/Excel (*leakage* & sengketa saldo); *aftercare* & jadwal sesi berikutnya lupa diingatkan. | Wajib memisahkan *Cash Collected* vs *Package Balance* vs *Redemption*; batas klinis ketat (AI tidak boleh mendiagnosis); sensitif PDPA & regulasi klinik (KKM/PHFSA MY). |
| **Arketipe 2: Class/Credit & Recurring Membership** | Boutique Pilates, Reformer Studios, Boutique Fitness | IG/TikTok → Trial Class Offer → Booking Slot Kelas (kapasitas alat/ruang terbatas) → Konversi ke *Credit Pack* / *Monthly Membership* → Pengurangan kredit per hadir → Waitlist saat penuh → Renewal | *No-show* menghabiskan kuota reformer/kelas tanpa penalti/waitlist otomatis; member dengan kredit hampir habis atau pasif >14 hari tidak terdeteksi untuk reaktivasi. | Kuat di *Availability/Capacity*, *Waitlist*, *Cancellation/No-show Policy*, *Membership Expiry & Renewal*, serta *Re-engagement*. |
| **Arketipe 3: Recurring Appointment & High-Frequency Service** | Premium Hair Salons, Premium Spas, Facial Studios | IG/TikTok/Google Maps → WA/DM/Link Booking → Pilih Stylist/Terapis & Layanan → Appointment → Check-in → Service + Add-on/Retail → Checkout → Rebooking berkala (4–8 minggu) | Chat WA menumpuk di jam sibuk (*front-desk* merangkap kasir); *no-show* tanpa deposit; pelanggan selesai layanan pulang tanpa jadwal *rebooking* berikutnya; pelanggan lama >60–90 hari hilang tanpa *reactivation*. | Kuat di *Lead Capture/Fast Response*, *Deposit & Reminder*, *Stylist/Room Allocation*, *Review Collection*, dan *Automated Rebooking Cycle*. |

### 3.3 Anatomi 7 Bagian Wajib pada Setiap Dokumen Riset Subsektor
Gunakan template siap pakai di [01-subsector-process-and-discovery-kit.md](../03-Ops-Templates-and-SOPs/ops-templates/01-subsector-process-and-discovery-kit.md) agar setiap dokumen subsektor seragam dan langsung menjadi input ke *4 Package Specs* serta *Business Discovery*:
1. **Profil Layanan & Struktur Penawaran:** Jenis layanan utama, durasi, *add-on*, sifat pembelian (*single visit / multi-session package / membership / retail*), dan ketergantungan resource (dokter/terapis/alat/ruangan).
2. **Alur Operasional & Customer Journey E2E:** Rangkaian langkah nyata dari *Lead Inquiry → Qualification/Consultation → Booking → Check-in/Intake → Service & Checkout → Post-Service & Repeat*.
3. **Revenue Cycle & Cash-Flow Mechanics:** Bagaimana uang masuk, kapan layanan dieksekusi, pola transaksi berulang, pemicu upsell/cross-sell, dan implikasi *prepaid package liability* (`ICP.md` §5.4).
4. **Peta Software & Tools Existing (Fakta Riset Pasar MY):** Aplikasi yang lazim ditemui di Malaysia pada subsektor tersebut (mis. WhatsApp Business, Instagram DM, Google Calendar/Excel, POS lokal/global, *booking platform* seperti Fresha/Mindbody/ClassPass/software klinik lokal — **wajib diverifikasi dari bukti aktual di lapangan/website prospek Apify, bukan dikarang**).
5. **Hipotesis Permasalahan Operasional & Revenue Leakage:** Titik friksi spesifik, tugas manual yang menyita waktu owner/staf, dan kebocoran pendapatan yang terukur.
6. **Peluang Teknologi & Pemetaan ke 4 Package:** Modul mana dari `01 Lead`, `02 Booking`, `03 Service Ops`, dan `04 Lifecycle` yang paling berdampak + *automation boundary* (mana yang boleh diotomasi vs wajib ditangani manusia).
7. **Daftar Pertanyaan Validasi Discovery:** 5–8 pertanyaan tajam untuk diserahkan ke D1/dipakai saat *discovery call* guna membuktikan atau membatalkan hipotesis riset.

### 3.4 Metode Riset Cepat & Berbasis Bukti (Menggunakan Pipeline Apify D1)
Alih-alih hanya membaca artikel umum dari internet Barat (AS/Eropa) yang sering berbeda dengan realitas Malaysia (di mana **WhatsApp** jauh lebih dominan daripada email/web form):
1. **Sampling 5–10 Prospek Riil per Subsektor dari Output Apify D1:** Cek profil IG/TikTok, link bio, menu harga/paket, cara booking (apakah diarahkan ke WhatsApp manual, link Fresha/Setmore/Mindbody, atau form website), dan ulasan Google Maps (keluhan pelanggan di ulasan bintang 1–3 sering membongkar masalah *booking*, *antrean*, dan *respons lambat* secara gratis!).
2. **Observasi Kanal Inquiry (*Lightweight Mystery Observation*):** Amati alur publik saat calon pelanggan mengklik tautan booking/WhatsApp (apakah ada auto-reply, katalog layanan, syarat deposit, bahasa utama EN/BM/CN).
3. **Sinkronisasi Temuan ke Hipotesis:** Setiap fakta yang terlihat dari profil/ulasan prospek dicatat sebagai **[Observasi Lapangan]**, sedangkan proses internal di balik layar (seperti cara mereka mencatat paket di kasir) tetap ditandai sebagai **[Hipotesis — Verifikasi di Discovery]**.

### 3.5 Matriks Eksekusi 10-Dimensi — Bagian 3

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menyusun 1 dokumen proses bisnis per subsektor prioritas (Gelombang 1: 3 subsektor Tier A; Gelombang 2: 2 subsektor Tier B teratas dari Apify) dengan struktur 7 komponen baku. |
| **2. Mengapa diperlukan** | Tanpa memahami alur kerja & *revenue mechanics* nyata Beauty & Wellness Malaysia, 4 Package Specs dan Demo akan terasa generik dan gagal meyakinkan owner saat *discovery*. |
| **3. Bagaimana caranya** | Kombinasikan analisis 3 arketipe + audit 5–10 profil prospek Apify (IG/TikTok/Google Reviews/alur booking publik) + pengisian Template A di `01-subsector-process-and-discovery-kit.md`. |
| **4. Kapan dilakukan** | **Stage 0 — Hari 1–6** (mulai hari ini); diperbarui terus-menerus setiap selesai 3–5 *discovery call* nyata (Stage 0 Akhir → Stage 2). |
| **5. Kompetensi & SDA** | Business Analysis dasar, akses daftar prospek Apify dari D1, 4–6 hari fokus penuh D3. |
| **6. Output / Deliverables** | 3–5 dokumen `subsector-<nama>.md` (status: *Hipotesis Awal v1*) + rangkuman lintas-subsektor (*Cross-Subsector Common Patterns*) sebagai input langsung ke 4 Package Specs. |
| **7. Indikator keberhasilan** | Setiap dokumen selesai dalam ≤ 1–1,5 hari/subsektor; 100% dokumen memisahkan observasi vs hipotesis; D1 langsung memakai daftar pertanyaan validasinya di *discovery call*. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** D1 (menyediakan data prospek Apify & insight discovery pasar); Said (memberi catatan teknis software existing yang ditemukan). |
| **9. Risiko jika diabaikan** | Spesifikasi produk & demo didesain berdasarkan asumsi pasar Barat (mis. over-focus di email alih-alih WhatsApp, lupa pola *prepaid package redemption*), sehingga tidak relevan di Malaysia. |
| **10. Kontribusi ke Growth & Profitabilitas** | Mengidentifikasi pola proses yang sama lintas subsektor (fondasi standardisasi produk) sekaligus memperkuat kredibilitas konsultatif tim saat berbicara dengan owner SMB. |

---

## 4. Product Strategy & Product Architecture

### 4.1 Arah Strategi Produk: *Modular Land-and-Expand* di Atas Infrastruktur Terstandarisasi
- `[FAKTA]` Produk terdiri dari **4 Package modular** (*Lead Management, Booking Management, Service Operations, Customer Lifecycle*) yang terhubung dalam siklus **Lead → Booking → Service Ops → Customer Lifecycle → Repeat Purchase** (`product-packaging-v1.md` §3 & §5) dan didukung oleh **7 Cross-Package Capabilities** (`product-packaging-v1.md` §6).
- `[HIPOTESIS]` **Strategi *Wedge* (Pintu Masuk) vs *Full Suite*:** Menjual keempat package sekaligus ke SMB di transaksi pertama memiliki risiko tinggi (harga terlalu besar untuk kepercayaan awal, implementasi lama, *change fatigue* tinggi pada staf). Sebaliknya, strategi produk yang paling realistis adalah:
  1. **Tampilkan visi End-to-End** lewat Demo (agar klien melihat gambaran utuh *Revenue Infrastructure*, bukan sekadar bot/CRM lepas).
  2. **Masuk lewat *Wedge Package* (1–2 package bernilai cepat/ROI paling terasa)** sesuai hasil discovery — kandidat terkuat berdasarkan hipotesis `product-packaging-v1.md` §8 adalah **01 Lead Management** (memperbaiki kebocoran inquiry & follow-up yang langsung terasa di omzet) atau **04 Customer Lifecycle** (mengaktifkan database pelanggan lama & rebooking dengan cepat), atau bundel **01 Lead + 02 Booking**.
  3. **Ekspansi terencana (*Expand*):** Setelah sistem pertama terbukti menaikkan performa dalam 30–60 hari, tawarkan ekspansi ke package berikutnya di atas fondasi data yang sama (*zero rebuild*).

### 4.2 Arsitektur Produk 3 Lapis (*Three-Layer Product Architecture*)

```mermaid
flowchart TB
    subgraph L1["LAYER 1: 4 Modular Business Packages (Commercial & Functional Scope)"]
        direction LR
        P1["01. Lead Management - Outcome: Lead Conversion"]
        P2["02. Booking Management - Outcome: Appointment Efficiency"]
        P3["03. Service Operations - Outcome: Operational Efficiency"]
        P4["04. Customer Lifecycle - Outcome: Retention & LTV Growth"]
        P1 -->|"Customer + Chosen Service + Won Status"| P2
        P2 -->|"Confirmed Appointment + Resource Slot"| P3
        P3 -->|"Completed Visit + Transaction + Redemption"| P4
        P4 -.->|"Rebooking / Reactivation / Referral"| P1
        P4 -.->|"Direct Rebooking"| P2
    end

    subgraph L2["LAYER 2: 7 Cross-Package Shared Capabilities (Reusable Core Infrastructure - Owned by Said MTS Mode)"]
        direction LR
        C1["Customer Identity & Unified DB"]
        C2["Messaging & Comms Layer"]
        C3["Workflow Automation Engine"]
        C4["AI Assistant / Agent"]
        C5["Integration Layer / API Connectors"]
        C6["Reporting & Revenue Analytics"]
        C7["Access & Role Management"]
    end

    subgraph L3["LAYER 3: Client Existing Stack & External Channels (Non Rip-and-Replace - Configured by Said FDE Mode)"]
        direction LR
        E1["Acquisition: IG / TikTok / Meta Ads / Web"]
        E2["Messaging: WhatsApp Business / IG DM"]
        E3["Client Existing Software: Booking App / POS / Clinic Software"]
        E4["Payments: Local Payment Gateway / Manual Transfer Verification"]
    end

    L1 <--> L2
    L2 <--> L3
```

### 4.3 Resolusi Formal 4 *Cross-Package Seams* (Keputusan Arsitektur Terkunci untuk 4 Package Specs)

Dari audit `product-packaging-v1.md`, ditemukan 4 titik irisan antar-package yang berpotensi memicu konflik skema database Said, duplikasi fitur, atau celah *scope creep* di SOW. Berikut **keputusan arsitektur & data-level yang telah dikunci** oleh Domain 3 sebagai standar baku penulisan 4 Dokumen Spesifikasi Package (Tahap 2):

| Seam (Titik Irisan) | Masalah di `product-packaging-v1.md` | Keputusan Resolusi Baku `[TERKUNCI]` | Perilaku Saat Dibeli *Standalone* vs *Bundled* |
|---|---|---|---|
| **1. Check-in Seam** | `Check-in Management` ada di **02 Booking** (#10) DAN `Customer Check-in` ada di **03 Service Ops** (#1). | **Single Event, Dual Consumer (`appointment.checked_in`):** Pencatatan kedatangan (`Scheduled → Confirmed → Checked-In \| No-Show`) adalah **exit event resmi dari 02 Booking** sekaligus **entry trigger untuk 03 Service Ops**. Tidak ada 2 tabel/modul check-in terpisah. | - **Hanya beli 02:** Check-in menutup status kehadiran (*Show/No-Show* & *No-Show Rate*).<br>- **Beli 02 + 03:** Event `appointment.checked_in` otomatis membuat record `Service_Visit (status: Waiting)` di 03.<br>- **Hanya beli 03 (walk-in/booking app eksternal):** 03 menyediakan tombol `Walk-in / Manual Check-in` ringan atau menerima webhook dari booking app existing klien. |
| **2. Identity Seam** | `Lead Database` (01) vs `Customer Database` (04) vs `Customer Identity & Database` (Cross-Package). | **Single Contact Record (`Contacts` di Layer 2):** Seluruh prospek dan pelanggan hidup dalam **1 entitas identitas tunggal (`contact_id`)** dengan kunci dedup nomor WhatsApp terstandar E.164 (`+60...` / `+65...`) dan atribut `lifecycle_stage` (`New Lead → Qualified → Consultation → Booked → Active Customer → Repeat → Dormant`). Tabel `Leads` (01) dan `Customer_Metrics` (04) hanya berupa relasi/tampilan yang merujuk ke `contact_id` yang sama. | - **Hanya beli 01:** UI menampilkan *Lead View* & *Sales Pipeline* di atas tabel `Contacts`.<br>- **Hanya beli 04:** UI menampilkan *Customer View*, segmentasi, & retensi di atas `Contacts` yang sama.<br>- **Beli 01 + 04 (atau ekspansi nanti):** Riwayat chat saat masih prospek langsung menyambung mulus ke riwayat pelanggan tanpa migrasi ulang atau nomor ganda. |
| **3. Package Entitlement Seam** | `Package Redemption` ada di **03 Service Ops** (#9) sedangkan `Package & Membership Management` ada di **04 Lifecycle** (#8). | **Ledger Ownership vs Consumption Event:** **04 Customer Lifecycle** adalah pemilik aturan & saldo *Entitlement Ledger* (`Package_Accounts`: nama paket, total sesi, saldo tersisa, masa berlaku, pengingat habis/renewal). **03 Service Ops** hanya mengeksekusi transaksi pemakaian (`Redemption_Transactions: -1 sesi`, terhubung ke `visit_id`, timestamp, & staf) yang mengurangi saldo secara atomik. Mematuhi 100% `product-packaging-v1.md` §7.3 (`Cash_Collected` tercatat saat paket dibeli; `Redemption` tercatat saat sesi dipakai). | - **Beli 03 + 04:** Checkout di 03 otomatis mengurangi saldo di `Package_Accounts` 04 dan memicu notifikasi *low-balance renewal* jika sisa ≤ 1 sesi.<br>- **Hanya beli 03 (tanpa 04):** 03 mencatat *redemption* ke tabel saldo minimal atau menyinkronkan ke modul paket di POS existing klien (tanpa fitur campaign renewal/reactivation 04).<br>- **Hanya beli 04 (tanpa 03):** `Package_Accounts` 04 membaca data pemakaian sesi via sinkronisasi POS existing atau update cepat staf di checkout. |
| **4. Consultation Scheduling Seam** | `Consultation Management` ada di **01 Lead** (#6) sedangkan `Appointment Scheduling` ada di **02 Booking** (#3). | **Aturan Keputusan Berdasarkan Kompleksitas Sesi:**<br>1. **Masuk 01 Lead (`Consultation Management`):** Sesi konsultasi **pra-pembelian** untuk konversi sales (gratis/ringan, via chat/telepon/walk-in consult, hanya butuh 1 slot kalender sales/consultant, **tanpa** deposit/mesin/multi-ruangan).<br>2. **Masuk 02 Booking (`Appointment Scheduling`):** Segala jadwal yang melibatkan **layanan utama berbayar**, **multi-resource allocation** (dokter + mesin laser + ruangan treatment), **deposit wajib**, atau **waitlist**. | - **Hanya beli 01:** Konsultasi sales memakai slot kalender sederhana di 01 (untuk menutup *Won/Lost*).<br>- **Beli 01 + 02 (mis. Aesthetic Clinic dengan konsultasi dokter berbayar/ruangan khusus):** Lead ditangkap & dikualifikasi di 01, lalu penjadwalan slot dokter + deposit langsung masuk ke mesin 02 Booking agar kapasitas ruangan tidak bentrok. |

### 4.4 Memisahkan *Full Product Architecture* vs *40-Day Demo Architecture (Thin Vertical Slice)*
- `[REKOMENDASI]` Salah satu kesalahan terbesar tim 3 orang di tahap pra-validasi adalah mencoba membangun seluruh **41 modul** dari 4 package ke dalam demo sebelum ada satu pun klien yang membayar.
- **Aturan Arsitektur 40 Hari:**
  1. **4 Dokumen Spesifikasi Package** mendokumentasikan arsitektur fungsional **lengkap (v1.1)** untuk 4 package beserta batasannya (sebagai cetak biru bisnis & bahan *discovery*).
  2. **1 Dokumen PRD Demo** hanya memilih **1 *End-to-End Golden Path* (Thin Vertical Slice)** yang merepresentasikan 1 persona subsektor Tier A paling representatif (mis. *Aesthetic Clinic / Skin Center* Malaysia) untuk memperlihatkan alur lintas 4 package bekerja secara nyata dan mulus:
     - *Slice 01 (Lead):* Inquiry masuk (simulasi WA/IG) → Lead Capture otomatis + AI/rule qualification → Lead Pipeline & Follow-up otomatis → Jadwal Konsultasi/Konversi.
     - *Slice 02 (Booking):* Pilih layanan & cek slot tersedia → Booking terkonfirmasi + permintaan deposit & reminder otomatis → Check-in status.
     - *Slice 03 (Service Ops):* Customer Check-in → Intake ringkas → Service Status (`Waiting → In Progress → Completed`) → Checkout & **Package Redemption (-1 sesi)** tercatat bersih.
     - *Slice 04 (Customer Lifecycle):* Post-service aftercare otomatis → Permintaan feedback/review → Rebooking trigger & tampilan *Package Balance* + *Revenue Impact Dashboard* ringkas.
  3. Modul sekunder yang rumit (*complex multi-branch waitlist*, *refund accounting edge cases*, *advanced referral tiering*) **tetap terdefinisi di Package Spec**, tetapi ditandai `Phase 2 / Post-Pilot` pada PRD Demo agar demo selesai tajam, stabil, dan cepat dalam jendela 40 hari.

### 4.5 Matriks Eksekusi 10-Dimensi — Bagian 4

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Mengunci Arsitektur Produk 3 Lapis, menyepakati resolusi 4 *cross-package seams*, dan menetapkan batas *Full Package Architecture* vs *Thin Vertical Slice Demo*. |
| **2. Mengapa diperlukan** | Menjaga produk tetap modular (bisa dibeli 1 package dulu lalu *expand*) sekaligus mencegah duplikasi skema database dan mencegah tim tenggelam membangun 41 modul sebelum ada klien. |
| **3. Bagaimana caranya** | Dokumentasikan resolusi 4 *seams* di awal 4 Package Specs; lakukan sesi *Architecture Alignment* 60 menit bersama Said (D2) sebelum Said menyusun Dokumen Teknis. |
| **4. Kapan dilakukan** | **Stage 0 — Minggu 1 Akhir / Minggu 2 Awal** (tepat sebelum dan saat penyusunan 4 Package Specs); direvisi di Stage 2 setelah 3–5 implementasi nyata. |
| **5. Kompetensi & SDA** | Product Strategy, pemikiran sistem (*systems thinking*), 1 sesi kolaborasi intensif dengan Said (D2) & D1. |
| **6. Output / Deliverables** | Diagram Arsitektur 3 Lapis, *4-Seam Resolution Standard*, dan *Demo Slice Selection Decision*. |
| **7. Indikator keberhasilan** | 0 konflik entitas data antar-package saat Said membuat skema DB; 4 package dapat dijelaskan dalam <3 menit kepada prospek sebagai sistem utuh maupun *standalone*; PRD Demo fokus pada 1 *Golden Path*. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said (validasi kelayakan Layer 2 & 3); D1 (validasi *wedge package* paling menarik bagi pasar). |
| **9. Risiko jika diabaikan** | Data pelanggan terpecah antar-package; Said membangun 41 modul secara *waterfall* dan kehabisan waktu 40 hari sebelum sempat validasi pasar atau membuat demo video. |
| **10. Kontribusi ke Growth & Profitabilitas** | Arsitektur Layer 2 (*shared infrastructure*) memungkinkan penambahan package ke-2/ke-3 pada klien yang sama dengan effort teknis sangat rendah (*high-margin expansion revenue*). |

---

## 5. Product Packaging & Standardization

### 5.1 Struktur Standar untuk Menyusun 4 Dokumen Spesifikasi Package (Tahap 2 Rencana 40 Hari)
- `[FAKTA]` Pada Tahap 2 rencana kerja 40 hari Anda, Domain 3 akan membuat **4 dokumen spesifikasi terpisah** (1 per package) yang mencakup modul, fitur per modul, aturan bisnis (*business rules*), dan *functional requirements*.
- `[REKOMENDASI]` Agar ke-4 dokumen tersebut langsung bisa dipakai oleh Said (untuk menyusun Dokumen Teknis & backend) sekaligus menjadi pagar komersial bagi D1 (untuk mencegah *over-promising*), terapkan aturan **80/20 Standardization** pada setiap package:
  - **Core Standard (~80%):** Fitur, alur dasar, status standar, dan struktur data yang **identik** untuk semua klien yang membeli package tersebut.
  - **Configurable Parameters (~20%):** Elemen yang diizinkan berubah per klien melalui *config/settings* tanpa menulis ulang logika inti (mis. template pesan EN/BM/CN, jeda waktu follow-up, kategori layanan, jumlah tahapan pipeline, kebijakan jam batas reschedule, pilihan channel existing).
  - **Explicit Exclusions (Out-of-Scope):** Hal yang **secara tegas TIDAK termasuk** dalam package agar tidak memicu *scope creep*.

Gunakan Template A pada [02-package-spec-and-demo-prd-template.md](../03-Ops-Templates-and-SOPs/ops-templates/02-package-spec-and-demo-prd-template.md) untuk menuliskan 4 dokumen spesifikasi rinci. Ringkasan spesifikasi standar & batasannya adalah sebagai berikut:

### 5.2 Spesifikasi Operasional 4 Package (Blueprint Standarisasi v1.1)

#### Package 01 — Lead Management (*Outcome: Lead Conversion*)
- **Functional Scope:** *Inquiry → Lead Capture → Qualification → Routing → Follow-up / Consultation → Conversion (Won/Lost)*.
- **Core Standard Modules (8 modul dari v1):** Lead Capture, Lead Database (*Lead view* dari Unified Contact DB), Lead Qualification, Lead Routing, Follow-up Automation, Consultation Management (pra-pembelian), Sales Pipeline, Conversion Reporting.
- **Configurable Components (Diizinkan per Klien):**
  - Sumber channel capture (maks. 2–3 channel utama di standar dasar, mis. WhatsApp Business, Instagram DM, Web/Meta Lead Form).
  - Pertanyaan kualifikasi (maks. 3–5 kriteria: jenis layanan diminati, cabang/lokasi, preferensi waktu, kesiapan/budget).
  - Tahapan pipeline (standar: `New → Contacted → Qualified → Consultation → Offer → Won / Lost`, boleh ubah label maksimal ±2 tahap).
  - Jadwal & copy pesan follow-up otomatis (mis. H+1, H+3, H+7) + bahasa (EN/BM/CN).
  - Aturan routing (round-robin, berdasarkan jenis layanan, atau ke 1 PIC/owner).
- **Deliverables:** Unified Lead Inbox/Database aktif, alur capture & kualifikasi berjalan, sequence follow-up aktif, pipeline view, dashboard konversi dasar (*lead volume, response time, conversion rate by source*).
- **Client Prerequisites:** Akses admin WhatsApp Business / Meta Business Suite / sumber lead aktif, daftar layanan & rentang harga/FAQ disetujui owner, penunjukan 1 PIC sales/front-desk.
- **Dependencies:** Layer 2 (*Unified Contact DB, Messaging, Workflow Automation, Reporting*; AI Assistant opsional sesuai paket/tier).
- **Explicit Exclusions (Out-of-Scope):** Jasa menjalankan/optimasi iklan Meta/TikTok, pembuatan konten media sosial, penulisan *copywriting* kampanye promosi bulanan, konsultasi/diagnosis medis oleh AI, serta manajemen jadwal treatment multi-ruangan (masuk Package 02).
- **Customization Boundary:** Maksimal 1 alur kualifikasi utama + 2 variasi per kategori layanan; integrasi CRM eksternal non-standar tanpa API terbuka = di luar paket standar.
- **Validation Gate (`product-packaging-v1.md` §8):** Uji saat discovery apakah bottleneck utama klien ada di *lead capture*, *response speed*, *qualification*, atau *follow-up consistency*.

#### Package 02 — Booking Management (*Outcome: Appointment Efficiency*)
- **Functional Scope:** *Service Selection → Availability Check → Scheduling → Confirmation & Deposit → Reminder / Reschedule / Waitlist → Check-in (Show/No-Show)*.
- **Core Standard Modules (10 modul dari v1):** Service Catalog, Availability Management, Appointment Scheduling, Booking Management, Booking Confirmation, Deposit Management (tracking permintaan & status bayar), Reminder Automation, Reschedule & Cancellation, Waitlist Management, Check-in Status (exit event ke 03).
- **Configurable Components:**
  - Daftar layanan, durasi, *buffer time*, harga dasar, dan pemetaan resource (staf/terapis/ruangan/alat).
  - Jam operasional & jadwal shift staf.
  - Aturan deposit (wajib/opsional, nominal/persentase, batas waktu bayar sebelum slot dilepas otomatis).
  - Jadwal reminder (mis. H-24 jam & H-3 jam) + aturan batas waktu reschedule/cancel.
- **Deliverables:** Katalog layanan & matriks ketersediaan terkonfigurasi, alur booking & konfirmasi otomatis, mekanisme deposit & reminder aktif, protokol reschedule/cancel/waitlist, laporan *booking volume, no-show rate, & slot utilization*.
- **Client Prerequisites:** Daftar final layanan + durasi + aturan alokasi resource, jadwal staf, kebijakan tertulis deposit/cancellation yang disetujui owner, akses akun *booking software* existing (jika integrasi) & payment link/gateway.
- **Dependencies:** Layer 2 (*Unified Contact DB, Messaging, Workflow Automation, Integration Layer*); menerima data dari Package 01 jika dibeli bersama.
- **Explicit Exclusions:** Pembuatan *custom payment gateway* sendiri, pemrosesan akuntansi/pajak, koordinasi antrean/tindakan setelah pelanggan *check-in* (masuk Package 03), dan penggantian paksa software booking existing klien jika integrasi lebih masuk akal.
- **Customization Boundary:** Jika klien sudah memakai software booking (mis. Fresha/Mindbody/lainnya) yang tidak memiliki API resmi, lingkup dibatasi pada *overlay automation* (konfirmasi/reminder/deposit tracking via webhook/export/email parser yang stabil) — bukan *scraping* UI rapuh.
- **Validation Gate:** Uji saat discovery apakah software booking existing klien sudah cukup baik, dan apakah masalah sebenarnya justru pada *no-show*, *manual WA rescheduling*, atau *kapasitas ruangan/alat*.

#### Package 03 — Service Operations (*Outcome: Operational Efficiency*)
- **Functional Scope:** *Customer Check-in (triggered) → Digital Intake → Queue & Staff/Resource Coordination → Service Status Tracking → Service Records → Checkout, Payment & Package Redemption → Transaction Records & Ops Reporting*.
- **Core Standard Modules (11 modul dari v1):** Customer Check-in (consumer dari 02), Customer Intake, Service Queue Management, Staff & Resource Coordination, Service Status Tracking, Service Records (non-klinis/operasional), Checkout Management, Payment Management, Package Redemption (deduction event ke Ledger 04), Transaction Records, Operational Reporting.
- **Configurable Components:**
  - Form intake digital & *consent form* sesuai layanan (isi form disetujui oleh pemilik/tenaga profesional klien).
  - Status operasional layanan (standar: `Checked-In → Waiting → In Progress → Ready for Checkout → Completed`).
  - Metode pembayaran yang dicatat (tunai, kartu, e-wallet/DuitNow QR, transfer, *package credit*).
  - Aturan integrasi dengan POS / clinic management software existing.
- **Deliverables:** Alur check-in & intake digital aktif, papan status layanan & antrean, alur checkout + pencatatan transaksi/redemption konsisten (memisahkan *cash collected* vs *redemption*), laporan volume layanan & produktivitas operasional.
- **Client Prerequisites:** Template form intake/consent yang sah secara hukum & klinis dari klien, akses POS/clinic software existing (jika integrasi), daftar paket/saldo pelanggan existing (data migrasi bersih jika mengaktifkan *Package Redemption*), komitmen staf front-desk mengikuti SOP baru.
- **Dependencies:** Layer 2 (*Unified Contact DB, Integration Layer, Access & Role Management, Reporting*); sinkronisasi dengan Package 02 (appointment) & Package 04 (package entitlement ledger).
- **Explicit Exclusions:** **Electronic Medical Records (EMR) bersertifikasi medis penuh**, keputusan/diagnosis klinis, manajemen inventori bahan habis pakai (*deep ERP/supply chain/procurement*), payroll/komisi staf kompleks, dan pelaporan akuntansi/perpajakan resmi (LHDN/e-Invoice penuh di luar pencatatan receipt operasional).
- **Customization Boundary:** Prioritaskan integrasi POS/clinic software existing (`product-packaging-v1.md` §4.3 & §7.1); jika software klinik lokal klien tertutup total (tidak ada API/export), tawarkan modul *Service Ops* terbatas pada *Intake + Status Tracking + Redemption Tracker* tanpa menggandakan kasir pajak.
- **Validation Gate:** Uji saat discovery apakah kebutuhan klien lebih tepat dipenuhi lewat integrasi POS/clinic software existing daripada membangun layer checkout baru.

#### Package 04 — Customer Lifecycle (*Outcome: Retention & Revenue Growth*)
- **Functional Scope:** *Post-Service Follow-up → Aftercare → Feedback & Review → Rebooking Automation → Package/Membership Lifecycle → Reactivation / Upsell / Referral → Retention & LTV Reporting*.
- **Core Standard Modules (12 modul dari v1):** Customer Database (*Customer view* Unified Contact DB), Customer Segmentation, Post-Service Follow-up, Aftercare Communication, Feedback & Review Management, Rebooking Automation, Repeat Purchase Campaign, Package & Membership Management (pemilik *Entitlement Ledger*), Customer Reactivation, Upsell & Cross-sell, Referral Management, Retention & Revenue Reporting.
- **Configurable Components:**
  - Segmen pelanggan (mis. *First-Timer*, *Active Repeat*, *VIP/High-Value*, *At-Risk/Dormant 60+ hari*, *Low Package Balance*).
  - Interval rebooking per kategori layanan (mis. facial 30 hari, rambut 45 hari, filler/laser sesuai protokol).
  - Konten *aftercare* (wajib disetujui tenaga profesional klien!) dan alur *review routing* (mis. feedback internal dulu sebelum tautan Google Review).
  - Aturan *package expiry reminder* & *renewal offer*, serta mekanisme tracking kode referral sederhana.
- **Deliverables:** Database & segmentasi pelanggan aktif, alur otomatis *aftercare + feedback/review + rebooking*, tracker saldo & masa berlaku paket/membership, alur reaktivasi pelanggan pasif, dashboard *repeat rate, retention, & revenue per customer*.
- **Client Prerequisites:** Data historis pelanggan minimal (nama, nomor WA, layanan terakhir, tanggal kunjungan terakhir — **dengan kepatuhan opt-in PDPA**), materi *aftercare* yang disetujui profesional klien, definisi promo/penawaran reaktivasi & referral dari owner.
- **Dependencies:** Layer 2 (*Unified Contact DB, Messaging, Workflow Automation, Reporting*; AI Assistant opsional); menerima pemicu *Completed Visit & Redemption* dari Package 03 atau sinkronisasi POS existing.
- **Explicit Exclusions:** Pembuatan materi desain grafis/video promo kampanye, pengiriman spam/blast massal tanpa persetujuan opt-in (melanggar PDPA & kebijakan Meta WhatsApp), penulisan instruksi medis/aftercare tanpa persetujuan praktisi klien, serta program loyalitas poin multi-merchant kompleks.
- **Customization Boundary:** Maksimal 3–5 alur otomatis inti pada implementasi standar (*Post-service/Aftercare, Review, Rebooking, Package Reminder, Dormant Reactivation*); *custom campaign* musiman ad-hoc di luar template masuk skema *Change Request* atau dieksekusi mandiri oleh klien lewat template.
- **Validation Gate:** Uji saat discovery apakah klien memiliki kualitas data pelanggan yang memadai untuk menjalankan retention secara konsisten.

### 5.3 Matriks Eksekusi 10-Dimensi — Bagian 5

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menulis **4 Dokumen Spesifikasi Package** rinci (`01-lead-management-spec.md` s.d. `04-customer-lifecycle-spec.md`) yang memuat modul, fitur Core vs Configurable, *Business Rules* (`BR-xx`), *Functional Requirements* (`FR-xx`), *Prerequisites*, *Exclusions*, & *Customization Boundaries*. |
| **2. Mengapa diperlukan** | `product-packaging-v1.md` masih berupa gambaran umum (*conceptual catalog*); tanpa spesifikasi rinci & aturan bisnis eksplisit, Said (D2) tidak bisa menentukan tech stack akurat dan D1 tidak tahu batas apa yang boleh/tidak boleh dijanjikan. |
| **3. Bagaimana caranya** | Gunakan hasil *Cross-Subsector Common Patterns* dari Bagian 3 + Template A di `02-package-spec-and-demo-prd-template.md`; fokuskan kedalaman pertama pada modul yang masuk *Demo Golden Path* dan *Wedge Package*, lalu lengkapi seluruh modul lainnya. |
| **4. Kapan dilakukan** | **Stage 0 — Minggu 2 (Hari 7–13)** dari periode 40 hari full-time; dikalibrasi ulang setelah Pilot #1 (Stage 1) dan Klien #3 (Stage 2). |
| **5. Kompetensi & SDA** | Business Analysis (*FR & Business Rules writing*), RevOps, akses hasil riset subsektor, review teknis Said (D2) ~2 jam/package. |
| **6. Output / Deliverables** | 4 dokumen spesifikasi package v1.1 + *Package Boundary Quick-Reference Sheet* (1 halaman untuk pegangan D1 saat jualan). |
| **7. Indikator keberhasilan** | Said dapat langsung menyusun 1 Dokumen Teknis dari ke-4 dokumen tanpa perlu menebak aturan bisnis utama; seluruh 4 *seams* & aturan *Cash vs Redemption* tertuang jelas sebagai `BR-xx`. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said (review kelayakan & integrasi); D1 (review bahasa manfaat bisnis & kecocokan dengan temuan pasar). |
| **9. Risiko jika diabaikan** | Setiap implementasi klien berubah menjadi proyek *bespoke* tak terkendali; biaya delivery meledak; fitur antar-package saling tumpang tindih. |
| **10. Kontribusi ke Growth & Profitabilitas** | Standarisasi 80/20 adalah fondasi utama yang mengubah jasa agensi ber-margin rendah menjadi *productized system* yang dapat dijual berulang dengan margin tinggi. |


---

## 6. Business Discovery & Process Mapping

### 6.1 Metodologi Discovery 2 Lapis (Menghubungkan Riset Subsektor ke Implementasi)
- `[FAKTA]` Berdasarkan rencana kerja Anda, dokumen riset proses bisnis per subsektor adalah **hipotesis awal** yang divalidasi lewat *business discovery* bersama calon klien; pada `founder_scope_ownership.md` §4, saat *client discovery*, D1 menggali tujuan & *buying context*, D3 menggali *workflow*, dan Said (D2) menggali sistem & *technical constraints*.
- `[REKOMENDASI]` Jangan menjalankan discovery yang terlalu panjang di awal sebelum prospek serius, dan jangan langsung membangun sistem tanpa memetakan proses aktual. Pisahkan menjadi **2 lapis**:

| Lapis Discovery | Kapan & Durasi | Peserta | Tujuan Utama | Output Wajib |
|---|---|---|---|---|
| **Lapis 1: Pre-Sale Operational Discovery** | Sebelum proposal/SOW (45–60 menit, tergabung atau langsung setelah call awal D1) | D1 (lead komersial), D3 (lead proses), Said D2-FDE (hadir jika ada kompleksitas integrasi) | Menguji hipotesis riset subsektor, menemukan 1–2 *revenue leakage* paling menyakitkan, mengecek software existing & kelayakan integrasi, menentukan *wedge package* yang tepat. | *Discovery Summary 1-Pager*, konfirmasi kecocokan package, daftar *prerequisites & technical red flags*, estimasi awal effort. |
| **Lapis 2: Post-Close Deep Process Discovery & Baseline** | Setelah DP/kontrak ditandatangani (60–90 menit *kickoff workshop* + 1 sesi *shadowing* front-desk/chat 30 menit) | D3 (lead), Said D2-FDE, Owner klien + 1 staf front-desk/operasional harian | Memetakan detail **AS-IS**, mengambil **data baseline** pra-implementasi, mengunci **TO-BE workflow**, aturan bisnis, template pesan, dan data migrasi. | *AS-IS & TO-BE Process Map*, *Baseline Metrics Sheet*, *Signed Scope Validation / Implementation Brief*. |

### 6.2 Protokol Pemetaan Proses Ringan: *AS-IS → Leakage Audit → TO-BE*
- `[REKOMENDASI]` **Hindari notasi BPMN 2.0 penuh yang rumit** di tahap tim 3 orang — pemilik klinik/salon tidak bisa membaca diagram BPMN dan Anda hanya membuang waktu. Gunakan **Tabular Swimlane + Flowchart Ringkas 1 Halaman** (tersedia di [01-subsector-process-and-discovery-kit.md](../03-Ops-Templates-and-SOPs/ops-templates/01-subsector-process-and-discovery-kit.md)):
  1. **Tangkap AS-IS Realita (Bukan AS-IS Versi Owner Saja):** Owner sering berpikir proses berjalan rapi, padahal staf front-desk mencatat booking di 3 tempat (WhatsApp pribadi, buku tulis, Excel). Selalu minta *screen-share* atau foto 3 contoh chat/booking/checkout terakhir (dengan data sensitif disamarkan).
  2. **Tandai 4 Jenis Bottleneck & Revenue Leakage:**
     - *Speed Leakage:* Inquiry dibalas >1–4 jam atau lewat jam kerja sehingga prospek pindah ke kompetitor.
     - *Drop-off Leakage:* Prospek yang tanya harga/konsultasi tidak pernah di-follow-up kedua kali.
     - *Capacity Leakage:* *No-show* tinggi tanpa deposit/reminder, atau slot batal tidak diisi dari waitlist.
     - *Retention & Ledger Leakage:* Pelanggan tidak diingatkan *rebooking*, atau saldo paket sesi tercecer/tidak akurat.
  3. **Rancang TO-BE Berbasis Package Standar (Bukan TO-BE Custom):** Paksa pemetaan TO-BE menempel pada struktur **Core 80% + Configurable 20%** dari Package Spec. Jika ada langkah klien yang unik namun tidak berdampak langsung pada *revenue*, sederhanakan proses klien (*process simplification*) sebelum mengotomasinya — **jangan pernah mengotomasi proses manual yang kacau**.
  4. **Umpan Balik ke Dokumen Subsektor:** Setiap selesai 1 *discovery call*, catat di bagian bawah dokumen subsektor terkait apakah hipotesis riset **Terkonfirmasi**, **Berbeda**, atau **Baru Ditemukan**. Setelah 5 *discovery call* pada subsektor yang sama, naikkan status dokumen subsektor dari `Hipotesis Awal v1` menjadi `Tervalidasi Lapangan v2`.

### 6.3 Matriks Eksekusi 10-Dimensi — Bagian 6

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menjalankan protokol Discovery 2 Lapis (*Pre-Sale Operational Discovery* & *Post-Close Deep Process Discovery*) dan pemetaan *AS-IS → Leakage → TO-BE* ringan. |
| **2. Mengapa diperlukan** | Membuktikan hipotesis riset subsektor terhadap fakta nyata klien Malaysia, mencegah salah pasang package, dan menjadi dasar objektif untuk SOW serta pengukuran ROI. |
| **3. Bagaimana caranya** | Gunakan `01-subsector-process-and-discovery-kit.md`: lakukan audit publik 10 menit dari data Apify sebelum call, gali proses nyata (termasuk melihat contoh alur staf front-desk), lalu tuangkan dalam peta AS-IS/TO-BE 1 halaman. |
| **4. Kapan dilakukan** | **Lapis 1:** Mulai **Stage 0 (Minggu 2–6)** secara paralel bersama D1 pada prospek Apify; **Lapis 2:** Wajib pada setiap klien mulai **Stage 1 (Pilot #1)**. |
| **5. Kompetensi & SDA** | Teknik wawancara bisnis (*probing questions*), Business Process Mapping ringan, perekam meeting (dengan izin klien), 1–2 jam per prospek qualified. |
| **6. Output / Deliverables** | *Pre-Sale Discovery 1-Pager*, *AS-IS/TO-BE Process Map*, *Leakage Diagnosis*, *Baseline Metrics Sheet*, dan pembaruan dokumen riset subsektor. |
| **7. Indikator keberhasilan** | 100% proposal/SOW berbasis temuan discovery (bukan tebak-tebakan); *rework* akibat miskomunikasi proses klien < 15%; dokumen subsektor Tier A tervalidasi oleh ≥ 5 wawancara nyata. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** D1 (akses prospek & konteks komersial), Said D2-FDE (audit sistem existing & batas integrasi), Owner + Staf Klien. |
| **9. Risiko jika diabaikan** | Tim membangun sistem di atas asumsi yang salah; di tengah implementasi muncul proses tersembunyi (mis. aturan komisi/paket manual yang belum terungkap) sehingga jadwal molor. |
| **10. Kontribusi ke Growth & Profitabilitas** | Menemukan *revenue leakage* konkret langsung menaikkan *closing rate* D1 (klien melihat ROI jelas) dan memangkas *rework* delivery Said secara drastis. |

---

## 7. Requirements & Scope Management

### 7.1 Dual-Track Requirements Pipeline (Fase Demo 40 Hari vs Fase Klien)
- `[FAKTA]` Domain 3 memiliki dua alur translasi kebutuhan yang berbeda namun saling melengkapi:
  1. **Alur Produksi Demo (Stage 0 — Periode 40 Hari):** `4 Dokumen Spesifikasi Package (D3)` + `1 Dokumen Teknis (Said D2)` → **`1 Unified Demo PRD (D3)`** → Backend/DB/Logic (Said) + GUI & Demo Video (D3).
  2. **Alur Implementasi Klien (Stage 1+):** `Client Discovery & Process Map` → `Business Requirements` → `Functional Requirements & Config Sheet` → `Use Cases & Edge Cases` → `Scope of Work (SOW)` → `Acceptance Criteria` → `Implementation Brief (untuk Said D2-FDE)`.

### 7.2 Cara Menyusun Dokumen yang Langsung Dapat Dieksekusi Said (D2)
Agar Said tidak menghabiskan waktu menebak maksud bisnis atau memperbaiki *rework*, setiap *Functional Requirement* (baik di 4 Package Specs, Unified Demo PRD, maupun Client Implementation Brief) wajib menggunakan format 5 elemen bebas ambigu:
- **ID & Modul:** mis. `FR-03-04 (Service Ops — Package Redemption)`.
- **Aktor & Trigger:** Siapa memicu apa (*Front-desk menandai layanan = Completed dan metode bayar = Package Credit*).
- **Perilaku Sistem & Business Rule:** Apa yang harus dilakukan sistem (*Kurangi saldo sesi paket terkait sebesar 1; catat log redemption dengan timestamp & staf; JANGAN mencatat pemasukan kas baru pada laporan Cash Collected*).
- **Expected Output / State Change:** Perubahan data & tampilan yang terjadi (*Status kunjungan = Completed; saldo tersisa berkurang dari 5 menjadi 4; jika saldo ≤ 1, picu notifikasi renewal ke Package 04*).
- **Acceptance Criteria (Test Condition):** Kondisi objektif *pass/fail* yang dapat diuji pada UAT (*Jika saldo = 0, sistem menolak redemption dan memunculkan opsi pembayaran reguler atau perpanjangan paket*).

### 7.3 Menggabungkan 5 Dokumen Menjadi 1 Unified Demo PRD (Tahap 3 Rencana 40 Hari)
Gunakan Bagian B pada [02-package-spec-and-demo-prd-template.md](../03-Ops-Templates-and-SOPs/ops-templates/02-package-spec-and-demo-prd-template.md):
1. **Jangan salin-tempel seluruh 41 modul dari 4 Package Specs ke dalam PRD Demo.** Referensikan 4 dokumen spesifikasi tersebut sebagai *Master Spec*, sementara PRD Demo hanya mengunci **Demo Golden Path** (alur 1 pelanggan fiktif dari Lead → Booking → Service Ops → Lifecycle) yang cukup meyakinkan untuk Video Demo 3–5 menit.
2. **Integrasikan Batasan Teknis dari 1 Dokumen Teknis Said:** Pastikan setiap *screen* dan interaksi GUI yang Anda rancang sesuai dengan *tech stack*, struktur database, dan *API/webhook endpoints* yang ditetapkan Said.
3. **Kunci *API & Mock Data Contract* Lebih Awal:** Sebelum Said selesai membangun seluruh backend, sepakati format data JSON/field antar-layar agar D3 bisa merakit kerangka GUI secara paralel tanpa menunggu pasif.

### 7.4 **3-Layer Scope Creep Shield** (Mekanisme Pencegahan Scope Creep pada Klien)
Di bisnis agensi B2B, *scope creep* adalah pembunuh margin nomor satu — terutama saat menghadapi *owner-involved SMBs* yang suka mengirim permintaan tambahan lewat WhatsApp ("Sekalian tambahin fitur X ya, kan gampang"). Pasang **3 lapis perlindungan**:

1. **Layer 1 — Pre-Sale Package Boundary Sheet (Sebelum Closing):** D1 menunjukkan daftar **In-Scope vs Out-of-Scope** sejak tahap proposal agar ekspektasi klien terbentuk benar sebelum membayar.
2. **Layer 2 — SOW dengan Parameter Konfigurasi & Explicit Exclusions (Saat Closing):** Menggunakan [03-sow-and-change-request-template.md](../03-Ops-Templates-and-SOPs/ops-templates/03-sow-and-change-request-template.md), seluruh parameter konfigurasi (jumlah channel, jumlah alur follow-up, jumlah integrasi, batas maksimal 2 putaran revisi minor pada template) ditulis eksplisit. Apa pun yang tidak tertulis di tabel In-Scope secara default berstatus **Out-of-Scope**.
3. **Layer 3 — 1-Page Change Request (CR) Protocol (Saat Implementasi):**
   - **Aturan Emas:** Said (D2) **dilarang** mengeksekusi permintaan tambahan langsung dari chat klien tanpa tiket/persetujuan tertulis dari D3.
   - Setiap permintaan baru klien melewati triase D3 dalam <24 jam:
     - *Tipe A (Minor Config Adjustment, effort < 30 menit, masih dalam batas spec):* Dikerjakan tanpa biaya tambahan, dicatat di log.
     - *Tipe B (Tambahan di luar spec namun layak teknis):* Terbitkan **1-Page CR Form** berisi dampak biaya tambahan (setup/retainer) + pergeseran jadwal Go-Live; eksekusi baru dimulai setelah owner klien menyetujui tertulis (bisa via email/WA resmi yang diarsipkan).
     - *Tipe C (Bespoke ekstrem / merusak arsitektur produk):* Tolak secara sopan dengan menjelaskan risiko maintenance jangka panjang bagi klien, dan catat ke *Product Backlog* jika berpotensi relevan untuk klien lain.

### 7.5 Matriks Eksekusi 10-Dimensi — Bagian 7

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menstandarkan penulisan *Functional Requirements*, menyusun **1 Unified Demo PRD** dari 5 dokumen di Stage 0, dan menerapkan **SOW + 3-Layer Scope Creep Shield** mulai Pilot #1. |
| **2. Mengapa diperlukan** | Menghilangkan celah interpretasi antara kebutuhan bisnis klien dan kode teknis Said, serta mencegah jam kerja gratis yang menggerus profitabilitas paket. |
| **3. Bagaimana caranya** | Gunakan format FR 5-elemen, Template Demo PRD di `02-package-spec-and-demo-prd-template.md`, dan SOW + CR Form di `03-sow-and-change-request-template.md`. |
| **4. Kapan dilakukan** | Demo PRD: **Stage 0 (Minggu 3)**; SOW & 3-Layer Scope Shield: wajib aktif mulai **Stage 1 (Pilot #1)** tanpa pengecualian. |
| **5. Kompetensi & SDA** | Business Analysis, PRD writing, negosiasi scope yang tegas namun empatik terhadap owner SMB. |
| **6. Output / Deliverables** | *Unified Demo PRD v1.0* (Stage 0); *Signed SOW*, *Client Implementation Brief*, dan *Change Request Log* per klien (Stage 1+). |
| **7. Indikator keberhasilan** | *Scope Compliance Rate* ≥ 85–90%; *Rework Rate* akibat ketidakjelasan requirement < 15%; 0 fitur tambahan dikerjakan Said tanpa catatan CR/persetujuan D3. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said (review kelayakan & estimasi effort CR); D1 (menjaga ekspektasi sejak pre-sale & membantu negosiasi CR bernilai besar). |
| **9. Risiko jika diabaikan** | Pilot #1 membengkak dari 3 minggu menjadi 3 bulan karena permintaan tambahan tak berujung; produk terpecah menjadi versi unik per klien (*unmaintainable*). |
| **10. Kontribusi ke Growth & Profitabilitas** | Menjaga *Setup Gross Margin* tetap positif, menjadikan *Change Request* sebagai sumber pendapatan tambahan legal, dan menjaga konsistensi basis produk. |

---

## 8. Productization Strategy

### 8.1 Menjaga Jantung Model Bisnis: Dari Pola Klien Menjadi Aset Produk
- `[FAKTA]` Anda tidak ingin setiap proyek berjalan sebagai layanan yang berbeda antar-klien; tujuan akhir adalah struktur produk, package, template, dan metodologi implementasi yang *repeatable, measurable, efficient, and scalable*.
- `[REKOMENDASI]` Productization **tidak terjadi di ruang hampa** sebelum klien ada, melainkan melalui siklus disiplin: **Standardize v1 (Stage 0) → Deliver & Log Variance (Stage 1–2) → Extract Repeated Patterns (Rule of Three) → Promote to Core / Config (Stage 2–3)**.

### 8.2 **The 3-Bucket Decision Framework** (Menentukan Nasib Setiap Kebutuhan Bisnis)

Setiap kali muncul kebutuhan baru (dari riset subsektor, prospek D1, atau klien aktif), Domain 3 bersama Said (D2) wajib menempatkannya ke dalam salah satu dari **3 Bucket** berikut:

| Bucket | Kriteria Keputusan | Cara Penanganan | Dampak ke Margin & Scalability |
|---|---|---|---|
| **Bucket 1: Standard Core Product** *(Masuk Produk Inti)* | Dibutuhkan oleh **≥ 3 klien** (atau terbukti universal pada ≥ 60% prospek di subsektor Tier A saat discovery — ***Rule of Three***); berdampak langsung pada metrik *revenue* inti; layak dipelihara terpusat oleh Said (mode MTS). | Masuk *Product Backlog*, dibangun sekali sebagai modul/komponen *reusable* oleh Said (MTS), tersedia untuk semua klien baru maupun existing. | **Tertinggi:** Menurunkan jam implementasi klien berikutnya dan menaikkan nilai produk. |
| **Bucket 2: Configurable Component** *(Ditangani Lewat Pengaturan)* | Polanya sama lintas klien, tetapi nilainya berbeda per bisnis (mis. bahasa EN/BM/CN, jadwal reminder, nominal deposit, nama layanan, jumlah staf, template pesan, pilihan channel WA/IG). | Dibangun sebagai **parameter/variabel konfigurasi** (bukan *hard-coded* per klien) sehingga Said (FDE) atau bahkan D3 cukup mengisi *Config Sheet* saat onboarding. | **Tinggi:** Memberi rasa "disesuaikan dengan bisnis saya" bagi klien tanpa menulis ulang kode. |
| **Bucket 3: Reject atau Paid Custom Exception** *(Di Luar Ruang Lingkup Produk)* | Permintaan hiper-spesifik 1 klien (mis. format laporan pajak khusus milik akuntan pribadi owner, integrasi software lawas tanpa API yang hanya dipakai 1 klinik, fitur di luar *revenue ops* seperti payroll/inventori gudang). | **Default = Tolak sopan** (jelaskan fokus produk & alternatif workaround manual/existing tool). Hanya diterima sebagai **Paid Custom Add-On terpisah** jika: (a) margin tinggi, (b) tidak merusak arsitektur core, dan (c) tidak mengganggu kapasitas delivery tim. Di tahap 0–5 klien, **hindari custom exception sebisa mungkin**. | **Melindungi Margin:** Mencegah utang teknis (*tech debt*) dan beban maintenance retainer yang merusak skala. |

### 8.3 Aset Productization Non-Teknis yang Wajib Dibangun Domain 3
Productization bukan hanya milik kode Said (D2). Domain 3 wajib mem-productize **4 lapisan operasional**:
1. **Knowledge Productization:** Dokumen proses bisnis per subsektor (sehingga onboarding klien klinik ke-2 tidak perlu belajar bisnis klinik dari nol).
2. **Spec & Scope Productization:** 4 Package Specs + SOW modular + *Config Sheet* standar (mengisi SOW cukup 30 menit, bukan menulis dari lembar kosong 2 hari).
3. **Delivery Productization:** Checklist 8-Fase + *Pre-built Training Guide* (1-page cheat sheet per peran: Owner vs Front-desk) + *UAT Test Script* standar per package.
4. **Value Proof Productization:** Template *Baseline Capture* + *30/60/90-Day ROI Report* standar.

### 8.4 Matriks Eksekusi 10-Dimensi — Bagian 8

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menerapkan *3-Bucket Decision Framework*, *Rule of Three*, dan siklus ekstraksi pasca-implementasi (*Post-Mortem Productization Review*) setiap selesai 1 proyek klien. |
| **2. Mengapa diperlukan** | Tanpa saringan sistematis, fitur khusus klien #1 akan menumpuk menjadi beban maintenance permanen, sementara pola bagus dari klien #1–#3 gagal diubah menjadi aset *reusable*. |
| **3. Bagaimana caranya** | Setelah setiap klien Go-Live, lakukan sesi *Productization Retro* 45 menit antara D3 & Said: kelompokkan seluruh pekerjaan kemarin ke *Reusable Core*, *Config Parameter*, atau *One-Off Noise*, lalu masukkan kandidat *Rule of Three* ke backlog MTS Said. |
| **4. Kapan dilakukan** | Kerangka disiapkan di **Stage 0** (pada 4 Package Specs); *Post-Mortem Productization* dieksekusi wajib setelah setiap klien mulai **Stage 1 (Pilot #1)** dan diakselerasi di **Stage 2 (Klien #2–#5)**. |
| **5. Kompetensi & SDA** | Product Strategy, analisis pola proses, *Effort Log* aktual dari proyek sebelumnya, 45 menit waktu D3 & Said per proyek selesai. |
| **6. Output / Deliverables** | *3-Bucket Decision Log*, *Reusable Config Sheet* per package, dan daftar tiket *MTS Productization Backlog* setelah tiap proyek. |
| **7. Indikator keberhasilan** | *Product Standardization Rate* meningkat bertahap (target progresif dari ~50–60% di Pilot #1 menjadi ≥ 80% di Klien #5+); jam implementasi untuk package yang sama turun ≥ 25–40% antara Klien #1 dan Klien #4. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said (menilai kelayakan abstraksi teknis ke mode MTS); D1 (memberi masukan seberapa sering kebutuhan serupa muncul di prospek lain). |
| **9. Risiko jika diabaikan** | Perusahaan terjebak menjadi *custom automation agency* berkedok productized; setiap klien baru menambah kompleksitas maintenance secara linear hingga operasional kolaps. |
| **10. Kontribusi ke Growth & Profitabilitas** | Faktor pengungkit (*leverage*) terbesar untuk menaikkan *gross margin* dan melipatgandakan kapasitas delivery tanpa menambah jumlah founder/karyawan secara linear. |

---

## 9. Implementation & Delivery Management

### 9.1 Alur Implementasi End-to-End (8 Fase Terstandarisasi)
- `[FAKTA]` Domain 3 bertanggung jawab atas koordinasi operasional delivery dari awal sampai evaluasi hasil (`founder_scope_ownership.md` §3).
- `[REKOMENDASI]` Terapkan **8-Stage Standardized Delivery Pipeline** dengan *Hard Gate* (fase berikutnya **tidak boleh** dimulai sebelum syarat keluar fase sebelumnya terpenuhi, terutama pada **Gate 2: Client Assets Ready** dan **Gate 4: Scope Sign-Off**):

```mermaid
flowchart LR
    S1["1. Commercial Handoff (D1 -> D3)"] --> S2["2. Client Onboarding & Asset Collection (D3 + Client)"]
    S2 -->|"Gate: Akses & Data Dasar Lengkap"| S3["3. Deep Discovery & Baseline Capture (D3 + Said FDE)"]
    S3 --> S4["4. Scope Validation & Impl. Plan Sign-Off (D3 + Client)"]
    S4 -->|"Gate: Config & Scope Frozen"| S5["5. Technical Build, Config & Integration (Said FDE)"]
    S5 --> S6["6. Internal QA & Client UAT (Said + D3 + Client)"]
    S6 -->|"Gate: UAT Pass 100%"| S7["7. Dual Training: Owner & Front-Desk (D3)"]
    S7 --> S8["8. Go-Live, Handover & 14-Day Hypercare (D3 + Said FDE)"]
    S8 -->|"Handover ke Retainer Ops"| CS["Monthly Retainer & 30/60/90-Day Impact Review"]
```

### 9.2 Rincian Tahapan, Deliverables, RACI & Acceptance Criteria

| Fase | Tujuan & Aktivitas Inti | Deliverables Wajib | Owner & Terlibat | Exit Gate / Acceptance Criteria |
|---|---|---|---|---|
| **1. Commercial Handoff** | D1 menyerahkan konteks deal, SOW bertanda tangan, kontrak/DP, tujuan bisnis owner, dan catatan *Pre-Sale Discovery* ke D3 & Said. | *Handoff Brief* (1 halaman), SOW final, bukti pembayaran DP setup. | **R:** D1 → **A:** D3; **I:** Said | D3 & Said memahami 100% apa yang dijual; 0 janji lisan yang tidak tertulis di SOW; DP setup diterima. |
| **2. Client Onboarding** | *Kickoff call* 45 menit, pengenalan jadwal & aturan komunikasi, pengumpulan akses akun (WA Business, IG, POS/Booking existing), katalog layanan, & PIC harian klien. | *Onboarding Welcome Pack*, *Client Asset & Access Checklist*, jadwal milestone. | **A/R:** D3; **C:** Said; **R (aset):** Klien | Seluruh akses akun & data prasyarat diterima. *(Aturan: jam timeline implementasi baru mulai berjalan setelah Gate 2 tuntas!)* |
| **3. Deep Discovery & Baseline** | Memetakan AS-IS detail, mengonfirmasi integrasi existing, mengambil *Baseline Metrics* 14–30 hari (atau memulai *7-day tally*), dan mengisi *Config Sheet*. | *AS-IS/TO-BE Process Map*, *Baseline Metrics Sheet*, *Draft Config Sheet*. | **A/R:** D3; **R (tech):** Said FDE; **C:** Owner & Staf Klien | Seluruh *edge case* operasional teridentifikasi; angka baseline (atau metode ukurnya) disetujui klien. |
| **4. Scope Validation & Impl. Plan** | Mengunci *Config Sheet*, *Functional Brief*, & jadwal rilis final sebelum eksekusi teknis besar dimulai. | *Signed Scope & Config Sign-Off*, *Implementation Brief* untuk Said, *Project Plan*. | **A/R:** D3; **C:** Said; **Approve:** Owner Klien | Owner klien menandatangani persetujuan tertulis atas konfigurasi & *acceptance criteria* (Scope Frozen). |
| **5. Technical Execution & Integration** | Said (mode FDE) mengonfigurasi modul core, menyambungkan API/webhook ke sistem existing, mengisi template pesan, dan membuat dashboard klien. | Sistem terkonfigurasi di lingkungan staging/test + catatan integrasi teknis. | **R:** Said FDE; **A (progres):** D3 | Seluruh *Functional Requirements* in-scope selesai dibangun dan lolos *Internal Technical QA* Said. |
| **6. Internal QA & Client UAT** | D3 menguji seluruh skenario bisnis *end-to-end* (termasuk *edge case* & integritas saldo paket), lalu mendampingi Owner/PIC klien melakukan **User Acceptance Testing (UAT)**. | *UAT Test Script & Result Sheet* (bertanda tangan/konfirmasi klien). | **A/R:** D3; **R (fix):** Said FDE; **Approve:** Klien | 100% *critical path test cases* berstatus `PASS`; 0 bug kritikal (*blocker*); klien menyetujui siap *Go-Live*. |
| **7. Training (Owner & Staff)** | Pelatihan praktis terpisah/terfokus: (a) Staf Front-Desk untuk operasi harian, (b) Owner untuk membaca dashboard & kontrol proses. | Sesi training terekam (video 15–30 menit) + *1-Page Daily Ops Cheat Sheet* untuk staf. | **A/R:** D3; **I:** Said; **Peserta:** Owner & Staf Klien | Staf front-desk mampu menjalankan simulasi alur harian mandiri tanpa dibimbing langkah demi langkah. |
| **8. Go-Live, Handover & 14-Day Hypercare** | Aktivasi penuh sistem di produksi, pemantauan ketat 14 hari pertama (tanggap cepat atas kendala adopsi/bug awal), serah terima dokumentasi, penagihan pelunasan setup & mulai *Monthly Retainer*. | *Go-Live Sign-Off*, *Client Handover Pack*, *14-Day Hypercare Stabilization Log*. | **A/R:** D3; **R (tech support):** Said FDE; **I:** D1 | Sistem berjalan stabil selama 14 hari dengan adopsi aktif staf; pelunasan setup terbayar; masuk ritme *Retainer*. |

### 9.3 Matriks Eksekusi 10-Dimensi — Bagian 9

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Mengoperasikan alur delivery 8 fase dengan *Hard Gates* menggunakan tracker terstandarisasi di `04-delivery-client-success-and-economics-tracker.md`. |
| **2. Mengapa diperlukan** | Mencegah proyek tersendat karena klien lambat memberi akses, mencegah konflik ekspektasi saat serah terima, dan memastikan klien menerima sistem yang benar-benar berjalan. |
| **3. Bagaimana caranya** | Duplikasi 1 checklist 8-fase untuk setiap klien baru; jalankan komunikasi 1 pintu via D3; tegakkan *Gate 2* (timeline pause jika klien belum beri akses) dan *Gate 4* (scope freeze sebelum build). |
| **4. Kapan dilakukan** | Disiapkan ringkas di **Stage 0 Akhir** (template sudah jadi); dijalankan penuh mulai **Stage 1 (Pilot Client #1)**; dioptimasi di **Stage 2–3**. |
| **5. Kompetensi & SDA** | Delivery Management, UAT testing sisi bisnis, komunikasi klien yang terstruktur, *Delivery Tracker* di workspace internal. |
| **6. Output / Deliverables** | *8-Stage Delivery Tracker* per klien, *UAT Sign-Off*, *Handover Pack*, dan *14-Day Hypercare Log*. |
| **7. Indikator keberhasilan** | *On-Time Delivery Rate* ≥ 85%; *Client Onboarding Completion Rate* 100%; *UAT First-Pass Rate* meningkat tiap klien; 0 sengketa pelunasan setup. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** D1 (Fase 1 & pasca Fase 8), Said FDE (Fase 3, 5, 6, 8), Klien (Fase 2, 3, 4, 6, 7, 8). |
| **9. Risiko jika diabaikan** | Proyek menggantung berbulan-bulan akibat akses/data klien tak lengkap; sistem Go-Live dengan bug atau tidak dipakai staf; penagihan pelunasan tertunda. |
| **10. Kontribusi ke Growth & Profitabilitas** | Delivery yang cepat, rapi, dan bebas drama mempercepat *cash collection* (pelunasan setup + mulai retainer) serta melahirkan studi kasus & referral bagi D1. |

---

## 10. Project & Resource Management

### 10.1 Manajemen Jadwal & Dependensi Selama Periode 40 Hari Full-Time (Stage 0)
- `[FAKTA]` Tim 3 orang sedang menjalankan **periode 40 hari full-time** dengan ketergantungan berantai yang kritis antara Anda (D3) dan Said (D2): `4 Package Specs (D3) → 1 Tech Doc (Said) → 1 Unified Demo PRD (D3) → Backend/DB/Logic (Said) → Demo GUI (D3) → Video Demo (D3)`.
- `[REKOMENDASI]` Risiko jadwal terbesar dalam alur berantai di atas adalah ***Sequential Idle Time*** (Said menganggur menunggu ke-4 Package Specs selesai 100%, lalu D3 menganggur menunggu backend Said selesai 100% baru mulai membangun GUI!). Hilangkan *idle time* dengan **3 Teknik Anti-Blocking**:
  1. **Staggered Spec Handoff (Serah Terima Bertahap):** Jangan tunggu 4 dokumen spesifikasi selesai semua baru dikirim ke Said! Begitu `01-lead-management-spec.md` selesai (Hari 8), serahkan langsung ke Said untuk mulai riset *tech stack & integrasi*, sementara D3 lanjut menulis `02 Booking`, `03 Service Ops`, dan `04 Lifecycle`.
  2. **Contract-First Parallel Build (Backend Said || GUI D3):** Di dalam *Unified Demo PRD*, D3 & Said menyepakati **Data & API Contract** (struktur JSON, nama field, daftar status) pada Hari 17–18. Mulai Hari 19, **Said membangun backend/DB/logic secara paralel sementara D3 langsung merakit layout & interaksi Demo GUI menggunakan mock data sesuai kontrak tersebut!** Saat backend Said siap, D3 tinggal menyambungkan (*wire*) GUI ke endpoint riil — menghemat 7–10 hari penuh!
  3. **Parallel Market Validation dengan D1:** Begitu Dokumen Subsektor Tier A selesai (Hari 4–6), D1 langsung memakai daftar pertanyaan validasinya saat outreach/discovery prospek Apify — tanpa menunggu video demo selesai.

### 10.2 Manajemen Kapasitas, *WIP Limit* & Mode Part-Time Pasca-40 Hari (Stage 1 → Stage 2)
- `[FAKTA]` (`GAP-01` terkonfirmasi): **Setelah periode 40 hari full-time selesai, tim 3 orang bertransisi ke mode part-time.** Hal ini membawa 2 konsekuensi strategis langsung:
  1. **40 Hari Full-Time adalah *Golden Window* untuk *Heavy Lifting*:** Seluruh fondasi berat (riset subsektor, 4 Package Specs, arsitektur & *starter template* teknis Said, Demo GUI + Video, serta template SOW/Delivery) **wajib selesai selama 40 hari full-time ini** agar saat masuk mode part-time, implementasi Pilot #1 tidak mulai dari nol.
  2. **Model Operasi Default Stage 1–2 adalah *Part-Time High-Discipline*:** Seluruh estimasi durasi SOW, *WIP Limit*, dan SLA support harus dirancang sesuai kapasitas part-time agar tim tidak *burnout* maupun melanggar janji kontrak ke klien.

| Fase & Mode Kapasitas | Estimasi Jam Produktif/Minggu *(Kalibrasi Minggu 6)* | Rekomendasi **WIP Limit** (Proyek Implementasi Aktif) | Alokasi Waktu Said: FDE (Klien) vs MTS (Productization) | Aturan Komunikasi & Durasi SOW |
|---|---|---|---|---|
| **Stage 0 (Periode 40 Hari Full-Time)** | ~35–40 jam/minggu per orang | Fokus 100% menuntaskan fondasi produk, starter teknis, demo, & validasi Apify menuju Pilot #1. | 100% membangun fondasi produk & demo yang langsung menjadi *starter core* (MTS-heavy). | *Daily async* + 2x30 mnt sync/minggu. |
| **Stage 1–2 (Mode Operasi Default: Part-Time Pasca-40 Hari)** | ~15–20 jam/minggu per orang *(sesuaikan jadwal aktual tiap founder)* | **Stage 1 (Pilot #1):** Wajib **1 klien aktif**, fokus **1 Wedge Package dulu**.<br>**Stage 2 (Multi-Client):** Maks. **1–2 klien** implementasi aktif bersamaan *(**keras:** hanya 1 klien di Fase 5 Technical Build Said pada satu waktu)*. | **80% FDE (Delivery & Support)** : **20% MTS** (~3–4 jam/minggu blok terlindungi khusus otomatisasi penghemat waktu terbesar). | Durasi SOW realistis **4–6 minggu kerja** (1–2 package); komunikasi klien **async-first** + **1 slot weekly call terjadwal**; SLA support realistis (bukan *instant 2-hour* siang hari jika founder terikat jadwal utama). |
| **Stage 3–4 (Transisi Kembali Full-Time atau Hire FDE #1)** | Kembali ~35–40 jam/minggu ATAU ditambah 1 FDE full-time | **2–4 klien** implementasi aktif bersamaan (*staggered start*). | **70% FDE** : **30% MTS** (atau Said fokus **MTS Lead** saat FDE #1 masuk). | Durasi SOW dipangkas kembali ke **2–3 minggu kerja**; SLA support lebih cepat. |

> **Aturan Keras *Staggered Start* (Mode Part-Time):** Saat mulai menangani klien ke-2 di Stage 2, **jangan pernah memulai 2 klien baru di bulan/minggu yang sama**. Terapkan jeda minimal **2–3 minggu antar-kickoff** sehingga ketika Klien A berada di Fase 5 (Said sibuk *Technical Build* di jam part-time), Klien B berada di Fase 2–3 (D3 sibuk *Onboarding & Discovery* secara asinkron) — ini mencegah *bottleneck* fatal pada Said.

### 10.3 Manajemen Risiko & Pelacakan Dependensi (*Client-Blocked Tracker*)
1. **Weekly 30-Minute Delivery & Blocker Sync (Setiap Senin Pagi):** Hanya 3 agenda: (a) Status proyek aktif (*Green/Amber/Red*), (b) Daftar *blocker* (internal vs *waiting on client*), (c) Keputusan kapasitas minggu ini (apakah D1 boleh menerima kickoff baru minggu depan?).
2. **Client-Blocked Clock Rule:** Setiap kali proyek tertahan >48 jam karena klien belum menyerahkan akses/persetujuan/materi, status proyek dicatat `BLOCKED — CLIENT`, notifikasi sopan dikirim ke owner klien, dan **target tanggal Go-Live otomatis bergeser sejumlah hari keterlambatan klien**. Melindungi tim dari disalahkan atas keterlambatan di luar kendali.
3. **Top 5 Risiko Implementasi & Mitigasinya:**
   - *API sistem existing klien tertutup/tidak stabil* → Deteksi wajib saat Pre-Sale Discovery oleh Said; sediakan *fallback overlay workflow* di SOW.
   - *Data pelanggan klien berantakan/duplikat* → Tetapkan batas tanggung jawab pembersihan data (*data hygiene*) di SOW (klien wajib isi template CSV standar atau bayar add-on data cleanup).
   - *Staf front-desk menolak sistem baru* → Libatkan 1 staf kunci sejak Fase 3 Discovery (bukan hanya owner) agar merasa ikut memiliki sistem.
   - *Akun WhatsApp Business klien diblokir/terhambat verifikasi Meta* → Mulai pengajuan verifikasi Meta sejak Fase 2 Onboarding (bukan menunggu Fase 5).
   - *Said tercekik beban FDE sehingga kerja MTS berhenti* → Lindungi minimal 1 blok waktu MTS tetap per minggu (mis. Jumat 4–6 jam tanpa rapat klien).

### 10.4 Matriks Eksekusi 10-Dimensi — Bagian 10

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Mengelola jadwal 40 hari dengan *Staggered Handoff* & *Contract-First Parallel Build*, menetapkan *WIP Limit* ketat, menjalankan *Weekly 30-Min Delivery Sync*, dan melacak *Client-Blocked Dependencies*. |
| **2. Mengapa diperlukan** | Tim hanya 3 orang dengan Said menanggung beban ganda (FDE + MTS); tanpa kendali kapasitas dan dependensi, 2 proyek bersamaan saja cukup untuk memicu keterlambatan, *burnout*, dan kualitas buruk. |
| **3. Bagaimana caranya** | Gunakan 1 *Master Project Board* ringan (Kanban/Tabel) untuk proyek aktif + kolom *WIP Capacity* (berbasis kapasitas part-time pasca-40 hari) + *Client-Blocked Log* + kalibrasi angka jam part-time tiap founder di Minggu 6. |
| **4. Kapan dilakukan** | *Anti-Blocking 40 Hari*: **Stage 0 (segera)**; *WIP Limit & Weekly Sync*: aktif mulai **Stage 1 (Pilot #1)** dan menjadi kritikal di **Stage 2 (Klien #2–#5)**. |
| **5. Kompetensi & SDA** | Project Management ringan (*critical path, WIP management*), disiplin *time tracking* sederhana oleh D3 & Said. |
| **6. Output / Deliverables** | *40-Day Sprint Tracker* (Stage 0), *Multi-Client WIP & Capacity Board*, *Client-Blocked Log*, dan *Weekly 30-Min Sync Notes* (Stage 1+). |
| **7. Indikator keberhasilan** | Jadwal 40 hari tercapai tanpa *idle time* panjang antara D3 & Said; *On-Time Delivery Rate* ≥ 85%; porsi waktu MTS Said terjaga ≥ 20–30%. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said (update progres teknis & estimasi effort); D1 (menyelaraskan tanggal *start* deal baru dengan ketersediaan slot WIP). |
| **9. Risiko jika diabaikan** | D1 menjual 3 deal dengan jadwal kickoff bersamaan → Said kewalahan → kualitas jatuh → klien kecewa → retainer batal. |
| **10. Kontribusi ke Growth & Profitabilitas** | Memaksimalkan utilisasi 3 founder tanpa *burnout*, menjaga kualitas delivery tetap tinggi agar reputasi & retensi klien terjaga. |

---

## 11. Business Operations & Internal SOP

### 11.1 Prinsip Anti-Birokrasi: *Minimum Viable SOPs (MV-SOPs)*
- `[REKOMENDASI]` **Kesalahan klasik founder tahap awal adalah menulis 30 halaman SOP sebelum punya 1 klien pun.** SOP yang ditulis sebelum realitas terjadi akan usang dalam 2 minggu dan tidak pernah dibaca.
- **Aturan Pembuatan SOP Bertahap:**
  - **Stage 0 (Sekarang — 40 Hari Full-Time):** Cukup bangun **1 Struktur Folder Single Source of Truth (SSoT)** + **1 Decision Log** + **3 MV-SOPs inti** (maks. 1 halaman per SOP berupa checklist, bukan esai).
  - **Stage 1 (Saat Pilot #1):** Tambah **2 MV-SOPs** (Delivery & Scope/CR, serta Client Support/Bug Triage) — ditulis **sambil/sesudah** benar-benar dikerjakan pada Pilot #1 (*document as you do*).
  - **Stage 2 (Klien #2–#5):** Lengkapi SOP operasional lanjutan (Retainer Monthly Review, Incident Escalation, Productization Retro, Financial/Effort Logging).
  - **Stage 3–4 (Scaling & Hiring):** Baru ubah SOP menjadi *Onboarding Playbook* untuk karyawan pertama (FDE/MTS/Delivery Coordinator).

### 11.2 Daftar 5 *Minimum Viable SOPs* & Kapan Dibangun

| No. | Nama MV-SOP | Isi Ringkas (Maks. 1 Halaman Checklist) | Kapan Dibuat |
|---|---|---|---|
| **SOP-01** | **Lead-to-Discovery Handoff (D1 ↔ D3)** | Kriteria prospek Apify siap *Pre-Sale Operational Discovery*, jadwal audit 10 menit sebelum call, format catatan discovery & update dokumen subsektor. | Stage 0 (Minggu 2) |
| **SOP-02** | **Spec → Tech → PRD → Demo/Build Handoff (D3 ↔ Said)** | Standar penulisan FR/BR, aturan *API/Data Contract*, dan kriteria *Definition of Ready* sebelum Said mulai coding & *Definition of Done* sebelum D3 uji. | Stage 0 (Minggu 2) |
| **SOP-03** | **Commercial-to-Delivery Handoff & SOW Sign-Off** | Syarat wajib sebelum proyek masuk kalender delivery (DP masuk, SOW ditandatangani, tidak ada janji lisan di luar SOW, *Gate 2 Client Assets*). | Stage 0 Akhir (Pra-Pilot #1) |
| **SOP-04** | **Change Request & Scope Guardrail** | Alur tanggapan dalam <24 jam jika klien meminta perubahan via WA; larangan eksekusi ad-hoc tanpa persetujuan D3; format persetujuan tertulis CR. | Stage 1 (Pilot #1) |
| **SOP-05** | **Post-Live Support, Incident Triage & Retainer Routine** | Klasifikasi tingkat keparahan insiden yang realistis untuk **mode part-time** (**P1 Sistem Mati/Booking Macet** = respon maks. 1 hari kerja / jendela support harian terjadwal mis. 4–8 jam operasional support; **P2 Bug Minor** = 2–3 hari kerja; **P3 Permintaan Fitur** = masuk CR/Backlog) + jadwal cek bulanan. | Stage 1 (Menjelang Go-Live Pilot #1) |

### 11.3 Arsitektur Knowledge Management (*Single Source of Truth*)
Seluruh dokumen perusahaan disimpan dalam 1 struktur folder konsisten (baik di repo/Google Drive/Notion — pilih **1 tempat utama saja**, jangan terpencar di chat WhatsApp!):

```text
/00-Strategy-and-Governance/     -> ICP.md, founder_scope_ownership.md, product-business-ops-plan.md, Decision-Log.md
/01-Market-and-Subsectors/       -> subsector-aesthetic-clinic.md, subsector-pilates.md, dst. + Discovery-Insights-Log
/02-Product-Specs-and-PRD/       -> product-packaging-v1.md, 01-lead-spec.md .. 04-lifecycle-spec.md, Tech-Architecture-Said.md, Demo-PRD.md
/03-Ops-Templates-and-SOPs/      -> ops-templates/ (4 template) + 5 MV-SOPs
/04-Clients/                     -> /Client-001-[Nama]/ (01-Discovery, 02-SOW-CR, 03-Config-Delivery, 04-Handover-ROI)
/05-Backlog-and-Metrics/         -> Unified-Feedback-Backlog, Effort-Unit-Economics-Log, Monthly-KPI-Scorecard
```

### 11.4 Mekanisme Komunikasi Internal, Decision Log & Quality Control
- **Komunikasi Internal (Anti-Distraksi):**
  - *Async-first* untuk update status, review dokumen, dan catatan kecil (komentar langsung di dokumen/tracker).
  - *Sync pendek terjadwal* hanya 2 kali/minggu: (1) **Senin 30 menit — Delivery, Capacity & Pipeline Sync**, (2) **Jumat 30 menit — Product/Demo Review & Blockers**. Hindari rapat mendadak 2 jam yang memotong jam kerja dalam (*deep work*) Said dan D3.
- **Decision Log (1 Tabel Sederhana):** Setiap keputusan penting lintas 3 founder (mis. resolusi *seam*, penetapan harga pilot, pengecualian scope, perubahan prioritas subsektor) dicatat dalam 1 baris: `Tanggal | Keputusan | Alasan & Data | Pemilik | Status`. Mencegah perdebatan ulang atas keputusan yang sudah diambil 2 minggu lalu.
- **3 Quality Control (QC) Checkpoints Domain 3:**
  1. **QC-1 (Pre-Proposal):** Cek kesesuaian proposal D1 terhadap batas package & kapasitas WIP.
  2. **QC-2 (Pre-Build):** Cek kelengkapan *Client Assets*, *Config Sheet*, dan *Functional Brief* sebelum Said mulai bangun.
  3. **QC-3 (Pre-Go-Live):** Cek 100% *UAT Test Script* (termasuk uji *Cash Collected vs Package Redemption*, keamanan akses role, dan pesan WhatsApp uji coba) sebelum sistem dibuka ke pelanggan riil klien.

### 11.5 Matriks Eksekusi 10-Dimensi — Bagian 11

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Membangun struktur folder SSoT 6-direktori, *Decision Log*, ritme komunikasi 2x30 menit/minggu, 3 QC Checkpoints, dan 5 MV-SOPs secara bertahap (tidak sekaligus). |
| **2. Mengapa diperlukan** | Menjaga memori institusional tim agar pengetahuan tidak tersangkut di kepala masing-masing founder atau tenggelam di riwayat chat WhatsApp. |
| **3. Bagaimana caranya** | Buat 6 folder SSoT + `Decision-Log.md` hari ini; tulis SOP-01 & SOP-02 minggu depan dalam format checklist 1 halaman; lengkapi SOP-03 s.d. SOP-05 tepat sebelum dibutuhkan Pilot #1. |
| **4. Kapan dilakukan** | SSoT & Decision Log: **Stage 0 (Hari 1–2)**; SOP-01/02: **Stage 0 (Minggu 2)**; SOP-03/04/05: **Stage 0 Akhir – Stage 1**. |
| **5. Kompetensi & SDA** | Operations Management dasar, penulisan dokumentasi ringkas (*checklist-oriented*), 1 ruang penyimpanan bersama yang disepakati 3 founder. |
| **6. Output / Deliverables** | Struktur SSoT 6 folder, `Decision-Log.md`, 5 MV-SOPs 1 halaman, dan daftar 3 QC Checkpoints. |
| **7. Indikator keberhasilan** | *SOP Adoption Rate* ≥ 85% pada proyek klien; waktu mencari dokumen/keputusan internal < 2 menit; 0 keputusan lintas-domain yang terlupa atau diperdebatkan ulang tanpa data. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** D1 & Said (mematuhi struktur SSoT, ritme rapat, & QC Checkpoints). |
| **9. Risiko jika diabaikan** | Operasional kacau begitu klien ke-2 masuk; file SOW/config tercecer; insiden produksi klien ditangani secara panik tanpa klasifikasi prioritas. |
| **10. Kontribusi ke Growth & Profitabilitas** | Memangkas biaya koordinasi internal (*communication overhead*) dan menciptakan fondasi operasional yang siap diduplikasi saat merekrut staf pertama. |

---

## 12. Client Onboarding & Client Success

### 12.1 Realitas Adopsi pada *Owner-Involved Beauty & Wellness SMBs*
- `[FAKTA]` Target ICP adalah SMB di mana **owner masih semi-operasional atau sangat terlibat sehari-hari** (`ICP.md` §4.2), dan model komersial hipotesis Anda mencakup **Monthly Retainer** (maintenance, monitoring, support).
- `[REKOMENDASI]` Di segmen Beauty & Wellness SMB, **risiko terbesar pasca-implementasi bukan bug software, melainkan *non-adoption***: sistem sudah jadi dan canggih, tetapi staf front-desk kembali membalas chat di HP pribadi dan mencatat jadwal di buku karena merasa sistem baru "ribet". Jika sistem tidak dipakai → tidak ada dampak revenue → **klien membatalkan Monthly Retainer di bulan ke-2 atau ke-3!**

### 12.2 Strategi Onboarding, Dual Training & Handover Anti-Gesekan
1. **Onboarding Ringan (*Zero-Jargon Kickoff*):** Hindari istilah teknis (*API, webhook, database schema, LLM prompt*) saat berbicara dengan owner salon/klinik. Gunakan bahasa operasional mereka (*"alur chat pelanggan baru", "daftar tunggu slot kosong", "saldo sesi paket klien"*).
2. **Dual-Track Training (Wajib Dipisah Fokusnya):**
   - **Track A — Front-Desk / Admin / Terapis (30–45 menit, praktik langsung):** Fokus murni pada *3–5 aksi harian paling sering* (cara menanggapi lead tereskalasi, konfirmasi booking/deposit, check-in, mencatat selesai treatment & pengurangan paket). Diberikan **1-Page Visual Cheat Sheet** (PDF/gambar yang bisa ditempel di meja kasir/disimpan di HP).
   - **Track B — Business Owner / Clinic Manager (30 menit):** Fokus pada cara membaca **Dashboard Revenue & Operasional** dalam 5 menit/hari, cara memantau staf yang lambat merespons atau lupa follow-up, dan cara melapor jika ada kendala.
3. **Client Handover Pack (Ringkas & Siap Pakai):** Berisi (a) Ringkasan alur TO-BE 1 halaman, (b) Rekaman video training 15–30 menit (sangat penting karena *turnover* staf front-desk di salon/klinik cukup tinggi — video ini membantu owner melatih staf baru tanpa bergantung penuh ke Anda!), (c) *1-Page Cheat Sheet*, (d) Daftar akses & kontak support SLA retainer.

### 12.3 Ritme Monitoring Adopsi, Retensi Retainer & Pemicu Ekspansi (7 / 30 / 60 / 90 Hari)

| Checkpoint | Aktivitas Domain 3 | Sinyal Bahaya (*Churn Risk*) | Aksi Perbaikan / Ekspansi |
|---|---|---|---|
| **Hari ke-7 (Tengah Hypercare)** | Cek log aktivitas riil (apakah lead masuk tercatat, booking/check-in dijalankan staf, pesan otomatis terkirim tanpa error). Call 15 menit dengan PIC front-desk. | Staf masih memproses >30% aktivitas di luar sistem; ada friksi klik/alur yang membingungkan. | *Micro-tuning* template/alur bersama Said FDE + sesi penyegaran 15 menit bagi staf yang kesulitan. |
| **Hari ke-14 (Akhir Hypercare)** | Penutupan fase implementasi, pengumpulan *Initial Delivery CSAT* (skor 1–5 + 2 pertanyaan terbuka), transisi resmi ke *Monthly Retainer*. | Skor CSAT < 4 atau masih ada isu stabilitas terbuka. | Selesaikan isu stabilitas sebelum menagih pelunasan/memindahkan status ke retainer stabil. |
| **Hari ke-30 (First Value Review)** | Kirim **1-Page 30-Day Performance Snapshot** (perbandingan Baseline vs Bulan 1 + aktivitas sistem berjalan) + call review 20–30 menit dengan Owner. | Owner merasa "tidak terasa bedanya" atau tidak pernah membuka dashboard. | Tunjukkan angka konkret yang sudah terekam sistem (mis. jumlah inquiry terjawab otomatis, jumlah reminder terkirim, jam staf yang dihemat); bantu ubah metrik jadi aksi bisnis. |
| **Hari ke-60 & ke-90 (Retention & Expansion Gate)** | **Quarterly Business Review (QBR) ringan 30 menit:** Evaluasi dampak revenue & efisiensi (Bagian 13), kumpulkan feedback pengembangan produk, dan **identifikasi *Expansion Trigger***. | Nilai tambah dianggap stagnan sehingga klien mempertanyakan biaya *Monthly Retainer*. | Jika sistem pertama sukses (mis. **01 Lead** sudah stabil menaikkan konversi), D3 mengidentifikasi bottleneck berikutnya (mis. *no-show* naik atau pelanggan tidak *rebooking*) lalu **menyerahkan sinyal ekspansi hangat ke D1** untuk menawarkan **02 Booking** atau **04 Customer Lifecycle** + meminta testimoni/referral! |

### 12.4 Matriks Eksekusi 10-Dimensi — Bagian 12

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menjalankan sistem Onboarding anti-jargon, *Dual-Track Training* (Staff + Owner), *Handover Pack* (termasuk video training untuk antisipasi *staff turnover*), serta ritme review **7/14/30/60/90 hari**. |
| **2. Mengapa diperlukan** | Sistem canggih tanpa adopsi staf akan gagal menghasilkan ROI dan langsung memicu pembatalan *Monthly Retainer*; sebaliknya, adopsi tinggi menciptakan retensi kuat dan peluang upsell ke package lain. |
| **3. Bagaimana caranya** | Gunakan template *Handover* & *30/60/90-Day Review* di `04-delivery-client-success-and-economics-tracker.md`; pantau metrik penggunaan aktual dari sistem (bukan hanya bertanya "apakah aman?" lewat WA). |
| **4. Kapan dilakukan** | Mulai aktif penuh pada **Stage 1 (Pilot Client #1)** sejak Fase 7–8 Delivery dan berlanjut setiap bulan selama masa *Monthly Retainer*. |
| **5. Kompetensi & SDA** | Client Success, *change management* praktis untuk SMB, komunikasi persuasif non-teknis, ~2–3 jam/bulan per klien retainer pada fase stabil. |
| **6. Output / Deliverables** | *1-Page Staff Cheat Sheet*, rekaman video training, *Client Handover Pack*, *CSAT Score*, *30/60/90-Day Snapshot Report*, dan *Expansion Opportunity Brief* untuk D1. |
| **7. Indikator keberhasilan** | *Product Adoption Rate* ≥ 80% aktivitas operasional berjalan di sistem dalam 30 hari; *Client Satisfaction (CSAT)* ≥ 4,2/5; retensi *Monthly Retainer* ≥ 90% di 90 hari pertama; ≥ 1 sinyal ekspansi/referral dari klien sukses. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said FDE (*micro-tuning* & monitoring teknis); D1 (menindaklanjuti sinyal upsell/package ke-2 dan referral dari D3). |
| **9. Risiko jika diabaikan** | Staf kembali ke cara manual (WA pribadi/buku), owner merasa investasi sia-sia, *churn* retainer tinggi, dan tidak ada studi kasus nyata untuk membantu D1 menjual ke prospek berikutnya. |
| **10. Kontribusi ke Growth & Profitabilitas** | Mengunci *Recurring Revenue (MRR)* ber-margin tinggi dan membuka *Land-and-Expand* ke package ke-2/3/4 dengan *Customer Acquisition Cost (CAC)* mendekati nol. |


---

## 13. Revenue Impact & Business Value Measurement

### 13.1 Prinsip Pengukuran Nilai Bisnis: Jujur, Berbasis Baseline & Bebas Klaim Berlebihan
- `[FAKTA]` Fokus produk adalah optimasi proses bisnis yang berkaitan dengan pertumbuhan pendapatan (*revenue operations*), dan sistem wajib menjaga integritas pemisahan antara *cash collected*, *sales transaction*, *package balance*, *service redemption*, dan *revenue recognition* (`product-packaging-v1.md` §7.3).
- `[REKOMENDASI]` Di segmen SMB Beauty & Wellness, banyak bisnis **tidak memiliki data historis yang rapi**. Jangan pernah menunggu sampai Go-Live baru bertanya "berapa konversi Anda sebelumnya?" — Anda akan kehilangan pembanding objektif untuk membuktikan ROI saat perpanjangan *Monthly Retainer*.

### 13.2 Protokol Penetapan Baseline Pra-Implementasi (Dilakukan pada Fase 3 Discovery)
1. **Opsi A — Historical Pull (Jika klien punya POS/Booking/Chat Export):** Ekstrak data **14–30 hari terakhir** sebelum implementasi (jumlah inquiry, jumlah booking, jumlah no-show, jumlah transaksi selesai, jumlah pelanggan repeat).
2. **Opsi B — 7-Day Manual Tally (Jika data klien kacau/manual di WA & buku):** Selama 7 hari kerja sementara Said (D2) membangun sistem, minta PIC front-desk mengisi 1 lembar hitung super ringkas (atau audit sampel 30 chat WA terakhir bersama D3) untuk mencatat: jumlah chat masuk, rata-rata waktu balas, jumlah booking jadi, dan jumlah yang tidak hadir.
3. **Baseline Sign-Off:** Kirimkan angka baseline tersebut kepada owner dalam 1 tabel singkat agar kedua belah pihak sepakat terhadap "titik awal" sebelum sistem aktif.

### 13.3 Kamus Indikator Dampak Bisnis Klien per Package

| Indikator Dampak | Package Terkait | Rumus Pengukuran | Sumber Data |
|---|---|---|---|
| **Response Time** | 01 Lead | Median waktu (menit) dari *inquiry masuk* sampai *respons bermakna pertama*. | Log Messaging/CRM Layer 2 |
| **Lead Conversion Rate** | 01 Lead | `(Jumlah Lead berstatus Won / Konsultasi Terkonversi ÷ Total Qualified Leads) × 100%` | Sales Pipeline Package 01 |
| **Booking Conversion Rate** | 01 → 02 | `(Jumlah Appointment Terkonfirmasi ÷ Total Inquiry / Permintaan Booking) × 100%` | Log Lead & Booking |
| **No-Show Rate** | 02 Booking | `(Jumlah Appointment status No-Show ÷ Total Appointment Terkonfirmasi) × 100%` | Log Check-in Package 02 |
| **Operational Efficiency** | 02 & 03 | Estimasi jam kerja admin/front-desk yang dihemat per minggu (mis. pengingat manual, rekap saldo paket, input ulang data) + penurunan error pencatatan saldo paket. | Time sampling pra- vs pasca + Audit log redemption |
| **Repeat Purchase Rate** | 04 Lifecycle | `(Jumlah Customer bertransaksi ≥ 2x dalam periode X ÷ Total Customer bertransaksi di periode X) × 100%` | Transaction & Customer DB |
| **Customer Retention Rate** | 04 Lifecycle | `(Jumlah Customer aktif kembali berkunjung dalam siklus layanan normal ÷ Total Cohort Customer awal) × 100%` | Visit History Package 03/04 |
| **Revenue Growth (Earned & Cash)** | Semua Package | Perbandingan **Cash Collected** dan **Redeemed / Earned Service Value** bulanan (pra- vs pasca-implementasi), **dipisahkan** dari *prepaid liability* sesuai `product-packaging-v1.md` §7.3. | POS / Transaction Records |

### 13.4 **3-Tier Attribution Framework** (Memisahkan Dampak Produk vs Faktor Eksternal)
Untuk membangun kepercayaan jangka panjang (dan menghindari tuduhan klaim palsu saat omzet naik karena musim liburan atau turun karena klien berhenti beriklan), pisahkan setiap perubahan metrik ke dalam 3 tingkat atribusi pada laporan 30/60/90 hari:

| Tingkat Atribusi | Definisi | Contoh Metrik yang Valid Diklaim |
|---|---|---|
| **Tier 1: Direct System-Attributed** *(Dampak Langsung Sistem)* | Perubahan yang secara langsung dan terverifikasi dihasilkan oleh eksekusi sistem kita. | Penurunan *Response Time* (otomatisasi balasan & routing); jumlah follow-up terkirim 100% tepat waktu; *Booking* yang lahir langsung dari *automated follow-up / waitlist / reactivation link* (bertanda UTM/tag sistem); akurasi pencatatan *Package Redemption*. |
| **Tier 2: Co-Influenced** *(Dipengaruhi Sistem + Eksekusi Tim Klien)* | Sistem menciptakan disiplin & visibilitas, namun hasil akhir tetap dipengaruhi kualitas staf/layanan klien. | *Lead Conversion Rate* (dipengaruhi harga & kemampuan konsultasi dokter/sales klien); *No-Show Rate* (dipengaruhi kebijakan deposit klien + reminder sistem); *Repeat Visit Rate* (dipengaruhi kualitas treatment + rebooking reminder). |
| **Tier 3: External Business Factors** *(Faktor Bisnis di Luar Sistem — Wajib Dicatat sebagai Konteks)* | Perubahan yang terutama dipicu faktor eksternal di luar kendali sistem. | Perubahan *ad spend* Meta/TikTok klien, promo musiman (Raya, CNY, 11.11, akhir tahun), kenaikan/penurunan harga layanan, penambahan/kehilangan dokter/stylist populer, atau kompetitor baru buka di sebelah. |

### 13.5 Matriks Eksekusi 10-Dimensi — Bagian 13

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menjalankan *Pre-Implementation Baseline Capture*, melacak 8 indikator bisnis klien per package, dan menyajikan evaluasi dampak 30/60/90 hari menggunakan *3-Tier Attribution Framework*. |
| **2. Mengapa diperlukan** | Membuktikan nilai ekonomis sistem secara objektif untuk mempertahankan *Monthly Retainer*, memicu upsell package berikutnya, dan membangun studi kasus nyata untuk D1. |
| **3. Bagaimana caranya** | Ambil baseline pada Fase 3 Discovery (14–30 hari historis atau *7-day tally*); konfigurasikan tag sumber/trigger otomatis di sistem bersama Said agar Tier 1 tercatat otomatis; susun *1-Page Impact Review* di Hari 30/60/90. |
| **4. Kapan dilakukan** | Mulai aktif pada **Stage 1 (Pilot Client #1)**; disempurnakan menjadi dashboard standar otomatis di **Stage 2–3**. |
| **5. Kompetensi & SDA** | Business Analytics dasar, integritas data (*cash vs redemption*), template *Impact Scorecard* di `04-delivery-client-success-and-economics-tracker.md`. |
| **6. Output / Deliverables** | *Signed Baseline Metrics Sheet* (Fase 3) + *30/60/90-Day Revenue Impact Report* ber-atribusi 3 lapis + materi studi kasus terverifikasi (anonim/berizin) untuk D1. |
| **7. Indikator keberhasilan** | 100% klien memiliki data baseline sebelum Go-Live; 100% klien retainer menerima laporan dampak berkala; seluruh klaim studi kasus dapat dipertanggungjawabkan dengan data Tier 1/2. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said (menyediakan event logging & dashboard data); Owner Klien (validasi data eksternal seperti *ad spend* & promo); D1 (menggunakan hasil terverifikasi sebagai *sales proof*). |
| **9. Risiko jika diabaikan** | Klien merasa sistem "tidak ada hasilnya" meski sebenarnya bekerja keras → pembatalan retainer; atau tim mengklaim kenaikan omzet musiman sebagai jasa sistem → kehilangan kredibilitas saat bulan sepi. |
| **10. Kontribusi ke Growth & Profitabilitas** | Bukti ROI terukur adalah alat penjualan terkuat bagi B2B productized provider — memperpendek *sales cycle* D1 dan menaikkan *pricing power* di klien berikutnya. |

---

## 14. Product Feedback, Backlog & Roadmap Management

### 14.1 Satu Pintu Masuk Feedback (*Unified Feedback Intake*)
- `[FAKTA]` Domain 3 mengelola *product feedback, backlog, dan rekomendasi product roadmap* (`founder_scope_ownership.md` §3), sementara D1 membawa *market demand & win/loss* dan Said (D2) membawa *technical feasibility & effort*.
- `[REKOMENDASI]` Jangan membuat sistem tiket rumit (seperti Jira berlapis-lapis) untuk tim 3 orang. Cukup **1 Tabel Terpusat (`Unified-Feedback-Backlog`)** yang menerima input dari 3 jalur:
  1. **Jalur Commercial (D1):** Alasan prospek menolak/membeli, reaksi terhadap **Video Demo**, fitur yang sering ditanyakan saat *discovery call* prospek Apify.
  2. **Jalur Client Success & Delivery (D3):** Friksi staf saat training/UAT, *Change Request* yang mulai muncul berulang di ≥ 2 klien, bottleneck adopsi.
  3. **Jalur Technical (Said — FDE & MTS):** Integrasi berulang yang menghabiskan waktu FDE, *tech debt* yang memicu bug maintenance, peluang abstraksi modul reusable Layer 2.

### 14.2 Formula Prioritisasi Backlog & Translasi ke Roadmap
Setiap item di `Unified-Feedback-Backlog` dinilai oleh D3 bersama D1 & Said saat **Monthly Roadmap Sync (45 menit)** menggunakan **Skor Prioritas Sederhana (Skala 1–5 per faktor)**:

$$\text{Priority Score} = \frac{(\text{Business Impact} \times 0.35) + (\text{ICP Market Demand} \times 0.30) + (\text{Cross-Client Reusability} \times 0.35)}{\text{Implementation Effort (1=Kecil s.d. 5=Besar)}}$$

**Aturan Gerbang Strategis (*Strategic Alignment Gate*):** Sebelum item mendapat skor, wajib lolos 2 pertanyaan saringan:
1. *Apakah ini masih berada di dalam koridor Revenue System & Infrastructure untuk Beauty & Wellness SMB?* (Jika tidak → **Reject**).
2. *Apakah memenuhi Rule of Three atau merupakan perbaikan kritikal untuk Demo/Pilot saat ini?* (Jika hanya permintaan unik 1 klien → pindahkan ke *Bucket 3 / Paid CR*, bukan Roadmap Produk).

**Struktur Roadmap Ringan (Now / Next / Later — Anti-Gantt Kaku):**
- **NOW (Sprint Aktif 2–4 Minggu):** Item yang langsung meningkatkan *closing* Pilot #1, memperbaiki bug/friksi kritikal klien aktif, atau memangkas jam delivery FDE paling besar.
- **NEXT (1–2 Bulan ke Depan):** Peningkatan *reusable core* MTS untuk pola yang terbukti berulang di 2–3 klien dan persiapan *wedge expansion*.
- **LATER (Parkir Terdokumentasi):** Ide jangka panjang (mis. fitur khusus pasar Singapore atau modul sekunder non-kritis).

### 14.3 Matriks Eksekusi 10-Dimensi — Bagian 14

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Mengoperasikan 1 tabel `Unified-Feedback-Backlog` lintas 3 sumber, menyaringnya dengan *Strategic Alignment Gate* & *Priority Score*, dan menghasilkan rekomendasi Roadmap *Now/Next/Later* setiap bulan. |
| **2. Mengapa diperlukan** | Mencegah roadmap produk dikendalikan oleh "siapa yang paling keras bersuara" (prospek terakhir atau klien paling cerewet) yang bisa membelokkan arah produk. |
| **3. Bagaimana caranya** | Setiap selesai demo call, discovery, atau delivery, langsung log 1 baris di tabel backlog (<2 menit); bahas & kunci prioritas `NOW` bersama D1 & Said dalam *Monthly Roadmap Sync* 45 menit. |
| **4. Kapan dilakukan** | Log feedback dimulai **Stage 0 (Minggu 2)** saat discovery Apify & uji Video Demo berjalan; *Monthly Roadmap Sync* aktif rutin mulai **Stage 1 (Pilot #1)**. |
| **5. Kompetensi & SDA** | Product Management (*prioritization & tradeoff analysis*), 1 tabel database sederhana, 45 menit/bulan rapat 3 founder. |
| **6. Output / Deliverables** | `Unified-Feedback-Backlog` aktif + *Monthly Product Roadmap Brief (Now / Next / Later)* yang disepakati 3 founder. |
| **7. Indikator keberhasilan** | 100% feedback dari D1, klien, & Said tercatat di 1 tempat; ≥ 80% alokasi waktu MTS Said dikerjakan untuk item prioritas `NOW` yang lolos *Reusability Gate*. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** D1 (memberi skor *ICP Market Demand*); Said (memberi skor *Technical Feasibility & Effort*). |
| **9. Risiko jika diabaikan** | Insight berharga dari lapangan hilang begitu saja; Said membangun fitur berdasarkan tebakan teknis tanpa permintaan pasar, atau terus menambal permintaan ad-hoc tanpa arah produk. |
| **10. Kontribusi ke Growth & Profitabilitas** | Mengarahkan kapasitas engineering Said yang sangat terbatas hanya pada fitur yang paling kuat mendorong *closing*, *retensi*, dan penurunan *delivery effort*. |

---

## 15. Unit Economics & Operational Efficiency

### 15.1 Model Ekonomi **Hybrid (One-Time Setup Fee + Monthly Retainer)**
- `[HIPOTESIS]` Model komersial awal adalah **Hybrid: One-time Setup/Implementation Fee + Monthly Retainer** (maintenance, monitoring, support).
- `[GAP-03]` Nilai harga aktual (MYR/SGD), batas biaya API pihak ketiga, dan target jam kerja/package belum divalidasi pasar. **Tidak ada angka pasar yang dikarang di bagian ini** — seluruh formula di bawah adalah kerangka ukur riil yang wajib diisi data aktual sejak Pilot Client #1.

### 15.2 Formula Inti Unit Economics per Package

1. **Setup / Implementation Gross Margin (Uji Profitabilitas Delivery):**
   $$\text{Setup COGS} = (\text{Jam D3} \times \text{Internal Hourly Rate D3}) + (\text{Jam Said FDE} \times \text{Internal Hourly Rate D2}) + \text{Biaya Setup Pihak Ketiga yang Ditanggung Agensi}$$
   $$\text{Setup Gross Margin (\%)} = \frac{\text{Setup Fee} - \text{Setup COGS}}{\text{Setup Fee}} \times 100\%$$
   *(Catatan: Meski di awal founder belum mengambil gaji pasar penuh, **WAJIB** menetapkan `Internal Shadow Hourly Rate` — misalnya nilai pengganti jika kelak merekrut FDE/Ops — agar Anda tahu apakah harga package benar-benar menguntungkan secara berkelanjutan atau hanya "terlihat untung" karena kerja founder dihitung gratis!)*

2. **Monthly Retainer Gross Margin / Cost-to-Serve (Uji Profitabilitas Berkelanjutan):**
   $$\text{Monthly Cost-to-Serve} = (\text{Jam Support/CS D3 per bulan} \times \text{Rate D3}) + (\text{Jam Maintenance Said per bulan} \times \text{Rate D2}) + \text{Biaya Infrastruktur/API Terabsorbsi}$$
   $$\text{Retainer Gross Margin (\%)} = \frac{\text{Monthly Retainer} - \text{Monthly Cost-to-Serve}}{\text{Monthly Retainer}} \times 100\%$$

3. **Aturan Emas Biaya Variabel Pihak Ketiga (*Pass-Through Policy*) `[REKOMENDASI]`:**
   - Biaya pihak ketiga yang volumenya tumbuh mengikuti aktivitas pelanggan klien (**WhatsApp Business API conversation fees, LLM/AI token usage, SMS/email volume, lisensi software milik klien**) **SEBAIKNYA berstatus *Pass-Through* (dibayar langsung oleh akun/kartu klien atau ditagih ulang sesuai pemakaian dengan cap jelas)** — **BUKAN** dibundel tanpa batas ke dalam *Monthly Retainer*! Jika dibundel *unlimited*, 1 klinik dengan 5.000 chat/bulan bisa membuat margin retainer Anda langsung negatif.

4. **Worked Example `[CONTOH SIMULASI — BUKAN DATA PASAR / BUKAN HARGA FINAL]`:**
   *Hanya untuk menunjukkan cara kerja kalkulasi di `04-delivery-client-success-and-economics-tracker.md` (angka MYR & jam di bawah murni ilustratif):*
   - Misal simulasi 1 Package (*Lead Management*): `Setup Fee = MYR 6.000`, `Monthly Retainer = MYR 1.200/bulan`, `Shadow Hourly Rate = MYR 100/jam`, biaya WhatsApp API & LLM = *Pass-Through* (dibayar klien langsung).
   - **Kasus Pilot #1 (belum standar):** D3 = 18 jam, Said FDE = 27 jam → Total = 45 jam → `Setup COGS = MYR 4.500` → `Setup Margin = 25%` *(acceptable untuk Pilot #1 karena banyak belajar & bangun aset pertama)*.
   - **Kasus Klien #4 (setelah productized):** D3 = 8 jam, Said FDE = 10 jam → Total = 18 jam → `Setup COGS = MYR 1.800` → `Setup Margin = 70%` *(sehat & scalable!)*.
   - **Retainer Bulanan stabil:** D3 CS = 1,5 jam, Said Maintenance = 1 jam, shared infra = MYR 80 → `Cost-to-Serve = MYR 330/bulan` → `Retainer Margin = 72,5%` *(sangat sehat)*.

### 15.3 Keputusan Strategis Berdasarkan Profitabilitas Package (Mulai Stage 2)

| Kondisi Aktual Package (diukur setelah 2–3 klien) | Diagnosis | Keputusan Wajib Domain 3 + D1 + Said |
|---|---|---|
| *Setup Margin tinggi (≥ 60%)* & *Retainer Margin tinggi (≥ 70%)* | **Star Package** | Jadikan *Wedge Package* utama untuk akuisisi D1 dan perbanyak aset *reusable*. |
| *Setup Margin rendah (< 40%)* tetapi *Retainer Margin tinggi* | **Delivery Bottleneck** | Audit *Effort Log*: otomatisasi konfigurasi berulang (kerja MTS Said), perketat *Exclusions* di SOW, atau naikkan *Setup Fee*. |
| *Setup Margin baik* tetapi *Retainer Cost-to-Serve membengkak (> 40–50% retainer)* | **Maintenance Trap** | Integrasi sistem existing terlalu rapuh atau klien terlalu banyak minta perubahan kecil gratis → perketat SLA retainer & aktifkan aturan *Change Request* berbayar. |
| *Setup & Retainer keduanya bermargin tipis* meski sudah dioptimasi | **Unprofitable Package** | Naikkan harga secara signifikan, ubah status menjadi *Add-On* khusus klien tier atas, atau keluarkan dari katalog standar. |

### 15.4 Matriks Eksekusi 10-Dimensi — Bagian 15

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menetapkan `Internal Shadow Hourly Rate`, kebijakan *Pass-Through* biaya API/WA/LLM, dan mencatat seluruh jam delivery + maintenance aktual untuk menghitung *Setup Margin* & *Retainer Margin* tiap package. |
| **2. Mengapa diperlukan** | Tanpa unit economics, agensi bisa terlihat sibuk dan ber-omzet naik padahal sebenarnya merugi di setiap implementasi dan tidak mampu menggaji karyawan saat scaling. |
| **3. Bagaimana caranya** | Mulai Pilot #1, D3 & Said mencatat jam kerja per klien dalam blok 30 menit (cukup per fase, tidak perlu *micromanagement* per menit) di `04-delivery-client-success-and-economics-tracker.md`, lalu hitung marginnya setiap proyek selesai & setiap akhir bulan. |
| **4. Kapan dilakukan** | Kebijakan *Pass-Through* & *Effort Cap*: disepakati di **Stage 0 Akhir** (sebelum proposal Pilot #1); pencatatan aktual: wajib sejak **Stage 1 (Pilot #1)**; keputusan optimasi/repricing package: **Stage 2 (setelah Klien #3)**. |
| **5. Kompetensi & SDA** | Dasar akuntansi manajemen (*COGS, gross margin, cost-to-serve*), disiplin pencatatan jam mingguan (5 menit/minggu per orang). |
| **6. Output / Deliverables** | *Hybrid Unit Economics Model*, *Third-Party Cost Pass-Through Policy*, dan *Per-Client / Per-Package Profitability Log*. |
| **7. Indikator keberhasilan** | 100% proyek Pilot & multi-client tercatat jam dan biayanya; tren *delivery hours* per package menurun stabil dari Klien #1 → Klien #5; *Retainer Gross Margin* terjaga sehat (target indikatif ≥ 65–75% pasca-validasi). |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said (mencatat jam FDE/MTS & estimasi biaya infra/API); D1 (menyelaraskan *pricing floor* & struktur komersial dengan margin). |
| **9. Risiko jika diabaikan** | Menjual package di bawah biaya riil (terutama jika biaya WA/AI terserap ke retainer); perusahaan terjebak kerja keras tanpa laba yang cukup untuk merekrut FDE/MTS. |
| **10. Kontribusi ke Growth & Profitabilitas** | Memastikan pertumbuhan jumlah klien secara langsung melipatgandakan laba bersih (*profitable scaling*), bukan sekadar memperbesar kesibukan. |

---

## 16. Cross-Domain Collaboration Workflow (Termasuk D3 ↔ FDE & MTS)

### 16.1 Mekanisme Kolaborasi 3 Domain (D1 ↔ D3 ↔ Said [D2])
- `[FAKTA]` Tim terdiri dari 3 founder dengan pembagian: D1 (*Commercial*), Said / D2 (*Solution Architecture & Tech — saat ini dual-hat FDE & MTS*), dan D3 (*Product & Business Ops*).
- **Aturan Dasar Lintas-Domain:**
  - **Satu Arah Tanggung Jawab Handoff:** Tidak ada tugas yang "dilempar begitu saja" lewat chat. Setiap perpindahan kerja antar-domain memakai *Handoff Contract* minimal (1 checklist/dokumen ringkas).
  - **Resolusi Konflik Berbasis Data (`founder_scope_ownership.md` §5):** Jika terjadi perbedaan pendapat (mis. D1 ingin menerima fitur custom agar deal cepat closing, sedangkan D3 & Said menolaknya), ketiga founder memutuskannya dengan 3 angka di atas meja: (a) Nilai Deal dari D1, (b) Estimasi Tambahan Jam & Risiko Maintenance dari Said, (c) Dampak ke *WIP Capacity* & *Standardization* dari D3. Keputusan dicatat di `Decision-Log.md`.

### 16.2 Kolaborasi Khusus 1: Alur Produksi Demo 40 Hari (D3 ↔ Said [D2] → D1)
Khusus untuk rencana kerja 40 hari Anda, berikut alur kerja terstruktur agar tidak terjadi *blocking* maupun miskomunikasi saat membangun backend (Said) dan GUI + Video Demo (D3):

```mermaid
flowchart LR
    A["D3: Riset Subsektor Tier A/B (Hari 1-6)"] --> B["D3: 4 Package Specs - Staggered Handoff (Hari 7-13)"]
    A -.->|"Daftar Pertanyaan Validasi"| D1V["D1: Validasi Discovery Prospek Apify (Paralel)"]
    B --> C["Said D2: 1 Dokumen Teknis - Tech Stack & Tools (Hari 10-16)"]
    B --> D["D3 + Said: 1 Unified Demo PRD + API/Data Contract (Hari 16-19)"]
    C --> D
    D --> E1["Said D2: Backend, DB & Business Logic (Hari 20-31)"]
    D --> E2["D3: Build Demo GUI dengan Mock Data Contract (Hari 20-29)"]
    E1 --> F["Integrasi GUI + Backend & End-to-End QA (Hari 30-34)"]
    E2 --> F
    F --> G["D3: Rekam Video Demo Sudut Pandang Pengguna (Hari 35-38)"]
    G --> H["D1: Sales Enablement & Closing Pilot #1 (Hari 38-40+)"]
    D1V -.->|"Feedback Nyata Prospek"| D
```

### 16.3 Kolaborasi Khusus 2: Domain 3 ↔ **FDE** dan **MTS** (Dari *Dual-Hat* Said → *Dedicated Roles* saat Scaling)
- `[FAKTA]` Saat ini **Said (D2)** memegang **dual-hat FDE & MTS**, dan baru dipisah menjadi personel terpisah saat perusahaan mulai *hiring/scaling*.
- `[REKOMENDASI]` Meskipun orangnya masih sama (Said), **Domain 3 WAJIB memisahkan saluran kerja, format tiket, dan jadwal antara mode FDE dan mode MTS sejak klien pertama!** Mengapa? Agar saat FDE/MTS kelak diisi 2–4 engineer berbeda, alur operasional Domain 3 **tidak perlu dirombak dari nol**, dan agar kerja darurat klien (FDE) tidak membunuh pengembangan produk reusable (MTS).

| Dimensi | Kolaborasi D3 ↔ **FDE (Forward Deployed Engineer)** | Kolaborasi D3 ↔ **MTS (Member of Technical Staff)** |
|---|---|---|
| **Misi Utama Peran** | *Client-facing technical execution:* Mengaudit stack existing klien, mengonfigurasi package, membangun integrasi klien, deployment, & troubleshooting cepat. | *Core product engineering:* Membangun & memelihara 7 *Cross-Package Capabilities* (Layer 2), *reusable connectors*, *config-driven templates*, keamanan, & arsitektur jangka panjang. |
| **Input dari D3** | *Pre-Sale Technical Feasibility Question*, *Client Implementation Brief*, *Config Sheet*, *UAT Bug List*, *Change Request* yang sudah disetujui, tiket *Incident P1/P2*. | *4 Package Specs (Master)*, *Unified Product Roadmap (Now/Next)*, *Post-Mortem Productization Tickets* (pola yang lolos *Rule of Three* dari temuan FDE). |
| **Output ke D3** | Estimasi effort integrasi klien, hasil audit API existing klien, sistem klien siap UAT, catatan *workaround/friction* di lapangan (*raw material* untuk productization). | Komponen/template baru yang siap pakai ulang (*release notes*), parameter konfigurasi baru untuk *Config Sheet* D3, penurunan jam implementasi standar per package. |
| **Ritme Koordinasi** | **Harian/Asinkron** selama proyek klien aktif + **Senin 30 menit** (*Delivery & Blocker Sync*). | **Mingguan** (*Protected MTS Block* 4–6 jam/minggu saat dual-hat) + **Bulanan** (*45-Min Roadmap & Productization Sync*). |
| **Aturan Perlindungan Saat Dual-Hat (Said)** | Said memakai "Topi FDE" pada Hari **Senin–Kamis** (atau blok pagi) untuk delivery/support klien aktif. | Said memakai "Topi MTS" minimal **1 hari / 1 blok tetap per minggu (mis. Jumat)** — D3 melindungi blok ini dari permintaan klien non-P1! |

**Siklus Konversi Temuan FDE → Produk Standar MTS (Dipimpin D3):**
1. **Tangkap (FDE → D3):** Saat implementasi Klien #1–#3, FDE menemukan pola kerja berulang (mis. *"Setiap klinik estetika di Malaysia butuh integrasi reminder WhatsApp + pencatatan saldo sesi paket yang terpisah dari kasir"*). FDE mencatatnya di *Post-Mortem Delivery*.
2. **Evaluasi & Spesifikasi (D3):** D3 menguji pola tersebut terhadap *3-Bucket Rule* & *Rule of Three*. Jika lolos, D3 menulis **Core Feature Spec / Config Spec** (bukan permintaan kode mentah) dan memasukkannya ke *Roadmap NOW*.
3. **Abstraksi & Build (MTS):** MTS membangun fitur tersebut menjadi modul/template *config-driven* di Layer 2.
4. **Adopsi Kembali (D3 → FDE):** D3 memperbarui *Package Spec*, *Config Sheet*, dan *Delivery Checklist* sehingga pada Klien #4+, FDE tidak lagi membangun dari nol melainkan cukup mengaktifkan konfigurasi dalam hitungan menit.

**Trigger Pemisahan Peran (Kapan Memecah Dual-Hat Said Menjadi Hiring FDE/MTS Terpisah):**
- Ketika jumlah klien aktif + retainer membuat waktu MTS Said jatuh di bawah **15% selama 4 minggu berturut-turut**, ATAU *backlog delivery* D1 tertahan >3 minggu karena *WIP Limit* Said penuh — itu sinyal keras bahwa **rekrutmen teknis pertama** harus dilakukan (lihat urutan hiring di Bagian 20).

### 16.4 Matriks Eksekusi 10-Dimensi — Bagian 16

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menerapkan *Handoff Contracts* lintas 3 domain, menjalankan *Contract-First Parallel Workflow* 40 hari bersama Said, dan memisahkan antarmuka kerja **FDE Mode vs MTS Mode** sejak awal. |
| **2. Mengapa diperlukan** | Mencegah *idle time* di periode 40 hari, melindungi waktu productization (MTS) Said dari tekanan harian klien (FDE), dan menyiapkan struktur kerja yang mulus saat perekrutan engineer pertama. |
| **3. Bagaimana caranya** | Gunakan tag/board terpisah (`[FDE-Client]` vs `[MTS-Core]`), terapkan jadwal blok MTS mingguan yang dilindungi D3, dan jalankan *Post-Mortem Productization Loop* setiap selesai 1 proyek klien. |
| **4. Kapan dilakukan** | Alur Demo 40 Hari: **Stage 0 (segera)**; Pemisahan tiket & jadwal FDE vs MTS: aktif mulai **Stage 1 (Pilot #1)**; Pemisahan personel nyata: **Stage 3–4**. |
| **5. Kompetensi & SDA** | Kolaborasi lintas-fungsi, pemahaman *API/Data Contract* dasar, kedisiplinan melindungi jadwal *deep work* engineer. |
| **6. Output / Deliverables** | *API/Data Contract Demo*, papan kerja bertag `[FDE]` vs `[MTS]`, *Commercial-to-Delivery Handoff Contract*, dan *FDE-to-MTS Productization Tickets*. |
| **7. Indikator keberhasilan** | 0 *blocking* berkepanjangan saat build Demo 40 hari; alokasi waktu MTS Said terjaga ≥ 20–30% saat fase multi-client; jumlah komponen reusable yang dipakai ulang meningkat tiap kuartal. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3 (penjaga alur lintas-domain). **Terlibat:** Said (eksekutor dual-hat FDE/MTS); D1 (kepatuhan pada *Commercial Handoff* & *WIP Slot*). |
| **9. Risiko jika diabaikan** | Mode FDE memakan 100% waktu Said → tidak ada aset reusable yang terbangun → bisnis gagal *productize* dan berhenti tumbuh di kapasitas 3–4 klien. |
| **10. Kontribusi ke Growth & Profitabilitas** | Mengubah setiap proyek klien menjadi bahan bakar perbaikan produk inti (*compounding product advantage*) sehingga biaya delivery turun terus-menerus. |

---

## 17. Tools & Operational Infrastructure

### 17.1 Prinsip Utama: *Minimum Viable Tool Stack* (Anti-Tool Sprawl)
- `[REKOMENDASI]` Tim 3 orang pada tahap 0 klien **tidak boleh menghabiskan uang maupun waktu berpindah-pindah di 10 aplikasi SaaS berbeda**. Terapkan prinsip **Maksimal 3–4 Core Tools** (pilih yang sudah dipakai tim saat ini jika cocok — **`GAP-07` disetujui untuk langsung dieksekusi di Hari 1–2**!):

| Fungsi Operasional | Rekomendasi Stage 0–1 (*Minimum Viable Stack*) | Biaya | Alasan Pemilihan untuk Tim 3 Orang | Kapan Baru Upgrade (Stage 2–4)? |
|---|---|---|---|---|
| **1. Docs, Knowledge Base, Package Specs, PRD, Backlog & Lightweight Project Board** | **1 Workspace Terpadu saja:** Pilih **Notion** *(Free/Plus)* **ATAU** **GitHub Repo (Markdown) + Google Drive/Sheets**. *(Catatan: Karena Anda sudah menyusun `ICP.md`, `founder_scope_ownership.md`, & `product-packaging-v1.md` dalam Markdown di workspace lokal/repo, menyimpannya terstruktur di repo/Git + 1 alat tabel seperti Notion/Google Sheets adalah kombinasi paling bersih & murah!)* | Gratis / sangat rendah | Menghindari informasi terpecah; satu tempat untuk SSoT, *Decision Log*, *Backlog*, dan *Delivery Checklist*. | Saat klien > 8–10 atau mulai ada tim delivery terpisah, barulah pertimbangkan tool proyek terdedikasi (mis. Linear/ClickUp). |
| **2. Process Mapping & Architecture Diagram** | **Mermaid** (langsung di dalam file Markdown!) + **Excalidraw / Miro (Free)** untuk sesi *live whiteboard* bersama klien. | Gratis | Zero friction; diagram tetap hidup di samping teks spesifikasi tanpa perlu ekspor manual berulang. | Tidak perlu upgrade ke software BPMN enterprise (Lucidchart/Visio berbayar) kecuali kebutuhan khusus. |
| **3. Unit Economics, Effort Log & Baseline Scorecard** | **Google Sheets** (1 spreadsheet master berisi 3 tab: *Effort & Unit Economics*, *12 KPI Scorecard*, *Client Baseline/ROI*). | Gratis | Paling fleksibel dan cepat untuk rumus margin & grafik tren tanpa perlu beli tool BI. | Saat klien > 15, otomatisasi pelaporan KPI ke dashboard internal. |
| **4. Komunikasi, Recording Discovery & Video Demo** | **Google Meet / Zoom + WhatsApp** (komunikasi internal/klien); **Loom / OBS Studio** (rekam *Video Demo* sudut pandang pengguna & video training klien). | Gratis / rendah | OBS gratis berkualitas tinggi untuk video demo; Loom super cepat untuk video training/async update ke klien. | Saat retainer > 10 klien, tambahkan *shared support inbox* ringan (bukan WhatsApp pribadi founder) agar SLA terlacak rapi. |
| **5. Stage 0 Demo GUI (Taktis D3)** | **Sesuaikan 100% dengan 1 Dokumen Teknis Said (D2)** (mis. template/komponen UI modern yang langsung menempel ke stack/API Said — hindari membangun GUI dengan tool terpisah yang nanti harus dibuang total jika bisa langsung terintegrasi). | Gratis / OSS | Memastikan kerja GUI D3 pada 40 hari benar-benar terhubung ke backend Said dan dapat didemonstrasikan mulus. | Saat produksi klien (Stage 1+), arsitektur frontend produksi dikonsolidasikan di bawah standar Said (D2). |

### 17.2 Daftar Eksplisit Tools yang **TIDAK BOLEH Dibeli/Dipasang Dulu** di Stage 0–1
- **Jira / Confluence / Asana Enterprise:** Terlalu berat & memicu administrasi berlebihan untuk tim 3 orang.
- **Software Client Success Enterprise (Gainsight, ChurnZero, dll.):** Prematur untuk < 20 klien.
- **Software BI Mahal (Tableau, PowerBI Pro) atau Time Tracker Pengawas Layar:** Cukup Google Sheets + pencatatan blok 30 menit berbasis kepercayaan antar-founder.
- **Custom Internal ERP/Portal Buatan Sendiri di Stage 0:** Jangan menghabiskan jam coding Said untuk membangun alat manajemen internal sebelum klien pertama membayar!

### 17.3 Matriks Eksekusi 10-Dimensi — Bagian 17

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Mengunci *Minimum Viable Tool Stack* (maks. 3–4 tools gratis/murah) untuk seluruh operasi D3, menyelaraskan struktur SSoT, dan melarang penambahan tool baru tanpa persetujuan 3 founder. |
| **2. Mengapa diperlukan** | Menghemat kas (burn rate rendah), memangkas waktu setup administrasi di periode 40 hari, dan mencegah dokumen tercecer di berbagai aplikasi. |
| **3. Bagaimana caranya** | Audit tool yang sudah dimiliki 3 founder di Hari 1–2; tetapkan 1 SSoT dokumen, 1 spreadsheet metrik/ekonomi, 1 alat diagram, dan 1 alat rekam video demo/training. |
| **4. Kapan dilakukan** | **Stage 0 (Hari 1–2)**; ditinjau ulang sekali di **Stage 2 (Klien #5)** dan **Stage 4 (Hiring)**. |
| **5. Kompetensi & SDA** | Disiplin kebersihan dokumentasi, pemahaman dasar Google Sheets & OBS/Loom, biaya ~MYR 0–150/bulan. |
| **6. Output / Deliverables** | *Approved Minimum Viable Tool Stack* (tercatat di `Decision-Log.md`) + 1 folder SSoT + 1 Master Google Sheet aktif. |
| **7. Indikator keberhasilan** | Biaya tool operasional internal minimal; 100% dokumen & tracker tersimpan di SSoT yang disepakati; 0 keluhan tim soal "file ini ada di mana?". |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said (keselarasan stack Demo GUI & repo teknis); D1 (keselarasan akses materi sales & discovery log). |
| **9. Risiko jika diabaikan** | Tim menghabiskan minggu pertama sibuk mengutak-atik template Notion/ClickUp yang rumit padahal belum menghasilkan 1 dokumen riset subsektor atau 1 prospek pun. |
| **10. Kontribusi ke Growth & Profitabilitas** | Menjaga *fixed operational overhead* serendah mungkin di fase pra-revenue sehingga *runway* panjang dan fokus 100% tertuju pada produk & akuisisi klien. |

---

## 18. Operational Metrics & Success Indicators

### 18.1 Prinsip Aktivasi KPI (`founder_scope_ownership.md` §5)
- `[FAKTA]` `founder_scope_ownership.md` §5 menegaskan: *"Target KPI ditetapkan berdasarkan baseline dan kapasitas aktual. Angka target dapat ditentukan setelah proses dan data operasional mulai berjalan."*
- `[REKOMENDASI]` Oleh karena itu, **jangan mengukur seluruh 12 KPI sekaligus pada saat masih 0 klien!** Aktifkan 12 KPI secara bertahap sesuai fase (*Stage Activation*) agar pengukuran benar-benar membantu keputusan, bukan menjadi beban pelaporan kosong. Target angka awal pada tabel di bawah berstatus **[TARGET INDIKATIF AWAL — KALIBRASI ULANG SETELAH PILOT #1–#2]**.

### 18.2 Kamus Lengkap 12 KPI Domain Product & Business Operations

| No. | KPI Wajib | Rumus / Cara Ukur | Data Minimum yang Dibutuhkan | Frekuensi & Stage Aktivasi | Aksi Perbaikan Jika Melenceng |
|---|---|---|---|---|---|
| **1** | **Implementation Turnaround Time** | Jumlah hari kalender/kerja dari *Gate 2 (Client Assets Ready)* hingga *Go-Live* (dipisahkan dari hari `BLOCKED — CLIENT`). | Tanggal Gate 2, total hari *client-blocked*, tanggal Go-Live. | Per proyek — aktif **Stage 1 (Pilot #1)** | Identifikasi fase terlama di *Delivery Tracker*; otomatisasi konfigurasi terberat (tiket MTS Said) atau sederhanakan intake onboarding. |
| **2** | **On-Time Delivery Rate** | `(Jumlah proyek selesai ≤ target jadwal SOW [setelah penyesuaian client-blocked] ÷ Total proyek selesai) × 100%` | Tanggal target SOW, *Client-Blocked Log*, tanggal Go-Live aktual. | Bulanan/Kuartalan — aktif **Stage 2 (Klien #2+)** *(indikatif ≥ 85%)* | Kalibrasi ulang estimasi durasi SOW berbasis data historis; perketat *WIP Limit* & aturan *Staggered Start*. |
| **3** | **Scope Compliance Rate** | `(Jumlah proyek selesai tanpa kerja tambahan tak terbayar di luar SOW/CR ÷ Total proyek selesai) × 100%` | SOW awal, daftar perubahan selama proyek, *Change Request Log*. | Per proyek — aktif **Stage 1 (Pilot #1)** *(indikatif ≥ 90%)* | Perketat *Pre-Sale Package Boundary Sheet* D1; tegakkan larangan Said menerima permintaan ad-hoc langsung dari chat klien. |
| **4** | **Client Onboarding Completion Rate** | `(Jumlah klien menyelesaikan 100% Gate 2 Assets + Kickoff + Training tepat waktu ÷ Total klien baru) × 100%` | Checklist Fase 2 & Fase 7 pada *Delivery Tracker*. | Per proyek — aktif **Stage 1 (Pilot #1)** *(target 100%)* | Sederhanakan panduan pengumpulan akses akun klien (buat video panduan 2 menit cara memberi akses Meta/WA/POS). |
| **5** | **Client Satisfaction (CSAT)** | Skor survei singkat 1–5 pada Hari ke-14 (Pasca Go-Live) & Hari ke-60/90 (Retainer) + 2 pertanyaan terbuka. | Formulir 3-pertanyaan (Google Form/WA) dari Owner & PIC klien. | Hari-14 & per 60/90 hari — aktif **Stage 1 (Pilot #1)** *(indikatif ≥ 4,2/5)* | Lakukan *root-cause call* dalam 48 jam jika skor ≤ 3; perbaiki friksi operasional sebelum memicu pembatalan retainer. |
| **6** | **Product Adoption Rate** | `% aktivitas operasional target (lead tercatat, booking terkelola, check-in/redemption, atau aftercare terkirim) yang benar-benar diproses lewat sistem dibanding total aktivitas bisnis klien` (dicek Hari ke-30). | Log sistem Layer 2 vs estimasi total volume klien di review Hari ke-30. | Hari-30 & Bulanan — aktif **Stage 1 (Pilot #1)** *(indikatif ≥ 80%)* | Audit apakah staf kesulitan UX/alur; lakukan *micro-tuning* + sesi penyegaran 15 menit + libatkan owner menegakkan penggunaan harian. |
| **7** | **Rework Rate** | `(Total jam kerja perbaikan akibat requirement tidak lengkap / miskomunikasi spec / salah config ÷ Total jam implementasi proyek) × 100%` | *Effort Log* (kolom tag `Rework`) dari D3 & Said FDE. | Per proyek — aktif **Stage 1 (Pilot #1)** *(indikatif < 15%)* | Perbaiki pertanyaan pada *Discovery Kit* & perketat QC-2 (*Pre-Build Functional Brief*) sebelum Said mulai membangun. |
| **8** | **Cost & Effort per Implementation** | Total jam aktual (D3 + Said FDE) × *Shadow Hourly Rate* + biaya setup pihak ketiga per package. | *Effort & Economics Log* per klien. | Per proyek — aktif **Stage 1 (Pilot #1)** *(target: tren turun tiap klien)* | Bandingkan jam per fase antar-klien; pekerjaan manual terlama dinaikkan jadi prioritas *MTS Productization*. |
| **9** | **SOP Adoption Rate** | `(Jumlah langkah wajib pada MV-SOP & QC Checkpoints yang benar-benar dijalankan ÷ Total langkah wajib pada proyek aktif) × 100%` | Audit silang checklist 8-fase & *Decision Log* saat review bulanan. | Bulanan — aktif **Stage 2 (Klien #2+)** *(indikatif ≥ 85%)* | Jika SOP sering dilewati, jangan langsung marah — cek apakah SOP-nya terlalu panjang/tidak praktis, lalu pangkas jadi lebih ringkas! |
| **10** | **Product Standardization Rate** | `(Jumlah modul/komponen yang dijalankan lewat Core Standard + Parameter Config ÷ Total komponen yang diimplementasikan ke klien) × 100%` | Breakdown komponen di *Implementation Brief* & *Post-Mortem* Said + D3. | Per proyek — aktif **Stage 1 Akhir–Stage 2** *(tren naik menuju ≥ 80%)* | Tolak lebih disiplin permintaan *Bucket 3 (Custom)* dan percepat *Rule of Three* masuk ke Layer 2 MTS. |
| **11** | **Delivery Capacity** | Jumlah proyek implementasi baru (per tipe package) + jumlah klien retainer yang dapat ditangani tim secara bersamaan tanpa melanggar *On-Time Delivery* & tanpa memangkas blok MTS < 20%. | Jam produktif aktual D3 & Said ÷ rata-rata jam per proyek & per retainer. | Bulanan — aktif **Stage 2 (Klien #2+)** | Beri sinyal *slot availability* ke D1 setiap minggu; jika utilisasi > 80% konsisten selama 2 bulan, picu rencana hiring pertama. |
| **12** | **Package Profitability** | *Setup Gross Margin (%)* dan *Monthly Retainer Gross Margin (%)* per tipe package (01 Lead, 02 Booking, 03 Service Ops, 04 Lifecycle). | *Hybrid Unit Economics Log* (Pendapatan vs Setup COGS & Monthly Cost-to-Serve). | Per proyek & Bulanan — aktif **Stage 1 Akhir–Stage 2** | Jalankan matriks keputusan Bagian 15.3 (Scale / Optimasi Delivery / Naikkan Harga / Perketat SLA / Hentikan Package). |

### 18.3 Matriks Eksekusi 10-Dimensi — Bagian 18

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Mengukur 12 KPI operasional secara bertahap (dimulai dari KPI proyek pada Pilot #1, lalu KPI skala pada Stage 2) dalam 1 tab Google Sheets bulanan (*Monthly Ops Scorecard*). |
| **2. Mengapa diperlukan** | Mengganti "perasaan sibuk/lancar" dengan angka objektif untuk memperbaiki kualitas produk, memangkas *rework*, melindungi kapasitas tim, dan memastikan profitabilitas. |
| **3. Bagaimana caranya** | Masukkan data langsung dari *Delivery Tracker* & *Effort Log* (tanpa input ganda), lalu bahas 15 menit pada rapat bulanan 3 founder untuk menentukan maksimal 2 aksi perbaikan bulan depan. |
| **4. Kapan dilakukan** | Template sheet siap di **Stage 0 Akhir**; pencatatan pertama di **Stage 1 (Pilot #1)**; review tren penuh di **Stage 2–4**. |
| **5. Kompetensi & SDA** | Business Analytics & Operations Management dasar, 1 Google Sheet master, 30 menit/bulan kompilasi oleh D3. |
| **6. Output / Deliverables** | *Monthly Domain 3 KPI Scorecard* + 1–2 aksi perbaikan operasional konkret per bulan. |
| **7. Indikator keberhasilan** | 100% proyek Pilot & Multi-Client terekam datanya; setiap penurunan KPI menghasilkan 1 perbaikan SOP/produk yang terukur pada proyek berikutnya. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3. **Terlibat:** Said (data jam FDE/MTS, *rework*, komponen reusable); D1 (konteks nilai kontrak & penyesuaian harga). |
| **9. Risiko jika diabaikan** | Masalah *rework*, kebocoran margin, dan kelebihan kapasitas baru disadari setelah tim *burnout* atau kas menipis. |
| **10. Kontribusi ke Growth & Profitabilitas** | Memberikan *feedback loop* kuantitatif yang memandu kapan harus menaikkan harga, kapan harus mengotomasi proses, dan kapan secara finansial aman merekrut karyawan. |

---

## 19. Execution Roadmap (5 Tahap Terpisah — Termasuk Rencana 40 Hari Full-Time)

### 19.1 Tahap 1: Sebelum Mendapatkan Klien Pertama — **Rencana Kerja 40 Hari Full-Time (Minggu 1 s.d. Minggu 6)**
- `[FAKTA]` Tim 3 orang berada pada **periode 40 hari full-time** (0 klien) dengan urutan kerja yang dimulai hari ini: *Riset Subsektor → 4 Package Specs → 1 Dokumen Teknis (Said) → 1 Unified Demo PRD → Backend/DB/Logic (Said) + Demo GUI (D3) → Video Demo (D3)*, paralel dengan discovery & prospek Apify dari D1.
- `[REKOMENDASI]` Jalankan pembagian mingguan berikut dengan disiplin *Staggered Handoff* & *Contract-First Parallel Build* agar di Hari ke-40 seluruh aset demo siap jual **sekaligus** hipotesis sudah diuji ke prospek nyata:

| Minggu (Hari) | Prioritas Utama Domain 3 | Kolaborasi Paralel D1 & Said (D2) | Deliverables & Exit Gate |
|---|---|---|---|
| **Minggu 1 (Hari 1–6)** | **Fondasi & Riset Subsektor (Tahap 1):**<br>- Hari 1–2: Kunci *Domain 3 Charter*, 6 folder SSoT, `Decision-Log.md`, & *Tool Stack*.<br>- Hari 1–4: Riset mendalam **3 subsektor Tier A** (Aesthetic Clinic, Med Spa/Skin Center, Boutique Pilates) + audit profil/review 5–10 prospek Apify/subsektor.<br>- Hari 5–6: Riset **2 subsektor Tier B** terpadat di Apify + rangkuman *Cross-Subsector Common Patterns*. | **D1:** Menyuplai output Apify terfilter & mulai menjadwalkan *discovery call* awal.<br>**Said:** Mulai meninjau daftar software existing yang ditemukan D3 di subsektor Tier A. | **3–5 Dokumen Subsektor** (`Hipotesis Awal v1`) + daftar pertanyaan validasi diserahkan ke D1 + *Cross-Subsector Pattern Summary*. |
| **Minggu 2 (Hari 7–13)** | **4 Dokumen Spesifikasi Package (Tahap 2):**<br>- Kunci resolusi **4 Cross-Package Seams** & aturan *Cash vs Redemption*.<br>- Tulis `01-lead-spec.md` (Hari 7–8) → **serahkan segera ke Said**.<br>- Tulis `02-booking-spec.md` (Hari 9–10) → serahkan ke Said.<br>- Tulis `03-service-ops-spec.md` (Hari 11–12) & `04-lifecycle-spec.md` (Hari 12–13).<br>- Buat SOP-01 & SOP-02 (1 halaman) + *Package Boundary Sheet* untuk D1. | **Said:** *Staggered review* tiap spec begitu selesai & mulai menyusun **1 Dokumen Teknis** (*tech stack, tools, arsitektur core*).<br>**D1 + D3:** Mulai ikut 2–3 *Pre-Sale Discovery Call* pertama pada prospek Apify untuk menguji hipotesis subsektor. | **4 Dokumen Spesifikasi Package v1.1** lengkap (modul, fitur Core/Config, `BR-xx`, `FR-xx`, Exclusions) + *Boundary Sheet* D1. |
| **Minggu 3 (Hari 14–20)** | **Tech Alignment & Unified Demo PRD (Tahap 3a):**<br>- Hari 14–16: Review **1 Dokumen Teknis Said**; pastikan stack & biaya pass-through jelas.<br>- Hari 16–19: Gabungkan 5 dokumen (4 Specs + 1 Tech Doc) menjadi **1 Unified Demo PRD** (fokus *Thin Vertical Slice Golden Path* untuk 1 persona Tier A Malaysia).<br>- Hari 19–20: Kunci **API/Data Contract & Mock Data** bersama Said + sketsa *wireframe* layar Demo GUI. | **Said:** Menuntaskan **1 Dokumen Teknis** (Hari 16) lalu mulai setup repo, database, & fondasi backend sesuai PRD (Hari 20).<br>**D1:** Melanjutkan *discovery calls* & memberi masukan *buying hook* untuk alur cerita demo. | **1 Dokumen Teknis (Said)** + **1 Unified Demo PRD v1.0** + **API/Data Contract** disepakati + update dokumen subsektor dari discovery nyata. |
| **Minggu 4–5 (Hari 21–33)** | **Build Demo GUI (Paralel) & Persiapan Pilot (Tahap 3b):**<br>- Hari 21–29: D3 membangun **Demo GUI** secara paralel memakai *Mock Data Contract* (tampilan Lead Pipeline, Booking, Front-Desk Check-in/Redemption, Lifecycle & Revenue Dashboard).<br>- Hari 30–33: Integrasi GUI D3 dengan Backend/DB/Logic Said + uji alur *end-to-end* + perbaikan bug demo.<br>- Paralel (2–3 jam/minggu): Finalisasi template SOW Pilot #1, SOP-03, & kesepakatan *Hybrid Pricing Floor* bersama D1 & Said. | **Said:** Membangun backend, database, & logika bisnis Demo PRD (Hari 20–31), lalu mendampingi integrasi dengan GUI D3 (Hari 30–33).<br>**D1:** Memanaskan 5–10 prospek *qualified* dari Apify untuk jadwal *demo call* di Minggu 6. | **Demo Fungsional Terintegrasi (Backend Said + GUI D3)** lolos *Golden Path QA* + **SOW & Pricing Floor Pilot #1** siap pakai. |
| **Minggu 6 (Hari 34–40)** | **Produksi Video Demo & Push Pilot Client #1 (Tahap 3c):**<br>- Hari 34–37: Susun storyboard sudut pandang pengguna (Owner & Front-Desk), rekam & sunting **Video Demo 3–5 menit** (fokus hasil bisnis, bukan klik teknis) + 1 versi klip pendek 60–90 detik untuk outreach D1.<br>- Hari 38–40: Dampingi D1 dalam sesi live demo/discovery prospek terhangat, siapkan *Pre-Sale Discovery 1-Pager* & draf SOW untuk kandidat **Pilot Client #1**, serta kalibrasi **jam kerja part-time aktual** & jendela SLA support pasca-Hari ke-40 bersama D1 & Said. | **D1:** Menggunakan Video Demo & Live Demo untuk negosiasi & closing Pilot Client #1.<br>**Said:** Memperbaiki minor bug demo & **memastikan komponen backend demo dibersihkan menjadi *starter template* produksi Pilot #1** (sangat krusial sebelum masuk mode part-time!). | **Video Demo Sudut Pandang Pengguna** aktif di tangan D1 + **≥ 3–5 Validated Discovery Insights** + **Kandidat SOW & SLA Part-Time Pilot #1** siap eksekusi. |

---

### 19.2 Tahap 2: Ketika Mendapatkan & Menangani Klien Pertama (*Pilot Client #1 — Mode Part-Time*)
- **Prioritas Utama:** Membuktikan bahwa sistem bisa diimplementasikan secara rapi dalam **kapasitas part-time** (memanfaatkan *starter template* dari 40 hari full-time), diadopsi staf front-desk, menghasilkan dampak terukur dalam 30 hari, dan membuka data jam kerja & biaya aktual.
- **Target & Milestone:**
  1. Eksekusi penuh **8-Stage Delivery Pipeline** khusus untuk **1 *Wedge Package* terlebih dahulu** (durasi realistis **4–6 minggu kerja** di mode part-time; hindari menjual 4 package sekaligus di pilot pertama).
  2. Terapkan **SOW Part-Time + 3-Layer Scope Shield + Komunikasi Async-First** (1 slot weekly call terjadwal + SLA support realistis) sejak Hari 1.
  3. Tangkap **Baseline Metrics** di Fase 3 dan terbitkan **30-Day Revenue Impact Report** (dengan 3-Tier Attribution).
  4. Catat 100% jam kerja aktual D3 & Said FDE untuk menghitung **Real Unit Economics #1** dan susun SOP-04 & SOP-05 sambil bekerja (*document as you do*).
- **Exit Criteria Tahap 2:** Pilot #1 Go-Live stabil (14 hari hypercare tuntas), adopsi staf ≥ 75–80%, CSAT ≥ 4/5, klien melanjutkan *Monthly Retainer*, dan *Post-Mortem Productization Retro* telah menghasilkan daftar perbaikan v1.2.

### 19.3 Tahap 3: Ketika Mulai Menangani Beberapa Klien (*Multi-Client Awal: Klien #2–#5 — Mode Part-Time*)
- **Prioritas Utama:** Membuktikan *repeatability* (klien #2–#5 jauh lebih cepat daripada klien #1) dan mencegah tabrakan kapasitas part-time tim 3 orang.
- **Target & Milestone:**
  1. Terapkan **WIP Limit Part-Time ketat** (maks. **1–2 klien** implementasi aktif bersamaan, hanya **1 klien di Fase 5 Technical Build Said** pada satu waktu) dengan **Staggered Start** (jeda **2–3 minggu** antar-kickoff).
  2. Lindungi blok waktu **MTS Said (20% / ~3–4 jam/minggu)** untuk mengubah pola berulang (*Rule of Three*) dari Klien #1–#3 menjadi template/modul *config-driven* di Layer 2.
  3. Aktivasi penuh seluruh **12 KPI Domain 3** dan *Monthly Roadmap Sync*.
  4. Mulai identifikasi **Expansion/Upsell** pada Pilot #1–#2 (menambah package ke-2 di atas infrastruktur data yang sama — paling efisien untuk tim part-time karena tanpa onboarding dari nol!).
- **Exit Criteria Tahap 3:** Jam implementasi package yang sama turun ≥ 25–40% dibanding Pilot #1; *Product Standardization Rate* mencapai ≥ 70–80%; *Setup Margin* & *Retainer Margin* positif dan terukur; ≥ 1 klien melakukan ekspansi ke package berikutnya; **tercapai sinyal finansial untuk transisi kembali Full-Time atau merekrut FDE #1**.

### 19.4 Tahap 4: Ketika Produk & Proses Implementasi Mulai Tervalidasi (*Klien #6–#15*)
- **Prioritas Utama:** Mengunci efisiensi operasional, mengotomasi proses internal yang berulang, dan memvalidasi paket mana yang paling menguntungkan untuk di-scale.
- **Target & Milestone:**
  1. Lakukan **Package Portfolio Audit** menggunakan data profitabilitas aktual (Bagian 15.3) — pertajam *Wedge Package* unggulan, naikkan harga atau perketat scope pada package ber-margin rendah.
  2. Ubah *Config Sheet* & *Onboarding Asset Collection* menjadi alur semi-otomatis (mis. form onboarding terstruktur yang otomatis membuat folder & checklist klien).
  3. Standarisasi *Playbook* per subsektor Tier A/B yang paling menguntungkan di Malaysia (mis. *Aesthetic Clinic Revenue Playbook v2*, *Pilates Studio Revenue Playbook v2*).
  4. Siapkan *Job Description* & *Onboarding Playbook* berbasis SOP aktual untuk rekrutmen pertama.
- **Exit Criteria Tahap 4:** *On-Time Delivery Rate* ≥ 85%, *Retainer Churn* < 5–10%/kuartal, *Setup Margin* ≥ 60% & *Retainer Margin* ≥ 70% terverifikasi, dan utilisasi delivery tim mencapai >80% secara konsisten (sinyal aman untuk mulai hiring).

### 19.5 Tahap 5: Tahap Pertumbuhan, Scaling & Ekspansi Singapore (*Klien #15+*)
- **Prioritas Utama:** Memutus ketergantungan delivery dari kerja manual 3 founder (*Sub-Linear Scaling*) dan mereplikasi model sukses Malaysia ke **Singapore (Phase 2)**.
- **Target & Milestone:**
  1. **Pemisahan Peran Domain 2:** Memecah *dual-hat* Said menjadi peran terpisah (**FDE** untuk implementasi/integrasi klien & **MTS** untuk pengembangan produk inti/Layer 2), dengan Said naik menjadi *Lead Architect / Head of Tech*.
  2. **Delegasi Domain 3:** Merekrut *Implementation & Client Success Specialist* pertama yang menjalankan Fase 2, 6, 7, 8 delivery & review bulanan memakai SOP yang sudah tervalidasi, sehingga Anda (D3 Founder) fokus pada *Product Strategy, Packaging, Unit Economics, & Expansion Ops*.
  3. **Ekspansi Singapore:** Validasi ulang dokumen subsektor & spesifikasi lokal untuk Singapore (PDPA Singapore, *pricing* SGD, ekspektasi SLA lebih ketat, preferensi software klinik/studio lokal SG) sebelum D1 memperluas akuisisi.
- **Exit Criteria Tahap 5:** Penambahan 5 klien baru tidak lagi memerlukan penambahan 1–2 orang penuh; tim inti bisa mengelola ekspansi dua negara dengan margin konsisten.

### 19.6 Matriks Eksekusi 10-Dimensi — Bagian 19

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Mengeksekusi roadmap 5 fase secara disiplin dimulai dari rencana mingguan **40 hari full-time** tanpa melompati validasi maupun membangun sistem scaling terlalu dini. |
| **2. Mengapa diperlukan** | Menjaga fokus tim 3 orang agar energi di periode 40 hari menghasilkan aset produk & demo yang konkret sekaligus membuka jalan tercepat menuju *revenue* pertama. |
| **3. Bagaimana caranya** | Jadikan tabel 19.1 sebagai papan target mingguan (evaluasi setiap Jumat sore); hanya naik ke tahap berikutnya setelah *Exit Criteria* tahap saat ini terpenuhi. |
| **4. Kapan dilakukan** | Dimulai **Hari 1 (hari ini)** melalui Tahap 1 (Minggu 1–6) dan berlanjut secara organik mengikuti pertumbuhan klien. |
| **5. Kompetensi & SDA** | Eksekusi berorientasi milestone, komitmen penuh 3 founder selama 40 hari full-time, dan seluruh 4 template di `ops-templates/`. |
| **6. Output / Deliverables** | *Exit deliverables* berjenjang: Demo & Video + Validated Subsector Docs (Tahap 1) → Pilot #1 ROI Case Study (Tahap 2) → Repeatable Multi-Client Engine (Tahap 3) → Validated Margin & Playbooks (Tahap 4) → Delegated Team & SG Readiness (Tahap 5). |
| **7. Indikator keberhasilan** | Seluruh target Minggu 1–6 selesai tepat di Hari ke-40; transisi dari 0 → 1 → 5 → 15 klien berjalan tanpa lonjakan *rework* atau *burnout*. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3 (penjaga ritme eksekusi produk & ops). **Terlibat:** D1 & Said (eksekutor paralel & co-owner keputusan lintas fase). |
| **9. Risiko jika diabaikan** | Tanpa jadwal mingguan & *exit criteria*, 40 hari full-time mudah habis pada riset tanpa ujung atau penyempurnaan demo berlebihan sementara belum ada 1 pun prospek yang diuji. |
| **10. Kontribusi ke Growth & Profitabilitas** | Mengubah visi strategis jangka panjang menjadi daftar kerja harian/mingguan yang langsung mengonversi waktu 40 hari menjadi mesin pendapatan nyata. |

---

## 20. Product & Operational Scaling Strategy

### 20.1 Strategi *Sub-Linear Headcount Scaling* (Tumbuh Tanpa SDM Membengkak Linear)
- `[FAKTA]` Tujuan utama model bisnis Anda adalah memastikan pertumbuhan jumlah klien **tidak menyebabkan peningkatan kompleksitas operasional, biaya implementasi, dan kebutuhan SDM secara berlebihan**.
- `[REKOMENDASI]` Di agensi tradisional, rasio pertumbuhan bersifat linear (1 tim delivery hanya kuat menangani 3–4 klien; untuk 20 klien butuh 5x jumlah orang). Pada **Productized Revenue Infrastructure**, Anda memutus hubungan linear tersebut lewat **4 Pengungkit Skala**:
  1. **Config-Over-Code (Layer 2 MTS):** Mengubah setiap variasi klien yang sering muncul menjadi parameter konfigurasi (*toggle/form*), bukan proyek coding ulang.
  2. **Standardized Integration Connectors:** Membangun konektor reusable untuk 2–3 software booking/POS/klinik yang paling dominan di Malaysia (teridentifikasi dari riset subsektor & discovery) sehingga integrasi klien ke-5 hanya butuh *credentials + mapping*, bukan menulis konektor baru.
  3. **Self-Serve Client Enablement:** Perpustakaan video training modular per peran (Owner & Front-Desk) + *Cheat Sheet* standar sehingga *staff turnover* di klien tidak memicu permintaan training ulang berjam-jam kepada tim Anda.
  4. **Land-and-Expand pada Database Existing:** Menambah pendapatan per klien lewat Package ke-2/3/4 di atas Layer 2 yang sudah terpasang jauh lebih efisien daripada terus mengakuisisi klien baru yang butuh onboarding dari nol.

### 20.2 Tangga Kematangan Proses 4 Tahap (*When to Standardize, Automate, Productize, or Delegate*)

Gunakan tabel keputusan ini agar Anda tahu **kapan tepat** meningkatkan kematangan suatu proses (dan tidak mengotomasi proses yang bahkan belum standar!):

| Tahap Kematangan | Pemicu (*Trigger*) | Tindakan Konkret | Contoh di Bisnis Anda |
|---|---|---|---|
| **1. Standardize** *(Tulis Checklist / Template)* | Proses sudah dilakukan **≥ 2 kali** dan terbukti diperlukan. | Tulis *1-Page MV-SOP* + template baku agar hasilnya konsisten. | *Discovery Kit*, *SOW Template*, *8-Stage Delivery Checklist*, *UAT Script*. |
| **2. Automate Ops** *(Otomasi Internal Ringan)* | Proses standar berjalan **≥ 5 kali** dan memakan waktu admin berulang tanpa butuh penilaian manusia. | Sambungkan alur otomatis ringan (form → buat folder klien → buat checklist → kirim welcome email/WA). | *Client Onboarding Asset Reminder*, laporan bulanan *Snapshot* otomatis dari dashboard ke PDF/email. |
| **3. Productize into Core (MTS)** | Kebutuhan/integrasi klien muncul **≥ 3 kali** (*Rule of Three*) dan menyita >20% jam FDE. | Abstraksi ke Layer 2 (MTS) sebagai fitur *config-driven* agar biaya marginal klien berikutnya mendekati nol. | Modul *Package Redemption Ledger*, *Meta WA Opt-in & Reminder Engine*, konektor POS/booking dominan di Malaysia. |
| **4. Delegate / Hire** *(Rekrut Peran Khusus)* | Proses sudah terstandarisasi (*SOP Adoption ≥ 85%*), unit economics positif (*Retainer/Setup Margin* menutup gaji), DAN utilisasi founder >80% selama ≥ 2 bulan. | Rekrut personel khusus dengan SOP & *shadowing* 2 minggu — **JANGAN pernah mendelegasikan proses yang masih kacau**. | Memecah *dual-hat* Said (FDE & MTS) serta merekrut *Implementation/CS Specialist* di bawah D3. |

### 20.3 Urutan Rekrutmen Pertama yang Paling Aman bagi Arus Kas & Margin
Ketika *Unit Economics* sudah terbukti positif di Stage 3–4, urutan perekrutan yang paling efektif untuk menjaga profitabilitas adalah:
1. **Hire #1 (Domain 2 — Junior/Mid Forward Deployed Engineer [FDE]):** Membebaskan Said dari pekerjaan konfigurasi & integrasi klien harian agar Said 100% memimpin arsitektur & pengembangan produk reusable (**MTS Lead**). Efek langsung: kapasitas delivery naik 2–3x sambil mempercepat standardisasi produk.
2. **Hire #2 (Domain 3 — Delivery Coordinator / Client Success Specialist):** Mengambil alih onboarding rutin, pengumpulan aset klien, training staf front-desk, support retainer harian P2/P3, dan kompilasi laporan bulanan menggunakan SOP Anda. Efek langsung: Anda (D3) naik level fokus penuh pada *Product Management, Packaging, Unit Economics, & Expansion Strategy*.
3. **Hire #3 (Domain 2 — Dedicated MTS Engineer atau Domain 1 — SDR/AE):** Ditentukan oleh *bottleneck* terbesar saat itu — jika *backlog* produk inti menumpuk → rekrut MTS; jika kapasitas delivery longgar namun pipeline kurang → rekrut tim komersial D1.

### 20.4 Kesiapan Operasional Ekspansi: Malaysia (Phase 1) → Singapore (Phase 2)
Jangan langsung memindahkan operasional ke Singapore sebelum *repeatable engine* Malaysia stabil (Stage 4). Ketika siap masuk Singapore, Domain 3 memimpin **4 penyesuaian pra-ekspansi**:
1. **Validasi Proses & Software Lokal SG:** Jalankan kembali *Gelombang 1 Riset Subsektor* khusus Singapore (software klinik/salon, preferensi channel WhatsApp vs SMS/web booking, standar layanan premium).
2. **Kepatuhan Regulasi SG:** Audit kewajiban **PDPA Singapore** (termasuk aturan *Do Not Call Registry* & *consent withdrawal*) serta aturan klinik medis estetika lokal bersama Said sebelum onboarding klien SG pertama.
3. **Recalibration Pricing & SLA:** Sesuaikan struktur *Hybrid Pricing* dalam **SGD** (dengan ekspektasi SLA support & standar kualitas UX/UI yang umumnya lebih ketat di pasar Singapore).
4. **Remote-First Delivery:** Pastikan 100% proses *Discovery, UAT, Training, & Hypercare* sudah teruji dapat berjalan secara *remote* dari Malaysia tanpa keharusan kunjungan fisik, sehingga biaya perjalanan tidak menggerus margin.

### 20.5 Matriks Eksekusi 10-Dimensi — Bagian 20

| Dimensi | Eksekusi Operasional |
|---|---|
| **1. Apa yang dilakukan** | Menjalankan tangga kematangan 4 tahap (*Standardize → Automate Ops → Productize into Core → Delegate/Hire*), urutan hiring berbasis margin, dan checklist kesiapan ekspansi Malaysia → Singapore. |
| **2. Mengapa diperlukan** | Menjamin pertumbuhan dari 5 → 15 → 50+ klien meningkatkan margin perusahaan dan kualitas layanan, bukan justru memecah fokus founder atau menumpuk biaya gaji linear. |
| **3. Bagaimana caranya** | Evaluasi setiap kuartal proses mana yang sudah melewati *trigger* (*≥2x Standardize, ≥5x Automate, ≥3x Productize, >80% utilisasi + margin positif = Hire*); jangan lompati urutan. |
| **4. Kapan dilakukan** | Pondasi (Standardize) sejak **Stage 1–2**; Automate Ops & Productize intensif di **Stage 2–3**; Hiring & Ekspansi Singapore di **Stage 4**. |
| **5. Kompetensi & SDA** | Organizational design ringan, analisis kapasitas & finansial, dokumentasi SOP siap delegasi, kas/laba ditahan dari *Setup + Retainer* Malaysia. |
| **6. Output / Deliverables** | *Process Maturity Audit* kuartalan, *Hiring Trigger & JD Pack* (FDE #1 & Delivery/CS #1), serta *Singapore Operational Readiness Checklist*. |
| **7. Indikator keberhasilan** | Rasio klien aktif per personel delivery meningkat seiring waktu (*sub-linear scaling*); *Product Standardization Rate* ≥ 80%; margin perusahaan tetap stabil/naik setelah hiring pertama; ekspansi SG berjalan *remote-first*. |
| **8. Owner & Pihak Terlibat** | **Owner:** D3 (arsitek skalabilitas operasional & produk). **Terlibat:** Said (skalabilitas teknis, pemisahan FDE/MTS); D1 (sinkronisasi pertumbuhan demand Malaysia & masuk pasar Singapore). |
| **9. Risiko jika diabaikan** | Merekrut terlalu cepat sebelum proses standar → biaya gaji membengkak & hasil kerja karyawan baru berantakan; atau terlambat memisahkan FDE/MTS → Said *burnout* dan kualitas produk terhenti. |
| **10. Kontribusi ke Growth & Profitabilitas** | Mengubah bisnis dari "tim 3 founder yang menjual waktu" menjadi **mesin infrastruktur pendapatan B2B yang bernilai tinggi, profitable, dan benar-benar scalable** melintasi Malaysia dan Singapore. |

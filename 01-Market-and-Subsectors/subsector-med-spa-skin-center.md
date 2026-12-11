# Riset Proses Bisnis Subsektor (Tier A #2): Med Spas & Premium Skin Treatment Centers — Malaysia

**Dokumen:** `subsector-med-spa-skin-center.md`  
**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [`product-business-ops-plan.md`](../00-Strategy-and-Governance/product-business-ops-plan.md) (Bagian 3, 4.3, & 6) | [`ICP.md`](../00-Strategy-and-Governance/ICP.md) | [`product-packaging-v1.md`](../02-Product-Specs-and-PRD/product-packaging-v1.md) | [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`, `DEC-005`, `DEC-006`)

> **Batas Definisi Subsektor (Disepakati Founder):**  
> Dokumen ini berfokus khusus pada **Med Spas & Premium Skin Treatment Centers (Non-Doctor / Aesthetician-Led)** — pusat perawatan kulit profesional yang **bukan** klinik medis berlisensi PHFSA (tidak dipimpin dokter LCP untuk tindakan medis invasif), melainkan menawarkan *skin analysis*, *advanced non-invasive facials* (hydro-dermabrasion, LED therapy, ultrasonic cleansing, extraction, barrier repair, needle-free skin infusion), paket perawatan berkala, dan *skincare retail*. Klinik estetika berdokter LCP dibahas terpisah pada [`subsector-aesthetic-clinic.md`](./subsector-aesthetic-clinic.md).

---

## A.1 Metadata, Status Epistemik & Sampel Observasi Publik Malaysia

- **Nama Subsektor:** Med Spas & Premium Skin Treatment Centers (Non-Doctor / Aesthetician-Led SMBs)
- **Tier ICP (`ICP.md` §5.3):** **Tier A (High-Priority Hypothesis)**
- **Arketipe Operasi Dominan:** **Hibrida Arketipe 1 & 3 — *First-Trial → Multi-Session Package / Transparent Ala-Carte Recurring Facial***
- **Pasar & Koridor Sampel Awal:** Malaysia — **Klang Valley (KL & Selangor)**, **Penang (George Town / Pulau Tikus / Tanjung Tokong)**, dan **Johor Bahru (Mount Austin / Bukit Indah / Sutera Utama)**
- **Status Dokumen:** `[x] Hipotesis Awal v1 (Riset Web Publik + Audit 8 Operator MY)` → `[ ] Tervalidasi Lapangan v2 (≥ 5 Discovery Calls Prospek Apify)`
- **Tanggal Dibuat:** `2026-12-11` | **Disusun oleh:** Domain 3

### Sampel 8 Operator Nyata Malaysia yang Diaudit (Publik) `[Observasi Lapangan]`
*Mencakup operator independen SMB (Primary ICP) serta beberapa operator multi-outlet non-korporasi raksasa sebagai pembanding model bisnis ("Package-Led" vs "No-Hard-Sell Ala-Carte"). Rantai nasional/korporat besar seperti AsterSpring & HerbaLine dicatat hanya sebagai konteks kompetitif di luar Primary ICP.*

| Koridor | Nama Operator | Lokasi & Skala | Model Komersial Terobservasi | Kanal Inquiry / Booking Publik | Catatan Relevansi ICP |
|---|---|---|---|---|---|
| **Klang Valley & JB** | **Prestige Medispa** | Multi-outlet di Selangor & Johor | *Data-driven skin analysis* → intro *Prestige Feluxe Transformation* (~RM188) → program perawatan bertahap | Website dengan tombol **WhatsApp booking** langsung untuk kunci slot trial | Model khas Med Spa modern berbasis konsultasi analisis kulit sebelum paket. |
| **Klang Valley & JB** | **Face Bar** *(Japan-Style Skincare Bar)* | PJ Damansara Uptown, Publika, Subang USJ, Mount Austin JB, dll. (~7+ cabang — *benchmark model*) | Eksplisit **"No Pressure, No Packages, No Pain"** — *ala-carte* transparan (~RM199–RM399) | WhatsApp (`+60 13-935 6875`) + form online | Penting dipelajari: membuktikan tren kuat pasar MY yang lelah dengan *hard-sell* paket tradisional → bergantung penuh pada **repeat visit & retention (Package 04)**! |
| **Klang Valley** | **Murad Professional Facials** | Bangsar (Jalan Telawi), 1 Utama PJ, Sunway Pyramid, Empire Subang | Clinical-grade facials berbasis merek skincare; *First Trial* mulai ~RM188 + retail produk | WhatsApp cabang & portal booking online | Contoh kuat sinergi *treatment + skincare retail replenishment*. |
| **Penang** | **Herface Skin & Beauty Lounge** | Jalan Phuah Hin Leong, George Town (independen) | One-stop beauty & medi-aesthetic facial (jerawat, kulit sensitif, custom skin solution) | Landline (`+60 4-226 1113`), Facebook Messenger, & link WhatsApp | *Textbook Primary ICP* independen Penang; saluran inquiry masih tersebar di FB/WA/telepon. |
| **Penang** | **Soul Beauty** | Jalan Kelawai, Pulau Tikus / George Town (independen) | Butik spesialis kulit fokus *skin barrier*, hidrasi, & *deep cleansing* privat | Berbasis appointment via media sosial / WhatsApp | Contoh operator independen privat yang mengandalkan booking terstruktur tanpa *walk-in* acak. |
| **Penang** | **XY Spa & Wellness** | Jalan Birch, George Town (independen) | Butik spa modern dengan *specialized facials* & *head spa* | Listed di **ClassPass** + kanal booking langsung | Menunjukkan sebagian butik spa premium mulai memakai aggregator (ClassPass) untuk akuisisi pelanggan baru. |
| **Johor Bahru** | **Kimino Beauty** | Jalan Austin Heights, Mount Austin JB (independen) | Hydro-facial, *low-temp deep cleansing*, express (RM19–RM68) hingga *intensive repair* (RM128–RM208+) | WhatsApp lokal & sosial media (Lemon8/IG); banyak pelanggan lokal + *weekend* dari Singapura | Permintaan puncak akhir pekan sangat tinggi → rawan *double-booking* & *no-show* tanpa deposit! |
| **Johor Bahru** | **Vlove Face N Body** | Taman Mount Austin JB (independen) | Perawatan wajah & *skin repair* berpaket/ala-carte | WhatsApp & sosial media lokal | Mewakili klaster padat skin studio independen di Mount Austin JB. |

### Slot Integrasi Sampel Prospek Apify (Diisi Bersama Domain 1)
| Kode | Nama Med Spa / Skin Center (Apify D1) | Kota | Link IG/TikTok & Alur Klik Bio | Software POS/Booking Terlihat | Sinyal Review Bintang 1–3 (`Hard-sell / Waiting / WA`) | Prioritas Discovery |
|---|---|---|---|---|---|---|
| `APF-MS-01` | `[Isi dari Apify D1]` | `[...]` | `[...]` | `[...]` | `[...]` | `[High/Med]` |
| `APF-MS-02` | `[Isi dari Apify D1]` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |

---

## A.2 Profil Bisnis, Daftar Layanan Utama & Struktur Resource

*Berbeda dari Klinik Estetika Medis (yang bergantung pada Dokter LCP & mesin laser medis), bottleneck kapasitas Med Spa berada pada **ketersediaan Terapis senior/spesialis + Ruang Facial (Bed/Cabin) + Mesin Facial Non-Invasif**.*

| Kategori Layanan | Contoh Layanan Spesifik | Estimasi Durasi | Rentang Harga Indikatif Publik (MYR) | Model Pembelian Dominan | Matriks Resource Kunci (untuk 02 Booking) | Status Sumber |
|---|---|---|---|---|---|---|
| **1. First-Trial & Skin Analysis** | *Computerized Skin Diagnosis + Signature Trial Facial* | 60–90 menit | RM88 – RM380 *(umum ~RM150–RM250)* | *Entry Hook* 1x (sering disertai *consultation pitch* pasca-facial) | Senior Consultant/Therapist + Alat Skin Analyzer + Ruang Facial | `[Observasi Lapangan]` |
| **2. Express & Glow Facials** | *Deep Pore Cleansing, Ultrasonic Extraction, Hydration, LED Light Therapy* | 45–60 menit | RM68 – RM229 / sesi | *Ala-carte* berulang atau *Intro Add-on* | Terapis + Bed/Ruang Facial + Alat LED/Ultrasonic | `[Observasi Lapangan]` |
| **3. Signature Advanced Non-Invasive Facials** | *Hydro-Dermabrasion / HydraFacial, Oxygenation, Needle-Free Meso Infusion, Peptide Resurfacing, Mild Peels* | 60–90 menit | RM200 – RM600+ / sesi | **Paket Multi-Sesi (mis. 5, 10+2 sesi, atau *Mix-and-Match Credits*)** ATAU *No-Package Ala-Carte* | Terapis Senior + Ruang Privat + Mesin Hydro/Infusion *(unit terbatas)* | `[Observasi Lapangan]` |
| **4. Specialized Body / Head Spa & Relaxation Add-on** | *Head Spa, Lymphatic Drainage, Eye/Neck Add-on, Shoulder Massage* | 30–60 menit | RM80 – RM300+ | *Cross-sell Add-on* di ruang treatment / *Bundle* | Terapis + Ruang Khusus *(mis. Bed Head Spa)* | `[Observasi Lapangan]` |
| **5. Skincare Home-Care Retail** | *Cleanser, serum, moisturizer, sunblock (merek profesional seperti Dermalogica/Murad/house brand)* | 5–10 menit (checkout) | RM80 – RM500+ / item | *Cross-sell* saat checkout & *Replenishment Repeat* (6–10 minggu) | Front-Desk / Terapis *(sering terikat komisi penjualan produk!)* | `[Observasi Lapangan]` + `[Hipotesis]` |

---

## A.3 Alur Operasional & Customer Journey End-to-End

```mermaid
flowchart LR
    M1["1. Acquisition: IG, TikTok, Lemon8, Meta Ads, Fave/ClassPass -> WhatsApp/DM"] --> M2["2. Trial Triage & Booking: Keluhan kulit, pilih cabang/waktu, konfirmasi slot & deposit"]
    M2 --> M3["3. On-Site Experience: Check-in, Skin Analysis, Facial 60-90m, Post-Facial Skin Review"]
    M3 --> M4["4. Conversion & Checkout: Beli Paket Mix-and-Match / Ala-Carte / Retail + Potong Saldo + Komisi Staf"]
    M4 --> M5["5. Lifecycle & Retention: Anti-Hardsell Follow-up, Review, Rebooking 3-4 minggu, Reaktivasi Paket Macet"]
```

| Tahap Journey | Aktor Internal Terlibat | Channel / Titik Sentuh Pelanggan | Aktivitas Operasional Umum (`AS-IS` Observasi & Hipotesis) | Titik Rawan Manual / Friksi |
|---|---|---|---|---|
| **1. Acquisition & Inquiry** | Front-Desk / Admin / Owner *(di studio kecil, terapis merangkap balas WA di sela jam kerja!)* | Instagram Ads/DM, TikTok, Lemon8, Google Maps, WhatsApp Business, portal promo (Fave / ClassPass) `[Observasi Lapangan]` | Prospek tertarik promo *First-Trial Facial* (RM88–RM250) lalu klik ke WhatsApp menanyakan kecocokan untuk kulit jerawat/sensitif, harga, dan syarat (banyak prospek Malaysia kini eksplisit bertanya di chat: *"ada hard-sell tidak?"*) `[Observasi Lapangan]`. | Respons chat lambat saat terapis sedang di ruang facial; tidak ada triase terstruktur antara prospek *promo-hunter* vs prospek bernilai tinggi; inquiry IG DM & WA terpisah `[Hipotesis]`. |
| **2. Trial Booking & Pre-Visit** | Front-Desk / Owner | WhatsApp, Fresha/link online, atau telepon | Menjadwalkan **Terapis + Ruang Facial + Mesin** (khususnya akhir pekan sangat padat di KL & JB), meminta deposit opsional, dan mengirim pengingat H-1 `[Observasi Lapangan]` + `[Hipotesis]`. | *No-show* sangat tinggi pada promo *first-trial* murah bila tanpa deposit & reminder interaktif; reschedule akhir pekan memicu slot kosong bernilai tinggi `[Hipotesis]`. |
| **3. Check-in, Skin Analysis & Service** | Front-Desk + Aesthetician/Terapis + Beauty Consultant | On-site, form kondisi kulit/alergi, ruang analisis & ruang facial | Pelanggan datang → isi form kondisi kulit/alergi/PDPA → *skin analysis* → treatment 60–90 menit → sesi evaluasi pasca-facial *(titik paling rawan friksi di Malaysia bila berubah menjadi hard-sell paksaan!)* `[Observasi Lapangan]`. | Form kulit masih kertas; terapis berganti-ganti di kunjungan berikutnya tanpa melihat riwayat preferensi/sensitivitas kulit sebelumnya secara cepat; antrean kamar/mesin saat *peak hours* `[Hipotesis]`. |
| **4. Checkout, Package Redemption & Commission** | Kasir / Front-Desk + Terapis | POS khusus salon/spa (*Aoikumo, MyBMS Pro, LABÉAU, TunaiPro*) atau Excel/buku manual | Pelanggan membayar *ala-carte*, membeli **paket multi-sesi** (sering *mix-and-match*, mis. "Beli 10 Gratis 2", atau *shareable* antar-cabang/keluarga), membeli skincare retail, atau memotong saldo paket lama. POS sekaligus menghitung **komisi terapis (*service commission + package sales commission + retail commission*)** `[Observasi Lapangan]`. | **Sengketa saldo paket & masa berlaku** bila tidak dicatat rapi; pencatatan *mix-and-match* rumit; *split commission* terapis memicu kesalahan hitung gaji bila masih manual `[Observasi Lapangan]` + `[Hipotesis]`. |
| **5. Post-Service Follow-up & Retention** | Front-Desk / Consultant / Owner | WhatsApp, Google Reviews | Mengirim *post-facial skin check* (H+2/H+3), permintaan ulasan Google, pengingat siklus facial berikutnya (**setiap 3–4 minggu**), pengingat *replenishment* skincare (6–8 minggu), dan reaktivasi pelanggan yang berhenti di tengah paket atau pasif >60 hari `[Hipotesis]`. | Pelanggan *first-trial* yang belum langsung beli paket di ruangan tidak pernah di-follow-up secara halus dan edukatif lewat WA → *conversion* hilang! Pemegang paket yang macet di sesi ke-4 dari 10 tidak diingatkan → risiko **tuntutan pembatalan/refund** atau *churn* saat paket habis `[Hipotesis]`. |

---

## A.4 Revenue Model, Cash-Flow & Transaction Integrity Mechanics

- **Dua Sub-Model Komersial Nyata di Malaysia `[Observasi Lapangan]`:**
  1. **Model A — *Trial-to-Prepaid Package* (Mayoritas Tradisional & Med Spa):** Promo *first-trial* (RM88–RM250) → konversi ke paket 5–12 sesi (*cash upfront* tinggi) + skincare retail.
  2. **Model B — *Transparent No-Package / Ala-Carte* (Tren Modern yang Tumbuh Cepat, mis. *Face Bar*):** Tanpa ikatan paket jangka panjang (RM199–RM399/sesi); profitabilitas 100% bergantung pada **tingginya *repeat visit rate* tiap 3–4 minggu** dan *retention automation* (Package 04)!
- **Integritas Keuangan & Eksposur Refund Hukum (*Section 17 CPA 1999*) (`DEC-001` & `DEC-006`):**
  - *Cash Collected:* Uang diterima penuh saat pembelian paket (mis. 10 sesi facial RM2.500).
  - *Refund Exposure Hukum Malaysia (BARU — Terverifikasi!):* Di bawah **Section 17 Consumer Protection Act 1999 (*Future Services Contracts*)**, klausul *"No Refund"* di resit salon **tidak sah secara hukum**; jika pelanggan membatalkan paket yang belum dipakai, bisnis hanya boleh memotong maksimal **5% nilai kontrak + harga produk yang sudah dibawa pulang + nilai proporsional sesi yang telah dipakai**, dan wajib mengembalikan sisanya (dapat digugat ke **TTPM** hanya dengan biaya RM5 hingga klaim RM50.000!).
  - *Service Redemption & Revenue Integrity:* Oleh karena itu, **pelacakan presisi `Package_Accounts` (04) + `Redemption_Transactions (-1)` (03)** memiliki nilai bisnis **ganda**: (a) memisahkan *Cash Collected* vs *Deferred Liability* vs *Earned Value*, dan (b) memberi bukti audit transaksi sah jika terjadi sengketa pembatalan paket serta mendorong penyelesaian sesi secara konsisten agar eksposur refund turun!
- **Siklus Repeat Visit Alami:**
  - *Facial Perawatan Rutin (Acne / Hydration / Glow):* Setiap **3–4 minggu** (mengikuti siklus regenerasi sel kulit ~28 hari) → **frekuensi repeat jauh lebih tinggi daripada Botox/Filler (4–12 bulan)**!
  - *Skincare Retail Replenishment:* Setiap **6–10 minggu**.

---

## A.5 Peta Software & Tools Existing di Malaysia (Catatan Teknis untuk Said D2)

*Seluruh platform di bawah telah diverifikasi aktif melayani pasar salon/facial/medispa Malaysia `[Referensi Vendor]`.*

| Kategori | Software / Platform Nyata di MY | Profil Pengguna & Kekuatan Inti | Celah *Revenue Operations* (Peluang Sistem Kita) | Status Integrasi / API (Catatan untuk Said D2) |
|---|---|---|---|---|
| **Aesthetic & Medispa SEA** | **Aoikumo** | Sangat kuat untuk med-spa/estetika multi-cabang di MY; unggul di ***mix-and-match packages***, digital membership, jadwal terapis/ruangan, **komisi staf**, & analitik (*kumoNexus AI*). | Harga relatif tinggi untuk SMB kecil; alur *omnichannel lead qualification* (IG/TikTok/Meta Ads → WA) & *consultative follow-up* masih menyisakan ruang optimasi. | Memiliki fitur WA/SMS bawaan; integrasi lanjutan menggunakan API/middleware `[Referensi Vendor]`. |
| **Local MY Beauty/Spa POS** | **TunaiPro**, **LABÉAU POS**, **MyBMS Pro** | Sangat populer di facial studio & salon SMB Malaysia: harga terjangkau, multi-bahasa (EN/BM/CN), **pelacakan paket & *auto-deduct***, **komisi terapis multi-tier**, pengingat WA, & **siap LHDN MyInvois**. | Fitur WA umumnya terbatas pada *notifikasi/reminder transaksional dasar* — **lemah di *structured sales pipeline* (01 Lead), *post-trial consultative conversion*, *segmented dormant reactivation*, dan *cross-channel revenue attribution***. | Sistem berbasis cloud lokal; ketersediaan dokumentasi Open API publik bervariasi — **wajib diaudit Said saat Pre-Sale Discovery**; siapkan pola *Overlay Mode* (01 Lead & 04 Lifecycle terhubung lewat export/webhook bila API tertutup) `[Referensi Vendor]`. |
| **Global Salon Marketplace** | **Fresha** | Populer di studio facial butik/independen modern; booking online & tombol booking IG/FB sangat rapi, reminder SMS/email otomatis. | **Bukan WhatsApp-first** (SMS/email kurang direspons di Malaysia); memungut komisi marketplace untuk pelanggan baru; logika *mix-and-match package* & *therapist commission* lokal lebih sederhana dibanding POS MY. | Ekosistem integrasi terbatas di marketplace tertutup → sangat cocok dilapis **01 Lead (WhatsApp Capture)** dan **04 Lifecycle (WhatsApp Rebooking/Retention)** di luar Fresha `[Referensi Vendor]`. |
| **Retail-Heavy Local POS** | **StoreHub** | Sangat dominan di F&B/Retail MY; kuat di inventori produk skincare, hardware kasir, & pembayaran QR. | Lemah pada manajemen *multi-session package cross-branch*, jadwal terapis/ruang kompleks, & *revenue lifecycle automation* berbasis WhatsApp. | Memiliki ekosistem cloud/API terbatas untuk retail; sering membutuhkan layer CRM & Booking/Lifecycle terpisah `[Referensi Vendor]`. |
| **Enterprise Global** | **Zenoti** | Hotel spa & jaringan med-spa mewah/enterprise; fitur AI concierge, membership, & multi-outlet lengkap. | Harga & kompleksitas *overkill* untuk independent SMB 1–3 outlet. | Menyediakan Native Webhooks (`Invoice > Closed`) & API enterprise `[Referensi Vendor]`. |
| **Messaging & Aggregator** | **WhatsApp Business**, **IG/TikTok**, **Fave**, **ClassPass** | WA kanal dominan #1; Fave/ClassPass dipakai sebagian studio untuk *trial traffic* murah. | Kebocoran margin besar jika pelanggan Fave/ClassPass tidak segera ditangkap ke database sendiri (`Contacts`) untuk konversi kunjungan ke-2 langsung! | Wajib **Official Meta WhatsApp Business Cloud API** (*24-hour window* + *pre-approved templates*) + *Pass-Through* biaya ke klien (`DEC-004`). |

> **Catatan Strategis Non-Rip-and-Replace (`DEC-001`) untuk Said & D1:**  
> POS lokal Malaysia (*TunaiPro, LABÉAU, MyBMS Pro, Aoikumo*) sangat **"lengket" (*sticky*)** di meja kasir karena mengatur **komisi terapis (*service + package + retail split*)** dan **LHDN e-Invoice**. **Jangan pernah** memaksa Med Spa mengganti POS kasir mereka; posisikan sistem kita sebagai **Revenue Operations Layer** di atas/samping POS tersebut (terutama `01 Lead`, `02 Booking Overlay`, dan `04 Customer Lifecycle`)!

---

## A.6 Hipotesis Kendala Operasional, *Revenue Leakage*, Pemetaan 4 Package & Matriks Regulasi (`GAP-06`)

### 1. Peta Masalah Operasional & Revenue Leakage
| ID | Masalah / Revenue Leakage | Status Bukti | Dampak Bisnis | Package Terkait | **Automation Boundary (Batas Manusia vs Sistem)** |
|---|---|---|---|---|---|
| `PAIN-MS-01` | **Slow WhatsApp Reply Saat Terapis Sedang Melayani:** Di studio independen, staf/owner tidak bisa membalas chat WA ketika sedang di ruang treatment → prospek *trial* dari IG/TikTok Ads lari ke kompetitor. | `[Observasi Lapangan]` + `[Hipotesis]` | *Conversion* & *Ad Spend Waste* | **01 Lead** | Sistem menangkap inquiry 24/7, menjawab FAQ & harga transparan ("No-Hard-Sell" bila berlaku), serta memfilter keluhan kulit. Penilaian kulit mendalam tetap oleh Aesthetician. |
| `PAIN-MS-02` | **Tingginya *No-Show* Promo *First-Trial* & Puncak Akhir Pekan:** Promo murah (RM88–RM188) memicu banyak *flaky leads* yang batal mendadak tanpa deposit (khususnya slot akhir pekan KL & JB). | `[Observasi Lapangan]` + `[Hipotesis]` | *Capacity* & *Therapist Utilization* | **02 Booking** | Sistem otomatis mengirim link deposit/konfirmasi 1-klik, reminder H-24/H-3, & mengisi slot batal dari *waitlist*. Kebijakan pengecualian deposit tetap di Owner. |
| `PAIN-MS-03` | **Drop-Off Pasca-Trial (Alternatif Elegan Pengganti *Hard-Sell*):** Banyak studio enggan melakukan *hard-sell* di ruangan demi menjaga reputasi, tetapi karena **tidak ada follow-up konsultatif otomatis H+1/H+3/H+7**, pelanggan *trial* tidak pernah kembali beli paket/sesi ke-2! | `[Observasi Lapangan — Tren Anti Hard-Sell MY]` + `[Hipotesis]` | *Conversion* & *LTV* | **01 Lead** + **04 Lifecycle** | Sistem menjalankan *non-pushy consultative follow-up* (cek kondisi kulit pasca-trial + edukasi ringan + tautan rebooking transparan) — membangun kepercayaan tanpa tekanan ruangan! |
| `PAIN-MS-04` | **Kebocoran Konversi Pelanggan Promo/Aggregator (Fave / ClassPass):** Pelanggan datang sekali pakai kupon/kredit aggregator lalu tidak pernah menjadi pelanggan langsung (*direct repeat*). | `[Observasi Lapangan]` + `[Hipotesis]` | *Margin* & *Retention* | **01 Lead** + **04 Lifecycle** | Saat check-in/intake, pelanggan tercatat ke `Contacts` (dengan *PDPA opt-in* sah) lalu masuk alur konversi *direct rebooking* 3 minggu kemudian. |
| `PAIN-MS-05` | **Kompleksitas Saldo *Mix-and-Match Package* & Risiko Refund CPA 1999:** Pencatatan saldo tidak transparan memicu perselisihan dengan pelanggan atau membiarkan paket mengendap tanpa *redemption* (eksposur gugatan TTPM). | `[Observasi Lapangan — CPA 1999]` + `[Hipotesis]` | *Revenue Integrity* & *Legal Risk* | **03 Service Ops** + **04 Lifecycle** | Sistem mencatat pemotongan saldo transparan + mengirim *instant WhatsApp receipt* sisa sesi setiap selesai kunjungan (membangun kepercayaan & bukti audit legal). **Komisi terapis & pajak tetap di POS existing.** |
| `PAIN-MS-06` | **Hilangnya Siklus Repeat 28 Hari & *Skincare Replenishment*:** Pelanggan *ala-carte* (Model B) maupun pemegang paket yang berhenti di tengah jalan lupa melakukan booking ulang setiap 3–4 minggu; produk skincare habis di minggu ke-6–8 tidak diingatkan untuk *restock*. | `[Hipotesis — Verifikasi di Discovery]` | *Repeat Revenue* & *LTV* | **04 Lifecycle** | Sistem otomatis mengirim pengingat siklus 3–4 minggu, *mid-package check-in* bila pasif >45 hari, dan *retail replenishment reminder* — wajib mematuhi `marketing_opt_in = TRUE`. |

### 2. Matriks Regulasi & Kepatuhan Malaysia Spesifik Med Spa (`GAP-06`) `[Referensi Regulasi]`

| Regulasi Malaysia | Inti Ketentuan Terverifikasi | Implikasi Keras ke Desain Produk & SOW Kita |
|---|---|---|
| **PHFSA 1998 (Act 586, Section 5) — Garis Merah Non-Medis** | Beauty salon & medispa **bukan fasilitas medis berlisensi**. Beautician **dilarang keras** melakukan injeksi (Botox/filler/thread lift), bedah, **HIFU**, laser medis, atau *deep medical peel* (MOH aktif menuntut pelanggar secara pidana/denda berat). | **Qualification & Compliance Filter (`BR-MedSpa-01`):** Saat kualifikasi prospek (D1/D3), hindari operator ilegal yang menjalankan injeksi/laser medis tanpa dokter LCP; seluruh template pesan/chatbot di Med Spa dilarang menggunakan klaim pengobatan medis/diagnosis klinis. |
| **Consumer Protection Act 1999 — Section 17 (*Future Services Contracts*) & TTPM** | Paket prabayar multi-sesi adalah *Future Services Contract*. Klausul "No Refund" umumnya tidak sah; pembatalan hanya boleh dipotong maks. **5% harga kontrak + produk terpakai + nilai proporsional sesi yang sudah digunakan**. Sengketa dapat dibawa ke **TTPM** (biaya RM5, batas klaim RM50.000, putusan mengikat pidana 14 hari). | **`BR-CPA-01` (Package 03 & 04):** Setiap `Redemption_Transactions (-1)` wajib mencatat timestamp, jenis treatment, & konfirmasi transparan ke pelanggan (mis. ringkasan sisa saldo via WA setelah checkout) untuk menjaga transparansi saldo & meminimalkan eksposur sengketa TTPM. **Jangan pernah mengonfigurasi pesan agresif/memaksa pembelian paket.** |
| **PDPA Malaysia (Act 709 + Amendment Act 2024 — Efektif 2025)** | Berlaku penuh pada bisnis layanan pelanggan di Malaysia: kewajiban langsung keamanan data bagi **Data Processor** (termasuk kita sebagai vendor, denda hingga RM1 juta/3 thn), notifikasi *data breach* 72 jam, dan wajib ***unbundled marketing opt-in*** terpisah dari form intake perawatan + opsi *opt-out* mudah. | **`BR-PDPA-01/02`:** Form intake digital wajib memisahkan kotak centang *treatment/allergy consent* dari *marketing/promo WhatsApp opt-in*. Foto kondisi kulit (jika diambil untuk analisis) tetap dikelola di perangkat/sistem internal studio dengan persetujuan tertulis, bukan disebar otomatis. |
| **SST 8% & Pengecualian MOF + LHDN MyInvois** | MOF Malaysia **mengecualikan layanan kecantikan standar (*hairdressers, basic facials, manicure, pedicure*)** dari perluasan SST 8% (2025), sedangkan operasional *wellness centre* tertentu mengikuti ambang registrasi **RM500.000/tahun**. LHDN e-Invoice memberi pengecualian penuh bagi SMB independen beromzet < RM3 juta/tahun (relaksasi Phase 4 RM3M–RM5M hingga 31 Des 2027). | **`BR-Tax-01`:** Sistem kita tidak menghitung/memotong pajak SST atau menerbitkan LHDN e-Invoice resmi — tetap terintegrasi atau berjalan berdampingan dengan POS lokal existing klien (*TunaiPro / LABÉAU / MyBMS Pro / Aoikumo / StoreHub*). |

---

## A.7 Daftar Pertanyaan Validasi (*Hypothesis-to-Discovery Bridge*)

*Serahkan ke **Domain 1** dan pakai bersama **D3** pada Pre-Sale Discovery Call prospek Med Spa / Skin Center dari Apify:*

1. **Validasi Model Komersial & Konversi Trial (01 Lead):**
   - *"Apakah sebagian besar pendapatan studio Anda saat ini berasal dari paket multi-sesi atau ala-carte tanpa paket? Dari 100 orang yang chat di WhatsApp/IG menanyakan promo first-trial, kira-kira berapa yang benar-benar datang, dan berapa yang lanjut mengambil paket atau kunjungan ke-2?"*
2. **Validasi Respon WA & Pengalaman Anti-Hard-Sell (01 Lead → 04 Lifecycle):**
   - *"Siapa yang membalas chat WhatsApp dan IG DM ketika terapis sedang di dalam ruangan? Dan jika pelanggan first-trial pulang tanpa langsung membeli paket hari itu, bagaimana cara tim mem-follow-up mereka secara sopan tanpa terkesan hard-sell?"*
3. **Validasi Booking, Deposit & Peak Weekend (02 Booking):**
   - *"Seberapa sering terjadi pembatalan mendadak atau no-show pada promo first-trial atau slot akhir pekan? Apakah Anda sudah meminta deposit booking, dan bagaimana cara mengisi slot yang tiba-tiba kosong?"*
4. **Validasi POS Existing, Paket Mix-and-Match & Komisi (03 Service Ops — Non-Rip-and-Replace):**
   - *"Software POS/booking apa yang Anda pakai saat ini (mis. Aoikumo, TunaiPro, LABÉAU, MyBMS Pro, Fresha, StoreHub, atau masih Excel)? Bagian apa yang paling penting bagi Anda di sana—misalnya hitung komisi terapis & potong paket—dan proses manual apa yang masih bikin pusing di luar software tersebut?"*
5. **Validasi Retention 28 Hari, Paket Macet & Skincare Retail (04 Lifecycle):**
   - *"Apakah Anda tahu hari ini ada berapa pelanggan yang masih punya sisa paket tapi sudah >45–60 hari tidak datang, atau pelanggan ala-carte yang sudah melewati siklus facial 3–4 minggu? Bagaimana cara tim mengingatkan mereka untuk rebooking atau restock skincare?"*
6. **Validasi Prioritas & WTP (D1 + D3):**
   - *"Jika dalam 30 hari ke depan Anda bisa menaikkan salah satu angka saja—kecepatan respon & konversi trial ke booking, penurunan no-show akhir pekan, atau menghidupkan kembali pelanggan lama agar rutin facial tiap bulan—mana yang paling cepat menambah omzet studio Anda?"*

---

## A.8 Log Validasi Lapangan (Diisi Setelah Tiap Discovery Call Nyata)

*Target naik status ke `Tervalidasi Lapangan v2`: minimal **5 discovery call** nyata pada subsektor Med Spas & Premium Skin Treatment Centers Malaysia.*

| Tanggal | Kode Prospek (Apify) | Model (`Package / Ala-Carte`) & POS Existing | Hipotesis Terkonfirmasi (`PAIN-MS-xx`) | Hipotesis Berbeda / Salah | Sinyal Wedge Package & WTP |
|---|---|---|---|---|---|
| `[YYYY-MM-DD]` | `[APF-MS-01]` | `[...]` | `[...]` | `[...]` | `[...]` |

---

## A.9 Implikasi Langsung ke Tahap 2 (4 Package Specs, 4 Seams `DEC-006`, & Catatan Said D2)

### 1. Rekomendasi *Wedge Package* Paling Tepat untuk Subsektor Med Spa `[REKOMENDASI]`
- **Untuk Med Spa Berbasis *Ala-Carte / No-Hard-Sell* (Model B) atau Studio Mapan dengan Database Pelanggan Lama:** **`04 Customer Lifecycle`** (siklus rebooking 28 hari + *post-trial consultative follow-up* + reaktivasi pelanggan pasif >45–60 hari + *skincare replenishment*) adalah *wedge* tercepat karena langsung mengonversi siklus bulanan alami menjadi *recurring revenue* tanpa mengganggu POS/komisi terapis!
- **Untuk Med Spa yang Aktif Beriklan Meta/TikTok Promo *First-Trial*:** **`01 Lead Management` (+ ringan Deposit/Reminder `02 Booking`)** adalah *wedge* terkuat untuk menutup kebocoran respon WA lambat & *no-show* promo murah.
- **Peringatan untuk `03 Service Operations`:** Karena POS lokal Malaysia (*TunaiPro, LABÉAU, MyBMS Pro, Aoikumo*) sudah menangani kasir + komisi terapis + LHDN e-Invoice, **hindari menawarkan `03 Service Ops` sebagai pengganti POS**. Tawarkan hanya sebagai *integration/overlay* pencatatan intake, status antrean, & transparansi resit WA sisa paket (`BR-CPA-01`).

### 2. Pemetaan 4 *Cross-Package Seams* (`DEC-006`) Spesifik Med Spa
- **Check-in Seam:** `appointment.checked_in` (02) menandai kedatangan pelanggan (sangat penting memisahkan *Trial Show* vs *No-Show*) dan memicu `Service_Visit` (03) termasuk catatan preferensi/sensitivitas kulit agar terapis langsung siap tanpa menanya ulang.
- **Identity Seam:** 1 tabel `Contacts` (`contact_id` + WA `+60`) menyatukan pelanggan yang masuk lewat IG Ads, Fave, ClassPass, atau walk-in agar riwayat *trial → repeat* tidak terpecah.
- **Package Entitlement Seam:** `Package_Accounts` (04) perlu mendukung variasi **sesi tunggal maupun *mix-and-match / credit value*** (parameter konfigurasi!), sementara `Redemption_Transactions (-1)` (03) memicu pengiriman otomatis **ringkasan sisa saldo via WhatsApp** (meningkatkan kepercayaan & mitigasi risiko sengketa CPA 1999!).
- **Consultation Seam:** Triage keluhan kulit & tanya harga lewat WA masuk **01 Lead**; begitu memilih jadwal *First-Trial Facial* atau *Skin Analysis* yang memblokir Terapis + Ruang Facial (terutama dengan deposit), langsung masuk **02 Booking**.

### 3. Checklist Masukan Teknis Awal untuk **Said (D2)** (Tambahan ke 1 Dokumen Teknis Minggu 2–3)
1. **Dukungan POS Lokal MY via *Overlay / Import / Webhook*:** Jangan berasumsi semua studio memakai software ber-API terbuka seperti Plato/Pabau; banyak studio SMB Malaysia memakai **TunaiPro, LABÉAU POS, MyBMS Pro, Fresha, atau StoreHub**. Rancang pola integrasi 2-tier di Layer 2: *(a) Native Webhook/API* bila tersedia, dan *(b) Lightweight Overlay / Scheduled CSV-Webhook Sync* agar Package 01 & 04 tetap berjalan penuh tanpa terhambat POS tertutup.
2. **Parameterisasi `Package_Accounts` (`04 Lifecycle`):** Pastikan skema `Package_Accounts` tidak hanya mendukung *"N sesi layanan identik"*, tetapi juga opsional mendukung **saldo kredit / *mix-and-match package*** dan **notifikasi WA otomatis sisa saldo pasca-redemption** (`BR-CPA-01`).
3. **Atribut Sumber Akuisisi (`lead_source`):** Sertakan kategori sumber khas Malaysia (*Meta Ads, IG DM, TikTok, Lemon8, Google Maps, Fave, ClassPass, Walk-in, Referral*) agar studio bisa mengukur ROI promo *first-trial* dan melacak konversi **Aggregator (Fave/ClassPass) → Direct Customer**.
4. **Kepatuhan PDPA 2024 & *Tone* Anti-Hard-Sell:** Pisahkan kolom `treatment_consent` vs `marketing_opt_in`, dan sediakan template pesan *consultative follow-up* (bukan spam promosi agresif) untuk menjaga tingkat blokir WA rendah pada Official Meta Cloud API.

---

## Sumber Referensi Publik yang Digunakan
- **Regulasi & Hukum Malaysia:** MOH/KKM *PHFSA 1998 (Act 586, Section 5)* & penegakan terhadap prosedur medis oleh beautician (`moh.gov.my`, `nst.com.my`, `malaymail.com`, `malaysiakini.com`, `rdslawpartners.com`); **Consumer Protection Act 1999 Section 17 (*Future Services Contracts*) & TTPM** (`jpplaw.co`, `dnh.com.my`, `nzsklegal.com`, `negaraku.md`); **MOF Malaysia SST Exemption untuk layanan kecantikan standar & ambang RM500k wellness** (`mof.gov.my`, `straitstimes.com`, `reeracoen.com.my`, `taxathand.com`); **PDPA Amendment Act 2024** (`mayerbrown.com`, `bakermckenzie.com`, `ridzalaw.com.my`).
- **Lanskap Software Salon/Medispa Malaysia:** `aoikumo.com`, `tunai.io`, `labeaupos.com`, `mybmspro.com`, `fresha.com`, `storehub.com`, `zenoti.com`, `qashier.com`.
- **Sampel Operator & Observasi Pasar Publik MY:** `prestigemedispa.my`, `facebar.com.my`, `murad.com.my`, `myweekendplan.asia` (*Herface Skin & Beauty Lounge*, *Soul Beauty* Penang), `classpass.com` (*XY Spa & Wellness* Penang), serta observasi ulasan & komunitas publik Malaysia (*Reddit r/malaysians*, *Lemon8* untuk *Kimino Beauty*, *Vlove Face N Body*, dan keluhan *hard-sell* paket).

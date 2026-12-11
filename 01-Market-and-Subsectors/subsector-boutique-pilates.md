# Riset Proses Bisnis Subsektor (Tier A #3): Boutique Fitness & Reformer Pilates Studios — Malaysia

**Dokumen:** `subsector-boutique-pilates.md`  
**Owner:** Domain 3 — Product & Business Operations  
**Referensi Utama:** [`product-business-ops-plan.md`](../00-Strategy-and-Governance/product-business-ops-plan.md) (Bagian 3, 4.3, & 6) | [`ICP.md`](../00-Strategy-and-Governance/ICP.md) | [`product-packaging-v1.md`](../02-Product-Specs-and-PRD/product-packaging-v1.md) | [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`, `DEC-005`, `DEC-006`)

> **Batas Definisi Subsektor:**  
> Dokumen ini berfokus pada **Boutique Reformer Pilates & Specialized Apparatus Studios** di Malaysia (studio independen berkapasitas alat terbatas 4–14 reformer/kelas, bukan gym komersial massal seperti Fitness First/Celebrity Fitness). Pola *fixed-capacity credit pack, waitlist, ClassPass, & recurring membership* pada dokumen ini juga relevan bagi *boutique fitness* sejenis (Lagree, Barre, Indoor Cycling/Spinning) yang memakai ekosistem software serupa (*Vibefam, Momence, Mindbody, Rezeve*).

---

## A.1 Metadata, Status Epistemik & Sampel Observasi Publik Malaysia

- **Nama Subsektor:** Boutique Fitness & Reformer Pilates Studios (Independent SMBs)
- **Tier ICP (`ICP.md` §5.3):** **Tier A (High-Priority Hypothesis)**
- **Arketipe Operasi Dominan:** **Arketipe 2 — *Fixed-Capacity Class / Credit Pack & Recurring Membership*** *(plus high-ticket Private 1-on-1 / Duet / Prenatal & Rehab Apparatus)*
- **Pasar & Koridor Sampel Awal:** Malaysia — **Klang Valley (Bangsar, Mont Kiara, Damansara, Subang/PJ)**, **Penang (George Town, Tanjung Tokong, Bayan Lepas)**, dan **Johor Bahru (Eco Botanic, Mount Austin, Taman Molek)**
- **Status Dokumen:** `[x] Hipotesis Awal v1 (Riset Web Publik + Audit 10 Studio MY)` → `[ ] Tervalidasi Lapangan v2 (≥ 5 Discovery Calls Prospek Apify)`
- **Tanggal Dibuat:** `2026-12-11` | **Disusun oleh:** Domain 3

### Sampel 10 Operator Nyata Malaysia yang Diaudit (Publik) `[Observasi Lapangan]`
*Mencakup studio independen Reformer & Apparatus Pilates nyata di tiga koridor utama Malaysia untuk memverifikasi variasi harga MYR, aturan pembatalan/kedaluwarsa, aplikasi booking, dan penggunaan WhatsApp/ClassPass.*

| Koridor | Nama Studio | Lokasi & Skala | Struktur Paket / Kebijakan Terobservasi | Kanal Booking & Software Terlihat | Catatan Relevansi ICP |
|---|---|---|---|---|---|
| **Klang Valley** | **Sunday Pilates** | Bangsar & IOI Mall Damansara (2 cabang) | Trial ~RM88; **3-Intro Credit RM128 (valid 14 hari)**; paket 10–25 kredit (3–12 bln); **cancel 8 jam** (late-cancel ~RM30 / no-show ~RM60); +8% SST | App booking + WhatsApp + web | Contoh klasik studio butik premium KL dengan sistem kredit ketat & penalti no-show. |
| **Klang Valley** | **Forza Pilates & Wellness Club** | Bukit Damansara / Damansara Heights | **5-Credit Intro RM220**; 10 kredit (3 bln), 20 kredit (4 bln), 30 kredit (6 bln); membership bulanan (*rollover cap* 1 bln) | Portal booking online + WhatsApp | Struktur *tiered credit expiry* sangat jelas → butuh pengingat kedaluwarsa otomatis (`04 Lifecycle`). |
| **Klang Valley** | **Zenith Pilates Studio** | Verve Shops, Mont Kiara (independen) | **Starter Pack RM650 (3 Private + 1 Group, valid 30 hari)**; paket reguler 5 bln; **cancel ketat 24 jam** (hangus penuh, non-refundable) | Website + booking direct + WhatsApp | Menunjukkan segmen *high-ticket Private 1-on-1* yang membutuhkan konsultasi/kualifikasi WA (`01 Lead`). |
| **Klang Valley** | **STRONG Pilates** | Bangsar *(benchmark model franchise/hybrid)* | **Intro 10-Day Unlimited RM150** (aktif dalam 3 bln); membership bulanan butuh *notice* 21 hari untuk pembatalan | App booking + kebijakan kontrak ketat | Pembanding model *intro unlimited 10 hari* → konversi wajib terjadi sebelum hari ke-10 berakhir! |
| **Penang** | **WŌ Studios / Penang Pioneer Pilates Studio** | George Town (Lorong Lumba Kuda) & Bayan Lepas (The Zen Commercial) | Pioneer Pilates kontemporer Penang; kelas grup reformer & *private apparatus* | Linktree, komunitas lokal, & WhatsApp + ClassPass | *Textbook Primary ICP* mapan di Penang (2 cabang independen). |
| **Penang** | **Mili Pilates** | Island 88 (eks Island Plaza), Tanjung Tokong (independen) | Ultra-butik (kapasitas reformer dibatasi ~5 orang/kelas); BASI Pilates training host | Partner booking + direct studio software | Kapasitas sangat kecil (5 alat) → setiap 1 kursi kosong akibat no-show berdampak langsung ke margin kelas! |
| **Penang** | **En-core Studio** | Bayan Lepas, Penang (independen) | Butik reformer fokus *strength, core conditioning, & flexibility* | Listed di **ClassPass** + booking langsung | Contoh studio Penang yang perlu mengonversi pengguna ClassPass menjadi member langsung. |
| **Johor Bahru** | **Node Pilates** | Eco Botanic, Iskandar Puteri (independen) | BASI Pilates Host Studio; alat lengkap (*Reformers, Towers, Wunda Chairs, Cadillacs*); grup kecil **1:4** | Memakai **Vibefam** + Linktree + WhatsApp (`+60 11-5444 795`) | Contoh nyata adopsi **Vibefam + WhatsApp** pada studio butik independen JB. |
| **Johor Bahru** | **YAY Pilates** | Eco Palladium (dekat Mount Austin JB, independen) | Grup kecil Reformer & Wunda Chair dengan pengawasan postur ketat | **WhatsApp langsung** (`+60 10-969 7422`) + sosial media | Studio independen JB yang masih banyak mengandalkan WhatsApp untuk pertanyaan & booking. |
| **Johor Bahru** | **Posture Plus Physio-Pilates & Line Pilates** | Taman Mount Austin & Eco Galleria, Iskandar Puteri | *Posture Plus* memadukan rehabilitasi klinis-fisio + Reformer; *Line Pilates* fokus reformer/tower/alignment | Listed di **ClassPass** + kanal booking langsung | Menunjukkan segmen *rehab/posture* ber-ATV tinggi dengan kebutuhan *health intake* serius. |

### Slot Integrasi Sampel Prospek Apify (Diisi Bersama Domain 1)
| Kode | Nama Studio Pilates / Fitness (Apify D1) | Kota | Link IG/TikTok & Aplikasi Booking Terlihat (`Vibefam / Momence / Mindbody / WA`) | Ada di ClassPass? (`Ya/Tidak`) | Sinyal Review Bintang 1–3 (`Waitlist / Expiry / Cancel / WA`) | Prioritas Discovery |
|---|---|---|---|---|---|---|
| `APF-BP-01` | `[Isi dari Apify D1]` | `[...]` | `[...]` | `[...]` | `[...]` | `[High/Med]` |
| `APF-BP-02` | `[Isi dari Apify D1]` | `[...]` | `[...]` | `[...]` | `[...]` | `[...]` |

---

## A.2 Profil Bisnis, Struktur Kelas/Paket & Matriks Kapasitas Reformer

*Berbeda dari Klinik Estetika & Med Spa yang bersifat layanan 1-on-1 per ruangan, studio Reformer Pilates menjalankan **jadwal kelas tetap (*fixed-schedule*) dengan kapasitas fisik alat kaku (4–14 reformer/kelas)** ditambah sesi **Private/Duet 1-on-1 ber-ATV tinggi**.*

| Kategori Layanan / Produk | Contoh Penawaran Spesifik | Durasi & Rasio Kapasitas | Rentang Harga Indikatif Publik (MYR) | Masa Berlaku (*Validity*) | Matriks Resource Kunci | Status Sumber |
|---|---|---|---|---|---|---|
| **1. Intro / Trial Pack (New Client Only)** | *Single Trial*, *3–5 Credit Intro Pack*, atau *10-Day Unlimited Intro* | 50–55 menit / kelas (grup 4–14 reformer) | RM88 – RM220 *(atau RM650 untuk Starter 3 Private + 1 Group)* | **Sangat pendek: 10–30 hari** *(sering 14 hari!)* | Instruktur + 1 Mesin Reformer per peserta | `[Observasi Lapangan]` |
| **2. Group Reformer / Apparatus Credit Packs** | *Flexi Bundles*: 10, 20, 30, hingga 100 kredit | 50–55 menit / kelas (grup 4–14 alat) | ~RM88 – RM120 / kelas *(turun saat beli paket lebih besar; +8% SST bila kena ambang)* | **3 – 12 bulan** *(ketat: hangus jika melewati expiry)* | Instruktur bersertifikat + Slot Reformer/Tower/Chair spesifik | `[Observasi Lapangan]` |
| **3. Monthly Recurring Membership** | *Auto-Renew Monthly* (mis. 4, 8, atau 12 kelas/bulan) | 50–55 menit / kelas | Lebih murah per sesi dibanding *credit pack* | **Siklus 30 hari** *(use-it-or-lose-it atau maks. 1 bln rollover; notice batal 21 hari)* | Instruktur + Kuota Kelas *(prioritas jendela booking lebih awal!)* | `[Observasi Lapangan]` |
| **4. Private 1-on-1, Duet, Prenatal & Rehab Sessions** | *Private Reformer/Cadillac*, *Prenatal/Postnatal*, *Physio-Pilates Rehab*, *Corporate Studio Buyout* | 55–60 menit (1:1 atau 1:2) | *High-ticket* (~RM200–RM300+/sesi atau paket starter RM650+) | 1–5 bulan | **Instruktur Senior / Bersertifikat Prenatal-Rehab** + Ruang Private + Apparatus Khusus | `[Observasi Lapangan]` |
| **5. Mandatory Studio Retail & Add-On** | **Grip Socks (Wajib!)**, activewear, botol minum, *class freeze / late-cancel fee* | Checkout / sebelum kelas | **Grip Socks RM35 – RM60**; *late-cancel/no-show fee* RM30–RM60 | Sekali beli / per kejadian | Counter Front-Desk / Inventori Retail | `[Observasi Lapangan]` |

---

## A.3 Alur Operasional & Customer Journey End-to-End

```mermaid
flowchart LR
    P1["1. Dual Acquisition: IG/TikTok/Google -> WhatsApp/App OR ClassPass Aggregator"] --> P2["2. Onboarding & Booking: Beli Intro Pack, Isi Health/Prenatal Waiver, Book Slot Reformer / Waitlist"]
    P2 --> P3["3. Pre-Class Gate: Lock Pembatalan 8-24 Jam, Auto-Promote Waitlist, Reminder Grip Socks"]
    P3 --> P4["4. On-Site Check-In & Class: Attendance Check-in, Potong 1 Kredit / Verifikasi ClassPass, Beli Grip Socks"]
    P4 --> P5["5. Lifecycle Engine: Konversi Intro 14-Hari, Konversi ClassPass->Direct, Alert Credit Expiry, Reaktivasi Pasif"]
```

| Tahap Journey | Aktor Internal Terlibat | Channel / Titik Sentuh Pelanggan | Aktivitas Operasional Umum (`AS-IS` Observasi & Hipotesis) | Titik Rawan Manual / Friksi |
|---|---|---|---|---|
| **1. Acquisition & Inquiry (Dual Funnel)** | Admin Studio / Owner *(sering merangkap instruktur atau front-desk)* | **Jalur Direct:** IG/TikTok, Google Maps, Linktree → **Vibefam/Momence/Mindbody** & **WhatsApp**.<br>**Jalur Aggregator:** **ClassPass** *(sangat populer di KL/Penang/JB)* `[Observasi Lapangan]`. | Peserta kelas grup sering langsung beli *Intro Pack* di app/web; namun pertanyaan **pemula ("apakah aman untuk sakit punggung/hamil?")**, **Private 1-on-1**, **Duet**, **Corporate Buyout**, dan **masalah waitlist/freeze** masuk langsung ke **WhatsApp** `[Observasi Lapangan]`. | Chat WA untuk *high-ticket Private/Prenatal/Corporate* tidak ditangani sebagai *sales pipeline* terstruktur; **pengunjung ClassPass datang berlatih lalu pulang tanpa pernah dicatat ke *direct nurturing funnel* studio** `[Hipotesis]`. |
| **2. Class Booking, Waitlist & Cancellation Lock** | Otomatis oleh App (*Vibefam / Momence / Mindbody*) + Intervensi Admin via WA | Mobile App studio, Email/SMS bawaan app, WhatsApp | Peserta memilih slot kelas (atau mesin reformer tertentu di Momence). Slot *prime-time* (jam 18.00–20.00 hari kerja & akhir pekan) cepat penuh sehingga peserta masuk **Waitlist**. Berlaku aturan ketat ***8–24 jam cancellation window*** & ***waitlist cut-off lock* (mis. 2–4 jam sebelum kelas)** `[Observasi Lapangan]`. | **"The Empty Reformer Paradox":** Member paket besar mem-booking beberapa slot secara defensif lalu membatalkan tepat sebelum batas 12 jam → reformer kosong saat kelas mulai, atau peserta waitlist *auto-enrolled* tengah malam dan kaget kena denda karena notifikasi email/app tidak terbaca (kurang *WhatsApp interactive confirm*!) `[Observasi Lapangan — Reddit/Lemon8 MY]`. |
| **3. Check-in, Waiver & On-Site Ops** | Front-Desk / Instruktur | App check-in counter, form *Health/Liability Waiver*, counter retail (*Grip Socks*) | Peserta datang 10 menit sebelum kelas → verifikasi *Health/Injury Waiver* (dan **surat dokter untuk Prenatal**) → cek apakah membawa *grip socks* (jika tidak, beli RM35–RM60) → absensi kelas memotong `-1` kredit paket (atau verifikasi *ClassPass roster*) `[Observasi Lapangan]`. | Di studio kecil tanpa resepsionis penuh waktu, instruktur harus mengecek absensi, *waiver* peserta baru, dan jual *grip socks* secara terburu-buru di jeda 10 menit antar-kelas `[Hipotesis]`. |
| **4. Intro-to-Core Conversion & Retention** | Owner / Studio Manager / Admin | Email bawaan app *(sering rendah open-rate di MY)* & WhatsApp manual | Setelah membeli *Intro Pack* (berlaku 10–30 hari), studio berharap peserta naik ke *10/20/30 Credit Pack* atau *Monthly Membership*. Saat kredit hampir habis atau mendekati tanggal *expiry*, peserta perlu diingatkan untuk memperpanjang `[Observasi Lapangan]` + `[Hipotesis]`. | **Kebocoran terbesar subsektor ini:** Notifikasi dari Vibefam/Mindbody sering hanya via email/push app yang diabaikan di Malaysia; peserta *Intro Pack* habis 14 hari tanpa pesan WhatsApp personal; pemegang 20-credit pack pasif >21 hari lalu stres di minggu terakhir (*"credit expiry burnout"*) dan pindah studio `[Observasi Lapangan]` + `[Hipotesis]`. |

---

## A.4 Revenue Model, Cash-Flow, *Breakage/Expiry* & Integritas Transaksi

- **Tiga Pilar Pendapatan Utama `[Observasi Lapangan]`:**
  1. **Prepaid Credit Packs (10–100 kredit, valid 3–12 bln):** Sumber arus kas di muka (*upfront cash*) utama.
  2. **Monthly Recurring Memberships (Auto-Renew):** Pendapatan berulang yang stabil dan paling bernilai tinggi bagi valuasi studio.
  3. **High-Ticket Private/Duet/Prenatal + Corporate + Retail (*Grip Socks*):** Margin tinggi per jam ruang & alat.
  *(Catatan ClassPass: mendatangkan trafik & mengisi jam sepi/off-peak, tetapi pembayaran per kursi jauh lebih rendah dibanding member langsung → idealnya dipakai sebagai kanal akuisisi top-of-funnel, bukan penopang margin permanen!)*
- **Integritas Transaksi (`DEC-001` & `DEC-006`) — 4 Jenis Peristiwa Kredit yang Wajib Dibedakan:**
  Berbeda dari Klinik Estetika (di mana sesi biasanya dipakai atau ditunda), di Boutique Pilates terdapat **4 peristiwa berbeda pada `Package_Accounts`**:
  1. **`Cash Collected`:** Pembelian paket kredit di muka (mis. 20 kredit = RM2.000 + 8% SST = RM2.160) → tercatat sebagai *Deferred Credit Liability*.
  2. **`Service Redemption (Attended)`:** Peserta hadir di kelas → `-1` kredit tercatat sebagai *earned service delivery*.
  3. **`Credit Forfeiture (Late-Cancel / No-Show)`:** Peserta batal di dalam jendela 8–24 jam → `-1` kredit hangus (atau kena denda RM30–RM60) tanpa layanan diberikan.
  4. **`Credit Expiry (Breakage)`:** Masa berlaku 3–6 bulan habis saat masih ada sisa kredit → hangus secara sistem (sering memicu komplain pelanggan bila tidak ada peringatan jauh-jauh hari!).
- **Pemicu Repeat & Renewal Alami:**
  - *Intro Pack Window:* **Hari ke-3, Hari ke-7, dan Hari ke-11** (sebelum masa 14 hari habis!).
  - *Active Habit Loop:* Pelanggan sehat berlatih **1–3x per minggu** → begitu seorang member pasif **>14–21 hari**, risiko *churn* melonjak drastis!
  - *Credit Renewal Trigger:* Saat sisa kredit menyentuh **≤ 2 kredit** ATAU **30 hari & 14 hari sebelum tanggal expiry**.

---

## A.5 Peta Software & Tools Existing di Malaysia (Catatan Teknis untuk Said D2)

*Seluruh platform di bawah telah diverifikasi aktif dipakai studio Pilates & boutique fitness di Malaysia `[Referensi Vendor]`.*

| Kategori | Software / Platform Nyata di MY | Kekuatan Inti di Studio Pilates | Celah *Revenue Operations* (Peluang Sistem Kita) | Status Integrasi / API (Catatan untuk Said D2) |
|---|---|---|---|---|
| **Regional SEA Favorite (Sangat Kuat di MY)** | **Vibefam** | Sangat populer di Malaysia & SEA (terbukti dipakai *Node Pilates JB*, dll.): harga **MYR**, pembayaran lokal **FPX**, jadwal reformer, *automated waitlist + cut-off lock*, aturan *late-cancel*, & dukungan lokal. | Unggul di *booking & jadwal*, tetapi **bukan *omnichannel sales CRM* (01 Lead)** untuk konversi WA *Private/Corporate/ClassPass-to-Direct*, dan otomatisasi retensi WhatsApp berlapis masih terbatas dibanding *lifecycle workflow* khusus. | Menyediakan integrasi regional & dukungan API/webhook (verifikasi akses API spesifik klien saat *Pre-Sale Discovery*) `[Referensi Vendor]`. |
| **Equipment-Level Modern Platform** | **Momence** | Kuat pada ***resource-based equipment mapping*** (peserta bisa memilih *Reformer #4* secara spesifik), UX bersih, otomatisasi kelas & *credit packs*. | Fokus di ekosistem app/email global; belum terintegrasi penuh dengan perilaku *conversational WhatsApp* pasar Malaysia. | Menyediakan **Open API & Webhooks** untuk menarik jadwal, status kredit, & memicu otomasi eksternal `[Referensi Vendor]`. |
| **Enterprise Global Standard** | **Mindbody** | Dipakai merek boutique fitness/Pilates mapan & multi-cabang; analitik, POS, & ekosistem pihak ketiga sangat luas. | Mahal (USD pricing), kurva belajar tinggi bagi staf lokal, *email-centric* (bukan WhatsApp-first MY). | **Sangat Ramah Integrasi:** Dokumentasi **Webhooks API** matang (`client.created`, `classRosterBooking.cancelled`, `classWaitlistRequest`, `clientSale.created`) `[Referensi Vendor]`. |
| **SEA WhatsApp-Aware Alternatives** | **Rezeve (Rezerv)** & **Glofox** | *Rezeve* dioptimalkan untuk Asia Tenggara (termasuk pembayaran lokal & pendekatan komunikasi regional); *Glofox* kuat untuk studio multi-lokasi & *branded app* + *no-show reporting*. | Masih berpusat pada operasional jadwal kelas/membership — kurang kuat pada *cross-channel lead capture* (IG/TikTok/ClassPass → WA) dan *consultative private/rehab sales pipeline*. | Menyediakan API standar / integrasi regional (verifikasi per klien saat discovery) `[Referensi Vendor]`. |
| **Third-Party Aggregator** | **ClassPass** | Sangat populer di KL, Penang, & JB untuk mendatangkan *trial users* baru dan mengisi kursi kosong *off-peak*. | **Risiko Margin & Data Silo:** Margin per kedatangan lebih kecil; data pengguna dikuasai ClassPass; pengguna sering kesulitan mendapat slot *prime-time* (jendela booking 1 minggu). | Integrasi langsung ClassPass dikelola oleh *Vibefam/Mindbody/Momence*; **peluang terbesar kita ada di *on-site digital check-in/waiver* yang menangkap kontak pengunjung ClassPass ke `Contacts` (dengan PDPA opt-in!) untuk konversi ke paket langsung!** |
| **Messaging Utama MY** | **WhatsApp Business** | Kanal wajib untuk *Private 1-on-1*, *Prenatal*, *Corporate Buyout*, *Membership Freeze*, & komplain waitlist/batal kelas. | Sering masih berupa WhatsApp manual di HP admin/owner sehingga *private leads* tidak terukur dan *renewal reminder* tidak jalan otomatis. | Wajib **Official Meta WhatsApp Business Cloud API** (*24-hour window* + *Utility/Marketing Templates*) + biaya *Pass-Through* (`DEC-004`). |

> **Validasi Kritis terhadap Risiko `product-packaging-v1.md` §8 (Package `02 Booking Management`):**  
> Pada subsektor Boutique Pilates Malaysia, **hipotesis risiko di `product-packaging-v1.md` §8 TERKONFIRMASI KUAT:** software booking eksisting (*Vibefam, Momence, Mindbody, Rezeve*) **sudah menyelesaikan 80–90% kebutuhan penjadwalan kelas grup & pemotongan kredit**. Oleh karena itu, **JANGAN memposisikan `02 Booking Management` sebagai pengganti Vibefam/Mindbody** — posisikan sistem kita sebagai **Revenue Conversion & Retention Overlay** (`04 Customer Lifecycle` + `01 Lead Management` + *WhatsApp Waitlist Confirmation Overlay* bila dibutuhkan)!

---

## A.6 Hipotesis Kendala Operasional, *Revenue Leakage*, Pemetaan 4 Package & Matriks Regulasi (`GAP-06`)

### 1. Peta Masalah Operasional & Revenue Leakage
| ID | Masalah / Revenue Leakage | Status Bukti | Dampak Bisnis | Package Terkait | **Automation Boundary (Batas Manusia vs Sistem)** |
|---|---|---|---|---|---|
| `PAIN-BP-01` | **Intro-Pack Drop-Off (Jendela Kritis 10–30 Hari):** Peserta baru membeli *Intro Pack* (3–5 kelas / 14 hari), datang 1–2 kali, lalu hilang tanpa membeli *10/20 Credit Pack* atau *Monthly Membership* karena hanya mendapat email otomatis generik (tanpa *WhatsApp personal touch*). | `[Observasi Lapangan]` + `[Hipotesis]` | *Conversion* & *LTV* (kebocoran pendapatan terbesar!) | **04 Lifecycle** + **01 Lead** | Sistem melacak progres kelas ke-1/2/3 & mengirim WhatsApp ucapan selamat + penawaran *upgrade* personal di Hari ke-7 & ke-11. Rekomendasi level kelas/fisik tetap oleh Instruktur. |
| `PAIN-BP-02` | **Kebocoran Konversi *ClassPass* → *Direct Member*:** Pengunjung ClassPass datang berkali-kali ke studio tetapi tetap membayar lewat aggregator (margin studio terpotong) karena tidak ada mekanisme penangkapan kontak & penawaran insentif pindah ke paket langsung. | `[Observasi Lapangan]` + `[Hipotesis]` | *Gross Margin* & *Retention* | **01 Lead** + **04 Lifecycle** | Sistem menangkap kontak saat pengisian *Digital Health Waiver* (dengan kotak *PDPA marketing opt-in* terpisah!) lalu mengirim penawaran *Direct Intro/Priority Booking* via WhatsApp. |
| `PAIN-BP-03` | ***Credit Expiry Burnout* & Member Pasif (>14–21 Hari):** Member berhenti berlatih 3 minggu karena sibuk, tidak diingatkan lewat WA, lalu tiba-tiba stres saat kredit hampir hangus (*"stress AF"*) dan batal memperpanjang (*churn*). | `[Observasi Lapangan — Lemon8/Reddit MY]` + `[Hipotesis]` | *Retention* & *Renewal Rate* | **04 Lifecycle** | Sistem otomatis mengirim pesan suportif (*"Kami rindu Anda di mat/reformer!"*) pada hari ke-14 pasif, serta *alert* H-30 & H-14 sebelum *credit expiry* dengan tautan booking cepat / opsi *renewal rollover*. Kebijakan perpanjangan manual (*grace extension*) tetap di Owner. |
| `PAIN-BP-04` | **Inquiry WhatsApp *High-Ticket* (*Private / Prenatal / Rehab / Corporate*) Tidak Terkelola:** Prospek kelas privat (RM650+) atau *prenatal* menanyakan syarat & jadwal lewat WA, tetapi admin lambat membalas atau lupa follow-up. | `[Observasi Lapangan]` + `[Hipotesis]` | *High-Margin Revenue* | **01 Lead** | Sistem menangkap & mengkualifikasi kebutuhan (tujuan, kondisi cedera/kehamilan, preferensi jam) + menyambungkan ke jadwal konsultasi/privat. **Persetujuan keamanan medis/prenatal WAJIB oleh Dokter + Instruktur bersertifikat.** |
| `PAIN-BP-05` | **"The Empty Reformer Paradox" & Friksi *Waitlist* Tengah Malam:** Peserta batal mendekati batas 12 jam atau peserta *waitlist* ter-enroll otomatis lewat email yang tak terbaca → kursi kosong atau komplain denda. | `[Observasi Lapangan — Reddit/Lemon8 MY]` | *Capacity Utilization* & *Member Satisfaction* | **02 Booking (Overlay)** | Sistem dapat melapis notifikasi **WhatsApp interaktif 1-klik** (`Ya, saya hadir / Lepas slot`) untuk *waitlist promotion* & reminder *grip socks* H-18 jam (sebelum batas 12 jam!). Jadwal inti tetap di Vibefam/Momence/Mindbody. |
| `PAIN-BP-06` | **Administrasi *Waiver*, Prenatal Clearance & Retail *Grip Socks* di Jam Padat:** Instruktur di studio kecil kewalahan mengecek *waiver* peserta baru & menanyakan apakah sudah membawa *grip socks* dalam jeda 10 menit sebelum kelas. | `[Observasi Lapangan]` + `[Hipotesis]` | *Operational Efficiency* & *Safety Compliance* | **03 Service Ops (Light Intake Overlay)** | Sistem mengirim tautan *Digital Health Waiver* & pengingat *grip socks* otomatis via WA **sebelum peserta tiba di studio** (H-12 jam) sehingga check-in di lokasi tinggal 10 detik. |
| `PAIN-BP-07` | **Kebocoran *Referral* Komunitas:** Pilates adalah olahraga sosial berbasis komunitas (*bring-a-friend*), tetapi program referral sering manual/tidak terlacak sehingga potensi akuisisi ber-CAC rendah terbuang. | `[Hipotesis — Verifikasi di Discovery]` | *Organic Acquisition (Low CAC)* | **04 Lifecycle** | Sistem memicu ajakan *Bring-a-Friend / Referral Code* otomatis setelah member menyelesaikan kelas ke-5 atau memberi skor ulasan 5 bintang. |

### 2. Matriks Regulasi & Kepatuhan Malaysia Spesifik Boutique Pilates (`GAP-06`) `[Referensi Regulasi]`

| Regulasi / Risiko Hukum Malaysia | Inti Ketentuan Terverifikasi | Implikasi Keras ke Desain Produk & SOW Kita |
|---|---|---|
| **SST 8% untuk Fasilitas Kebugaran / Pilates (Ambang RM500.000/thn)** | Berbeda dari layanan kecantikan/facial standar yang dikecualikan MOF, fasilitas kebugaran/Pilates komersial umumnya tunduk pada **Service Tax 8%** bila omzet tahunan kena pajak mencapai **RM500.000** (terlihat langsung pada praktik studio KL yang menambahkan 8% SST pada paket). | **`BR-Tax-01`:** Perhitungan pajak SST 8% & penerbitan resit/LHDN e-Invoice tetap ditangani oleh platform POS/booking existing (*Vibefam / Mindbody / Momence / software akuntansi studio*), **bukan** oleh sistem otomasi kita (`DEC-001`). |
| **Health Liability Waiver & *Prenatal / Postnatal Medical Clearance*** | Kelas Reformer memiliki risiko cedera fisik. Studio wajib meminta *Liability Waiver* + pengungkapan riwayat cedera. Untuk peserta **hamil (*prenatal*) / pasca-melahirkan**, *waiver* standar tidak cukup — umumnya diperlukan **surat izin tertulis dokter (*physician's written clearance*)** dan instruktur bersertifikasi khusus prenatal. | **`BR-Safety-01` (Package 01 & 03):** Jika prospek/peserta memilih flag `Pregnant = Yes` atau `Major Injury = Yes` pada chat WA atau form intake digital, sistem **WAJIB menahan booking kelas grup reguler otomatis** dan langsung mengeskalasi ke Admin/Instruktur Senior untuk verifikasi *doctor's clearance* & kelas khusus! |
| **PDPA Malaysia (Act 709 + Amendment Act 2024 — Efektif 2025)** | Data kesehatan/cedera/kehamilan pada *waiver* termasuk **Sensitive Personal Data** (wajib persetujuan eksplisit & keamanan ketat oleh kita sebagai *Data Processor*, denda maks. RM1 juta/3 thn, notifikasi breach 72 jam). Pengambilan kontak pengunjung **ClassPass** untuk dikirimi penawaran direct WA wajib memakai ***unbundled marketing opt-in*** yang terpisah dari *health waiver*! | **`BR-PDPA-01/02`:** Pisahkan kotak centang *Health/Liability Waiver* dari *Marketing/WhatsApp Updates Opt-in* pada form intake; simpan hanya flag operasional (`needs_instructor_clearance = TRUE`) di Layer 2 tanpa memaparkan riwayat medis detail di pesan WhatsApp. |
| **Consumer Protection Act 1999 (Section 17) & Kebijakan Pembatalan/Expiry** | Paket kredit prabayar & membership berkontrak (mis. *21-day termination notice*, *non-refundable pack*) rawan sengketa pelanggan jika aturan kedaluwarsa & penalti tidak diinformasikan secara transparan sejak awal. | **`BR-CPA-02` (Package 04):** Kirimkan ringkasan aturan *cancellation window* & pengingat *credit expiry* secara proaktif via WhatsApp (H-30 & H-14) agar pelanggan merasa terbantu, bukan "dijebak" hangus kredit. |

---

## A.7 Daftar Pertanyaan Validasi (*Hypothesis-to-Discovery Bridge*)

*Serahkan ke **Domain 1** dan pakai bersama **D3** pada Pre-Sale Discovery Call prospek Studio Pilates/Boutique Fitness dari Apify:*

1. **Validasi Software Existing & Non-Overlap `02 Booking`:**
   - *"Saat ini jadwal kelas dan potongan kredit studio Anda berjalan di aplikasi apa—Vibefam, Momence, Mindbody, Rezeve, atau masih manual? Fitur apa yang sudah sangat terbantu dari aplikasi itu, dan hal apa yang masih terasa kurang terutama dalam komunikasi WhatsApp dengan member?"*
2. **Validasi Kebocoran Terbesar — Konversi *Intro Pack* (04 Lifecycle):**
   - *"Dari 100 orang baru yang membeli Intro Pack (mis. 3–5 kelas / 14 hari), kira-kira berapa persen yang akhirnya naik membeli 10–30 Credit Pack atau Monthly Membership? Bagaimana cara tim menindaklanjuti peserta Intro Pack di hari ke-7 sampai hari ke-12 sebelum masa berlakunya habis?"*
3. **Validasi *ClassPass* → *Direct Conversion* (01 Lead + 04 Lifecycle):**
   - *"Apakah studio Anda menerima peserta dari ClassPass? Jika iya, berapa kira-kira porsinya, dan apakah studio punya sistem untuk mengajak pengunjung ClassPass yang sudah datang 2–3 kali agar beralih menjadi member paket langsung?"*
4. **Validasi *Dormant Members* & *Credit Expiry* (04 Lifecycle):**
   - *"Bagaimana studio mendeteksi member yang masih punya sisa kredit tapi sudah 2–3 minggu tidak memesan kelas, atau yang kreditnya akan kedaluwarsa dalam 14 hari? Apakah pengingat saat ini hanya lewat email app, dan seberapa sering terjadi komplain kredit hangus?"*
5. **Validasi *High-Ticket Private / Prenatal / Corporate* via WA (01 Lead):**
   - *"Untuk permintaan sesi Private 1-on-1, Prenatal, Rehab, atau Corporate Buyout yang masuk lewat WhatsApp/IG DM, siapa yang menanganinya sekarang dan apakah ada sistem pelacakan berapa banyak inquiry privat yang gagal di-follow-up?"*
6. **Validasi Prioritas & WTP (D1 + D3):**
   - *"Jika dalam 30–60 hari ke depan kita bisa membantu menaikkan konversi Intro Pack & ClassPass menjadi paket kredit langsung sekaligus menekan member yang pasif/churn lewat otomatisasi WhatsApp yang terhubung ke data studio Anda, seberapa besar dampaknya ke pendapatan bulanan studio?"*

---

## A.8 Log Validasi Lapangan (Diisi Setelah Tiap Discovery Call Nyata)

*Target naik status ke `Tervalidasi Lapangan v2`: minimal **5 discovery call** nyata pada subsektor Boutique Fitness & Reformer Pilates Malaysia.*

| Tanggal | Kode Prospek (Apify) | Software Existing (`Vibefam/Momence/Mindbody`) & ClassPass? | Hipotesis Terkonfirmasi (`PAIN-BP-xx`) | Hipotesis Berbeda / Salah | Sinyal Wedge Package & WTP |
|---|---|---|---|---|---|
| `[YYYY-MM-DD]` | `[APF-BP-01]` | `[...]` | `[...]` | `[...]` | `[...]` |

---

## A.9 Implikasi Langsung ke Tahap 2 (4 Package Specs, 4 Seams `DEC-006`, & Catatan Said D2)

### 1. Rekomendasi *Wedge Package* Paling Tepat untuk Subsektor Boutique Pilates `[REKOMENDASI]`
- **Wedge Utama (#1) — `04 Customer Lifecycle` (*Intro-Pack Conversion + ClassPass-to-Direct + Credit Expiry & Dormant Reactivation + Referral*):** Nilai bisnis paling jelas, **tidak bentrok** dengan software booking *Vibefam/Momence/Mindbody* yang sudah dipakai studio, dan langsung menaikkan *recurring cash flow* dari *credit pack renewal* & *monthly membership*!
- **Wedge Pendukung (#2) — `01 Lead Management` (*WhatsApp High-Ticket Private / Duet / Prenatal / Corporate Pipeline*):** Sangat kuat bagi studio yang menawarkan *Private/Rehab* ber-ATV tinggi (seperti pola *Zenith Pilates* atau *Posture Plus Physio-Pilates*).
- **Peringatan Tegas untuk `02 Booking` & `03 Service Ops`:** Di subsektor ini, **jangan menawarkan `02 Booking` atau `03 Service Ops` penuh** kepada studio yang sudah mapan memakai *Vibefam/Momence/Mindbody* — cukup tawarkan *light overlay* (notifikasi WhatsApp *waitlist confirm*, pre-class *digital health waiver & grip socks reminder*) apabila integrasi API/webhook software existing mendukungnya.

### 2. Pemetaan 4 *Cross-Package Seams* (`DEC-006`) Spesifik Boutique Pilates
- **Check-in Seam:** *Class Attendance Check-in* umumnya dicatat di *Vibefam/Momence/Mindbody* lalu disinkronkan (via webhook/export) ke Layer 2 sebagai event `visit.completed` agar memicu urutan `04 Customer Lifecycle` (mis. selesai kelas ke-1 Intro Pack → kirim WA check-in & pengingat booking kelas ke-2!).
- **Identity Seam:** 1 tabel `Contacts` (`contact_id` + WA `+60`) menyatukan pengunjung *ClassPass*, pendaftar *Intro Pack*, dan prospek *WA Private* dengan atribut `acquisition_channel = ClassPass | Direct_IG | Direct_WA | Referral`.
- **Package Entitlement Seam:** `Package_Accounts` (04) wajib mendukung 4 status/event kredit khusus subsektor ini: `credits_purchased`, `credits_redeemed (attended)`, `credits_forfeited (late_cancel/no_show)`, dan `expiry_date` + `last_attended_at` (untuk memicu deteksi pasif >14–21 hari!).
- **Consultation Seam:** Triage pertanyaan pemula/prenatal/private/corporate via WA masuk **01 Lead**; pemesanan slot kelas reformer reguler tetap berada di mesin booking studio (atau **02 Booking** hanya bila studio belum memiliki aplikasi jadwal khusus).

### 3. Checklist Masukan Teknis Awal untuk **Said (D2)** (Tambahan ke 1 Dokumen Teknis Minggu 2–3)
1. **Riset Konektor Integrasi Studio Fitness MY:** Prioritaskan pemeriksaan API/webhook pada **Mindbody** (*Webhooks API* matang: `client.created`, `classRosterBooking.cancelled`, `classWaitlistRequest`, `clientSale.created`), **Momence** (*Open API & Webhooks*), dan **Vibefam** (paling populer lokal MY — cek syarat akses API/export).
2. **Perluasan Parameter `Package_Accounts` di Layer 2:** Selain mendukung *"N sesi layanan"* (Klinik Estetika) dan *"*mix-and-match credit*"* (Med Spa), pastikan 1 skema `Package_Accounts` juga mendukung atribut: `expiry_date`, `last_activity_date`, `forfeited_count`, dan `auto_renew_flag` agar bisa melayani ketiga subsektor Tier A dengan **1 desain tabel terpadu**!
3. **Alur *ClassPass-to-Direct Capture*:** Rancang 1 formulir ringan *Pre-Class Digital Health Waiver* (bisa diakses lewat QR code di meja resepsionis atau link WA) yang memisahkan *waiver consent* dari `marketing_opt_in` (PDPA 2024) dan otomatis membuat record di `Contacts` bertag `ClassPass_Visitor` untuk alur konversi *direct* di Package 04.
4. **Safety Escalation Flag (`BR-Safety-01`):** Sediakan pemicu otomatis pada *Workflow Automation* Layer 2 apabila input form/chat mengandung indikator `pregnant` atau `injury_rehab` → hentikan *auto-booking* kelas grup dan kirim notifikasi prioritas ke PIC studio.

---

## Sumber Referensi Publik yang Digunakan
- **Regulasi & Kepatuhan Malaysia:** **SST 8% & ambang RM500.000** fasilitas komersial/kebugaran (`commenda.io`, `cleartax.com`, `landco.my`, `tjwang.com.my`); *Health Waiver & Prenatal Physician Clearance*; **PDPA Amendment Act 2024** (`mayerbrown.com`, `bakermckenzie.com`, `ridzalaw.com.my`); **CPA 1999 Section 17** (`jpplaw.co`, `dnh.com.my`).
- **Lanskap Software Studio Pilates & Fitness MY:** `vibefam.com`, `mindbodyonline.com` (*Webhooks API*), `momence.com`, `rezerv.co`, `glofox.com`, `classpass.com`, `diro.app`.
- **Sampel 10 Studio & Observasi Pasar Publik MY:** `misslobang.my` (*Sunday Pilates* Bangsar/Damansara), `forzapilates.my`, `zenithpilates.com`, `strongpilates.my`, `milipilates.com`, `pilatesgowhere.com`, `linktr.ee` (*WŌ Studios Penang* & *Node Pilates JB*), `nodepilates.com`, `yaypilates.co`, `classpass.com` (*En-core Studio*, *Line Pilates*, *Posture Plus Physio-Pilates*), serta observasi komunitas pengguna Malaysia (*Reddit*, *Lemon8* terkait *waitlist*, *credit expiry*, & *ClassPass*).

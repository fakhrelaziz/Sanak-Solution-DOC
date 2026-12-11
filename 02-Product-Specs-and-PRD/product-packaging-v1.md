# Product & Offer Catalog
## Revenue Operations Infrastructure for Beauty & Wellness Businesses

**Dokumen:** Product Packaging v1  
**Status:** Draft untuk validasi pasar  
**Target pengguna:** Founder, co-founder, dan tim internal

---

## 1. Tujuan Dokumen

Dokumen ini mendefinisikan rancangan awal product packaging untuk layanan pembangunan revenue dan operational infrastructure bagi bisnis di sektor beauty & wellness.

Dokumen ini digunakan sebagai:

- Acuan bersama untuk diskusi dan penyelarasan antar-founder.
- Definisi awal empat package yang akan diuji melalui market validation.
- Context document untuk analisis, perencanaan, dan pengembangan produk menggunakan AI.

Seluruh package dalam dokumen ini merupakan **hipotesis produk versi 1**, bukan penawaran final yang sudah tervalidasi.

## 2. Prinsip Product Packaging

Product packaging disusun berdasarkan alur operasional bisnis dan hasil bisnis yang ingin dicapai, bukan berdasarkan teknologi atau jenis automation.

Prinsip yang digunakan:

1. **Business-outcome oriented**  
   Setiap package memiliki tujuan bisnis dan tanggung jawab operasional yang jelas.

2. **Process-based**  
   Modul dalam satu package membentuk rangkaian proses yang saling berhubungan.

3. **Modular and integrable**  
   Setiap package dapat ditawarkan secara standalone dan dapat diintegrasikan dengan package lainnya.

4. **Technology-agnostic**  
   AI, workflow automation, CRM, database, API integration, messaging platform, dan reporting merupakan enabling technologies. Teknologi tersebut bukan identitas utama produk.

5. **Compatible with existing systems**  
   Solusi dapat dibangun di atas software yang sudah digunakan klien. Penggantian sistem yang ada bukan asumsi default.

6. **Human-centered service delivery**  
   Automation ditujukan untuk pekerjaan administratif, repetitif, dan berbasis aturan. Aktivitas yang membutuhkan keahlian profesional, penilaian, keputusan klinis, atau hubungan antarmanusia tetap menjadi tanggung jawab manusia yang kompeten.

---

# 3. Product Lineup

Terdapat empat package utama dalam rancangan awal:

| No. | Package | Fokus utama | Business outcome |
|---|---|---|---|
| 01 | **Lead Management** | Pengelolaan prospek dan proses konversi | Lead conversion |
| 02 | **Booking Management** | Pengelolaan appointment dan kapasitas | Appointment efficiency |
| 03 | **Service Operations** | Koordinasi operasional layanan dan transaksi | Operational efficiency |
| 04 | **Customer Lifecycle** | Pengelolaan customer setelah pembelian | Retention and revenue growth |

Keempat package membentuk satu rangkaian operasional:

**Lead Management → Booking Management → Service Operations → Customer Lifecycle → Repeat Purchase**

Package dapat dibeli secara terpisah sesuai kebutuhan klien. Integrasi antar-package memungkinkan data dan proses berjalan secara end-to-end.

---

# 4. Package Definitions

## 4.1 Lead Management

### Tujuan

Mengelola prospek sejak inquiry pertama diterima sampai prospek melakukan pembelian atau dinyatakan tidak melanjutkan proses.

### Ruang lingkup proses

**Inquiry → Lead Capture → Qualification → Follow-up / Consultation → Conversion**

### Solusi dan modul

| Modul | Fungsi |
|---|---|
| **Lead Capture** | Mengumpulkan inquiry dari WhatsApp, Instagram, website, iklan, dan channel lainnya. |
| **Lead Database** | Menyimpan dan mengorganisasi data prospek dalam satu database. |
| **Lead Qualification** | Mengelompokkan prospek berdasarkan kebutuhan, minat, layanan yang dicari, budget, atau kesiapan membeli. |
| **Lead Routing** | Mendistribusikan prospek kepada sales, consultant, atau staff yang relevan. |
| **Follow-up Automation** | Menjalankan follow-up berdasarkan status lead, aktivitas, dan aturan yang ditentukan. |
| **Consultation Management** | Mengelola permintaan konsultasi, jadwal konsultasi, dan status hasil konsultasi. |
| **Sales Pipeline** | Memantau progres prospek, misalnya New, Contacted, Qualified, Consultation, Offer, Won, dan Lost. |
| **Conversion Reporting** | Memantau conversion rate, sumber lead, response time, dan performa proses sales. |

### Output bisnis

- Inquiry dan data prospek tercatat secara terpusat.
- Status setiap prospek dapat dipantau.
- Proses follow-up lebih konsisten.
- Proses konversi dapat diukur berdasarkan sumber dan tahapan lead.

### Batas ruang lingkup

Package ini berfokus pada pengelolaan prospek dan proses konversi. Pengelolaan jadwal appointment untuk layanan utama termasuk dalam **Booking Management**. Jadwal konsultasi dapat dikelola sebagai bagian dari Lead Management apabila konsultasi merupakan tahapan sales.

---

## 4.2 Booking Management

### Tujuan

Mengelola proses booking dan appointment, termasuk ketersediaan staff serta resource operasional yang diperlukan untuk menjalankan layanan.

### Ruang lingkup proses

**Service Selection → Availability Check → Scheduling → Booking Confirmation → Appointment Management → Check-in**

### Solusi dan modul

| Modul | Fungsi |
|---|---|
| **Service Catalog** | Mengelola daftar layanan, durasi, harga, dan kebutuhan resource. |
| **Availability Management** | Mengelola ketersediaan staff, practitioner, ruangan, dan equipment. |
| **Appointment Scheduling** | Mengatur jadwal berdasarkan jenis layanan, durasi, kapasitas, dan availability. |
| **Booking Management** | Membuat, mengubah, melihat, dan membatalkan booking. |
| **Booking Confirmation** | Mengirim konfirmasi booking dan detail appointment secara otomatis. |
| **Deposit Management** | Mengelola permintaan deposit dan status pembayarannya. |
| **Reminder Automation** | Mengirim reminder sebelum appointment sesuai jadwal dan aturan yang ditentukan. |
| **Reschedule & Cancellation** | Mengelola perubahan jadwal dan pembatalan appointment. |
| **Waitlist Management** | Mengelola daftar tunggu dan menawarkan slot yang kembali tersedia. |
| **Check-in Management** | Mencatat kedatangan customer dan status appointment. |

### Output bisnis

- Jadwal appointment terorganisasi.
- Ketersediaan staff dan resource lebih mudah dipantau.
- Proses booking, konfirmasi, dan perubahan jadwal lebih konsisten.
- Risiko missed appointment dan slot kosong dapat dikurangi.
- Pemanfaatan kapasitas operasional dapat dipantau.

### Batas ruang lingkup

Package ini berfokus pada pengelolaan appointment dan kapasitas sebelum layanan dimulai. Koordinasi aktivitas setelah customer check-in termasuk dalam **Service Operations**.

---

## 4.3 Service Operations

### Tujuan

Menghubungkan proses operasional sejak customer datang sampai layanan selesai dan transaksi tercatat.

### Ruang lingkup proses

**Check-in → Intake → Service Coordination → Service Completion → Checkout → Transaction Recording**

### Solusi dan modul

| Modul | Fungsi |
|---|---|
| **Customer Check-in** | Mencatat kedatangan customer dan memvalidasi appointment. |
| **Customer Intake** | Mengelola form, informasi awal, preferensi, dan kebutuhan customer. |
| **Service Queue Management** | Mengelola antrean dan urutan layanan. |
| **Staff & Resource Coordination** | Menghubungkan customer dengan staff, practitioner, ruangan, dan equipment yang relevan. |
| **Service Status Tracking** | Memantau status layanan, misalnya Waiting, In Progress, dan Completed. |
| **Service Records** | Mencatat layanan yang diberikan, produk yang digunakan, dan riwayat kunjungan. |
| **Checkout Management** | Mengelola proses checkout setelah layanan selesai. |
| **Payment Management** | Mencatat pembayaran, metode pembayaran, dan status transaksi. |
| **Package Redemption** | Memvalidasi penggunaan paket dan mengurangi saldo sesi atau kredit sesuai layanan yang digunakan. |
| **Transaction Records** | Menyimpan invoice, receipt, refund, adjustment, dan riwayat transaksi. |
| **Operational Reporting** | Memantau volume layanan, transaksi, produktivitas, dan aktivitas operasional. |

### Output bisnis

- Aktivitas operasional customer lebih terkoordinasi.
- Status layanan dapat dipantau.
- Riwayat layanan dan transaksi lebih mudah ditelusuri.
- Proses checkout dan pencatatan pembayaran lebih konsisten.
- Aktivitas operasional dapat dianalisis melalui data.

### Batas ruang lingkup

Package ini mengelola koordinasi dan pencatatan operasional. Pelaksanaan layanan yang membutuhkan keahlian profesional, assessment, diagnosis, keputusan klinis, atau tindakan treatment tetap dilakukan oleh tenaga profesional yang berwenang.

Package ini juga tidak otomatis menggantikan POS, clinic management software, atau sistem operasional lain yang sudah digunakan klien. Integrasi dengan sistem existing menjadi pendekatan yang dapat diprioritaskan.

---

## 4.4 Customer Lifecycle

### Tujuan

Mengelola hubungan dengan customer setelah pembelian pertama untuk meningkatkan repeat purchase, customer retention, dan revenue expansion.

### Ruang lingkup proses

**Post-Service Follow-up → Customer Engagement → Rebooking / Repeat Purchase → Retention → Reactivation / Referral**

### Solusi dan modul

| Modul | Fungsi |
|---|---|
| **Customer Database** | Mengelola profil, riwayat transaksi, layanan, dan interaksi customer. |
| **Customer Segmentation** | Mengelompokkan customer berdasarkan frekuensi kunjungan, nilai transaksi, layanan, dan perilaku. |
| **Post-Service Follow-up** | Mengirim follow-up setelah layanan berdasarkan jenis layanan dan aturan yang ditentukan. |
| **Aftercare Communication** | Mengirim instruksi dan informasi aftercare yang telah disetujui oleh pihak profesional. |
| **Feedback & Review Management** | Mengumpulkan feedback dan mengelola permintaan review. |
| **Rebooking Automation** | Mengingatkan customer untuk melakukan kunjungan berikutnya berdasarkan interval atau kebutuhan layanan. |
| **Repeat Purchase Campaign** | Menjalankan campaign kepada customer berdasarkan riwayat dan segmentasi. |
| **Package & Membership Management** | Mengelola pembelian paket atau membership, saldo, sesi, masa berlaku, penggunaan, dan renewal. |
| **Customer Reactivation** | Mengidentifikasi customer yang tidak aktif dan menjalankan campaign untuk mendorong kunjungan kembali. |
| **Upsell & Cross-sell** | Menawarkan layanan, produk, atau paket tambahan yang relevan. |
| **Referral Management** | Mengelola program referral dan melacak customer yang berasal dari referral. |
| **Retention & Revenue Reporting** | Memantau repeat rate, retention, customer lifetime value, dan revenue per customer. |

### Output bisnis

- Komunikasi setelah layanan berjalan lebih konsisten.
- Peluang rebooking dan repeat purchase dapat ditindaklanjuti.
- Customer yang tidak aktif dapat diidentifikasi dan dihubungi kembali.
- Package dan membership dapat dipantau sepanjang siklus penggunaannya.
- Aktivitas retention dan revenue expansion dapat diukur.

### Batas ruang lingkup

Package ini berfokus pada aktivitas customer setelah pembelian pertama. Akuisisi dan konversi prospek baru termasuk dalam **Lead Management**. Package dan membership management mencakup pengelolaan entitlement, saldo, masa berlaku, penggunaan, dan renewal; pencatatan penggunaan pada saat checkout terhubung dengan **Service Operations**.

---

# 5. End-to-End Operating Flow

Empat package saling terhubung melalui alur operasional berikut:

```text
PROSPECT
   |
   v
[01. LEAD MANAGEMENT]
Inquiry
Lead Capture
Qualification
Follow-up / Consultation
Conversion
   |
   v
[02. BOOKING MANAGEMENT]
Service Selection
Availability Check
Scheduling
Booking Confirmation
Appointment
   |
   v
[03. SERVICE OPERATIONS]
Check-in
Customer Intake
Service Coordination
Service Completion
Checkout
Payment / Transaction Records
   |
   v
[04. CUSTOMER LIFECYCLE]
Post-Service Follow-up
Aftercare / Feedback
Rebooking
Repeat Purchase
Retention / Reactivation
Referral
   |
   v
REPEAT PURCHASE
   |
   +--------------------> kembali ke siklus customer
```

## Hubungan data dan proses antar-package

| Dari | Ke | Data atau proses yang diteruskan |
|---|---|---|
| Lead Management | Booking Management | Data customer, layanan yang dipilih, dan hasil konversi. |
| Booking Management | Service Operations | Detail appointment, layanan, jadwal, dan alokasi resource. |
| Service Operations | Customer Lifecycle | Riwayat kunjungan, layanan yang diselesaikan, transaksi, dan data customer. |
| Customer Lifecycle | Lead / Booking / Service Operations | Hasil reactivation, repeat purchase, referral, dan booking berikutnya. |

Integrasi harus menjaga konsistensi identitas customer, status proses, dan data transaksi di seluruh sistem.

---

# 6. Cross-Package Capabilities

Beberapa kemampuan dapat digunakan oleh lebih dari satu package. Kemampuan ini merupakan shared infrastructure, bukan package tambahan secara otomatis.

| Capability | Package terkait | Peran |
|---|---|---|
| **Customer Identity & Database** | Semua package | Menjaga data customer tetap konsisten di seluruh proses. |
| **Messaging & Communication** | Lead, Booking, Customer Lifecycle | Menjalankan komunikasi melalui channel yang digunakan klien. |
| **Workflow Automation** | Semua package | Mengotomatisasi proses berbasis aturan dan trigger. |
| **AI Assistant / AI Agent** | Terutama Lead dan Customer Lifecycle; sesuai kebutuhan pada package lain | Membantu menangani inquiry, klasifikasi, komunikasi, dan tugas administratif tertentu. |
| **Integration Layer** | Semua package | Menghubungkan CRM, booking software, POS, payment system, dan aplikasi existing. |
| **Reporting & Analytics** | Semua package | Menyediakan visibilitas terhadap performa proses dan hasil bisnis. |
| **Access & Role Management** | Semua package | Mengatur akses berdasarkan peran dan tanggung jawab staff. |

Implementasi setiap capability disesuaikan dengan kebutuhan, sistem existing, dan kompleksitas operasional klien.

---

# 7. Product Scope and Implementation Principles

## 7.1 Bukan penggantian seluruh software klien

Solusi tidak mengharuskan klien mengganti seluruh aplikasi yang sudah digunakan. Pendekatan implementasi dapat berupa:

- Mengintegrasikan aplikasi existing.
- Menambahkan workflow automation pada proses yang belum terotomatisasi.
- Membuat centralized database apabila dibutuhkan.
- Menyediakan dashboard untuk visibilitas operasional.
- Mengembangkan komponen khusus apabila software existing tidak mendukung proses penting.

## 7.2 Automation boundary

Automation diprioritaskan untuk aktivitas yang:

- Repetitif dan administratif.
- Memiliki aturan atau kondisi yang dapat didefinisikan.
- Membutuhkan pemindahan atau sinkronisasi data.
- Membutuhkan pengingat, notifikasi, atau follow-up.
- Membutuhkan monitoring status dan pelaporan.

Aktivitas yang membutuhkan professional expertise, clinical judgment, diagnosis, treatment decisions, atau hubungan manusia tetap berada pada pihak yang kompeten.

## 7.3 Revenue and transaction integrity

Sistem harus membedakan beberapa konsep yang tidak selalu memiliki waktu pencatatan sama:

- **Cash collected:** Uang yang sudah diterima bisnis.
- **Sales transaction:** Transaksi penjualan yang dilakukan.
- **Package / membership balance:** Hak layanan atau kredit yang masih dimiliki customer.
- **Service redemption:** Penggunaan hak layanan oleh customer.
- **Revenue recognition:** Pengakuan pendapatan berdasarkan layanan atau kewajiban yang telah dipenuhi, sesuai kebijakan akuntansi bisnis.

Contoh: customer membayar paket 10 sesi di awal. Pembayaran tersebut menambah cash collected dan mencatat penjualan paket. Setiap sesi yang digunakan perlu dicatat sebagai redemption. Saldo sesi harus tetap dapat ditelusuri. Pencatatan revenue mengikuti kebijakan akuntansi yang berlaku, bukan semata-mata waktu uang diterima.

---

# 8. Market Validation Priorities

Keempat package merupakan hipotesis yang perlu diuji pada segmen bisnis yang relevan, seperti beauty clinic, aesthetic clinic, salon, spa, nail studio, dan wellness center.

Validasi perlu menguji:

1. **Problem frequency:** Seberapa sering masalah operasional tersebut terjadi?
2. **Business impact:** Seberapa besar dampaknya terhadap conversion, kapasitas, biaya operasional, retention, atau revenue?
3. **Willingness to pay:** Apakah bisnis bersedia membayar untuk menyelesaikan masalah tersebut?
4. **Existing alternatives:** Software, tools, dan proses manual apa yang saat ini digunakan?
5. **Implementation feasibility:** Seberapa mudah package diimplementasikan pada sistem dan proses existing?
6. **Standalone value:** Apakah package memiliki nilai yang cukup jelas jika dibeli tanpa package lain?
7. **Expansion potential:** Apakah implementasi satu package membuka kebutuhan yang masuk akal untuk package lainnya?

## Area yang perlu diuji secara khusus

| Package | Hipotesis utama | Risiko atau pertanyaan validasi |
|---|---|---|
| **Lead Management** | Bisnis kehilangan prospek karena inquiry tersebar dan follow-up tidak konsisten. | Apakah masalah terbesar berada pada lead capture, response time, qualification, atau conversion? |
| **Booking Management** | Pengelolaan appointment dan kapasitas masih membutuhkan banyak koordinasi manual. | Apakah software booking existing sudah menyelesaikan masalah utama? |
| **Service Operations** | Koordinasi aktivitas harian dan pencatatan layanan/transaksi masih terfragmentasi. | Apakah kebutuhan ini dapat dipenuhi melalui integrasi POS atau clinic management software? |
| **Customer Lifecycle** | Bisnis kehilangan potensi repeat revenue karena aftercare, rebooking, dan reactivation tidak terkelola. | Apakah bisnis memiliki data customer yang cukup untuk menjalankan retention secara konsisten? |

---

# 9. Current Product Architecture

Rancangan produk saat ini terdiri dari empat package:

1. **Lead Management** — mengelola prospek sampai konversi.
2. **Booking Management** — mengelola appointment dan kapasitas.
3. **Service Operations** — mengelola koordinasi layanan dan pencatatan transaksi.
4. **Customer Lifecycle** — mengelola customer setelah pembelian untuk retention dan revenue expansion.

Package dan modul di dalamnya masih dapat berubah berdasarkan hasil validasi pasar, perbedaan operating model antar-subsektor, dan kebutuhan nyata klien.

**Status akhir dokumen:** Product Packaging v1 — Draft for Market Validation.

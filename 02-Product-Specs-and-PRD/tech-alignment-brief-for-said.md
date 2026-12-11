# Technical Alignment Brief untuk Said (D2)
## Input Domain 3 untuk Penyusunan `technical-architecture-and-stack.md` (`GAP-02`)

**Dari:** Fakhrel (Domain 3 — Product & Business Ops)  
**Kepada:** Said (Domain 2 — Solution Architecture & Technology)  
**Dokumen Acuan:** [`01-lead-management-spec.md`](./01-lead-management-spec.md) | [`02-booking-management-spec.md`](./02-booking-management-spec.md) | [`03-service-operations-spec.md`](./03-service-operations-spec.md) | [`04-customer-lifecycle-spec.md`](./04-customer-lifecycle-spec.md) | [`cross-subsector-common-patterns.md`](../01-Market-and-Subsectors/cross-subsector-common-patterns.md) | [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`–`DEC-010`)

> **Catatan Otoritas (`founder_scope_ownership.md`):** Pilihan final *tech stack*, database, bahasa pemrograman, & arsitektur integrasi sepenuhnya berada pada **otoritas Said (D2)**. Brief 1 halaman ini hanya merangkum persyaratan operasional dari 4 Package Specs agar hasil `technical-architecture-and-stack.md` langsung klop saat digabung ke **`unified-demo-prd.md`** dan paralel dengan pengerjaan **Demo GUI** oleh D3.

---

## 1. Posisi Produk terhadap `n8n` & Usulan *Pure Workflow Automation (No-AI Core v1)* (`DEC-010`)

Menanggapi diskusi bersama Hanif (D1), Domain 3 **sangat mendukung prinsip *Deterministic-First / No-AI-Required Core v1* (`DEC-010`)**:
- **~85–90% dari 60 `FR` pada 4 Package Specs adalah murni *rule-based workflow*** (webhook capture, dedup E.164, kualifikasi pakai *WhatsApp Interactive Buttons/Lists*, routing, follow-up terjadwal, Deposit TTL, reminder H-24/H-3, check-in event, atomic redemption `-1`, CPA 1999 WA receipt, aftercare, review 4–5★ vs 1–3★, rebooking & expiry).
- **Keuntungan langsung untuk tim 3 orang (40 hari full-time → part-time `DEC-005`):** nol biaya token LLM di Core v1, **0% risiko halusinasi medis** (aman terhadap MOH/LCP/KKLIU), jauh lebih cepat dibangun, dan sangat ringan dirawat saat mode part-time. **AI/Agent diposisikan sebagai *Optional Add-On (Fase 2)*** apabila kelak klien benar-benar meminta *free-text conversational bot*.

### Peran Ideal `n8n` vs 4 Kebutuhan yang Wajib Dijaga di Arsitektur Said
`n8n` sangat kuat sebagai **Workflow Orchestrator, Scheduler, Webhook Router, & Meta WhatsApp Cloud API Connector**. Namun, untuk memenuhi 4 Package Specs tanpa cacat produksi maupun hambatan di Demo GUI, mohon pertimbangkan 4 persyaratan ini saat mendesain stack di samping `n8n`:

1. **Satu Relational Database Terpusat (Layer 2 `erDiagram`):** Menyatukan `CONTACTS` (`whatsapp_e164` UK), `CONSENT_RECORDS`, `LEADS`, `APPOINTMENTS`, `SERVICE_VISITS`, `PACKAGE_ACCOUNTS`, dan `REDEMPTION_TRANSACTIONS` (`DEC-006`) agar tidak terpecah di *spreadsheet/memory* terpisah.
2. **Transaksi Atomik (*Concurrency & Ledger Integrity*):**
   - `BR-02-01` (Anti *Double-Booking* 3-Resource & *Numbing Buffer*): kunci slot harus atomik di level database/backend agar dua request bersamaan tidak bentrok.
   - `BR-03-05` & `BR-03-08` (*Atomic Package Redemption `-1`* & *Append-Only Ledger*): saldo paket tidak boleh minus dan tidak boleh *hard-delete*.
3. **Kepatuhan PDPA Amendment Act 2024 (*Data Processor*):** Enkripsi dasar, *Role-Based Access Control* (Staff vs Manager/Owner untuk *Void/Adjustment*), *unbundled `marketing_opt_in`*, dan desain agar data klinis sensitif tidak bocor di pratinjau notifikasi WA.
4. **REST / JSON API Contract Bersih untuk 5 Layar Demo GUI (D3):** Agar Fakhrel (D3) bisa langsung membangun 5 layar Demo GUI (`UI-01` s.d. `UI-05`) secara **paralel menggunakan *Mock Data Contract*** sambil Said membangun backend/database/n8n (`product-business-ops-plan.md` Bag. 10.1 & 16.2).

---

## 2. Lima Hal yang Diharapkan D3 Terjawab di `technical-architecture-and-stack.md`

Agar tahap penyusunan **`unified-demo-prd.md`** (penggabungan 4 Specs + 1 Tech Doc Said) langsung mulus tanpa bolak-balik, mohon dokumen teknis Anda mencakup 5 poin berikut:

1. **Pilihan Core Stack & Pembagian Peran Komponen:**
   - Database pilihan (mis. PostgreSQL / Supabase / lainnya), Backend/API layer (jika ada di samping `n8n`), peran spesifik `n8n`, hosting/deployment, & cara *multi-tenant / per-client isolation* (memisahkan data antar-klien demi PDPA 2024!).
2. **Rekomendasi Stack & Kontrak API untuk Demo GUI (D3):**
   - Stack antarmuka yang paling cocok menyambung ke backend pilihan Said + format autentikasi & *endpoint* dasar untuk 5 layar demo (`UI-01 Lead`, `UI-02 Booking`, `UI-03 Service Ops & Checkout`, `UI-04 Customer Lifecycle`, `UI-05 Owner Dashboard`).
3. **Estimasi Biaya Infrastruktur (Input ke Unit Economics Bagian 15):**
   - Perkiraan biaya tetap per bulan (server `n8n`, DB, hosting) vs komponen ***Pass-Through* ke klien** (Official Meta WhatsApp Cloud API conversation fees, domain/email bila ada) — penting agar D1 & D3 bisa menetapkan *Pricing Floor MYR* sebelum Pilot #1 (`GAP-03`).
4. **Strategi Integrasi 2-Tahap (*Demo 40 Hari* vs *Pilot #1 Part-Time*):**
   - Di **Demo 40 Hari (`DEC-008`: Aesthetic Clinic KL):** cukup simulasi webhook WA/IG + data dummy realistis MYR (tidak terhambat approval Meta live!).
   - Di **Pilot #1:** jalur integrasi Official Meta WhatsApp Cloud API + strategi *Overlay / Sync* untuk POS/EMR lokal Malaysia (*Kreloses, Aoikumo, Plato, Pabau, TunaiPro, Vibefam*).
5. **Catatan *Feasibility* & Pemangkasan Scope Demo (Jika Ada):**
   - Jika ada `FR` bertag *In-Scope Demo* di `A.7` keempat spec yang menurut Said terlalu berat untuk diselesaikan dalam sisa jendela 40 hari full-time, tandai langsung agar kita pangkas bersama di `unified-demo-prd.md` sebelum mulai coding!

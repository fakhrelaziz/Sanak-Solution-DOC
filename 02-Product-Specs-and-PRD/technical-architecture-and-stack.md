# Technical Architecture & Stack (`GAP-02`)

**Versi:** 0.2 (Arsip Asli D2) + **Addendum Penyelarasan D3 (`v0.3-Ready` di §11)** — menggantikan `03-stack-and-tools.md` v1.4  
**Dari:** Said (D2) **Untuk:** Fakhrel (D3), Hanif (D1)  
**Status:** Pilihan stack demo = `DECIDED (D2)` & dikonfirmasi D3 (`DEC-011`). Pilot = `PROPOSED`. Pemangkasan scope §7 = `APPROVED (D3)` dengan 5 penyesuaian terarah di §11.  
**Jawaban untuk:** [`tech-alignment-brief-for-said.md`](./tech-alignment-brief-for-said.md), 5 poin di §2 brief.  
**Dokumen Turunan Langsung:** [`unified-demo-prd.md`](./unified-demo-prd.md) (`v1.2` — Kontrak Mandiri Demo) | [`demo-qa-and-video-storyboard.md`](./demo-qa-and-video-storyboard.md) | [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md)

> **Catatan Arsip SSoT:** Bagian **§1 s.d. §10** di bawah ini merupakan **arsip utuh rancangan Said (D2) v0.2** tanpa mengubah klaim maupun status `DECIDED (D2)` / `PROPOSED` / `OPEN`. Seluruh jawaban parameter terbuka (`Q-02`, `Q-07`, `Q-08`, `Q-09`, `Q-12`), pemetaan `FR-ID`, dan 5 penyesuaian selaras 4 Package Specs dicatat terpisah pada **§11** agar batas otoritas D2 ↔ D3 tetap jernih.

| Poin brief | Dijawab di |
|---|---|
| 1. Core stack, peran komponen, multi-tenant | §1, §2, §3, §4 |
| 2. Stack GUI dan kontrak API 5 layar | §5 |
| 3. Estimasi biaya dan pass-through | §8 |
| 4. Integrasi 2 tahap (Demo vs Pilot #1) | §6 |
| 5. Feasibility dan pemangkasan scope | §7 |

---

## 1. Ringkasan keputusan

| Lapisan | Demo 40 hari (`DEC-008`) | Pilot #1 (`DEC-005`) |
|---|---|---|
| Database | PostgreSQL via **Supabase free** (cadangan: Supabase CLI lokal via Docker) — `DECIDED (D2)` | PostgreSQL terkelola atau di VPS — `PROPOSED` |
| API / backend | REST otomatis Supabase + **fungsi SQL (RPC)** untuk operasi atomik. Tanpa FastAPI — `DECIDED (D2)` | **FastAPI tipis** memegang business logic — `PROPOSED` |
| Workflow | **n8n self-host (Docker)** sebagai orchestrator saja — `DECIDED (D2)` | n8n di VPS — `PROPOSED` |
| Auth | Supabase Auth, 3 role — `DECIDED (D2)` | Evaluasi OIDC terkelola / Keycloak — `OPEN` |
| GUI | Next.js + TypeScript + Tailwind + shadcn/ui, **mock-first** — `DECIDED (D2)` (rekomendasi, D3 konfirmasi) | Sama |
| WhatsApp | **Simulator webhook** + data dummy MYR — `DECIDED (D2)` | Meta WhatsApp Cloud API resmi — `PROPOSED` |
| AI | Tidak ada (`DEC-010`) | Tidak ada. Add-on Fase 2 bila diminta klien |
| Hosting | Lokal + Vercel Hobby (hanya demo) | VPS; cek ketentuan komersial dulu (§9) |
| Monitoring | Structured JSON log + n8n execution history | + Sentry Free + Uptime Kuma |

**Kenapa tanpa FastAPI di demo:** 3 orang, 40 hari. Aturan yang benar-benar harus atomik (slot, saldo, ledger) paling aman dijaga di database. Sisanya tipis. Konsekuensinya sengaja diterima: logika di fungsi SQL bertentangan dengan prinsip "FastAPI sebagai pusat business logic" di dokumen review v0.1. Karena itu fungsi SQL ditulis **tipis dan satu tujuan**, supaya bisa dipindah ke FastAPI di pilot tanpa mengubah kontrak API (`TD-04`).

## 2. Peran komponen

| Komponen | Tugas | **Tidak** boleh |
|---|---|---|
| PostgreSQL | Satu-satunya penyimpan data master. Constraint, transaksi, RLS, ledger | Menyimpan data klinis |
| REST/RPC (Supabase → nanti FastAPI) | Kontrak untuk GUI dan n8n. Validasi. Pemeriksaan role | Memuat logika yang hanya ada di frontend |
| n8n | Penerima webhook, scheduler (reminder H-24/H-3, follow-up, deposit TTL, rebooking), pengirim WhatsApp, retry | Menyimpan data master, atau jadi satu-satunya tempat aturan bisnis penting |
| GUI | Menampilkan data dan memanggil API | Memutuskan aturan bisnis |

**Aturan alur data:** n8n selalu memanggil RPC dengan `idempotency_key`. Hasil kerja n8n (misalnya status pesan) ditulis balik ke database lewat RPC, bukan disimpan di n8n.

**Multi-tenant (per-client isolation, PDPA):** *shared schema* + kolom `tenant_id` di setiap tabel + **Row Level Security**. Klaim `tenant_id` dan `role` dibawa di JWT. Demo hanya satu tenant bisnis, tapi dua tenant dummy dipakai untuk menguji isolasi (spike `S-03`). Untuk pilot, evaluasi ulang apakah klien tertentu membutuhkan database terpisah (`Q-15`).

## 3. Empat persyaratan Fakhrel → mekanisme

### 3.1 Satu database terpusat — `DECIDED (D2)`
Semua entitas inti ada di satu database relasional (lihat §4), tidak ada di spreadsheet atau memori n8n.

### 3.2 Transaksi atomik — `DECIDED (D2)`

**`BR-02-01` anti double-booking 3-resource + numbing buffer**

- Tabel `appointment_resources(appointment_id, tenant_id, resource_id, during tstzrange)` dengan constraint `EXCLUDE USING gist (resource_id WITH =, during WITH &&)` (butuh ekstensi `btree_gist`).
- `during` sudah **termasuk numbing buffer**. *(Lihat §11.2 Penyesuaian #1 untuk pemisahan range 30m Prep vs 20m Core per baris resource).*
- Fungsi `create_appointment(...)` membuat appointment dan 3 baris resource (dokter, mesin, ruang) dalam **satu transaksi**. Jika salah satu bentrok, semuanya rollback dan hasilnya error `SLOT_CONFLICT`.
- Pembatalan menghapus baris resource pada transaksi yang sama.

**`BR-03-05` / `BR-03-08` redemption atomik dan ledger append-only**

- `redeem_package(account, idempotency_key, visit)`: sisipkan ledger `-1` dengan key unik, lalu kurangi saldo hanya jika `balance > 0`. Constraint `balance >= 0` sebagai pengaman kedua.
- Trigger menolak `UPDATE`/`DELETE` pada ledger, dan hak akses itu dicabut dari role aplikasi.
- Koreksi/void = baris kompensasi baru dengan alasan dan aktor (manager/owner saja).

### 3.3 Kepatuhan PDPA Amendment Act 2024 (sebagai *Data Processor*)

| Kebutuhan | Mekanisme | Status |
|---|---|---|
| RBAC | `staff`, `manager`, `owner`. Void/adjustment hanya manager/owner | DECIDED (D2) |
| `marketing_opt_in` terpisah | Kolom/record consent berbeda dari consent layanan. Dicek tepat sebelum pesan marketing dikirim | DECIDED (D2) |
| Data klinis tidak bocor di WhatsApp | Template memakai label layanan generik. Review template sebelum dipakai | DECIDED (D2) |
| Tidak menyimpan data klinis | EMR klien tetap source of truth | DECIDED (D2) |
| Enkripsi dasar | TLS saat transit. Enkripsi at-rest mengikuti penyedia, **diverifikasi saat setup** | NEEDS CLARIFICATION |
| Hosting lintas negara dan retensi/penghapusan | Demo hanya data dummy. **Wajib dijawab sebelum data klien nyata** (`Q-15`). Ini bukan nasihat hukum | OPEN |

### 3.4 Kontrak API bersih untuk 5 layar
Lihat §5.

## 4. Model data minimum

Semua tabel punya `tenant_id`, `created_at`, dan `updated_at` (kecuali ledger/audit, yang append-only).

| Tabel | Isi | Constraint kunci |
|---|---|---|
| `tenants`, `profiles` | Klien, user + role | Role terbatas 3 nilai |
| `contacts` | Orang | Unik `(tenant_id, whatsapp_e164)` |
| `consent_records` | Consent layanan dan `marketing_opt_in` | Riwayat, bukan satu flag yang ditimpa |
| `leads`, `lead_activities` | Peluang dan riwayat | Banyak lead per contact |
| `followup_tasks` | Tugas follow-up terjadwal | — |
| `inbound_events` | Dedup webhook | Unik `provider_message_id` |
| `services`, `resources`, `practitioner_services` | Katalog, dokter/mesin/ruang, eligibility | — |
| `appointments`, `appointment_resources` | Booking dan kunci resource | **Exclusion constraint** |
| `service_visits` | Kunjungan | Relasi ke appointment (nullable untuk walk-in) |
| `package_accounts` | Saldo dan masa berlaku | `balance >= 0` |
| `redemption_transactions` | **Ledger** | Append-only, `idempotency_key` unik |
| `scheduled_messages`, `messages` | Antrean dan log pesan, status provider | Unik `(contact, kind, ref_id)` |
| `rebooking_rules` | Interval per layanan/tenant | — |
| `outbox_events` | Event untuk n8n | Dibaca dengan `SKIP LOCKED` |
| `audit_log` | Void/adjustment, perubahan role | Append-only |

## 5. Kontrak API untuk Demo GUI (D3)

**Auth:** Supabase JWT di header `Authorization: Bearer <token>` (plus header `apikey` dari Supabase). Klaim: `tenant_id`, `role`.  
**Pola:** tabel dan view lewat `GET /rest/v1/<nama>`. Aksi lewat `POST /rest/v1/rpc/<fungsi>`.  
**Error:** JSON `{ code, message, details, hint }`. Kode bisnis ada di `message` (contoh `SLOT_CONFLICT`, `INSUFFICIENT_BALANCE`, `ROLE_NOT_ALLOWED`). Status HTTP kustom (mis. 409) diverifikasi di spike `S-01`.  
**Kerja paralel:** D2 menyerahkan fixture JSON per endpoint. D3 membangun UI terhadap fixture. Nama field dibekukan setelah D3 mereview kontrak ini. *(Lihat kontrak & 13 fixture JSON baku di [`unified-demo-prd.md`](./unified-demo-prd.md) Bagian 5 & 7).*

| Layar | Baca | Aksi |
|---|---|---|
| **UI-01 Lead** | `leads` (filter status/assignee), `lead_activities`, `followup_tasks` | `rpc/capture_lead`, `rpc/assign_lead`, `rpc/update_lead_status`, `rpc/complete_followup` |
| **UI-02 Booking** | `appointments`, `rpc/get_availability(service, date)` | `rpc/create_appointment`, `rpc/reschedule_appointment`, `rpc/cancel_appointment`, `rpc/record_deposit` |
| **UI-03 Service Ops & Checkout** | `service_visits`, `package_accounts` per contact | `rpc/check_in`, `rpc/complete_visit`, `rpc/redeem_package`, `rpc/adjust_package` (manager/owner), `rpc/send_receipt` |
| **UI-04 Customer Lifecycle** | `followup_tasks`, view paket hampir habis, view rebooking due | `rpc/record_review`, `rpc/set_marketing_opt_in`, `rpc/snooze_reminder` |
| **UI-05 Owner Dashboard** | view `v_kpi_response_time`, `v_kpi_conversion`, `v_kpi_noshow`, `v_kpi_rebooking`, `v_kpi_packages_expiring` | — (read-only) |

Contoh bentuk respons (fixture awal v0.2, bukan final):

```json
// GET /rest/v1/leads?status=eq.qualified&limit=1
[{ "id": "9f2c…", "contact": { "name": "Aina", "whatsapp_e164": "+60123456789" },
   "status": "qualified", "source": "whatsapp", "assignee_id": "b41a…",
   "first_inbound_at": "2026-12-10T10:14:00Z", "first_reply_at": "2026-12-10T10:14:07Z" }]

// POST /rest/v1/rpc/create_appointment  → bentrok
{ "code": "PT409", "message": "SLOT_CONFLICT", "details": "resource=room-2", "hint": null }
```

Definisi KPI UI-05 mengikuti [`04-customer-lifecycle-spec.md`](./04-customer-lifecycle-spec.md) dan menunggu sign-off `Q-12` *(dijawab di §11.3)*.

## 6. Strategi integrasi 2 tahap

### Tahap 1 — Demo 40 hari (`DEC-008`)

- **Tanpa approval Meta.** n8n menerima webhook palsu dengan **format payload Meta Cloud API**, supaya migrasi ke pilot hanya mengganti sumber dan secret.
- Pesan keluar ditulis ke `messages` dengan perkembangan status simulasi (`queued → sent → delivered`). Tidak ada nomor WhatsApp sungguhan.
- Data dummy realistis: nomor `+60`, harga MYR, 1 klinik, 1 treatment dengan 3 resource.
- Logging: structured JSON dengan `request_id` dan `tenant_id`. Lihat riwayat eksekusi n8n.

### Tahap 2 — Pilot #1 (`PROPOSED`)

- **WhatsApp:** Meta Cloud API resmi (langsung atau lewat BSP: `OPEN`, BSP bisa menambah biaya). Yang perlu disiapkan lebih awal karena butuh waktu: Meta Business verification, nomor, approval template, verifikasi signature webhook, jendela 24 jam, kategori pesan. Mulai begitu kandidat pilot ada (spike `S-06`).
- **POS/EMR lokal** (Kreloses, Aoikumo, Plato, Pabau, TunaiPro, Vibefam, LABÉAU, Fresha): ketersediaan API **belum terbukti**. Pendekatan bertingkat:
  1. tanpa integrasi: import/export CSV dan input manual (fallback selalu tersedia);
  2. sinkron baca-saja bila vendor menyediakan API/export;
  3. tulis balik hanya setelah divalidasi dengan vendor.
- Input yang dibutuhkan dari Hanif (`Q-10`) lewat discovery call.

## 7. Feasibility dan pemangkasan scope demo (`PROPOSED (D2)`)

Memakai kelompok fitur dari brief. **Petakan ke nomor FR setelah spec 01–04 tersedia**, sebelum `unified-demo-prd.md` dikunci. *(Pemetaan lengkap 60 FR tersedia di [`unified-demo-prd.md`](./unified-demo-prd.md) Bagian 2).*

| Fitur (per brief) | Package | Keputusan | Beban | Catatan |
|---|---|---|---|---|
| Webhook capture | 01 | IN (simulasi) | S | Format Meta |
| Dedup E.164 | 01 | IN | S | Unique + normalisasi |
| Kualifikasi tombol/list | 01 | IN, **1 alur** | M | Percabangan terbatas |
| Routing | 01 | SIMPLIFIED | S | 2 aturan (`Q-02`) |
| Follow-up terjadwal | 01 | IN | S | n8n scheduler |
| Anti double-booking 3-resource + buffer | 02 | IN | **L** | **Terberat, tapi bukti teknis utama.** 1 treatment, 3 resource, 1 buffer |
| Deposit TTL | 02 | SIMPLIFIED | S | Catat + expiry, tanpa gateway |
| Reminder H-24 / H-3 | 02 | IN | S | Simulasi kirim |
| Check-in event | 03 | IN | S | Idempotent |
| Redemption atomik + ledger | 03 | IN | M | Bukti teknis kedua |
| Receipt WA (CPA 1999) | 03 | SIMPLIFIED | S | Template generik (`Q-07`) |
| Aftercare | 04 | IN | S | 1 template |
| Review 4–5★ vs 1–3★ | 04 | SIMPLIFIED | S | **Perlakuan tautan review menunggu `Q-08`** |
| Rebooking dan expiry paket | 04 | IN | M | 2–3 interval (`Q-09`) |
| Owner dashboard | — | IN | M | 5 KPI sebagai view SQL *(+ view ke-6 di §11.2)* |
| RBAC | Semua | IN | M | 3 role |

**Di luar demo (`NOT IN MVP` untuk demo):** WhatsApp live, integrasi POS/EMR, payment gateway/refund, AI/free-text bot, form builder, queue optimization, waitlist, multi-cabang kompleks, persona Pilates, enkripsi tingkat kolom, backup/restore drill, Sentry/Uptime.

**Yang dianggap berat dan sengaja dibatasi (D2):** (1) booking 3-resource, hanya 1 treatment; (2) kualifikasi, hanya 1 alur bercabang; (3) RBAC, hanya 3 role.

## 8. Estimasi biaya (input `GAP-03`, bukan harga jual)

Angka disalin dari stack doc v1.4 dan **belum diverifikasi ulang**. Cek halaman pricing resmi saat setup. Kurs patokan Rp4.430/MYR.

### Biaya tetap per bulan

| Tahap | Rp | ≈ RM | Isi |
|---|---:|---:|---|
| Demo lokal | 0 | 0 | Docker, Supabase free/CLI lokal, n8n lokal, Vercel Hobby |
| Demo online (opsional) | 250.000–450.000 | 56–102 | VPS 2 GB + domain, data dummy |
| Pilot awal | 550.000–900.000 | 124–203 | VPS 4 GB + domain + backup dasar |
| Pilot lebih aman | 850.000–1.400.000 | 192–316 | VPS aplikasi + managed PostgreSQL |
| Opsional: n8n Cloud Starter | +400.000 | +90 | Mengurangi beban mengurus n8n sendiri |

Sentry Free, Uptime Kuma (self-host), dan structured log = Rp0 lisensi, tapi memakai resource server. Domain ±Rp150.000–350.000/tahun.

### Pass-through ke klien (WhatsApp)

| Item | Referensi rate Malaysia (v1.4) | Catatan |
|---|---|---|
| Pesan marketing | ±RM0,3467 (±Rp1.536) / pesan | Klasifikasi akhir ditentukan Meta (`Q-11`) |
| Pesan utility/authentication | ±RM0,0564 (±Rp250) / pesan | Sama |
| BSP (jika dipakai), nomor, domain/email | Tidak diketahui | Bisa menambah biaya |

Ilustrasi mekanika (bukan prediksi): 1.000 pesan utility ≈ RM56 dan 200 pesan marketing ≈ RM69 per bulan. Angka ini menunjukkan kenapa klasifikasi pesan penting untuk *pricing floor*.

**Tidak termasuk:** gaji tim, pajak, biaya implementasi, support, lonjakan penggunaan. Pricing floor MYR tetap diputuskan D1/D3 (`Q-17`). D2 hanya menyediakan input biaya.

## 9. Spike dan risiko

| ID | Spike | Tujuan |
|---|---|---|
| `S-01` | Uji paralel (≥50 request) pada `create_appointment` dan `redeem_package`. Sekalian cek status HTTP kustom | Bukti `AC-02-1`, `AC-03-1` |
| `S-02` | Webhook ganda + status pesan tidak berurutan | Bukti `AC-01-1` |
| `S-03` | Isolasi RLS dengan 2 tenant dummy | Bukti `AC-01-4` |
| `S-04` | Batas Supabase free (kuota, perilaku jika tidak aktif, pilihan region). Siapkan cadangan Supabase CLI lokal | Demo tidak mati di depan klien |
| `S-05` | Cek ketentuan lisensi n8n (Sustainable Use License) untuk model bisnis kita, dan ketentuan Vercel Hobby untuk penggunaan komersial | Demo aman. Pilot tidak melanggar lisensi |
| `S-06` | Akses Meta: Business verification, nomor, template, rate card MYR | Pilot tidak terhambat |
| `S-07` | Ketersediaan API/export POS lokal per vendor | Menentukan tingkat integrasi (`Q-10`) |

**Risiko yang harus disebut:** (a) logika di fungsi SQL harus dipindah ke FastAPI untuk pilot (`TD-04`); (b) free tier bisa membatasi atau berhenti saat tidak aktif, jadi cek sehari sebelum demo; (c) n8n self-hosted memakai lisensi dengan batas penggunaan, jadi **wajib dicek sebelum pilot berbayar**; (d) Vercel Hobby ditujukan untuk penggunaan non-komersial, jadi cukup untuk demo, **jangan** untuk pilot tanpa dicek; (e) PDPA lintas negara (`Q-15`).

## 10. Batas klaim dokumen ini

- Spec 01–04, Decision-Log, dan [`founder_scope_ownership.md`](../00-Strategy-and-Governance/founder_scope_ownership.md) belum dibaca D2 saat v0.2 ditulis. Semua rujukan `BR`/`FR`/`DEC` di §1–§9 bersumber dari kutipan brief.
- Tidak ada kode yang sudah dijalankan saat v0.2 ditulis. Semua mekanisme (exclusion constraint, RLS, status HTTP kustom) berstatus rancangan sampai spike `S-01` s.d. `S-03` lolos.
- Angka biaya dan ketentuan layanan pihak ketiga harus diverifikasi saat setup.

---

## 11. D3 Review & Alignment Addendum (`v0.3-Ready` — Fakhrel D3)

**Tanggal Review:** 2026-12-11 | **Status:** `APPROVED BY D3 (Seluruh Detail Kontrak Demo Dikonsolidasikan di unified-demo-prd.md v1.2 — DEC-011 & DEC-012)`

### 11.1 Konfirmasi D3 atas Keputusan & Pemangkasan Scope Said
- **Demo GUI Stack (`DEC-011`):** D3 **menyetujui** `Next.js + TypeScript + Tailwind + shadcn/ui` (*mock-first* melawan 13 Frozen JSON Fixtures di [`unified-demo-prd.md`](./unified-demo-prd.md) Bagian 7).
- **Arsitektur Demo Tanpa FastAPI (`TD-04`):** D3 **menyetujui** strategi pragmatis Supabase REST + fungsi SQL RPC tipis & satu-tujuan untuk Demo 40 hari agar tim 3 orang tidak kehilangan waktu, dengan migrasi ke FastAPI di Pilot tercatat sebagai `TD-04`.
- **Pemangkasan Scope §7:** D3 **menyetujui seluruh pemangkasan `NOT IN MVP` Demo** (1 klinik, 1 layanan utama multi-resource, 1 alur kualifikasi, 3 role, tanpa live WA/POS/payment gateway/waitlist/multi-cabang/Pilates/Sentry) dengan **5 penyesuaian terarah di §11.2**.

### 11.2 Ringkasan 5 Penyesuaian Terarah (D3 → D2)
1. **Split Numbing Buffer (`BR-02-02`):** Gunakan tabel `appointment_resources` yang sudah ada dengan 4 baris lock — **1 Prep Resource (`[T+0, T+30m)`)** + **3 Core Resources (`[T+30m, T+50m)`)** agar Dokter LCP tidak terblokir saat numbing.
2. **Safety Escalation & Human Takeover (`BR-01-02`):** Status `needs_human_clearance`, `leads.bot_paused`, proyeksi `contacts.needs_human_clearance`, & error `PT422 SAFETY_CLEARANCE_REQUIRED`.
3. **Revenue Integrity & Atomic Checkout (`DEC-001`, `BR-03-06`):** Satukan checkout menjadi 1 transaksi atomik **`rpc/complete_checkout`** (memanggil `rpc/redeem_package` internal + `deposit_applied_myr` + retail `cash_collected_myr` + outbox `receipt.wa_send` & `visit.completed`), tetap ekspos `rpc/redeem_package` untuk Spike `S-01`, dan tambah view ke-6 **`v_kpi_revenue_integrity`**.
4. **Penempatan 1-Tap `rpc/check_in` di `UI-02` (`DEC-006`):** Pemicu utama check-in berada di `UI-02` (idempoten, menciptakan kartu `UI-03`); `p_appointment_id = null` mendukung *Walk-in Check-in* opsional di `UI-03`.
5. **Closed-Loop Review Routing Bersih (`Q-08`):** Tabel khusus `reviews`; 4–5★ → tautan Google Review; 1–3★ → Private Manager Alert (tanpa kalimat koersif).

### 11.3 Pointer SSoT Tunggal Kontrak Implementasi Demo (Anti-Duplikasi `DEC-007`)
Agar tidak ada duplikasi tabel skema/RPC di dua dokumen, seluruh spesifikasi operasional yang mengikat untuk pembangunan Demo 40 Hari berada pada **1 file mandiri [`unified-demo-prd.md`](./unified-demo-prd.md) (`v1.2`)**:
- **Delta Skema DB Minimum (di atas §4 v0.2) & Jawaban `Q-02`, `Q-07`, `Q-08`, `Q-09`, `Q-12`:** Lihat `unified-demo-prd.md` **§5.2**.
- **Signature 16 SQL RPC, 8 SQL Views (`period_key`), & 5 Workflow n8n (`WF-01`–`WF-05`):** Lihat `unified-demo-prd.md` **§5.3 – §5.5**.
- **5 Acceptance Criteria (`AC-01-1`, `AC-01-4`, `AC-02-1`, `AC-03-1`, `AC-04-1`):** Lihat `unified-demo-prd.md` **§6.1**.
- **Seed Dataset 4 Karakter MY & 13 Frozen JSON Fixtures (Strict JSON):** Lihat `unified-demo-prd.md` **§7.1 – §7.2**.

### 11.4 Pilot #1 Hard Gates (Tercatat Resmi di `DEC-012`)
Seluruh risiko Pilot yang diidentifikasi Said di §9 dikunci menjadi **gerbang wajib sebelum menerima data klien nyata/berbayar**:
1. **`S-05` Lisensi Komersial:** Audit syarat komersial **n8n Sustainable Use License** (pastikan skema hosting per-klien/internal tidak melanggar klausul SaaS/multi-tenant) dan **dilarang memakai Vercel Hobby** untuk klien berbayar.
2. **`Q-15` PDPA 2024 Cross-Border Hosting:** Pilih region **Singapore (SG) / Malaysia (MY)** untuk PostgreSQL & backup + tetapkan kebijakan retensi & penghapusan data pelanggan sebelum data klien asli masuk (evaluasi dedicated DB per klien jika dibutuhkan).
3. **`S-06` Lead Time Meta WhatsApp:** Mulai verifikasi Meta Business & approval template segera setelah prospek Pilot #1 masuk tahap proposal; verifikasi rate card MYR resmi (`Q-11`).
4. **`Q-10` Discovery POS/EMR Lokal:** Dijalankan Hanif (D1) menggunakan 4 pertanyaan wajib pada [`package-boundary-quick-reference.md`](./package-boundary-quick-reference.md) Bagian 4.

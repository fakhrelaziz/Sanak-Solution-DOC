# Demo QA Checklist & User-Perspective Video Storyboard (`v1.2`)

**Pengguna Utama:** Fakhrel (D3 — QA & Produksi Video Demo) & Hanif (D1 — Review Narasi & Outreach Komersial)  
**Dokumen Induk Kontrak Engineering (Seed, 16 RPC, 8 Views & 13 Frozen JSON Fixtures):** [`unified-demo-prd.md`](./unified-demo-prd.md) (`v1.2`)  
**Keputusan Terkunci Terkait:** [`Decision-Log.md`](../00-Strategy-and-Governance/Decision-Log.md) (`DEC-001`, `DEC-005`, `DEC-008`, `DEC-010`, `DEC-011`)

> **Pemisahan Audiens SSoT (`DEC-007`):** Seluruh spesifikasi teknis, skema DB, Seed Dataset 4 karakter, dan 13 Frozen JSON Fixtures kini berada 100% di [`unified-demo-prd.md`](./unified-demo-prd.md) agar Said (D2) cukup memegang 1 file mandiri. Dokumen ini difokuskan khusus untuk **Gate C QA** dan **Produksi Video Demo + Klip Outreach D1**.

---

## 1. Demo QA & Pre-Recording Verification Checklist (Hari 34–35)

*Wajib seluruh kotak dicentang sebelum Fakhrel mulai merekam Video Demo:*

- [ ] **Seluruh 5 Acceptance Criteria Lulus (`AC-01-1`, `AC-01-4`, `AC-02-1`, `AC-03-1`, `AC-04-1`):** Spikes `S-01`–`S-04` PASS (50x parallel lock & redeem, dedup webhook, RLS 2 tenant, cadangan Supabase CLI lokal siap H-1).
- [ ] **End-to-End Golden Path Tanpa Error Konsol:** Seluruh alur `UI-01 → UI-02 → UI-03 → UI-04 → UI-05` berjalan mulus di browser (resolusi **1920×1080**, zoom 100%) tanpa error konsol, *layout shift*, atau angka `NaN`.
- [ ] **Bukti Visual 6 Nilai Jual Inti Tampil Jelas di Layar:**
  1. `UI-01`: Simulator tombol kualifikasi deterministik + *Approved Price-Range Card* (*Sarah Lim*, 7 dtk) + banner merah *Aina Rahman* (`needs_human_clearance` + `Bot Paused`).
  2. `UI-02`: Timeline memperlihatkan **1 Prep `[10:00–10:30]`** terpisah dari **3 Core `[10:30–10:50]`**, error `SLOT_CONFLICT` saat diuji bentrok, `Pending Deposit RM100 → Paid`, dan **1-Tap `Check-In`**.
  3. `UI-03` (Kartu #1 — *Sarah Lim*): Checkout Ala-Carte RM600 **− RM100 Deposit Applied = RM500 Cash Collected**.
  4. `UI-03` (Kartu #2 — *Chloe Tan*): Atomic Split Checkout **Redeem `-1` (`5 → 4`, RM600)** + **Recovery Cream RM180 DuitNow QR (`Cash Collected = RM180`)** + preview **WA Balance Receipt CPA 1999 (`Q-07`)** + tombol `Adjust Package` terblokir untuk `staff` (`PT403`).
  5. `UI-04`: *Chloe Tan* (**5★ → Google Review link** + Rebooking `H+30`/`H+45`) vs *Mei Ling Tan* (**1/5 expiring** + **2★ Private Manager Alert** diselesaikan oleh Manager).
  6. `UI-05`: Role Switcher ke **`owner`** + filter `30d` memperlihatkan 6 kartu KPI dengan pemisahan tegas **`Cash Collected (RM38,950)`**, **`Deposit Applied (RM4,300)`**, dan **`Redeemed Service Value (RM27,600)`**.
- [ ] **Nol Jargon Teknis & Data 100% Realistis MY:** Tidak ada istilah *Supabase, n8n, SQLSTATE, RLS, UUID mentah* yang tampil di layar utama pengguna; seluruh format nomor `+60` & mata uang `RM` rapi.
- [ ] **Review 15 Menit Lintas-Founder:** Hanif (D1) memvalidasi ketajaman cerita bagi prospek Malaysia, dan Said (D2) memvalidasi akurasi klaim teknis.

---

## 2. Video Demo Utama — User-Perspective Storyboard (**4:00 – 4:30 Menit**)

*Sudut pandang: Pemilik & Tim Operasional **Lumière Aesthetic Clinic (Kuala Lumpur)** — Bahasa narasi: **English (Malaysia-friendly, natural, zero tech jargon)** atau versi Bahasa Melayu/Indonesia sesuai target prospek Hanif.*

| Segmen | Durasi | Layar & Role | Aksi Klik di Layar | Narasi Inti (*Outcome-Driven*) |
|---|---|---|---|---|
| **1. Hook: 4 Kebocoran Revenue** | `0:00 – 0:30` | Intro visual ringkas (1 slide bersih) | Tunjukkan 4 kebocoran klinik: (1) chat IG/WA telat balas, (2) bentrok mesin/dokter + no-show, (3) deposit & saldo paket manual/ambigu, (4) pasien hilang pasca treatment. | *"Most aesthetic clinics already spend heavily on ads — yet lose 20–30% of revenue inside daily operations. We built a modular revenue infrastructure that works alongside your existing POS/EMR without forcing a painful migration."* |
| **2. Lead Speed, Buttons & Safety (`01 Lead`)** | `0:30 – 1:20` | `UI-01` (`staff` → `manager`) | Klik `Simulate Inbound WA` untuk *Sarah Lim* → tampil 3 tombol kualifikasi deterministik + *Approved Price-Range Card* (`7s`). Sorot *Aina* (*"5 months pregnant"*) → banner merah `Needs Human Clearance` + `Bot Paused` → klik `Convert to Booking` pada *Sarah*. | *"Every WhatsApp & IG inquiry gets an accurate deterministic flow in seconds — zero risky AI hallucination. The moment a patient mentions pregnancy or clinical symptoms, automation freezes automatically and routes straight to your clinic manager."* |
| **3. Split Lock, Deposit & Check-In (`02 Booking`)** | `1:20 – 2:10` | `UI-02` (`staff`) | Pilih *Pico Laser* 10:00 untuk *Sarah* → sorot **10:00–10:30 Prep Bed** terpisah dari **10:30–10:50 Dr. Ong + PicoSure + Room A** → uji 1x bentrok (`Slot Conflict`) → konfirmasi booking (`Pending Deposit RM100`) → klik `Verify Deposit (Paid)` → tunjukkan badge `WA Reminder H-24/H-3` → klik **1-Tap `Check-In`**. | *"Notice our doctor isn't blocked during the 30-minute numbing prep — maximizing LCP doctor utilization while making double-booking impossible at the database level. Automated deposit tracking and reminders slash no-shows, and one tap checks Sarah straight into operations."* |
| **4. Deposit Offset & Split Redemption (`03 Service Ops`)** | `2:10 – 3:10` | `UI-03` (`staff`) | Kartu *Sarah* muncul di `Waiting` → geser progres & tunjukkan **Deposit Offset (`RM600 − RM100 Deposit = RM500 Net Cash`)**. Lalu buka kartu **Chloe Tan** (`Ready for Checkout`, paket `5/5`): eksekusi **Split Checkout — Redeem `-1` (`5→4`, RM600)** + **Recovery Cream RM180 DuitNow QR** → sorot **`Cash Collected: RM180`** vs **`Redeemed Value: RM600`** → preview **WA Balance Receipt CPA 1999** *(tunjukkan 1 detik tombol `Adjust Package` terkunci bagi staff)*. | *"On Sarah's checkout, her RM100 deposit offsets automatically so cash is never double-counted. On Chloe's package session, one atomic click deducts a session, collects RM180 for retail cream separately from redeemed service value, and sends an instant WhatsApp balance receipt for CPA 1999 transparency."* |
| **5. Lifecycle & Owner Dashboard (`04` + `05`)** | `3:10 – 3:55` | `UI-04` → `UI-05` (`manager` → `owner`) | Di `UI-04`, buka profil *Chloe* (`4/5 sesi`, Aftercare terkirim, **Review 5★ → Google Review link**, Rebooking `H+30`/`H+45`). Buka *Action Queue*: *Mei Ling* (`1/5`, 12 hari lagi) + **2★ Private Manager Alert**. Switch ke **`owner`** → buka `UI-05` (`30d` filter, 6 KPI Dashboard). | *"Post-visit care, 5-star Google review routing, and 30-day rebooking run automatically — while any 1-to-3 star feedback alerts your manager privately for fast recovery. As the owner, you see response speed, no-show rate, expiring packages, and true cash vs deposit vs redeemed value in one 5-minute daily view."* |
| **6. Modular Land-and-Expand CTA** | `3:55 – 4:25` | Ringkasan 4 Modul + CTA | Tampilkan 4 kotak modular (*01 Lead, 02 Booking, 03 Service Ops, 04 Lifecycle*) dengan highlight *"Start with 1 Wedge Package in 4–6 weeks"*. | *"You don't need to buy everything at once or rip out your current clinic software. Start with the single biggest leakage point — usually Lead Conversion or Customer Lifecycle — and expand modularly. Book a free 30-minute Operational Leakage Audit with us to map your exact numbers."* |

---

## 3. Skrip Potongan Klip Outreach (**60 – 90 Detik** — Khusus Cold Outreach Hanif D1)

| Detik | Visual Cepat (Screen Recording) | Narasi Singkat & Tajam |
|---|---|---|
| `0:00 – 0:15` | Close-up `UI-01` (*Sarah* tombol kualifikasi `7s` + banner merah *Aina* `"pregnant"` → `Bot Paused`) | *"Quick question for aesthetic clinic owners in Malaysia: how many IG/WhatsApp leads wait hours for a reply — and how do you make sure automation never gives risky medical answers?"* |
| `0:15 – 0:42` | Potongan cepat `UI-02` (split 30m Prep + 20m Dr. Ong/PicoSure + RM100 Deposit) → `UI-03` (Checkout Deposit Offset + Split Redeem `-1` & RM180 + WA Balance Receipt) | *"We built a WhatsApp-first Revenue Infrastructure that sits alongside your existing EMR/POS: multi-resource booking that frees your doctor during numbing prep, automatic deposit offsets, atomic package redemption that separates cash from redeemed sessions, and instant WhatsApp balance receipts."* |
| `0:42 – 0:68` | Potongan `UI-04` (5★ Google Review / 2★ Manager Alert + Rebooking H+30) → `UI-05` (6 KPI Owner Dashboard) | *"Plus automated doctor-approved aftercare, private manager alerts for low ratings, and a clean owner dashboard showing real cash collected vs expiring package liability."* |
| `0:68 – 0:82` | Slide CTA ringkas | *"You can start with just 1 package — Lead Management or Customer Lifecycle — without changing your current system. Reply 'AUDIT' and we'll map your clinic's revenue leakage in 30 minutes."* |

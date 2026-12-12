# Sanak Solution — Single Source of Truth (SSoT)

**Model Bisnis:** B2B Productized Revenue System & Infrastructure Provider (*Beauty & Wellness SMBs — Phase 1: Malaysia, Phase 2: Singapore*)  
**Tim Inti (3 Founder):** Domain 1 (*Commercial & Market Dev*) | Domain 2 — Said (*Solution Architecture & Tech, dual-hat FDE/MTS*) | Domain 3 (*Product & Business Ops*)

---

## Peta 6 Folder SSoT

| Folder | Isi Utama | Owner Utama |
|---|---|---|
| [`00-Strategy-and-Governance/`](./00-Strategy-and-Governance/) | Strategi inti, ICP v1.0, Founder Ownership, Master Plan Domain 3, dan **`Decision-Log.md`**. | Bersama / D3 |
| [`01-Market-and-Subsectors/`](./01-Market-and-Subsectors/) | Dokumen riset proses bisnis per subsektor Beauty & Wellness (`subsector-*.md`) & catatan validasi discovery Apify. | D3 & D1 |
| [`02-Product-Specs-and-PRD/`](./02-Product-Specs-and-PRD/) | `product-packaging-v1.md`, **4 Dokumen Spesifikasi Package**, **1 Dokumen Teknis (Said)**, **1 Unified Demo PRD Mandiri (`v1.2`)**, & **QA Checklist + Video Storyboard**. | D3 & Said (D2) |
| [`03-Ops-Templates-and-SOPs/`](./03-Ops-Templates-and-SOPs/) | 4 Template siap pakai (`ops-templates/`) dan 5 *Minimum Viable SOPs* (`SOP-01` s.d. `SOP-05`). | D3 |
| [`04-Clients/`](./04-Clients/) | Folder kerja per klien (`Client-001-[Nama]/`) berisi Discovery, SOW/CR, Delivery Tracker, & ROI Review. | D3 |
| [`05-Backlog-and-Metrics/`](./05-Backlog-and-Metrics/) | `Unified-Feedback-Backlog`, *Effort & Unit Economics Log*, dan *Monthly 12-KPI Scorecard*. | D3 |

> **Kode demo (di luar 6 folder SSoT, karena bukan dokumen):** [`demo-web/`](./demo-web/) — GUI Demo `UI-01`–`UI-05` (Next.js, mock-first). Cara menjalankan ada di `demo-web/README.md`.

---

## Akses Cepat Dokumen Paling Sering Dibuka

- **Keputusan Tim Terkunci:** [`Decision-Log.md`](./00-Strategy-and-Governance/Decision-Log.md)
- **Master Plan Domain 3 (20 Bagian):** [`product-business-ops-plan.md`](./00-Strategy-and-Governance/product-business-ops-plan.md)
- **Target Pasar & Kriteria Kualifikasi:** [`ICP.md`](./00-Strategy-and-Governance/ICP.md)
- **Pembagian 3 Domain Founder:** [`founder_scope_ownership.md`](./00-Strategy-and-Governance/founder_scope_ownership.md)
- **Katalog Awal 4 Package:** [`product-packaging-v1.md`](./02-Product-Specs-and-PRD/product-packaging-v1.md)
- **Pegangan Komersial D1 (Batas 4 Package + Input `Q-10`/`GAP-03`):** [`package-boundary-quick-reference.md`](./02-Product-Specs-and-PRD/package-boundary-quick-reference.md)
- **Arsitektur Teknis & Stack (`GAP-02` — Said v0.2 + Addendum D3):** [`technical-architecture-and-stack.md`](./02-Product-Specs-and-PRD/technical-architecture-and-stack.md)
- **Unified Demo PRD (`v1.2` — 1 File Mandiri untuk Said D2 & GUI D3):** [`unified-demo-prd.md`](./02-Product-Specs-and-PRD/unified-demo-prd.md)
- **Demo QA Checklist & Storyboard Video (D3 & D1):** [`demo-qa-and-video-storyboard.md`](./02-Product-Specs-and-PRD/demo-qa-and-video-storyboard.md)
- **Template Riset Subsektor & Discovery (Tahap 1):** [`01-subsector-process-and-discovery-kit.md`](./03-Ops-Templates-and-SOPs/ops-templates/01-subsector-process-and-discovery-kit.md)
- **Template 4 Package Specs & Demo PRD (Tahap 2–3):** [`02-package-spec-and-demo-prd-template.md`](./03-Ops-Templates-and-SOPs/ops-templates/02-package-spec-and-demo-prd-template.md)

---

## 3 Aturan Kebersihan SSoT
1. **Satu File, Satu Lokasi:** Jangan simpan versi "final_v2_revisi" di chat WhatsApp atau folder pribadi — perbarui langsung file di folder SSoT ini.
2. **Keputusan Lintas-Founder Wajib Masuk `Decision-Log.md`:** Keputusan penting (harga, scope, arsitektur, pengecualian pilot) dicatat 1 baris agar tidak diperdebatkan ulang dua minggu kemudian.
3. **Gunakan *Relative Links*:** Saat menautkan antar-dokumen di dalam workspace, gunakan tautan relatif (mis. `../00-Strategy-and-Governance/ICP.md`) agar tetap berfungsi di laptop ketiga founder.

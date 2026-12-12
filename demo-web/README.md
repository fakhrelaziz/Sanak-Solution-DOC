# Demo Web — Lumière Aesthetic Clinic (UI-01 s.d. UI-05)

Implementasi GUI [`unified-demo-prd.md`](../02-Product-Specs-and-PRD/unified-demo-prd.md) (`v1.2`) — Next.js 14 (App Router) + TypeScript + Tailwind + **shadcn/ui**, *mock-first* melawan 13 Frozen JSON Fixtures di `src/mocks/` (`FIX-00A` s.d. `FIX-05`).

## Menjalankan
```bash
cd demo-web
cp .env.example .env.local     # NEXT_PUBLIC_USE_MOCK_DATA=true (default)
npm install
npm run dev                    # http://localhost:3000
```
Pindah ke Supabase + n8n cukup dengan `NEXT_PUBLIC_USE_MOCK_DATA=false` + isi kunci di `.env.local` (Gate C, Hari 32–35).

## Peta layar
| Route | Layar | File |
|---|---|---|
| `/leads` | UI-01 Lead Inbox | `src/app/leads/page.tsx` |
| `/bookings` | UI-02 Booking & Capacity | `src/app/bookings/page.tsx` |
| `/operations` | UI-03 Service Queue & Checkout | `src/app/operations/page.tsx` |
| `/lifecycle` | UI-04 Customer 360 & Action Queue | `src/app/lifecycle/page.tsx` |
| `/dashboard` | UI-05 Owner Dashboard (owner/manager) | `src/app/dashboard/page.tsx` |

Semua panggilan data lewat `src/lib/adapter.ts` (satu-satunya pintu `rpc()` / `view()` / `kpis()`).

## Urutan demo yang didukung mock (Golden Path)
1. **Leads** — Inbound: Sarah → 3 tombol kualifikasi + kartu harga → Inbound: Aina (banner merah) → Convert to Booking (Sarah).
2. **Bookings** — pilih slot 10:00 → book Sarah (deposit RM100) → klik lagi slot yang sama untuk menguji `SLOT_CONFLICT` → Verify Deposit → Check-In.
   *(Opsional, di luar alur video)* **Reschedule**: setelah `Confirmed`, klik `Reschedule` → pilih 10:30 → konfirmasi (status tetap Confirmed). Memilih slot yang berlabel *booked* menampilkan `SLOT_CONFLICT` dan booking lama tidak berubah.
3. **Service Queue** — Sarah baru muncul di *Waiting* setelah check-in; Chloe sudah di *Ready for Checkout*. Checkout keduanya; `Adjust Package` terkunci untuk staff.
4. **Customers** — Simulate 5★ / 2★ per pasien; tab Action Queue (alert privat hanya Manager/Owner).
5. **Owner Dashboard** — ganti role ke owner, filter `30d`.

## Komponen UI (shadcn/ui — `DEC-011`, `DEC-013`)
- Komponen disalin ke `src/components/ui/` (style `default`, base color `slate`, CSS variables; konfigurasi di `components.json`): `button`, `badge`, `card`, `dialog`, `select`, `tabs`, `checkbox`, `label`, `input`, `textarea`, `alert`, `skeleton`, `sonner`. Primitif: Radix UI; ikon: `lucide-react`; toast: `sonner`.
- Token tema ada di `src/app/globals.css` (`--primary` = indigo-600 supaya tampilan Lumière tetap). Varian tambahan proyek: `Button` → `success`; `Badge` → `red` / `green` / `amber` / `blue`.
- `src/components/async-button.tsx` = `AsyncButton`, komposisi di atas `Button` yang terkunci + spinner selama `onClick` async berjalan (anti klik ganda pada RPC).
- `src/components/shell.tsx` hanya berisi *app shell* (header, role switcher, toast context), `useApi`, `ErrBox`, dan helper format (`hum`, `myr`, `myt`, `src`).
- Menambah komponen baru: salin source resmi komponen shadcn ke `src/components/ui/` (atau `npx shadcn@latest add <nama>` bila jaringan mengizinkan; `components.json` sudah siap).

## Catatan perilaku mock
- Mock hanya mensimulasikan *response* fixture; penegakan aturan sebenarnya tetap di PostgreSQL/RPC (lihat PRD §3.2).
- Hanya periode `30d` yang punya data di dashboard; `7d`/`all` sengaja kosong (0, tanpa `NaN`).
- Reset state: tombol `reset` di header.

## Belum dikerjakan / utang
- `Walk-in Check-in` (UI-03, opsional) — belum ada fixture-nya.
- `Reschedule` di Demo hanya untuk booking `confirmed`; `cancellation_cutoff_hours` & `max_reschedule_count` (`BR-02-06`) tidak ditegakkan (`DEFERRED` ke Pilot). Bentuk respons live `reschedule` perlu dikonfirmasi Said (D2) — lihat `DEC-013`.
- Dialog/Select/Tabs (Radix) belum diuji dengan pembaca layar; uji aksesibilitas ditunda.
- Mode live belum diuji: view `alerts`, `consent`, `appointments`, `reviews` di adapter perlu dipetakan ke tabel/view Said saat wiring (Gate C).
- Belum diuji visual di 1920×1080 ([QA checklist](../02-Product-Specs-and-PRD/demo-qa-and-video-storyboard.md) Bag. 1).

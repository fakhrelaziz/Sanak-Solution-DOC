# Supabase Cloud — setup untuk Sanak

## Status integrasi

Folder ini sengaja **tidak** mengklaim menyediakan migration database siap produksi. Dokumen arsitektur di `02-Product-Specs-and-PRD/technical-architecture-and-stack.md` menyebutkan rancangan tabel, RLS, RPC, dan view, tetapi bukan SQL migration yang dapat langsung dieksekusi. README `demo-web` juga menyatakan live mode belum diuji dan beberapa view perlu dipetakan.

Karena itu, jangan menjalankan `NEXT_PUBLIC_USE_MOCK_DATA=false` dulu. Jalankan demo dengan mock sampai seluruh schema, fungsi RPC, view, dan autentikasi diselaraskan dengan `demo-web/src/lib/adapter.ts`.

## Membuat project

1. Buka https://supabase.com/dashboard dan login.
2. Pilih **New project**.
3. Pilih organisasi, beri nama misalnya `sanak-demo`, buat database password yang kuat, dan pilih region yang sesuai.
4. Tunggu provisioning selesai.
5. Buka **Project Settings → API** (atau bagian API Keys pada dashboard versi baru).
6. Salin Project URL dan anon/publishable key. Jangan pernah menyalin `service_role`/secret key ke frontend atau file yang di-commit.
7. Simpan URL dan anon key ke `infrastructure/.env` pada variabel `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Sebelum mengaktifkan live mode

Gunakan `technical-architecture-and-stack.md` §4–§5 dan `unified-demo-prd.md` sebagai spesifikasi, lalu buat dan review migration SQL untuk:

- seluruh tabel domain, termasuk `tenant_id` dan relasi;
- constraints transaksi (termasuk exclusion constraint resource booking);
- RLS policies dan role/JWT claims;
- RPC yang benar-benar dipanggil adapter;
- view lifecycle dan KPI yang dibaca adapter;
- seed data demo yang sesuai fixture.

Penting: PRD dan kode saat ini memiliki perbedaan nama kontrak. Contoh di PRD/arsitektur mencakup `complete_visit`/`redeem_package`, sedangkan adapter memanggil `complete_checkout`; README menyatakan mapping view `alerts`, `consent`, `appointments`, dan `reviews` belum selesai. Rekonsiliasi daftar fungsi dan payload dahulu. Jangan membuat tabel/RPC tebakan hanya agar request tidak error.

## Pemeriksaan awal project

Di Supabase SQL Editor, query aman untuk memeriksa koneksi database:

```sql
select current_database() as database_name,
       current_user as connected_role,
       now() as checked_at;
```

Query ini hanya memeriksa koneksi dan tidak membuat atau mengubah schema.

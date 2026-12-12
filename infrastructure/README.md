# Opsi A — Sanak Web + n8n Docker, Supabase Cloud

## Prasyarat

- Docker Engine + Docker Compose plugin (Linux), atau Docker Desktop + WSL2 (Windows).
- Akun Supabase Cloud.
- Terminal di root repository `Sanak-Solution-DOC`.

## 1. Siapkan environment

```bash
cd infrastructure
cp .env.example .env
```

Edit `.env`. Ganti `N8N_ENCRYPTION_KEY` dengan secret acak panjang. Contoh membuatnya di Linux:

```bash
openssl rand -hex 32
```

Salin hasilnya ke `.env`. Jangan commit `.env` ke Git.

Untuk pertama kali, biarkan:

```dotenv
NEXT_PUBLIC_USE_MOCK_DATA=true
```

Supabase URL dan anon key boleh dikosongkan saat uji mock. Cara membuat project dijelaskan di `../supabase/README.md`.

## 2. Build dan jalankan

Dari folder `infrastructure`:

```bash
docker compose config
docker compose up -d --build
docker compose ps
```

Buka:

- Sanak Web: http://localhost:3000
- n8n: http://localhost:5678

Saat pertama membuka n8n, buat akun owner melalui halaman setup. Simpan kredensial dengan aman.

## 3. Lihat log dan matikan

```bash
docker compose logs -f sanak-web
docker compose logs -f n8n
# menghentikan container, data volume tetap tersimpan
docker compose down
# menghentikan dan menghapus volume n8n (HAPUS DATA WORKFLOW)
docker compose down -v
```

## 4. Uji n8n webhook simulator

Aplikasi memanggil URL webhook melalui browser, sehingga untuk penggunaan lokal URL-nya menggunakan `http://localhost:5678/...` (bukan nama service `n8n`, karena browser host tidak dapat resolve nama container).

1. Login ke n8n.
2. Buat workflow baru.
3. Tambahkan node **Webhook** dengan HTTP Method `POST` dan Path `sanak-inbound`.
4. Tambahkan node **Respond to Webhook** (atau konfigurasi response pada Webhook) untuk mengembalikan JSON sederhana, misalnya `{ "received": true }`.
5. Hubungkan Webhook ke Respond to Webhook, simpan, lalu aktifkan workflow.
6. URL production webhook seharusnya `http://localhost:5678/webhook/sanak-inbound`.

Catatan: workflow ini hanya membuktikan penerimaan webhook. Belum menjalankan alur bisnis WF-01 atau memanggil RPC Supabase. Jangan menganggapnya sebagai integrasi inbound WhatsApp siap pakai.

## 5. Supabase Cloud

Ikuti `../supabase/README.md`. Setelah memperoleh Project URL dan anon/publishable key, isi variabel terkait di `.env` lalu rebuild karena variabel `NEXT_PUBLIC_*` dipasang saat build Next.js:

```bash
docker compose up -d --build
```

Tetap gunakan `NEXT_PUBLIC_USE_MOCK_DATA=true` sampai schema/RPC/view dan auth live selesai diimplementasikan dan diuji. Jangan memasukkan `service_role` key atau JWT rahasia ke variabel `NEXT_PUBLIC_*`.

## 6. Perubahan environment setelah edit

Variabel `NEXT_PUBLIC_*` di Next.js dibundel saat `npm run build`. Karena itu setiap perubahan variabel tersebut memerlukan rebuild image:

```bash
docker compose up -d --build sanak-web
```

## 7. Windows

1. Install Docker Desktop dan aktifkan WSL2 backend.
2. Buka repository dari terminal WSL atau PowerShell.
3. Jalankan perintah Compose yang sama dari folder `infrastructure`.
4. Buka URL localhost yang sama di browser Windows.

## Catatan keamanan sebelum dipakai di internet

- Compose ini ditujukan untuk development/demo lokal, bukan konfigurasi production publik.
- n8n port 5678 diekspos ke host untuk demo lokal; jangan expose langsung ke internet tanpa HTTPS, autentikasi, reverse proxy, backup, dan hardening.
- Gunakan versi image n8n yang dipin dan diuji untuk deployment tim/production; `latest` dipakai di starter ini agar mudah mulai.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` adalah key publik yang tetap wajib dilindungi RLS. Jangan pernah gunakan service-role key di browser.
- Kode adapter saat ini membaca demo JWT dari `NEXT_PUBLIC_DEMO_JWT_*`, yang membuatnya terlihat di browser. Jangan isi token rahasia di sana. Live mode memerlukan refactor autentikasi server-side sebelum digunakan dengan data nyata.

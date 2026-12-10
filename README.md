# LolosASN — AI-Powered CPNS Tryout & Study Planner

Platform persiapan seleksi CPNS independen berbasis Next.js App Router, Tailwind CSS, Supabase PostgreSQL, dan Gemini API.

## Fitur Utama

- **Landing Page Edukatif (Bahasa Indonesia):** Hero dengan pratinjau ilustrasi interaktif, keunggulan produk, cara kerja, katalog paket tryout, FAQ aksesibel, dan disclaimer transparansi.
- **AI Study Planner:** Asesmen multi-langkah anonim (tanpa login/NIK) + kuis diagnostik singkat opsional (3 soal TWK, TIU, TKP).
- **Arsitektur Hybrid AI + Logika Deterministik:**
  - Logika sistem (`lib/recommendation.ts`) mengontrol validasi input, ketersediaan paket, harga dari database, batas budget, alokasi menit belajar harian, dan pemilihan paket paling efisien (tidak pernah otomatis mendorong paket termahal).
  - Gemini API (`lib/ai.ts`) menyusun narasi personal dan rencana belajar 7 hari dalam format JSON tervalidasi (`zod`).
  - Fallback deterministik (`lib/fallback.ts`) aktif otomatis jika API AI tidak tersedia atau gagal, dengan label transparan `"Rekomendasi Sistem Standar (Fallback)"`.
- **Simulasi Checkout Minat Pemesanan:** Modal ringan untuk mencatat minat paket ke tabel `orders` (`status = 'pending'`) tanpa memproses transaksi pembayaran nyata.

## Variabel Lingkungan

Salin `.env.example` menjadi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash-lite
```

## Setup Database Supabase

1. Buat project baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor** dan jalankan seluruh isi file [`supabase/schema.sql`](./supabase/schema.sql).
   - Script ini membuat tabel `packages`, `assessments`, dan `orders`.
   - Mengaktifkan Row Level Security (RLS) pada semua tabel.
   - Memasukkan data awal paket `Basic` (Rp29.000), `Intensive` (Rp59.000), dan `Premium` (Rp99.000).
3. Salin **Project URL**, **anon public key**, dan **service_role key** ke `.env.local`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Verifikasi Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deployment ke Vercel

1. Push repository ke GitHub/GitLab/Bitbucket.
2. Import project di [Vercel](https://vercel.com/new).
3. Tambahkan seluruh environment variables dari `.env.example` di **Project Settings → Environment Variables**.
   - Pastikan `SUPABASE_SERVICE_ROLE_KEY` dan `GEMINI_API_KEY` tidak memiliki prefix `NEXT_PUBLIC_`.
4. Klik **Deploy**.

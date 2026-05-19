# Sinar Abadi — Setup & Deployment Guide

## Stack
- **Frontend/Backend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Spreadsheet**: Google Sheets API (service account)
- **Auth**: JWT cookie (single admin)
- **Deploy**: Vercel

---

## 1. Supabase Setup

1. Buat project baru di [supabase.com](https://supabase.com)
2. Buka **SQL Editor** → jalankan seluruh isi `supabase/migration.sql`
3. Salin dari **Settings → API**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

## 3. Local Development

```bash
# Clone & install
npm install

# Copy env
cp .env.example .env.local
# Edit .env.local dengan value asli

# Run dev server
npm run dev
```

---

## 4. Deploy ke Vercel

1. Push project ke GitHub
2. Import di [vercel.com](https://vercel.com)
3. Di **Environment Variables**, tambahkan semua variable dari `.env.example`
4. Deploy — Vercel otomatis detect Next.js

> **Tip GOOGLE_PRIVATE_KEY di Vercel**: paste value `private_key` dari JSON langsung (dengan newline literal), Vercel akan handle escaping-nya.

---

## 5. Admin Login

Set di `.env.local` / Vercel env:
```
ADMIN_USERNAME=admin
ADMIN_PASSWORD=password-yang-kuat
JWT_SECRET=random-string-min-32-karakter
```

Akses: `yourdomain.com/admin/login`

---

## URL Structure

| URL | Halaman |
|-----|---------|
| `/` | Landing page |
| `/reservasi` | Buat reservasi |
| `/check` | Cek reservasi |
| `/admin/login` | Login admin |
| `/admin/dashboard` | Dashboard admin |

---

## API Endpoints

| Method | URL | Keterangan |
|--------|-----|-----------|
| GET | `/api/reservations?date=YYYY-MM-DD` | Slot availability |
| POST | `/api/reservations` | Buat reservasi baru |
| GET | `/api/check-reservation?phone=xxx` | Cek reservasi by phone |
| POST | `/api/admin` | Login admin |
| DELETE | `/api/admin` | Logout admin |
| GET | `/api/admin/dashboard?date=YYYY-MM-DD` | Data hari (auth required) |
| GET | `/api/admin/dashboard?year=Y&month=M` | Data kalender (auth required) |

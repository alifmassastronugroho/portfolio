# Portfolio | Alif Mas Sastro Nugroho

Situs portofolio pribadi satu halaman yang dibangun dengan Next.js App Router. Berisi profil, keahlian teknis, proyek, pengalaman, dan formulir kontak dalam satu alur scroll dengan navigasi yang mengikuti posisi pembaca.

## Teknologi

| Bagian | Yang dipakai |
| --- | --- |
| Framework | Next.js 16.3.5 (App Router) |
| UI | React 19.2.8 |
| Bahasa | TypeScript 5 |
| Styling | Tailwind CSS 4 lewat `@tailwindcss/postcss` |
| Ikon | lucide-react |
| Linting | ESLint 9 + eslint-config-next |
| Font | Inter dan JetBrains Mono dari Google Fonts |

## Fitur

- Preloader saat halaman pertama dimuat
- Navigasi sticky dengan penanda section aktif dan smooth scroll
- Animasi mengetik untuk pergantian role di bagian Hero
- Scroll reveal dan animasi bertahap pada kartu
- Grid 23 skill dengan bar progres per kategori
- Carousel pada bagian Journey
- Formulir kontak yang mengirim email lewat API route `src/app/api/contact/route.ts` (Resend), dengan validasi sisi server, honeypot anti-spam, serta pesan sukses/gagal inline tanpa alert browser
- Tema warna terpusat lewat blok `@theme` di `globals.css`

## Struktur folder

```
portfolio/
├── public/
│   ├── alif.jpg
│   └── *.svg
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Preloader.tsx
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Process.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Journey.tsx
│   │   ├── SoftSkills.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── hooks/
│       ├── useActiveSection.ts
│       ├── useJourneyCarousel.ts
│       ├── useScrollReveal.ts
│       └── useTypingAnimation.ts
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

Semua section dirangkai di `src/app/page.tsx`. Setiap section adalah satu komponen mandiri.

## Menjalankan di lokal

Prasyarat: Node.js 20.9 atau lebih baru. Next.js 16 tidak lagi mendukung Node.js 18.

1. Clone repo

```bash
git clone https://github.com/alifmassastronugroho/portfolio.git
cd portfolio
```

2. Install dependensi

```bash
npm install
```

3. Jalankan server pengembangan

```bash
npm run dev
```

4. Buka http://localhost:3000

## Konfigurasi email formulir kontak

Formulir di section Contact mengirim data ke `POST /api/contact`, lalu API route memvalidasi input dan meneruskan pesan ke inbox melalui [Resend](https://resend.com). Tanpa konfigurasi, API mengembalikan `500 EMAIL_NOT_CONFIGURED` dan formulir menampilkan pesan gagal.

1. Buat akun Resend dan API key di <https://resend.com/api-keys>.
2. Salin `.env.example` menjadi `.env.local`, lalu isi:

   ```bash
   RESEND_API_KEY=re_...
   RESEND_FROM_EMAIL=Portfolio <onboarding@resend.dev>
   CONTACT_EMAIL=alifmassastronugroho@gmail.com
   ```

   - `CONTACT_EMAIL` adalah inbox tujuan semua pesan formulir.
   - `RESEND_FROM_EMAIL` harus alamat yang terverifikasi di Resend. Tanpa domain sendiri, `onboarding@resend.dev` hanya bisa mengirim ke email pemilik akun Resend (cocok untuk uji coba). Untuk produksi, verifikasi domain Anda di dashboard Resend dan gunakan alamat seperti `Portfolio <hello@domainanda.com>`.
   - Jangan pernah memakai prefix `NEXT_PUBLIC_` untuk `RESEND_API_KEY`; key hanya dibaca di server.
3. Jalankan `npm run dev` dan kirim pesan uji dari section Contact. Pesan muncul di inbox `CONTACT_EMAIL` dan formulir menampilkan konfirmasi sukses.

### Deploy ke Vercel

Set variabel yang sama di **Vercel → Project → Settings → Environment Variables** (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_EMAIL`), lalu **redeploy** agar variabel terbaca. Cek cepat tanpa UI:

```bash
curl -X POST https://domain-anda/api/contact \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","lastName":"","email":"anda@example.com","message":"Pesan uji"}'
```

Respons `200` berarti email diteruskan ke Resend; `400` berarti validasi menolak; `500 EMAIL_NOT_CONFIGURED` berarti environment variable belum terbaca (redeploy setelah menyimpan).

## Script

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan dengan Turbopack |
| `npm run build` | Build produksi |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | Menjalankan ESLint |

Turbopack aktif secara default di Next.js 16, jadi flag `--turbopack` tidak diperlukan lagi.

## Deploy

Cara paling singkat adalah lewat Vercel. Import repo ini, biarkan pengaturan default Next.js, lalu deploy. Build command `next build`, output ditangani otomatis.

## Kontak

alifmassastronugroho@gmail.com


This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

## Gerbang Verifikasi Lokal Pra-Deploy: `tsc --noEmit`, `npm run lint` & `npm run build`
Definisi: Static Type Check (npx tsc --noEmit) memeriksa kompatibilitas tipe data seluruh proyek tanpa menghasilkan output kompilasi; Linter (npm run lint) menginspeksi kepatuhan aturan kualitas & hooks React melalui ESLint CLI (catatan Next.js 16: perintah next lint resmi dihapus!); Production Bundler (npm run build dengan Turbopack) merakit bundel akhir.

Mode npm run dev hanya mengompilasi halaman saat dikunjungi (lazy). Akibatnya bug global seperti params belum di-await atau pemakaian useSearchParams() tanpa <Suspense> sering lolos saat coding namun meledak di Build Container Vercel. Lulus 3 gerbang ini di lokal menjamin proses deploy mulus.

# 1. Verifikasi seluruh tipe TypeScript (tanpa menghasilkan file build)
npx tsc --noEmit

# 2. Jalankan ESLint CLI (catatan Next.js 16: perintah "next lint" telah dihapus!)
npm run lint

# 3. Uji Turbopack production build & Static/Dynamic route manifest sebelum push
npm run build

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

Link Google Drive Saya : https://drive.google.com/drive/folders/1UikMvTgTFAaCQzeUR1FQhVLKaNgRqQno?usp=sharing

# Portofolio Muhammad Nabil Bassalam (Modern Editorial · Hardened)

Desain arsitektural modern tanpa efek AI slop, dilengkapi terminal profil interaktif, scroll-spy, animasi reveal halus, dan lightbox sertifikat dengan navigasi panah kiri/kanan keyboard.

## Keamanan
- Zero library JS/CSS eksternal (tanpa Tailwind CDN).
- Zero inline `<script>` & zero inline `onclick`.
- CSP super ketat tanpa `'unsafe-inline'` di `script-src` maupun `style-src` (lihat `_headers` & `vercel.json`).
- Statis & read-only — pembaruan sertifikat melalui `git commit` & `git push` dengan 2FA GitHub aktif.

## Cara Deploy
- **Cloudflare Pages / Netlify**: unggah isi folder ini, kosongkan Build Command, output directory `.`.
- **Vercel**: hubungkan repo GitHub, preset `Other`, root `.`.

<p align="center">
  <img src="public/logo.svg" alt="Savora Logo" width="88" height="88">
</p>

<h1 align="center">Savora</h1>

<p align="center">
  <strong>Smart Personal Finance & Savings Tracker</strong>
</p>

<p align="center">
  Website resmi Savora — dibangun dengan <a href="https://vitejs.dev">Vite</a> + Vanilla JavaScript.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-beta-22C55E?style=flat-square">
  <img src="https://img.shields.io/badge/build-vite-646CFF?style=flat-square">
  <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square">
</p>

---

## ✨ Tentang

Ini adalah repository untuk **website resmi Savora** — halaman landing yang memperkenalkan fitur, tampilan, dan cara mengunduh aplikasi Savora (aplikasi pencatat keuangan pribadi berbasis PWA).

Repo ini **berbeda** dari repo aplikasi Savora itu sendiri — di sini hanya berisi website promosi/landing page-nya.

## 🛠️ Tech Stack

- ⚡ [Vite](https://vitejs.dev) — build tool & dev server
- 🍦 Vanilla JavaScript — tanpa framework
- 🎨 CSS murni — memakai design token yang sama dengan aplikasi Savora
- 🖼️ SVG — untuk logo & ikon, ringan dan tajam di semua ukuran layar

## 📂 Struktur Folder

```
savora-website/
├── public/
│   ├── logo.svg
│   └── favicon.svg
├── src/
│   ├── assets/        # ikon-ikon fitur (SVG)
│   ├── main.js         # entry JavaScript
│   └── style.css        # semua styling
├── index.html
├── vite.config.js
└── package.json
```

## 🚀 Menjalankan Secara Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan dev server
npm run dev

# 3. Buka di browser
http://localhost:5173
```

## 📦 Build untuk Produksi

```bash
npm run build
```

Hasil build otomatis masuk ke folder `dist/`, siap di-deploy ke Netlify, Vercel, GitHub Pages, atau hosting statis apa pun.

Untuk preview hasil build secara lokal:

```bash
npm run preview
```

## 🎨 Brand Colors

| Warna | Hex |
|---|---|
| Primary (hijau) | `#22C55E` |
| Primary Dark | `#16A34A` |
| Background | `#0F172A` |
| Surface | `#1E293B` |

## 📄 Lisensi

MIT — bebas dipakai dan dimodifikasi.

---

<p align="center">Dibuat dengan 💚 untuk pengelolaan keuangan yang lebih baik.</p>

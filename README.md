# Nida's Birthday Wonderland 💗🎂

Website ulang tahun interaktif spesial untuk **Nida Aulina** (lahir **1 Januari 2001**, merayakan usia **26 tahun** pada **1 Januari 2027**).

Dibangun sebagai single-page interactive mini-game tanpa backend, tanpa database, tanpa login—langsung siap dijalankan dan dipublikasikan ke **GitHub Pages**!

## ✨ Fitur Utama

1. **Scene 1 — A Little Surprise**: Animasi gift box interaktif dengan confetti kecil dan transisi halus.
2. **Scene 2 — The Birthday Mission**: Tiga tombol interaktif yang playful (salah satunya sedikit menghindar di desktop saat didekati mouse, namun tetap mudah diklik di smartphone & keyboard).
3. **Scene 3 — A Letter for Nida**: Amplop segel hati yang dapat dibuka, diikuti animasi typing surat ulang tahun di atas kertas bergaris estetik (dengan tombol skip *Show Full Letter*).
4. **Scene 4 — Make a Wish!**: Kue ulang tahun SVG dua tingkat warna pink & cream dengan stroberi, lilin angka **26** menyala & glowing effect, animasi asap, confetti explosion, party popper kiri-kanan, serta **dua cara meniup lilin**:
   - Tombol manual **"Blow the Candles! 🌬️"**
   - Deteksi hembusan mikrofon opsional **"Blow with Your Breath"** (hanya aktif setelah izin pengguna, aman fallback ke tombol manual jika ditolak/tidak didukung).
5. **Scene 5 — The Big Celebration**: Perayaan penuh dengan confetti berulang, party popper, balon terbang, latar meriah, dan tombol **Replay the Surprise 💗**.
6. **Ekstra Interaktif**:
   - Balon dekoratif dapat di-drag!
   - Navigasi swipe kiri/kanan di smartphone untuk scene yang sudah terbuka.
   - Progress indicator interaktif di bagian atas.
   - Musik kotak musik "Happy Birthday" opsional (Web Audio API, **tidak autoplay**).
   - Tombol pause/play animasi latar & dukungan `prefers-reduced-motion`.

## 🛠️ Tech Stack

- **React.js** + **Vite** (JavaScript)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion**
- **Lucide React**
- **Canvas Confetti**

## 🚀 Cara Instalasi & Menjalankan Lokal

```bash
npm install
npm run dev
```

Lalu buka URL yang tampil di terminal (biasanya `http://localhost:5173`).

Untuk mencoba build produksi secara lokal:

```bash
npm run build
npm run preview
```

## 🌐 Cara Deploy ke GitHub Pages

Project ini sudah dikonfigurasi dengan:
- `base: './'` di [vite.config.js](./vite.config.js) sehingga aset otomatis aman di URL `https://<username>.github.io/<nama-repo>/` maupun custom domain tanpa masalah 404.
- Workflow otomatis di [.github/workflows/deploy.yml](./.github/workflows/deploy.yml).

### Langkah-langkah:
1. Buat repository baru di GitHub (contoh: `nidas-birthday-wonderland`).
2. Push seluruh isi folder project ini ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Nida's Birthday Wonderland"
   git branch -M main
   git remote add origin https://github.com/<username>/<nama-repo>.git
   git push -u origin main
   ```
3. Buka repository di GitHub → masuk ke **Settings** → **Pages**.
4. Pada bagian **Build and deployment** → **Source**, pilih **GitHub Actions**.
5. Tunggu beberapa saat sampai workflow selesai (cek tab **Actions**).
6. Website akan langsung live di `https://<username>.github.io/<nama-repo>/` 🎉

---

Made with love, just for Nida Aulina. 💗

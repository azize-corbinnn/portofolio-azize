# Portofolio Pribadi (React + Vite + Tailwind CSS v4)

## Cara menjalankan
```bash
npm install
npm run dev
```
Buka http://localhost:5173

## Sebelum dipakai, edit data berikut:
- `src/data/profile.js` — nama, peran, bio, pendidikan, link sosial media
- `src/data/skills.js` — daftar skill Frontend / Backend / Tools
- `src/data/projects.js` — daftar proyek (judul, deskripsi, stack, gambar, link)
- `public/profile.jpg` — ganti dengan foto kamu (hapus profile.jpg.txt)
- `public/projects/*.svg` — ganti dengan screenshot asli tiap proyek (boleh .jpg/.png, tinggal ubah ekstensi di projects.js)

## Build untuk produksi
```bash
npm run build
```
Hasil build ada di folder `dist/`, siap di-deploy ke Vercel/Netlify.

# JSosCe

Situs latihan OSCE dari JStudyC: pretest, materi, simulasi OSCE, dan rubrik peer simulation, dikelompokkan per kurikulum (Kurikulum 2021 untuk angkatan 2021–2025, Kurikulum 2026 untuk angkatan 2026). Dibuat dengan React, TypeScript, React Router, Vite, dan CSS.

Rencana kerja lengkap ada di `../WORKFLOW-JSOSCE.md`.

## Menjalankan

Butuh Node.js yang mendukung Vite 6 (diuji dengan Node 24).

```text
npm ci
npm run dev
```

```text
npm test
npm run build
npm run preview
```

`npm run build` menjalankan pemeriksaan TypeScript, build Vite, lalu `scripts/prerender.ts` yang membuat entry HTML per rute agar tautan langsung tetap bisa dibuka di hosting statis.

## Struktur

```text
public/brand/          logo JSC (dipakai sebagai mask berwarna) dan favicon
src/styles.css         sistem desain v2: token biru tua–kuningan, tema gelap/terang
src/scene/circuit.ts   scene three.js sirkuit OSCE (dimuat lazy di beranda)
src/pages/Home.tsx     beranda: HUD, kamera per seksi, pilihan kurikulum, demo rubrik
src/data/curricula.ts  ringkasan kurikulum dan daftar stase untuk sirkuit
src/components/        Brand (logo, toggle tema), StationDirectory
src/pages/Materials    Sumber Belajar (tautan checklist, PPT, video per stase)
src/data/              materials.json, material-stations.json
src/lib/               theme, materials, stations
docs/                  bahan konten (mis. daftar alat per stase)
tests/                 tes data dan pencarian materi
```

## Tema

Mode gelap default; pilihan pengguna disimpan di `localStorage` (`jsosce_theme`). Warna diatur lewat token di `src/styles.css`, lihat `DESIGN.md`.

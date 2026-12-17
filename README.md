# JoSCe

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

## Rute

```text
/                                            landing page + taman rumah kaca saat fajar (three.js, mengikuti gulir)
/kurikulum/2021 | /kurikulum/2026            dialihkan ke dashboard OSCE pertamanya
/kurikulum/:tahun/sumber                     checklist, PPT, video digabung per topik (2021–2024, tanpa duplikat)
/kurikulum/:tahun/:osce                      dashboard: daftar stase + topik
/kurikulum/:tahun/:osce/:stase               dashboard dengan stase itu terbuka
/kurikulum/:tahun/:osce/:stase/:modul        pretest | materi | simulasi | peer | sumber
/materi, /materi/:angkatan/:fase             arsip tautan asli per angkatan
/simulasi-3d/jantung                         simulasi 3D first-person stase pemeriksaan jantung (prototipe)
```

Di mode dev, tambahkan `?demo=1` pada halaman modul untuk mencoba komponen dengan konten contoh (`src/content/demo.ts`, tidak ikut build produksi).

## Akun dan progres

JoSCe memakai akun JStudyC (project Supabase yang sama). Tombol **Masuk** di menu atas membuka form email dan password; pendaftaran tetap di JStudyC.

- Tanpa login, progres disimpan di browser (`localStorage`).
- Setelah login, progres pretest, materi, dan simulasi ikut tersimpan di tabel `osce_progress` (satu baris per akun) dan digabung dengan progres yang sudah ada di perangkat. Riwayat peer tidak dikirim dan tetap di perangkat.
- Tabel dan aturan RLS-nya ada di `supabase/osce_progress.sql`. Jalankan sekali di Supabase Dashboard → SQL Editor.
- Kodenya ada di `src/lib/akun.ts` (login), `src/lib/sinkron.ts` (sinkron), dan `src/components/Akun.tsx` (tombol dan dialog).

## Struktur

```text
public/brand/              favicon
src/assets/                logo dan foto bunga
src/styles.css             sistem desain: putih, kaca, dan natural
src/scene/taman.ts         scene three.js rumah kaca (dimuat lazy di beranda)
src/components/Bunga.tsx   foto bunga yang muncul saat hover
src/data/osce/             model data: types, skills (registri skill + alias topik arsip), curricula
src/content/skills/        konten per skill (pretest, materi, simulasi, rubrik) — satu file per skill
src/content/manifest.ts    modul yang tersedia per skill (dicek tes)
src/lib/osce.ts            pencarian, URL, penggabungan sumber per skill
src/lib/scoring.ts         skor pretest, simulasi, rubrik, bel timer, ringkasan peer
src/lib/progress.ts        progres di localStorage (per skill) + riwayat peer (per stase)
src/components/osce/       PretestRunner, MateriView, SimulasiRunner, PeerRubric, StationTimer, PdfViewer
src/content/station-checklists.ts  checklist per stase (KKD 1) dari content-src/<osce>/<stase>.json
public/checklist/          PDF checklist asli yang dibuka di viewer
src/pages/Latihan.tsx      dashboard, halaman latihan, sumber
src/pages/Home.tsx         beranda (landing page, gerakan gulir)
src/pages/Materials.tsx    arsip per angkatan
src/sim3d/jantung/         simulasi 3D jantung: kasus & anatomi (kasus.ts), nilai 15 item checklist (skor.ts), ruang OSCE (ruang.ts), model manusia (manusia.ts), suara sintetis, alur station (game.ts)
public/sim3d/jantung/      model pasien & penguji (GLB) dan suara dialog (mp3)
scripts/sim3d/             perakit model manusia dari aset MakeHuman
docs/                      bahan konten (mis. daftar alat per stase)
tests/                     tes data, rute, skor, dan kecocokan konten
```

## Menambah konten

1. Buat `src/content/skills/<skill-id>.ts` yang `export default` objek `SkillContent` (lihat `src/data/osce/types.ts`). Konten olahan AI memakai `status: 'draft'`.
2. Daftarkan jumlah modulnya di `src/content/manifest.ts`.
3. Jalankan `npm test`: tes memastikan manifest cocok, kunci jawaban valid, dan alur simulasi tidak putus.

Rubrik peer OSCE Fase I dibuat dengan `node scripts/import-osce-fase-1.mjs` dari `content-src/osce-fase-1/` (salinan 31 checklist resmi angkatan 2024; aturan salin di README folder itu). Kejanggalan checklist dicatat di `docs/checklist-osce-fase-1-catatan.md`.

Peer OSCE KKD 1 memakai contoh checklist OSCE Semester 1 2026, satu checklist per stase. PDF aslinya ada di `public/checklist/osce-kkd-1/stase-0N.pdf` dan bisa dibuka lewat viewer di situs (`src/components/osce/PdfViewer.tsx`, pdf.js dimuat hanya saat viewer dibuka). Salinan terstrukturnya di `content-src/osce-kkd-1/stase-0N.json` dibaca langsung oleh `src/content/station-checklists.ts` (tanpa skrip impor), dan stase dihubungkan lewat field `checklist` di `src/data/osce/curricula.ts`. Stase lain yang kelak punya checklist per stase cukup memakai pola yang sama.

Pretest, materi, dan simulasi ditulis per skill di `content-src/konten/<skill>.json` (aturan isi di README folder itu) lalu digabung dengan `node scripts/import-konten.mjs`. Konten ini murni untuk latihan dan tidak perlu ditinjau dosen; catatan pengecekannya ada di `docs/tinjauan-konten/`.

Skill yang sama dipakai di semua kurikulum yang merujuknya, jadi konten cukup ditulis sekali. Stase baru cukup ditambahkan di `src/data/osce/curricula.ts`.

## Aset simulasi 3D

- Model pasien dan penguji (`public/sim3d/jantung/*.glb`) dirakit oleh `scripts/sim3d/bangun_manusia.py` dari aset MakeHuman 1.1 (mesh dasar, target, rangka, rambut, pakaian, tekstur kulit). Aset MakeHuman dirilis dengan pengecualian CC0, jadi bebas dipakai tanpa atribusi; kredit tetap dicantumkan di menu simulasi. Cara mengunduh sumbernya ada di kepala skrip.
- Suara dialog (`public/sim3d/jantung/suara/*.mp3`) dibuat dengan ElevenLabs. Bunyi jantung, perkusi, bel, dan stetoskop disintesis langsung di browser (`suara.ts`).

## Tema

Hanya tema terang. Warna diatur lewat token di `src/styles.css`, lihat `DESIGN.md`.

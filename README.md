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

## Rute

```text
/                                            beranda + scene sirkuit
/kurikulum/2021 | /kurikulum/2026            daftar OSCE per kurikulum
/kurikulum/:tahun/sumber                     checklist, PPT, video digabung per topik (2021–2024, tanpa duplikat)
/kurikulum/:tahun/:osce                      grid stase + modul tersedia + progres
/kurikulum/:tahun/:osce/:stase               ringkasan stase
/kurikulum/:tahun/:osce/:stase/:modul        pretest | materi | simulasi | peer | sumber
/materi, /materi/:angkatan/:fase             arsip tautan asli per angkatan
```

Di mode dev, tambahkan `?demo=1` pada halaman modul untuk mencoba komponen dengan konten contoh (`src/content/demo.ts`, tidak ikut build produksi).

## Struktur

```text
public/brand/              logo JSC (mask berwarna) dan favicon
src/styles.css             sistem desain v2: token biru tua–kuningan, tema gelap/terang
src/scene/circuit.ts       scene three.js sirkuit OSCE (dimuat lazy di beranda)
src/data/osce/             model data: types, skills (registri skill + alias topik arsip), curricula
src/data/curricula.ts      ringkasan untuk beranda, diturunkan dari model
src/content/skills/        konten per skill (pretest, materi, simulasi, rubrik) — satu file per skill
src/content/manifest.ts    modul yang tersedia per skill (dicek tes)
src/lib/osce.ts            pencarian, URL, penggabungan sumber per skill
src/lib/scoring.ts         skor pretest, simulasi, rubrik, bel timer, ringkasan peer
src/lib/progress.ts        progres di localStorage (per skill) + riwayat peer (per stase)
src/components/osce/       PretestRunner, MateriView, SimulasiRunner, PeerRubric, StationTimer
src/pages/Latihan.tsx      halaman kurikulum, OSCE, stase, sumber
src/pages/Home.tsx         beranda
src/pages/Materials.tsx    arsip per angkatan
docs/                      bahan konten (mis. daftar alat per stase)
tests/                     tes data, rute, skor, dan kecocokan konten
```

## Menambah konten

1. Buat `src/content/skills/<skill-id>.ts` yang `export default` objek `SkillContent` (lihat `src/data/osce/types.ts`). Konten olahan AI memakai `status: 'draft'`.
2. Daftarkan jumlah modulnya di `src/content/manifest.ts`.
3. Jalankan `npm test`: tes memastikan manifest cocok, kunci jawaban valid, dan alur simulasi tidak putus.

Mini OSCE Semester 4 dibuat ulang dengan `node scripts/import-mini-osce.mjs "<folder repo JStudyC>"`: item rubrik dari `content-src/mini-osce-2026/` (salinan PDF FINAL), kasus dan catatan kompetensi dari JStudyC. Kejanggalan di PDF asli dicatat di `docs/rubrik-mini-osce-2026-catatan.md`.

Rubrik peer OSCE Fase I dibuat dengan `node scripts/import-osce-fase-1.mjs` dari `content-src/osce-fase-1/` (salinan 31 checklist resmi angkatan 2024; aturan salin di README folder itu). Stase OSCE KKD 1 yang materinya sama memakai rubrik ini sebagai "checklist pinjaman" sampai checklist 2026 terbit. Kejanggalan checklist dicatat di `docs/checklist-osce-fase-1-catatan.md`.

Pretest, materi, dan simulasi ditulis per skill di `content-src/konten/<skill>.json` (aturan isi di README folder itu) lalu digabung dengan `node scripts/import-konten.mjs`. Konten berstatus draft sampai ditinjau dosen/asisten; catatan peninjauan dan hal yang perlu diputuskan ada di `docs/tinjauan-konten/`.

Skill yang sama dipakai di semua kurikulum yang merujuknya, jadi konten cukup ditulis sekali. Stase baru cukup ditambahkan di `src/data/osce/curricula.ts`.

## Tema

Mode gelap default; pilihan pengguna disimpan di `localStorage` (`jsosce_theme`). Warna diatur lewat token di `src/styles.css`, lihat `DESIGN.md`.

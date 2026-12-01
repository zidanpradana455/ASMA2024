---
name: JSosCe
description: Sistem visual JSosCe v2, situs latihan OSCE dari JStudyC. Satu keluarga dengan JStudyC v2, dengan konsep sendiri: denah blueprint sirkuit OSCE.
colors:
  dark:
    bg: "#040A1C"
    bg-2: "#081430"
    text: "#EFE9D8"
    gold: "#E2B23C"
    gold-strong: "#F4D27A"
    scene-line: "#E2B23C"
    scene-grid: "#3A63B8"
  light:
    bg: "#F3EEE0"
    bg-2: "#E9E2CF"
    text: "#0A1A3F"
    gold: "#835F07"
    scene-line: "#17336B"
    scene-hi: "#B8860B"
  shared:
    gold-fill: "#E2B23C"
    on-gold: "#06102A"
typography:
  display: "Fraunces (opsz 144), roman 400 + italic 300 untuk aksen emas"
  body: "Schibsted Grotesk 400–700"
  mono: "IBM Plex Mono 400–600 untuk label, nomor, timer, tombol"
---

# JSosCe — sistem visual v2

## Hubungan dengan JStudyC

JStudyC v2 memakai point cloud yang berubah wujud (joglo → DNA → sel), aksen lime, dan Geist/Instrument Serif. JSosCe mengambil bahasa yang sama (tata letak editorial, label mono bernomor, satu scene WebGL yang bereaksi pada kursor dan scroll, wordmark besar di footer), tetapi konsepnya sendiri:

- **Sirkuit OSCE sebagai denah blueprint.** Bilik stase digambar dengan garis (pintu, bed periksa, meja penguji) di atas grid biru tua. Bukan point cloud.
- **Peserta** berupa cahaya emas yang berkeliling dari stase ke stase. Satu stase = 10 menit yang dipadatkan, dengan tiga bel: mulai, sisa 3 menit, selesai.
- **Palet kuningan + biru tua** dan tipografi Fraunces · Schibsted Grotesk · IBM Plex Mono.
- **Tidak ada** unsur brand atau visual guideline ASMA.

## Scene (`src/scene/circuit.ts`)

- three.js 0.170, dimuat lazy hanya di beranda (chunk terpisah).
- Kamera berpindah per seksi (`data-scene` di `Home.tsx`): `hero` (overview), `kurikulum` (lebih tinggi), `booth` (masuk ke bilik aktif, peserta berhenti), `plan` (tampak atas samar di belakang rubrik), `outro`.
- Interaksi: arahkan ke bilik → tooltip nama stase; klik → bel; seret → putar sirkuit; pilih kurikulum → tata letak 14 bilik ↔ 8 + 2 istirahat (bilik istirahat bergaris putus); hover daftar stase → bilik disorot.
- Warna dibaca dari token CSS `--scene-*` dan diperbarui saat tema berganti.
- Aman: tanpa WebGL → latar grid CSS; `prefers-reduced-motion` → scene diam, render hanya saat berubah, tanpa layar pembuka; tab tersembunyi → loop berhenti; frame lambat → pixel ratio turun ke 1; layar portrait → kamera mundur menurut rasio layar.

## Komponen

- **Pembuka**: "Membaca soal 00:30 → 00:00" (sekali per sesi), menunggu scene siap.
- **HUD hero**: sirkuit & kurikulum (kiri atas), stase aktif (kanan atas), sisa waktu + 3 kotak bel (kanan bawah), bracket sudut.
- **Papan stase**: strip mono berjalan; stase yang sedang dikunjungi peserta menyala emas.
- **Tombol utama**: isi emas dengan sudut kanan atas terpotong (seperti tiket stase); tombol sekunder bergaris tipis.
- **Demo rubrik**: skor 0–3, sel K/T/S, global rating 1–5, label critical item.
- **Footer**: jam "10:00" bergaris besar.
- Radius 2–6px, garis rambut `--hair`, grain halus di seluruh halaman, grid blueprint CSS di halaman selain beranda.

## Aksesibilitas

Kontras teks ≥ 4.5:1 di kedua tema (emas digelapkan di mode terang), fokus terlihat, target sentuh ≥ 44px, tab/radio memakai role ARIA, menu HP dengan focus trap dan Escape, scene `aria-hidden` dengan semua informasi tersedia sebagai teks.

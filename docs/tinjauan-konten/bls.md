# Tinjauan klinis konten: Bantuan Hidup Dasar / BLS (OSCE Fase I station 11; OSCE KKD 1 stase 8)

File yang ditinjau: `content-src/konten/bls.json` (status tetap `draft`).
Acuan utama: checklist resmi `content-src/osce-fase-1/bls.json` (item 1–16, catatan "disesuaikan dengan kasus" pada item 12).

## Sumber yang dibaca

| Sumber | Bagian yang benar-benar terbaca | Dipakai untuk |
|---|---|---|
| Checklist resmi `content-src/osce-fase-1/bls.json` (salinan ceklis 2024) | Seluruhnya | Urutan item, nilai kompresi, langkah AED, item 10 dan 13 yang tumpang tindih |
| Checklist OSCE Fase I Station 11 (2021), [Drive](https://drive.google.com/file/d/1SO6mvRwRW7gAO1BxeSB7d5VEFoPbceo2/view) | Seluruhnya, teks rapi | Memastikan nomor 118 dan bahwa telepon/AED ada di item 4 "Memanggil bantuan" (sebelum penilaian napas–nadi); catatan pandemi pada item bantuan napas; tidak ada item AED di 2021 |
| Checklist OSCE Fase I Station 11 (2022), [Drive](https://drive.google.com/file/d/1j8hAhhvkQFLIDc2IatcImuxTaqYwrVcB/view) | Terbaca, tetapi teks teracak per kolom | Hanya memastikan isinya sama dengan 2021 (118, catatan pandemi "simulasi … masker … pengembangan dada tidak dinilai") |
| Pedoman AHA (2020/2025) dan ERC (2021/2025), pengetahuan standar tanpa membuka dokumennya | Tidak berlaku | Nilai kompresi, urutan aktivasi sistem gawat darurat, bantuan napas pada korban dengan nadi, posisi pads AED anterolateral |

Ketiga checklist sudah ada di `sources` dari penulis dan benar-benar saya baca, jadi tidak ada entri baru. Slide 2024 dan video YouTube tidak dibuka (tidak terbaca).

## Daftar perubahan

| # | Kategori | Lokasi | Sebelum | Sesudah | Alasan |
|---|---|---|---|---|---|
| 1 | Salah klinis | `materi` › `napas-nadi-119` › `body` ¶3 | "Pedoman AHA/ERC menekankan sistem gawat darurat diaktifkan sedini mungkin; karena bantuan sudah dipanggil di item 4, penilaian napas–nadi tidak memperlambat aktivasi…" | Paragraf baru: checklist 2021 dan algoritma AHA tenaga kesehatan menelepon/meminta AED segera setelah korban tidak berespons (sebelum cek napas–nadi); ERC menelepon setelah dipastikan tidak berespons dan tidak bernapas normal, sama dengan urutan checklist 2024; di ujian ikuti checklist 2024 | Kalimat lama menyiratkan AHA/ERC sama dan tidak menjelaskan kenapa urutan 2024 berbeda dari 2021. Sekarang perbedaannya disebut terang tanpa menyalahkan checklist |
| 2 | Salah klinis (kelengkapan penting) | `napas-nadi-119` › `body` ¶2 dan `keyPoints` | Tidak ada | Nadi teraba tetapi tidak bernapas normal → bantuan napas saja, 1 napas tiap 6 detik, cek nadi ulang ±2 menit, kompresi bila nadi hilang | Tanpa kalimat ini mahasiswa bisa mengira semua korban apnea harus dikompresi. Ditulis singkat karena di luar fokus checklist |
| 3 | Redaksi/akurasi | `napas-nadi-119` › `body` ¶3 dan `keyPoints` | "Checklist 2021 menulis nomor 118; checklist 2024 memakai 119." | "Nomor 119 adalah layanan gawat darurat medis nasional; checklist 2021 masih menulis 118 (nomor ambulans lama), jadi pakailah 119." Poin kunci: "119 (bukan 118)" | 119 adalah nomor SPGDT/PSC nasional. Mahasiswa perlu tahu nomor mana yang dipakai, bukan hanya bahwa keduanya berbeda |
| 4 | Tidak selaras checklist | `materi` › `bantuan-napas` (judul, `body`, `keyPoints`, `steps`) dan `evaluasi-posisi-pulih` (judul, `body` ¶1, `keyPoints`, `steps`) | Item 10 dan 11 ada di topik terakhir, setelah topik AED (item 12) | Item 10 (evaluasi pertama) dan item 11 (lanjutkan BHD) dipindah ke akhir topik `bantuan-napas`; topik `evaluasi-posisi-pulih` kini mulai dari item 13 | README mewajibkan langkah materi mengikuti urutan checklist. Urutan sekarang 1→16 |
| 5 | Tidak selaras checklist | `evaluasi-posisi-pulih` › `body` ¶1 | "Checklist mencantumkan pemeriksaan ulang ini dua kali (item 10 dan item 13); keduanya dinilai." | Evaluasi diulang tiap 5 siklus (≈2 menit, termasuk saat AED menganalisis ulang); item 10 = evaluasi pertama, item 13 = evaluasi berikutnya yang juga menilai posisi pulih | Menjelaskan tumpang tindih item 10/13 secara logis sesuai urutan checklist (item 13 terletak setelah AED) |
| 6 | Redaksi/akurasi teknik | `materi` › `aed` › `body` ¶2 | "dada kiri bagian bawah (sisi samping, di bawah ketiak)" | "…di sisi samping (pada linea midaksilaris, beberapa sentimeter di bawah ketiak, kira-kira setinggi apeks jantung), sehingga arus listrik melewati jantung"; pad kanan "tepat di bawah klavikula, di kanan sternum" | Posisi anterolateral standar. "Di bawah ketiak" saja terlalu kabur |
| 7 | Redaksi | `simulasi` › `henti-jantung-lobi` › `s7` › pilihan a › `feedback` | "Item 13: korban dengan napas spontan…" | "Evaluasi setelah 5 siklus (item 10) menunjukkan … posisi pulih (item 13)" | Evaluasi pertama adalah item 10, posisi pulih ada di item 13 |

Ringkasan: 2 salah klinis, 2 tidak selaras checklist, 3 redaksi.

## Yang diperiksa dan dinyatakan sudah benar (tidak diubah)

- **Nilai kompresi** sesuai AHA dan ERC terbaru: 100–120 kali/menit, kedalaman 5–6 cm, recoil sempurna, interupsi minimal (< 10 detik), rasio 30:2, 5 siklus ≈ 2 menit, cek napas–nadi ≤ 10 detik, ganti pengompresi sekitar tiap 2 menit, napas ±1 detik sampai dada terlihat mengembang, tangan di setengah bawah sternum, lengan lurus.
- **Napas gasping** diperlakukan sebagai tidak bernapas normal; "bila ragu nadi, mulai kompresi" sesuai AHA.
- **AED:** urutan nyalakan → pads → analisis tanpa ada yang menyentuh → shock → segera kompresi tanpa cek nadi, serta "shock tidak dianjurkan ≠ korban pulih", benar.
- **Catatan pandemi:** sesuai teks checklist 2021 (napas disimulasikan, peserta bermasker, pengembangan dada tidak dinilai); 2022 isinya sama.
- **Pretest:** kunci q1–q10 satu-satunya jawaban terbaik, pengecoh jelas salah, posisi kunci tersebar (1, 3, 0, 2, 1, 0, 3, 2, 1, 0).
- **Simulasi:** narasi dan temuan konsisten (s7 skenario 1 ROSC → posisi pulih; skenario 2 gasping → RJP → shock → lanjut RJP). Lingkungan tidak aman di skenario 2 ditangani dengan benar. Pilihan terbaik selalu bernilai tertinggi.
- **Posisi pulih, perabaan karotis, head-tilt chin-lift, pengeluaran benda asing tanpa menyapu buta:** benar.

## Perlu keputusan dosen/asisten

1. **Urutan menelepon 119/AED.** Checklist 2024 menaruhnya setelah penilaian napas–nadi (item 6), sedangkan 2021 dan algoritma AHA tenaga kesehatan menaruhnya segera setelah korban tidak berespons. Konten mengikuti 2024 dan menjelaskan perbedaannya. Mohon konfirmasi bahwa penguji tidak mengurangi nilai bila peserta meminta telepon/AED lebih awal.
2. **Item 10 dan 13 yang hampir sama.** Konten menafsirkan item 10 sebagai evaluasi pertama dan item 13 sebagai evaluasi berikutnya (setelah AED/siklus lanjutan) beserta posisi pulih. Mohon konfirmasi cara penguji menilai keduanya bila korban sudah pulih pada evaluasi pertama (skenario 1).
3. **Posisi pads "dada kiri bagian bawah".** Checklist tidak menyebut linea midaksilaris; konten memakai posisi anterolateral standar. Mohon cocokkan dengan slide/video 2024.
4. **Korban dengan nadi tetapi tidak bernapas** (bantuan napas 1 kali tiap 6 detik) ditambahkan singkat dari pedoman AHA; tidak ada di checklist. Hapus bila dianggap di luar cakupan station.
5. **Setting pandemi.** Konten menyebut aturan pandemi 2021–2022 dan meminta mengikuti instruksi penguji. Perlu konfirmasi apakah setting pandemi masih dipakai di OSCE Fase I/KKD 1 saat ini.

## Verifikasi

- `node scripts/import-konten.mjs bls`: berhasil (pretest 10 · materi 8 topik · simulasi 2 · rubrik 1).
- `npm test`: 74/74 lulus (4 tes `bls` lulus).

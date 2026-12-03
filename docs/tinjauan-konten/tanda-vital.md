# Tinjauan klinis konten: Tanda Vital (OSCE Fase I stase 1, OSCE KKD 1 stase 3)

File yang ditinjau: `content-src/konten/tanda-vital.json` (status tetap `draft`).
Tidak ada checklist tersendiri untuk tanda vital. Acuan utama adalah item 3–6 (beserta glosarium) di
`content-src/osce-fase-1/paru.json`, item 3–6 di `content-src/osce-fase-1/abdomen.json`, dan Panduan Praktik Klinis
bab 12–15. Konten juga dibandingkan dengan bagian tanda vital di `content-src/konten/paru.json`, `jantung.json`, dan
`abdomen.json` yang sudah ditinjau.

## Sumber yang dibaca

| Sumber | Bagian yang benar-benar terbaca | Dipakai untuk |
|---|---|---|
| Checklist resmi `content-src/osce-fase-1/paru.json` (2024) | Seluruhnya, terutama item 3–6 dan glosarium | Urutan TD → suhu → nadi → respirasi, langkah teknik, "sisi corong" stetoskop, catatan fail-fatal (*) |
| Checklist resmi `content-src/osce-fase-1/abdomen.json` (2024) | Seluruhnya | Item 3–6 sama dengan paru (tanpa glosarium) |
| Panduan Praktik Klinis (Keterampilan Klinis).pdf, [Drive](https://drive.google.com/file/d/1-pWgMJBLwlPGAHN3EXynpB9drUA3wUWP/view) | Bab IV Tanda Vital, bab 12–15 (hlm. 41–50) terbaca utuh. Hasil baca terpotong sekitar hlm. 55, tetapi bab 12–15 tidak terdampak | Teknik TD (istirahat 5 menit, kontraindikasi lengan, tepi manset 2,5 cm, palpatoir + 30 mmHg, kempiskan dan tunggu 15–30 detik, membran, 2–3 mmHg/detik, ulang setelah 2 menit), tabel JNC VII, hipotensi ortostatik, nadi (30 detik × 2, 60 detik bila sangat cepat/lambat, cek apeks bila ireguler, 50–90 x/menit), napas (14–20 x/menit, sianosis, otot bantu napas), suhu (kapas alkohol, ketiak kering, 10 menit/digital sampai berbunyi, 36,1–37,2 °C, low-grade 37,8–38,9 °C, > 39,5 °C, hipotermia < 35 °C rektal, lokasi menurut usia) |
| Bagian tanda vital `content-src/konten/paru.json`, `jantung.json`, `abdomen.json` | Topik, pretest, dan simulasi yang memuat tanda vital | Pemeriksaan konsistensi |
| Pengetahuan standar buku ajar (tanpa membuka bukunya) | Tidak berlaku | Ukuran manset (bladder ±40% lebar, ±80% panjang lingkar lengan), Korotkoff fase IV vs V, kriteria JNC VII "≥ 2 pengukuran pada ≥ 2 kunjungan", corong lebih peka untuk bunyi bernada rendah, teknik dan sumber kesalahan oksimeter nadi, SpO₂ normal 95–100% |

`sources` tidak diubah. Ketiga entri dari penulis (checklist paru, checklist abdomen, PPK Bab IV) sudah sesuai dengan
bahan yang benar-benar dibaca.

## Daftar perubahan

| # | Kategori | Lokasi | Sebelum | Sesudah | Alasan |
|---|---|---|---|---|---|
| 1 | Tidak selaras checklist | `materi` › `tekanan-darah` › `body` ¶4 | "Letakkan membran stetoskop di atas a. brachialis…" | "Letakkan stetoskop di atas a. brachialis… Glosarium checklist menyebut sisi corong, yang lebih peka untuk bunyi Korotkoff yang bernada rendah; panduan keterampilan klinis menyebut membran, dan keduanya lazim dipakai." | Glosarium item 3 checklist paru menulis "menempelkan sisi corong pada a. brachialis". Konten hanya menyebut membran (versi PPK), sehingga mahasiswa bisa menganggap sisi corong salah |
| 2 | Tidak selaras checklist | `materi` › `tekanan-darah` › `steps[8]` | "…menempelkan membran di atas a. brachialis" | "…menempelkan sisi corong (atau membran) di atas a. brachialis" | Sama dengan #1. Langkah yang dicentang mengikuti glosarium |
| 3 | Tidak selaras checklist | `simulasi` › `tanda-vital-normal` › `s4` pilihan a; `tanda-vital-tekanan-tinggi` › `s3` pilihan a | "menempelkan membran stetoskop" / "Menempelkan membran" | "menempelkan sisi corong stetoskop" | Jawaban terbaik disamakan dengan glosarium. Di sim 1 `s4`, pilihan c (corong diselipkan di bawah manset) kini hanya berbeda dari pilihan a pada letaknya, jadi pesan feedback-nya lebih jelas |
| 4 | Redaksi/klarifikasi | `materi` › `tekanan-darah` › `body` ¶4 | "titik saat bunyi menghilang (Korotkoff V) adalah diastolik" | "titik saat bunyi benar-benar menghilang (Korotkoff fase V) adalah diastolik, bukan saat bunyi mulai melemah atau meredam (fase IV)" | Fase V adalah standar. PPK menulis "fase korotkof II", jadi konten perlu menegaskan fase yang dipakai supaya tidak membingungkan (lihat poin dosen 1) |
| 5 | Redaksi/klarifikasi | `materi` › `tekanan-darah` › `keyPoints[2]` | "bunyi menghilang = diastolik" | "bunyi menghilang (Korotkoff V) = diastolik" | Sama dengan #4 |
| 6 | Redaksi/klarifikasi | `pretest` › `q4` › `explanation` | "titik saat bunyi menghilang menandai diastolik" | "titik saat bunyi menghilang (Korotkoff fase V) menandai diastolik, bukan saat bunyi mulai melemah" | Sama dengan #4. Kunci jawaban tidak berubah |
| 7 | Redaksi | `materi` › `tekanan-darah` › `keyPoints[4]` | "kantong karet (bladder) idealnya sekitar 40% lingkar lengan lebarnya dan menutupi sekitar 80% lingkar lengan" | "lebar kantong karet (bladder) sekitar 40% lingkar lengan dan panjangnya menutupi sekitar 80% lingkar lengan" | Isinya sudah benar sesuai buku ajar, tetapi kalimatnya tidak jelas membedakan lebar dan panjang |
| 8 | Redaksi (konsistensi) | `simulasi` › `tanda-vital-normal` › `s5` › `narration` | "Pengukuran ulang setelah 2 menit memberi hasil yang hampir sama." | "…memberi hasil yang sama, 116/76 mmHg." | Di `s8` hasil yang disampaikan adalah 116/76 mmHg. Dengan kata "hampir sama", rata-ratanya tidak akan tepat 116/76 |

Ringkasan: 0 salah klinis, 3 tidak selaras checklist, 5 redaksi.

## Yang diperiksa dan dinyatakan sudah benar (tidak diubah)

- **Catatan penulis.** (a) Diastolik memakai bunyi menghilang (fase V), sesuai standar, dan kini ditulis tegas (#4–6). (b) Contoh PPK "135/100 = stage 1" tidak dipakai. Contoh di konten (170/92 → stage 2, 136/92 → stage 1) benar. (c) Urutan TD → suhu → nadi → respirasi sama dengan item 3–6 kedua checklist, baik di materi (topik 2–6) maupun di kedua simulasi. (d) Aturan ukuran manset (±40%/±80%) dan kriteria JNC VII "rata-rata ≥ 2 pengukuran pada ≥ 2 kunjungan" sesuai buku ajar standar. (e) SpO₂ normal 95–100% pada dewasa sehat di dataran rendah, probe di ujung jari dengan sisi kuku menghadap sumber cahaya, tunggu sampai angka dan sinyal denyut stabil, cocokkan dengan nadi yang diraba, serta sumber kesalahan (cat kuku/kuku palsu, jari dingin, gerakan, probe tidak pas, cahaya terang, CO) semuanya benar.
- **Simulasi 2.** Rata-rata (148 + 144)/2 = 146 dan (94 + 92)/2 = 93. Rata-rata 146/93 masuk hipertensi stage 1 JNC VII (140–159 atau 90–99), dan hasil pertama 148/94 juga stage 1. Target pompa 140 + 30 = 170. Nadi 42 × 2 = 84 dan napas 8 × 2 = 16. Penjelasan awam di `s7` menyebut "sesuai dengan tekanan darah tinggi tingkat 1, tetapi satu hari pemeriksaan belum cukup untuk memastikan" dan menganjurkan pengukuran ulang di hari lain. Penjelasan itu tidak memberi diagnosis dan tidak mengambil keputusan obat (`s8`).
- **Simulasi 1.** Hasil 110 + 30 = 140 dan 116/76 jelas < 120/80. Nadi 38 × 2 = 76, napas 9 × 2 = 18, suhu 36,7 °C. Semuanya konsisten sampai `s8`.
- **Teknik TD vs PPK dan glosarium.** Istirahat 5 menit, kontraindikasi lengan (cimino, luka arteri, limfedema), lengan setinggi jantung, siku sedikit fleksi, tepi manset 2,5 cm di atas fossa cubiti, buka kunci raksa dan tutup katup, palpatoir + 30 mmHg, kempiskan dan tunggu 15–30 detik, 2–3 mmHg/detik, dengarkan 10–20 mmHg di bawahnya, ulang setelah 2 menit, rapikan alat. Efek manset terlalu kecil atau terlalu besar juga sesuai PPK.
- **JNC VII.** Tabel, aturan "pakai kategori yang lebih tinggi", dan 120/80 = prehipertensi sesuai PPK. Definisi hipotensi ortostatik juga sesuai PPK.
- **Nadi, napas, suhu.** Jari telunjuk dan tengah, bandingkan kanan–kiri, 30 detik × 2 bila reguler dan 1 menit bila ireguler, cek apeks bila ireguler, napas dihitung tanpa disadari pasien. Acuan umum 60–100 dan 12–20 disertai acuan PPK 50–90 dan 14–20 sesuai brief. Untuk suhu: ketiak kering, 10 menit untuk raksa, digital sampai berbunyi, 36,1–37,2 °C, dan lokasi pengukuran menurut usia. Semuanya sesuai PPK. Tidak ada rentang suhu yang tidak bersumber.
- **Pretest.** Kunci q1–q10 adalah satu-satunya jawaban terbaik, pengecohnya jelas salah, dan posisi jawaban tersebar (2, 0, 1, 3, 1, 2, 0, 3, 2, 1).
- **Topik red flag.** Kesalahan yang dibahas (melewatkan palpatoir, kempis terlalu cepat, stetoskop di bawah manset, manset kecil, lengan baju, tidak kembali ke nol, ketiak basah, ibu jari, hitungan 30 detik pada nadi ireguler, mengumumkan hitungan napas, 120/80 "normal", "pasti hipertensi") memang kesalahan yang mengurangi nilai.
- **Nama stase.** "Tanda vital + antropometri" untuk OSCE KKD 1 sesuai `src/data/osce/curricula.ts` (stase 3).

## Ketidaksesuaian di file konten lain (tidak diedit, dicatat saja)

1. **`abdomen.json` › `materi.tanda-vital` › `steps[4]` dan `steps[5]`, serta `pretest.q2`.** Nadi dan napas "dihitung selama 1 menit", dan nadi tidak dibandingkan kanan–kiri. Glosarium checklist (item 5–6) memakai 30 detik × 2 bila reguler (1 menit hanya bila ireguler) dan meminta kedua pergelangan tangan dibandingkan. Hitungan 1 menit tidak salah secara klinis, tetapi tidak sama dengan `tanda-vital.json` dan `paru.json`. Usul: samakan dengan glosarium.
2. **`abdomen.json` › `materi.tanda-vital` › `keyPoints[1]`.** "Suhu tubuh normal kira-kira 36,5–37,5 °C". Rentang ini tidak ada di sumber yang terbaca. PPK memakai 36,1–37,2 °C, dan brief penulis meminta tidak menulis rentang suhu yang tidak bersumber. Usul: ganti dengan acuan PPK.
3. **Sisi stetoskop untuk TD.** `abdomen.json` menulis "diafragma", `paru.json` menulis "corong/diafragma", dan `tanda-vital.json` kini menulis "sisi corong (atau membran)". Isinya tidak bertentangan, tetapi sebaiknya diseragamkan setelah ada keputusan dosen (poin 2 di bawah).
4. **`paru.json` › `materi.tekanan-darah` › `steps[5]`.** Tertulis "Menurunkan tekanan raksa sampai nol" tanpa jeda 15–30 detik sebelum auskultasi (PPK). Ini kekurangan kecil dan tidak salah.

## Perlu keputusan dosen/asisten

1. **Fase Korotkoff untuk diastolik.** Pada bagian analisis, PPK menulis diastolik = "fase korotkof II" ("bunyi terakhir yang masih dapat terdengar"). Langkah teknik PPK sendiri (langkah 19) memakai "titik di mana bunyi menghilang", yaitu fase V. Standar buku ajar juga fase V. Konten memakai fase V. Kemungkinan label "II" adalah salah tulis. Mohon dikonfirmasi.
2. **Sisi stetoskop.** Glosarium checklist menyebut sisi corong, sedangkan PPK menyebut membran. Konten kini mengajarkan sisi corong dan menyebut bahwa membran juga lazim dipakai. Mohon tetapkan mana yang diharapkan penguji.
3. **Contoh klasifikasi di PPK.** PPK memberi contoh "135/100 mmHg = hipertensi stage I". Menurut tabel JNC VII di PPK sendiri, diastolik ≥ 100 adalah stage 2. Konten tidak memakai contoh ini. Sebaiknya dikoreksi di bahan ajar.
4. **Rentang normal nadi, napas, dan suhu.** Konten memakai acuan umum (60–100, 12–20) dan menyebut acuan PPK (50–90, 14–20, 36,1–37,2 °C). Mohon tetapkan satu acuan untuk ujian. Poin ini sama dengan poin terbuka di tinjauan paru.
5. **Checklist KKD 1 untuk SpO₂.** Bagian SpO₂ ditulis dari pengetahuan umum karena checklist stase 3 KKD 1 belum tersedia. Bila checklist sudah ada, langkah dan nilai acuannya perlu dicocokkan. Konten sengaja tidak menyebut ambang tindakan (mis. < 94% atau < 90%).
6. **Lama tunggu termometer raksa.** PPK menulis 10 menit untuk aksila, dan konten mengikuti angka itu. Checklist hanya menulis "menunggu sesuai waktu". Bila slide atau penguji memakai waktu lain, samakan.

## Verifikasi

- `node scripts/import-konten.mjs tanda-vital`: berhasil (pretest 10 · materi 9 topik · simulasi 2 · rubrik 0).
- `npm test`: 74/74 lulus.

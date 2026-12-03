# Tinjauan klinis konten: Pemeriksaan Anemia & Kelenjar Limfe (OSCE Fase I, station 1)

File yang ditinjau: `content-src/konten/anemia-limfe.json` (status tetap `draft`).
Acuan utama: checklist resmi `content-src/osce-fase-1/anemia-limfe.json` (item 1–18, 2024).

## Sumber yang dibaca

| Sumber | Bagian yang benar-benar terbaca | Dipakai untuk |
|---|---|---|
| Checklist 2024 "Ceklis station 1 (Hematologi dan Imunologi)", [Drive](https://drive.google.com/file/d/1WnCYIYoHhzo7FfzpZbHltqBSC-TwDPyK/view) | Seluruhnya (sama dengan salinan JSON) | Urutan dan kata-kata item; memastikan "alcuta metode WHO" memang tertulis begitu di PDF, bukan salah transkripsi |
| Checklist 2021 Station 1D, [Drive](https://drive.google.com/file/d/1oB8A1wHimOwgckhrdzywdUnghbVZllJ0/view) | Seluruhnya, termasuk glosarium (hanya berisi definisi global rating) | Pembanding: item 5–18 sama dengan 2024, termasuk "alcuta" dan urutan kelenjar leher |
| Checklist 2022 Station 1D, [Drive](https://drive.google.com/file/d/15JL4iq8vsWQOkl9iI2nicNRV30ArkPe9/view) | Item 1–4 terbaca; item 5–18 teksnya teracak (urutan kata rusak) | Hanya memastikan bagian anamnesis sama dengan 2021; tidak dipakai lebih jauh, jadi tidak ditambahkan ke `sources` |
| Slide Tentir Stase 1 Anemia and Lymph Exam (2021), [Slides](https://docs.google.com/presentation/d/1qMKsLKfYg-v5hETJOBaroquNB1YLA0BhCWUKfJ43-wQ/edit) | Seluruh teks slide (gambar tidak terbaca) | Teknik mata/mulut, urutan dan interpretasi kelenjar, teknik aksila, liver span 6–12 cm dan 4–8 cm, titik Castell (SIC 8 atau 9), palpasi hepar/lien/ginjal, limfonodi abdomen dan inguinal (≤ 1–2 cm), kelainan kuku |
| Slide 2024 Pemeriksaan Anemia & Kelenjar Limfe (Google Slides 1IB76…) | **Tidak bisa dibuka** ("not found") | — |
| `content-src/konten/abdomen.json` dan `docs/tinjauan-konten/abdomen.md` | Bagian perkusi/palpasi hepar dan lien | Menyamakan uraian liver span, lobus kiri, dan titik Castell |
| Buku ajar standar pemeriksaan fisik (pengetahuan umum, tanpa membuka bukunya) | Tidak berlaku | Lokasi titik Castell (sela iga terbawah linea axillaris anterior kiri), batas ukuran kelenjar (umumnya ≤ 1 cm; inguinal lebih longgar), koilonikia dan pucat lipatan telapak tangan, keilitis angularis pada defisiensi besi |

`sources` tidak diubah: tiga entri penulis (checklist 2024, checklist 2021, slide 2021) memang sudah saya baca ulang dan terverifikasi.

## Daftar perubahan

| # | Kategori | Lokasi | Sebelum | Sesudah | Alasan |
|---|---|---|---|---|---|
| 1 | Tidak selaras checklist | `materi` › `persiapan` › `steps` dan `anamnesis` › `steps`, `title`, `body` | Langkah item 5–7 (jelaskan tujuan, persetujuan, cuci tangan, minta respons pasien) ada di topik pertama, sebelum langkah anamnesis (item 2–4) | Langkah item 5–7 dipindah ke akhir topik `anamnesis` (setelah resume); judul menjadi "Anamnesis, resume, lalu persiapan pemeriksaan fisik"; ditambah satu paragraf peralihan. Topik `persiapan` tetap menjelaskan consent dan cuci tangan di `body` | Urutan langkah di materi harus mengikuti urutan checklist: item 1 → 2–4 → 5–7 |
| 2 | Tidak selaras checklist | `materi` › `persiapan` › `body` ¶3 | "minta pasien memberi tahu bila ada yang nyeri (item 7)" | Item 7 dijabarkan sesuai slide: pasien diminta memberi tahu nyeri/tidak nyaman, ditanya nyeri saat menilai benjolan/kelenjar (tekstur, ukuran, tanda tumor) dan saat melihat tanda perdarahan/infeksi | Item 7 mencakup lebih dari sekadar nyeri; slide menjabarkannya |
| 3 | Redaksi/akurasi sumber | `pretest` › `q7` › `question`; `materi` › `abdomen` › `body` ¶2 | "titik Castell (slide: SIC 8 atau 9 linea axillaris anterior kiri)" | "titik Castell (sela iga terbawah di linea axillaris anterior kiri; slide: SIC 8 atau 9)" | Slide hanya menyebut "SIC 8 atau SIC 9"; letak di linea axillaris anterior berasal dari buku ajar. Sama dengan perbaikan di konten Abdomen |
| 4 | Redaksi/akurasi teknik | `materi` › `abdomen` › `body` ¶2 (lobus kiri) | Hanya cara menemukan perubahan timpani → redup, lalu "normal 4–8 cm" | Ditambah: itu batas bawah, lalu ukur rentang redup hepar di garis tengah (normal 4–8 cm) | Angka 4–8 cm adalah rentang redup di garis tengah, bukan satu titik; disamakan dengan konten Abdomen |
| 5 | Redaksi/akurasi sumber | `materi` › `mata-mulut` › `body` ¶3 | "Slide mencontohkan atrofi papil lidah … dan keilitis angularis pada anemia defisiensi besi" | Slide mencontohkan atrofi papil pada anemia defisiensi besi dan keilitis angularis pada defisiensi gizi; menurut buku ajar keilitis angularis juga dapat dijumpai pada defisiensi besi | Di slide, keilitis angularis diberi label "(defisiensi gizi)"; yang dikaitkan langsung dengan anemia defisiensi besi adalah atrofi papil |
| 6 | Redaksi | `materi` › `kgb-leher` › `body` ¶3 | Urutan sepuluh kelompok ditulis tanpa keterangan | Ditambah: urutan ini tidak memutar secara anatomis, jadi perlu dihafal dengan sengaja; yang terpenting kesepuluh kelompok teraba lengkap kanan–kiri | Urutan checklist (sama di 2021, 2024, dan slide) melompat-lompat; mahasiswa perlu tahu bahwa itu memang disengaja checklist, bukan salah tulis konten |
| 7 | Redaksi/klarifikasi nilai | `materi` › `kgb-leher` › `keyPoints[0]` | "bila teraba kecil, lunak, mudah digerakkan, dan tidak nyeri, sering masih normal" | Ditambah "(umumnya ≤ 1 cm)" dan "Kelenjar leher atau aksila > 1 cm perlu dicatat dan dievaluasi" | Kata "kecil" tanpa angka; batas ≤ 1 cm adalah acuan buku ajar untuk sebagian besar regio |
| 8 | Redaksi/klarifikasi nilai | `materi` › `abdomen` › `keyPoints[3]` | "Kelenjar inguinal (slide): normal tidak nyeri tekan dan ukurannya tidak lebih dari 1–2 cm." | Ditambah: kelenjar inguinal kecil, lunak, mobil, tidak nyeri sering teraba pada orang sehat; batas 1–2 cm (slide) lebih longgar daripada leher/aksila | Mencegah mahasiswa menganggap batas 1–2 cm berlaku untuk semua regio, dan menjelaskan bahwa inguinal teraba belum tentu abnormal |

Ringkasan: 0 salah klinis, 2 tidak selaras checklist, 6 redaksi.

## Yang diperiksa dan dinyatakan sudah benar (tidak diubah)

- **"alcuta metode WHO" (item 6):** teks ini sama persis di PDF 2024 dan 2021, jadi bukan salah transkripsi. Istilah "alcuta" tidak dijelaskan di glosarium atau slide. Tafsiran penulis ("cuci tangan 6 langkah WHO, misalnya dengan cairan berbasis alkohol") wajar dan tidak mengklaim arti pasti, jadi dibiarkan; lihat poin terbuka 1.
- **Cakupan checklist 1–18:** setelah perubahan #1, semua item tercakup sebagai langkah dan berurutan (1 → 2–4 → 5–7 → 8 → 9–10 → 11 → 12–15 → 16 → 17; item 18 di keyPoints dan topik hasil). Simulasi juga mengikuti urutan checklist.
- **Pretest:** q1–q10 masing-masing punya satu jawaban terbaik dengan pengecoh yang jelas salah; posisi jawaban 2, 0, 3, 1, 2, 1, 0, 3, 2, 1 (tersebar). q2 (senter untuk mulut/lidah, bukan konjungtiva/sklera), q3 (atrofi papil, sesuai slide), q4 (empat area aksila), q7 (Castell tetap timpani), q8 (posisi dan inspeksi dua arah) sesuai checklist dan slide.
- **Mata dan mulut:** konjungtiva palpebra inferior dengan pasien melihat ke atas, kedua mata, tanpa senter; sklera ikterik dicontohkan pada anemia hemolitik (sesuai slide); mulut dan lidah dengan senter dan spatel, sarung tangan bila meraba lesi (sesuai slide).
- **Lokasi kelenjar leher dan aksila:** semua deskripsi lokasi (occipital, cervicalis posterior di tepi depan trapezius, superficial di atas SCM, profundus di bawah SCM, tonsilaris di sudut mandibula, dst.; aksila lateral/subscapularis/sentral/pectoralis) sesuai buku ajar. Teknik aksila dengan lengan disangga sesuai slide. Parameter interpretasi (struktur, batas diskret/konfluen, mobilitas, konsistensi, nyeri) sesuai slide.
- **Abdomen:** posisi, inspeksi dua arah, liver span lobus kanan 6–12 cm di linea midclavicularis kanan, lobus kiri 4–8 cm, perkusi Castell ekspirasi lalu inspirasi dalam (normal tetap timpani), palpasi bimanual hepar/lien/ginjal dengan pemeriksa tetap di kanan, limfonodi di kiri–kanan umbilikus, dan inguinal kelompok horizontal/vertikal sesuai slide dan konsisten dengan konten Abdomen.
- **Ekstremitas:** warna pucat, hematoma, bentuk kuku sesuai item 16. Pucat telapak tangan dan lipatan telapak tangan, pucat dasar kuku, dan koilonikia pada defisiensi besi benar menurut buku ajar; kelainan kuku lain (clubbing, paronikia, pitting) ada di slide.
- **Skenario abnormal (pucat tanpa organomegali/limfadenopati):** temuan konsisten (konjungtiva, bibir/mukosa, telapak, dan dasar kuku pucat; sklera putih; lidah dan kuku normal; kelenjar, hepar, lien tidak membesar). Pilihan terbaik di s6 dan s7 memakai "sesuai dengan tanda anemia" dan "bisa menunjukkan kadar sel darah merah kurang", menyarankan pemeriksaan darah, tanpa menetapkan jenis/penyebab anemia atau terapi. Pengecoh yang menyebut "anemia defisiensi besi" dan tablet besi diberi umpan balik yang tepat.
- **Skenario normal:** temuan dan umpan balik konsisten; jawaban akhir tidak menyatakan pasien pasti tidak anemia, hanya bahwa tidak ditemukan tanda pucat.

## Perlu keputusan dosen/asisten

1. **Arti "alcuta" pada item 6.** Tertulis sama di checklist 2021 dan 2024 tanpa penjelasan. Konten menafsirkannya sebagai cuci tangan 6 langkah WHO (misalnya dengan handrub berbasis alkohol). Mohon konfirmasi apakah yang dimaksud handrub alkohol, cuci tangan dengan air mengalir dan sabun, atau keduanya diterima.
2. **Urutan kelompok kelenjar leher.** Konten mengikuti urutan checklist (occipital → cervicalis posterior → superficial → supraclavicular → auricula posterior → profundus → tonsilaris → submandibular → submentalis → auricula anterior). Bila penguji menerima urutan anatomis memutar yang lazim di buku ajar (preaurikular → … → supraklavikular), sebaiknya disebutkan di materi.
3. **Batas ukuran kelenjar.** Slide hanya memberi batas inguinal "tidak lebih dari 1–2 cm". Konten menambahkan acuan buku ajar ≤ 1 cm untuk leher/aksila. Mohon konfirmasi angka yang dipakai penguji.
4. **Palpasi "limfonodi abdomen" di kiri–kanan umbilikus.** Teknik ini dari slide 2021; buku ajar umum tidak memuat palpasi kelenjar abdomen sebagai langkah tersendiri. Mohon dicocokkan dengan slide 2024 (tidak bisa dibuka).
5. **Slide 2024** tidak bisa diakses; semua teknik diverifikasi terhadap slide 2021. Bila ada perbedaan (mis. nomor SIC titik Castell, Traube's space), perlu disesuaikan.
6. **Jawaban terbaik `sim-abnormal` s7** tidak menjawab langsung pertanyaan pasien "Bahaya nggak?". Isinya sudah aman (tidak menakut-nakuti, menyarankan pemeriksaan darah); dosen bisa mempertimbangkan menambah kalimat yang menanggapi kekhawatiran pasien.

## Verifikasi

- `node scripts/import-konten.mjs anemia-limfe`: berhasil (pretest 10 · materi 9 topik · simulasi 2 · rubrik 1).
- `npm test`: 74/74 lulus.

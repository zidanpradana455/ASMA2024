# Tinjauan klinis konten: Lokomotor & pembalutan (OSCE Fase I, station 14)

File yang ditinjau: `content-src/konten/lokomotor-pembalutan.json` (status tetap `draft`).
Acuan utama: checklist resmi `content-src/osce-fase-1/lokomotor-pembalutan.json` (item 1–12, glosarium 7 dan 9, `issues`).
Konten ini juga dipakai OSCE KKD 1 stase 6 untuk bagian lokomotor saja (tanpa dressing & bandaging) ditambah saran ke pasien. Karena itu topik lokomotor dan topik pembalutan tetap dipisah, dan simulasi 1 tetap hanya lokomotor.

## Sumber yang dibaca

| Sumber | Bagian yang benar-benar terbaca | Dipakai untuk |
|---|---|---|
| Checklist resmi `content-src/osce-fase-1/lokomotor-pembalutan.json` (transkripsi ceklis 2024 + glosarium) | Seluruhnya | Urutan item, glosarium perban elastis 4/6 inci, glosarium item 9 (tidak terlalu erat, neurovaskular distal baik) |
| Ceklis station 14 untuk peserta (salinan bersih 2024), [Drive](https://drive.google.com/file/d/1BQ7vz9pml3z2syTTSbQsDOnq3V7k3LEj/view) | Seluruhnya (tanpa glosarium) | Memastikan teks item 1–12, termasuk "dapat menghambat mobilitas sendi" pada item 9 dan "Prinsip PRICE" pada item 11 |
| Checklist Station 14 (2022), [Drive](https://drive.google.com/file/d/1IBRiTvClpD9EeYqQoLttdGH2hOg43OF_/view) | Seluruhnya (ekstraksi sebagian teracak di bagian keterangan skor) | Item 9 tertulis sama ("dapat menghambat"); item 11 hanya "Menyampaikan edukasi kepada pasien" tanpa PRICE |
| Checklist Station 14 (2021), [Drive](https://drive.google.com/file/d/1RgJOL84E2lAYHBCsNJUi6nzHCDp3ZQCB/view) | Seluruhnya | Item 9 tertulis sama; item 11 sudah memuat PRICE |
| Rangkuman "BCCT Dressing, Bandaging, Splinting", [Docs](https://docs.google.com/document/d/1XEOG5clQ1fCVKqjnWUB88bevsQT5-RmONW4VMzGSNUg/edit) | Seluruhnya | Prinsip pembalutan (sirkumferensi kecil ke besar, tegangan rata, tanpa kerutan, jari dibiarkan terbuka, evaluasi neurovaskular ulang), tumpang tindih ½ atau ⅔, putaran melingkar untuk awal, evaluasi neurovaskular (warna, suhu, sensasi, CRT < 2 detik, nadi, gerak) dan tanda bahaya |
| Buku ajar standar pemeriksaan muskuloskeletal dan penanganan cedera (pengetahuan umum, tanpa membuka bukunya) | Tidak berlaku | Luas gerak lutut dan pergelangan kaki, putaran angka delapan pada pergelangan kaki, uji satu jari, kompres es 15–20 menit, PRICE, titik palpasi tulang pergelangan kaki (Ottawa ankle rules) |

Kelima sumber Drive sudah tercantum di `sources` oleh penulis dan semuanya saya buka ulang, jadi `sources` tidak diubah. Rangkuman BCCT tidak membahas pembalutan pergelangan kaki secara khusus (angka delapan, uji satu jari, PRICE, durasi kompres es), jadi bagian itu dinilai dengan pengetahuan buku ajar standar.

## Daftar perubahan

| # | Kategori | Lokasi | Sebelum | Sesudah | Alasan |
|---|---|---|---|---|---|
| 1 | Salah klinis (menghindari diagnosis berlebihan) | `simulasi` › `keseleo-pembalutan` › `s5` › pilihan b › `text` dan `feedback` | "…belum tampak tanda patah tulang, tetapi dokter akan menilai lebih lanjut bila keluhan tidak membaik." | "…saat ini tidak ditemukan tanda yang mengarah ke patah tulang, tetapi pemeriksaan dengan tangan saja tidak bisa memastikannya sepenuhnya, sehingga perlu foto rontgen bila muncul nyeri pada tulang, tidak bisa menapak, atau keluhan tidak membaik." Feedback ditambah "(patah tulang tidak dinyatakan pasti tidak ada)" | Patah tulang tidak bisa disingkirkan hanya dengan pemeriksaan fisik. Pasien perlu tahu kapan foto rontgen diperlukan, dalam bahasa awam |
| 2 | Salah klinis (temuan tidak konsisten) | `keseleo-pembalutan` › `s4` › pilihan a › `feedback` | "nyeri tekan tulang tidak jelas" | "tidak ada nyeri tekan pada tulang (tepi belakang dan ujung kedua maleolus, pangkal tulang telapak kaki ke-5, tulang navikular)" | "Tidak jelas" bisa dibaca sebagai ragu-ragu, padahal temuan inilah yang menjadi dasar s5 bahwa tidak ada tanda yang mengarah ke patah tulang. Pasien juga masih bisa berjalan walau pincang (s1), jadi temuannya kini konsisten |
| 3 | Redaksi/akurasi teknik | `keseleo-pembalutan` › `s4` › pilihan a › `text` | "meraba nyeri tekan mulai dari area yang jauh dari bengkak dan maleolus lateral paling akhir" | "meraba nyeri tekan pada tulang dan jaringan lunak mulai dari area yang jauh dari bengkak, dengan area di sekitar maleolus lateral paling akhir" | Pilihan terbaik perlu menyebut palpasi tulang agar feedback (no. 2) punya dasar tindakan |
| 4 | Salah klinis (kelengkapan untuk menilai patah tulang) | `materi` › `lokomotor-feel` › `body` ¶2 | Hanya "raba nyeri tekan … di sepanjang tulang dan jaringan lunak" | Ditambah titik tulang pergelangan kaki yang harus diraba (tepi belakang dan ujung kedua maleolus, pangkal metatarsal ke-5, navikular) dan bahwa nyeri tekan di sana atau tidak mampu menapak beberapa langkah menjadi alasan foto rontgen (Ottawa ankle rules) | Kasus abnormal adalah cedera pergelangan kaki. Tanpa titik ini, mahasiswa tidak punya dasar untuk menyampaikan kapan foto rontgen diperlukan |
| 5 | Salah klinis (menghindari diagnosis berlebihan) | `materi` › `lokomotor-hasil` › `body` ¶3 | Kalimat terakhir tentang foto rontgen | Ditambah "Jangan menyatakan “pasti tidak patah” hanya dari pemeriksaan fisik." | Sama dengan no. 1, untuk topik yang juga dipakai KKD 1 |
| 6 | Tidak selaras checklist | `materi` › `lokomotor-look` › `steps[0]` (baru) dan `lokomotor-hasil` › `steps` (baru, terakhir) | Cuci tangan (item 4) hanya ada di `keyPoints` persiapan dan di langkah terakhir topik pembalutan | Langkah "Mencuci tangan sebelum pemeriksaan fisik" di awal Look dan "Mencuci tangan sesudah pemeriksaan fisik (bila dilanjutkan pembalutan, cuci tangan setelah tindakan selesai)" di akhir topik hasil lokomotor | Item 4 harus tercakup sebagai langkah, di urutan checklist (setelah item 3, sebelum item 5). Pada KKD 1 hanya topik lokomotor yang dipakai, jadi cuci tangan sesudah pemeriksaan tidak boleh hanya ada di topik pembalutan |
| 7 | Redaksi/akurasi teknik | `pembalutan-evaluasi` › `body` ¶2 dan `steps[2]` | "pulsasi (a. dorsalis pedis)" / "Meraba pulsasi a. dorsalis pedis" | Ditambah: bila tertutup perban, raba dengan lembut melalui balutan dan bandingkan dengan hasil sebelum pembalutan; CRT dan warna jari kaki menjadi penanda utama. Langkah: "…dan membandingkan dengan hasil sebelum pembalutan" | Balutan angka delapan pergelangan kaki menutupi punggung kaki tempat a. dorsalis pedis diraba. Mahasiswa perlu tahu cara menilai pulsasi meski tertutup, dan pentingnya data awal dari tahap Feel |
| 8 | Redaksi/klarifikasi | `pembalutan-evaluasi` › `body` ¶1 | "perban menopang sendi yang cedera dan membatasi gerak berlebihan, sementara glosarium…" | Ditambah "(bukan membuat sendi kaku sepenuhnya seperti bidai; jari kaki tetap bebas bergerak)" | Tafsiran "dapat menghambat mobilitas sendi" perlu batas agar tidak dibaca sebagai imobilisasi penuh, yang bertentangan dengan item 10 (pergerakan distal) |
| 9 | Redaksi (kesalahan umum) | `kesalahan-umum` › `keyPoints` (baru) | — | "Menyatakan “pasti tidak patah tulang” atau diagnosis pasti lain hanya dari pemeriksaan fisik" | Kesalahan nyata pada item 6 (menyimpulkan hasil pemeriksaan fisik) |

Ringkasan: 5 salah klinis, 1 tidak selaras checklist, 3 redaksi.

## Yang diperiksa dan dinyatakan sudah benar (tidak diubah)

- **Cakupan checklist 1–12:** semua item tercakup berurutan. Item 1 ada di `persiapan`, item 2–3 di `anamnesis`, item 4 di `lokomotor-look`/`lokomotor-hasil` (setelah perbaikan no. 6), item 5 di Look/Feel/Move, item 6 di `lokomotor-hasil` (kesimpulan) lalu `pembalutan-pemasangan` (consent), item 7–8 di `pembalutan-pemasangan`, item 9–11 di `pembalutan-evaluasi`, dan item 12 di langkah terakhir `pembalutan-evaluasi` serta `kesalahan-umum`. Simulasi 2 mengikuti urutan yang sama.
- **Pemisahan untuk KKD 1:** topik lokomotor (`lokomotor-look`, `-feel`, `-move`, `-hasil`) tidak memuat langkah pembalutan, dan topik pembalutan terpisah. Simulasi 1 (lutut normal) hanya lokomotor dengan saran pencegahan. Pilihan yang menyebut perban hanya muncul sebagai pilihan keliru.
- **Luas gerak:** lutut ekstensi lurus penuh dan fleksi sekitar 130–140°, pergelangan kaki dorsofleksi sekitar 20° dan plantarfleksi sekitar 40–50°. Angka ini sesuai buku ajar standar dan sudah ditulis sebagai perkiraan yang dibandingkan dengan sisi sehat.
- **Teknik pembalutan:** perban elastis 4/6 inci (glosarium), posisi netral pergelangan kaki, distal ke proksimal, jangkar melingkar, angka delapan melewati pergelangan kaki, spiral dengan tumpang tindih ½–⅔, tegangan rata tanpa kerutan, dan jari kaki terbuka. Semua sesuai rangkuman BCCT dan buku standar. Uji satu jari ditulis sebagai patokan ("biasanya") dan tetap didampingi evaluasi neurovaskular, jadi bisa diterima.
- **Evaluasi distal:** lima hal sesuai item 10, CRT normal < 2 detik sesuai rangkuman BCCT, dan tindakan bila ada tanda bahaya (longgarkan dan pasang ulang) sudah tepat.
- **PRICE:** Protection, Rest, Ice (dibungkus kain, sekitar 15–20 menit, tidak langsung ke kulit), Compression, dan Elevation di atas jantung, ditambah tanda untuk kembali ke dokter. Semua benar. Kompres hangat dan urut sudah dijadikan pilihan keliru.
- **Pretest:** kunci q1–q10 adalah satu-satunya jawaban terbaik, pengecohnya jelas salah, dan posisi jawaban tersebar (1, 3, 0, 2, 1, 0, 3, 2, 1, 0). Penjelasan q9 tidak menetapkan diagnosis pasti.
- **Skenario keseleo:** mekanisme inversi, bengkak dan memar di sekitar maleolus lateral, nyeri tekan di depan bawah maleolus lateral (letak ligamen talofibular anterior), dan gerak terbatas terutama inversi dan plantarfleksi saling konsisten. Skor: setiap pilihan terbaik memiliki total tertinggi.

## Perlu keputusan dosen/asisten

1. **Item 9 "dapat menghambat mobilitas sendi".** Frasa ini tertulis sama di checklist 2021, 2022, dan 2024, jadi kecil kemungkinan salah cetak sekali saja. Konten menafsirkannya sebagai perban menopang sendi dan membatasi gerak berlebihan, tanpa imobilisasi penuh dan dengan jari tetap bebas bergerak. Secara anatomis tafsiran ini masuk akal untuk balutan elastis pada keseleo. Namun bila maksudnya "tidak menghambat", penjelasan di `pembalutan-evaluasi` perlu dibalik. Mohon dikonfirmasi.
2. **Sendi yang dipakai di ujian.** Konten memakai lutut (normal) dan pergelangan kaki (pembalutan). Checklist tidak menyebut sendi. Bila station memakai sendi lain (mis. pergelangan tangan atau siku), teknik angka delapan tetap berlaku, tetapi contoh perlu disesuaikan.
3. **Ukuran perban untuk pergelangan kaki.** Glosarium menerima 4 atau 6 inci. Konten memilih 4 inci sebagai pilihan terbaik dan menerima 6 inci. Mohon konfirmasi apakah penguji mengharapkan ukuran tertentu per sendi.
4. **Uji satu jari, durasi kompres es 15–20 menit, dan Ottawa ankle rules** berasal dari buku ajar standar karena slide 2024 tidak tersedia. Mohon dicocokkan dengan materi kuliah.
5. **Batas proksimal balutan dan tumit.** Konten tidak menyebut sampai mana spiral dinaikkan atau apakah tumit ikut dibalut. Bila slide menetapkannya, tambahkan.
6. **Pengukuran lingkar tungkai** di topik Look adalah tambahan opsional dari penulis dan tidak ada di checklist. Mohon konfirmasi apakah boleh dipertahankan.

## Verifikasi

- `node scripts/import-konten.mjs lokomotor-pembalutan`: berhasil (pretest 10 · materi 9 topik · simulasi 2 · rubrik 1).
- `npm test`: 74/74 lulus.

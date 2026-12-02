# Tinjauan klinis konten: Paru (OSCE Fase I, station 2)

File yang ditinjau: `content-src/konten/paru.json` (status tetap `draft`).
Acuan utama: checklist resmi `content-src/osce-fase-1/paru.json` (item 1–15 dan glosarium).

## Sumber yang dibaca

| Sumber | Bagian yang benar-benar terbaca | Dipakai untuk |
|---|---|---|
| Checklist resmi `content-src/osce-fase-1/paru.json` (salinan ceklis 2024 beserta glosarium) | Seluruhnya | Urutan item, teknik tanda vital, titik perkusi apeks, poin edukasi, butir bertanda bintang |
| Panduan Praktik Klinis (Keterampilan Klinis).pdf, [Drive](https://drive.google.com/file/d/1-pWgMJBLwlPGAHN3EXynpB9drUA3wUWP/view) | Teks yang dikembalikan terpotong di sekitar hlm. 55. Yang terbaca: bab 12–15 (tekanan darah, denyut nadi, pernapasan, suhu). Bab 53 "Pemeriksaan Dada" (hlm. 152) **tidak terbaca** | Teknik tekanan darah (palpatoir + 30 mmHg, kecepatan pengempisan 2–3 mmHg/detik), klasifikasi JNC VII, nilai normal nadi/napas/suhu, ketiak kering saat mengukur suhu |
| Student Book I.1.pdf, [Drive](https://drive.google.com/file/d/1nw752OyAt2Yxmv7JtqVElEri_2WOHvX4/view) | Teks terpotong di awal bagian auskultasi. Yang terbaca: teknik dasar inspeksi, palpasi, dan perkusi. Bagian khusus pemeriksaan toraks ada di blok I.2 dan tidak termuat | Teknik perkusi (jari tengah hiperekstensi, sendi interfalang ditekan, ketukan dari pergelangan tangan, perkusi di sela iga), fremitus taktil (ujung jari atau sisi ulnar), hitung nadi 30 detik × 2 |
| Buku ajar standar pemeriksaan fisik (pengetahuan umum, tanpa membuka bukunya) | Tidak berlaku | Pemeriksaan dada anterior (fremitus, sonor, vesikuler, pola efusi vs konsolidasi, batas paru-hati), karena bagian dada pada kedua PDF tidak terbaca |

Kedua sumber Drive ditambahkan ke `sources`. Rujukan "Checklist … (2021)" berasal dari penulis. Rujukan itu tidak saya buka, jadi tetap dicantumkan tanpa diverifikasi ulang.

## Daftar perubahan

| # | Kategori | Lokasi | Sebelum | Sesudah | Alasan |
|---|---|---|---|---|---|
| 1 | Salah klinis | `materi` › `palpasi` › `body` ¶1 dan `steps[0]` | "Mulai palpasi dengan menanyakan dan meraba area yang nyeri, lalu raba dinding dada…" / "Menanyakan area nyeri dan meraba dinding dada untuk mencari nyeri tekan" | Tanyakan dulu area yang nyeri, raba dinding dada dengan lembut, dan raba area yang nyeri **paling akhir** | Prinsip palpasi: area yang nyeri diraba paling akhir supaya pasien tidak tegang (guarding) dan pemeriksaan berikutnya tidak terganggu. Teks lama justru menyuruh mulai dari area nyeri |
| 2 | Salah klinis | `simulasi` › `sim-normal` › `s3` › pilihan a › `feedback` | "Hasil: 120/80 mmHg" (lalu di s8 disebut "tensi normal") | "Hasil: 116/76 mmHg" | Menurut tabel JNC VII di PPK, normal adalah sistolik < 120 dan diastolik < 80, jadi 120/80 masuk prehipertensi. Skenario normal sebaiknya memakai angka yang tidak ambigu |
| 3 | Salah klinis (menghindari diagnosis berlebihan) | `sim-abnormal` › `s6` › pilihan a › `feedback` | "…membedakannya dari konsolidasi." | Ditambah: "Pemeriksaan fisik hanya menunjukkan pola yang sesuai; kepastiannya memerlukan pemeriksaan penunjang (mis. foto toraks)." | Pola redup + fremitus menurun + suara napas melemah juga bisa muncul pada kondisi lain (mis. atelektasis obstruktif, penebalan pleura). Mahasiswa tidak boleh menganggap efusi sudah pasti |
| 4 | Tidak selaras checklist | `materi` › `kesalahan-umum` › `body` | "butir bertanda bintang di checklist (tanda vital dan perkusi)" | "(keempat tanda vital dan perkusi pengembangan paru)" | Di checklist, bintang ada pada item 3–6 "(prosedural*)" dan pada "pengembangan paru*" di item 9, bukan pada perkusi secara keseluruhan |
| 5 | Redaksi/akurasi teknik | `pretest` › `q4` opsi 1; `materi` › `perkusi` › `body` ¶1 dan `steps[1]` | "falang distal" (yang diketuk) | "sendi interfalang distal" | Student Book menyebut sendi interfalang yang ditekan dan diketuk. Buku ajar standar juga mengarahkan ketukan ke sendi interfalang distal. "Falang distal" saja bisa ditafsirkan sebagai ujung jari |
| 6 | Redaksi/akurasi teknik | `materi` › `tekanan-darah` › `steps[8]` | "Menurunkan tekanan perlahan dan mencatat…" | "…perlahan (sekitar 2–3 mmHg per detik)…" | Kecepatan pengempisan sesuai PPK. Mengempiskan terlalu cepat membuat pembacaan tidak akurat |
| 7 | Redaksi/klarifikasi nilai | `materi` › `tanda-vital-lain` › `keyPoints[0]` | "nadi 60–100 x/menit, respirasi 12–20 x/menit, suhu aksila sekitar 36,5–37,5 °C" | Nadi 60–100 dan respirasi 12–20 tetap ditulis sebagai acuan umum, ditambah catatan bahwa panduan keterampilan klinis nasional memakai nadi 50–90, napas 14–20, dan suhu 36,1–37,2 °C, serta anjuran mengikuti acuan slide | Antarsumber berbeda: PPK menulis nadi 50–90, napas 14–20, suhu 36,1–37,2. Rentang suhu aksila 36,5–37,5 tidak ada di sumber yang terbaca, jadi tidak ditulis sebagai angka pasti |
| 8 | Redaksi/akurasi teknik | `materi` › `tanda-vital-lain` › `body` ¶1 | "Pasien diminta membuka ketiak, ujung termometer…" | Ditambah "(pastikan ketiak kering agar hasil tidak keliru)" | PPK: ketiak basah membuat pengukuran keliru |
| 9 | Redaksi | `sim-abnormal` › `s2` › pilihan a › `text` | "Mencatat laju napas 24 x/menit … dan mencatatnya sebagai temuan…" | "…lebih cepat dari batas normal dewasa (takipnea), dan menandainya sebagai temuan…" | Kata "mencatat" muncul dua kali. Istilah takipnea ditambahkan agar sama dengan materi |
| 10 | Sumber | `sources` | 2 entri | Ditambah PPK dan Student Book I.1 (url Drive) | Bahan yang benar-benar dibaca dan dipakai dalam tinjauan ini |

Ringkasan: 3 salah klinis, 1 tidak selaras checklist, 5 redaksi/klarifikasi teknik (ditambah 1 pembaruan `sources`).

## Yang diperiksa dan dinyatakan sudah benar (tidak diubah)

- **Cakupan checklist 1–15:** semua item tercakup di materi, berurutan. GREET dan consent/posisi ada di `persiapan`. Tekanan darah (item 3) ada di `tekanan-darah`. Suhu, nadi, dan respirasi (item 4–6) ada di `tanda-vital-lain` dengan urutan yang sama. Inspeksi, palpasi, perkusi, dan auskultasi (item 7–10) masing-masing punya topik. Kesimpulan dan edukasi enam poin (item 11–12) ada di `hasil-edukasi`. Cuci tangan sebelum dan sesudah (item 13) ada di `persiapan` dan `hasil-edukasi`. Menghangatkan stetoskop (item 14) ada di `auskultasi`. Bahasa pasien (item 15) ada di `hasil-edukasi`. Simulasi juga mengikuti urutan checklist.
- **Pretest:** jawaban kunci q1–q10 adalah satu-satunya jawaban terbaik, pengecohnya jelas salah, dan posisi jawaban tersebar (2, 0, 3, 1, 2, 0, 3, 1, 3, 0).
- **Temuan normal:** sonor, vesikuler (inspirasi lebih panjang daripada ekspirasi), bronkovesikuler di sela iga 1–2 parasternal, fremitus sama kuat kiri-kanan, dan redup normal di area jantung/hati semuanya benar.
- **Skenario efusi:** temuannya konsisten. Ada tertinggal saat bernapas di kanan bawah, fremitus menurun di kanan bawah tetapi normal di atas, redup di atas batas hati yang meluas ke lateral sementara titik simetris kiri sonor, suara napas melemah tanpa suara napas bronkial, dan napas 24 x/menit. Penjelasan dengan bahasa awam di s7 sudah memakai kata "bisa terjadi bila" dan menyarankan pemeriksaan lanjutan, jadi tidak menetapkan diagnosis.
- **Tekanan darah:** palpasi a. brachialis, sistolik palpatoir di a. radialis, pompa sampai +30 mmHg, Korotkoff pertama = sistolik, dan hilangnya bunyi = diastolik. Semua sesuai glosarium dan buku standar.

## Perlu keputusan dosen/asisten

1. **Rentang nilai normal tanda vital.** PPK memakai nadi 50–90 x/menit (tetapi menyebut takikardia baru > 100), napas 14–20 x/menit, dan suhu 36,1–37,2 °C. Buku ajar umum memakai nadi 60–100 dan napas 12–20. Slide 2024 tidak bisa diakses. Mohon tetapkan satu acuan. Catatan: nadi 96 x/menit di `sim-abnormal` s2 normal menurut 60–100, tetapi di atas batas 50–90 PPK. Nadi itu tidak diinterpretasikan dalam skenario, jadi dibiarkan.
2. **Titik perkusi apeks.** Konten mengajarkan perkusi apeks di daerah supraklavikula (q5, materi, simulasi). Sebagian pengajar memakai perkusi langsung pada klavikula atau istmus Krönig. Glosarium hanya menulis "ketepatan titik perkusi anterior paru, terutama untuk menilai apex paru". Mohon dicocokkan dengan slide 2024.
3. **Makna "pengembangan paru" pada item 9 (perkusi).** Konten menafsirkannya sebagai peranjakan batas paru-hati di linea midklavikularis kanan (napas biasa lalu inspirasi dalam ditahan). Tafsiran ini lazim, tetapi tidak dijelaskan di glosarium. Konten juga sengaja tidak menyebut angka normal peranjakan atau letak batas paru-hati. Perlu konfirmasi apakah station ini memakai teknik tersebut dan angka acuannya.
4. **Bagian stetoskop untuk tekanan darah.** Glosarium menyebut "sisi corong", PPK menyebut membran, dan konten menulis "corong/diafragma". Perlu ditetapkan mana yang diharapkan penguji.
5. **Definisi diastolik di PPK.** PPK menulis diastolik = "fase korotkof II". Sumber standar memakai fase V (bunyi menghilang), dan konten mengikuti fase V. Kemungkinan ini salah tulis di PPK, mohon dikonfirmasi.
6. **Teknik fremitus taktil.** Konten memakai sisi ulnar atau pangkal jari telapak tangan. Student Book menyebut ujung jari atau sisi ulnar. Keduanya diterima secara umum, tetapi slide 2024 mungkin memilih salah satu.
7. **Letak cuci tangan dalam urutan pembuka.** `persiapan` menaruh cuci tangan setelah GREET, sedangkan `kesalahan-umum` dan simulasi menaruhnya sebelum GREET. Checklist tidak menetapkan posisinya (item 13 hanya "sebelum dan setelah"). Bila slide menetapkan urutan tertentu, samakan.
8. **Rujukan "Checklist … (2021)"** di `sources` dicantumkan penulis dan tidak saya baca ulang.

## Verifikasi

- `node scripts/import-konten.mjs paru`: berhasil (pretest 10 · materi 9 topik · simulasi 2 · rubrik 1).
- `npm test`: 46/46 lulus.

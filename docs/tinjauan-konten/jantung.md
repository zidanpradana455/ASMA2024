# Tinjauan klinis konten Jantung (`content-src/konten/jantung.json`)

Status konten tetap `draft`. Peninjauan mencakup pretest (10 soal), materi (9 topik), dan 2 simulasi, dibandingkan
dengan checklist resmi `content-src/osce-fase-1/jantung.json` (angkatan 2024, 15 item).
Setelah perbaikan: `node scripts/import-konten.mjs jantung` dan `npm test` lulus (46/46).

## Sumber yang dibaca

| Sumber | Bagian yang dibaca | Dipakai untuk |
|---|---|---|
| Slide "Station 2 – IPM 2 – Pemeriksaan Jantung" (Tentir OSCE 1, 2021), fileId `1Sk0mnS_jnKzdndfM6gRdnV1pRHssgF2LL0dXgGvATGM` | Seluruh slide (anamnesis, persiapan, kondisi umum, tanda vital, inspeksi, palpasi, perkusi, auskultasi, JVP, pelaporan, edukasi SEHATI) | Sumber utama penulis; acuan landmark, nilai normal, dan teknik |
| Student Book I.1 (Skills Training Material), fileId `1nw752OyAt2Yxmv7JtqVElEri_2WOHvX4` | Persiapan pemeriksaan fisik, inspeksi, palpasi, perkusi, auskultasi (teknik dasar), cuci tangan | Konfirmasi: pemeriksa di sisi kanan pasien, hanya area yang diperiksa yang dibuka, teknik perkusi (hanya jari pleksimeter menempel, gerakan dari pergelangan tangan, ketuk di sela iga). Ditambahkan ke `sources`. |
| Panduan Praktik Klinis (Keterampilan Klinis), fileId `1-pWgMJBLwlPGAHN3EXynpB9drUA3wUWP` | Hanya sampai ±hlm. 55 (daftar isi, pemeriksaan umum, tanda vital, sebagian bab mata). Hasil baca terpotong; bab Kardiovaskular (No. 56 Pemeriksaan Jantung hlm. 168, No. 57 Pemeriksaan JVP hlm. 171) **tidak terbaca**. | Tidak dipakai untuk isi jantung; **tidak** dicantumkan di `sources`. |

Hal yang tidak dibahas sumber di atas memakai pengetahuan buku ajar pemeriksaan fisik standar (mis. Bates):
lokasi anatomis v. jugularis interna/externa, efek posisi miring kiri terhadap lokasi apeks, keamanan sinus karotis,
konversi JVP + 5 cm, tanda bahaya nyeri dada/gagal jantung untuk edukasi.

## Tabel perubahan

Tingkat: **K** = salah klinis / berpotensi menyesatkan, **C** = tidak selaras checklist, **R** = redaksi/kejelasan/konsistensi.

| # | Tingkat | Lokasi | Sebelum | Sesudah | Alasan |
|---|---|---|---|---|---|
| 1 | K | Simulasi 1 `s8` pilihan a (+ feedback); materi `hasil-edukasi` body | Pasien dengan nyeri dada saat bekerja (dicurigai angina) disarankan “olahraga teratur”; tidak ada tanda bahaya; “berhenti merokok” padahal status merokok tidak disebut | Olahraga ditunda sampai ditanyakan ke dokter; ditambah tanda bahaya (nyeri saat istirahat, lebih lama, keringat dingin/sesak → segera ke IGD); “tidak merokok”. Body edukasi diberi contoh penyesuaian yang sama. | Nyeri dicetuskan aktivitas, jadi anjuran olahraga sebelum evaluasi tidak aman dan bertentangan dengan feedback skenario 2 `s8`. Safety-netting wajib pada nyeri dada. |
| 2 | K | Materi `palpasi` body & langkah 3; `kesalahan-umum` (keyPoint baru); Simulasi 2 `s3` narasi | Pasien dimiringkan ke kiri bila ictus belum teraba, tanpa catatan | Posisi miring kiri hanya untuk membantu merasakan; lokasi ictus dilaporkan dari posisi telentang. Narasi skenario 2 menyebut pasien telentang. | Miring kiri menggeser apeks ke lateral; tanpa catatan ini mahasiswa bisa salah menyimpulkan ictus bergeser. |
| 3 | K | Simulasi 2 `s7` pilihan a | “Ini memberi kesan jantung Ibu sedikit membesar … rontgen dada dan rekam jantung” | “Ini bisa menandakan jantung Ibu lebih besar dari biasanya, tetapi pemeriksaan dengan tangan dan stetoskop belum bisa memastikannya … rontgen dada, rekam jantung, atau USG jantung”; ditambah “lebih ke bawah” | “Sedikit” mengukur sesuatu yang tidak bisa dipastikan dari pemeriksaan fisik; penjelasan awam dibuat tidak melebih-lebihkan dan tetap jujur. USG jantung adalah pemeriksaan untuk memastikan ukuran ruang jantung. |
| 4 | K | Materi `auskultasi` body | “Raba karotis dengan lembut dan hanya pada satu sisi.” | Ditambah: di bagian bawah leher, medial m. sternocleidomastoideus; hindari menekan kuat setinggi tepi atas kartilago tiroid (sinus karotis). | Keselamatan pasien (item 15): tekanan pada sinus karotis dapat memperlambat denyut jantung. |
| 5 | C | Materi: urutan topik `anamnesis` ↔ `tujuan-persiapan`; langkah salam/identitas | Topik persiapan (pertama) berisi salam, identitas, cuci tangan, izin, posisi; anamnesis menyusul, sehingga urutan langkah 1 → 3 → 4 → 5 → 2 | Topik `anamnesis` (judul “Pembukaan, anamnesis singkat, dan resume”) dipindah ke depan dan memuat langkah salam + identitas; `tujuan-persiapan` kini berisi cuci tangan → penjelasan & izin → posisi. ID topik tetap. | README: urutan langkah materi mengikuti item checklist (1, 2, 3, 4, 5). |
| 6 | C | Materi `perkusi` (judul, body, keyPoints, urutan langkah) — **poin terbuka (a)** | “Batas kanan, kiri, atas” (urutan kanan → kiri → atas) | “Batas kanan, atas, dan bawah” sesuai checklist, urutan kanan → atas → bawah. Dijelaskan bahwa batas bawah jantung yang sebenarnya menyatu dengan redup hati, sehingga yang ditentukan sebagai batas bawah adalah batas kiri-bawah di daerah apeks (SIC 5 linea midclavicularis sinistra, yang di slide 2021 disebut “batas kiri”). Teknik dan nilai normal slide tidak diubah. | Selaras dengan redaksi checklist item 8 tanpa mengarang teknik perkusi batas diafragmatika yang tidak bisa dilakukan. |
| 7 | C | Simulasi 1 `s5` pilihan a, feedback a & c | “kemudian batas kiri dan batas atas”; hasil “batas kiri SIC 5 …” | “batas atas dan batas bawah (kiri-bawah)”; feedback c menyebut checklist meminta kanan, atas, bawah | Konsisten dengan #6. |
| 8 | C | Simulasi 2 `s4` (judul, narasi, pilihan a & c, feedback c) | “Perkusi batas kiri jantung”; “redup sudah terdengar di lateral linea midclavicularis” | “Perkusi batas jantung”; batas bawah (kiri-bawah) redup ±2 jari lateral linea midclavicularis sinistra, kira-kira setinggi ictus cordis | Konsisten dengan #6 dan dengan temuan palpasi (`s3`: ictus SIC 6, ±2 jari lateral MCL) — **poin terbuka (c)**. |
| 9 | C | Simulasi 1 `s3` pilihan a + feedback | Menjelaskan → izin → cuci tangan → posisi | Cuci tangan → menjelaskan → izin → posisi; feedback menyebut item 3–5 dalam urutan yang sama | Urutan checklist item 3 (cuci tangan) sebelum item 4 (penjelasan & izin). |
| 10 | C | Simulasi 2 `s1` narasi, pilihan a, feedback a | Cuci tangan dilakukan setelah izin | Narasi: “Anda sudah mencuci tangan…”; pilihan a langsung memeriksa dari sisi kanan; feedback menyorot empati dan privasi | Sama dengan #9. |
| 11 | C | Simulasi 2 `s3` narasi | “Tidak teraba thrill di keempat area katup.” | “Tidak teraba thrill maupun heaving …” | Item 7 menilai pulsasi, thrill, dan heaving; temuan heaving harus disebut agar skenario lengkap dan konsisten (temuan abnormal tunggal = pergeseran ictus/batas kiri-bawah). |
| 12 | C | Materi `jvp` body paragraf 2 | Hanya “v. jugularis externa superfisial… interna lebih dalam” | Ditambah letak anatomis: externa menyilang di atas m. sternocleidomastoideus dari dekat angulus mandibula ke tengah klavikula; pulsasi interna dicari di bawah m. sternocleidomastoideus, antara kepala sternal dan klavikular, tepat di atas klavikula | Item 11 meminta *menunjukkan lokasi* vena; materi sebelumnya tidak memberi patokan lokasi. |
| 13 | C | Pretest `q9` explanation | “Urutan yang sistematis juga termasuk penilaian profesionalisme (melakukan tindakan sesuai prioritas).” | “Nilai tertinggi tiap item (3) hanya diberikan bila pemeriksaan lengkap, sistematis, dan tekniknya tepat.” | “Sesuai prioritas” (item 15) bukan tentang urutan inspeksi–auskultasi; yang menilai sistematis adalah skala skor checklist (label 3). |
| 14 | R | Materi `jvp` body paragraf 3 & keyPoint normal; pretest `q7` explanation — **poin terbuka (b)** | “Slide menyebut angka ini ditambah 5 cm …” tanpa batas normal hasil penjumlahan; `q7`: angulus sterni “relatif tetap terhadap atrium kanan” | Batas utama tetap ≤ 3 cm di atas angulus sterni (yang dinilai item 12); bila ditambah 5 cm, normalnya sekitar ≤ 8 cm H2O (3 + 5). `q7` menjelaskan angulus sterni ±5 cm di atas atrium kanan. Angka slide “≤ 10 cm” tidak dipakai. | Slide 2021 menulis ≤ 3 cm **dan** “+5 cm → ≤ 10 cm”, yang tidak konsisten (3 + 5 = 8). Penulis memakai ≤ 3 cm (benar, sesuai buku ajar standar); kini dibuat konsisten di seluruh file. |
| 15 | R | Pretest `q8` explanation; materi `palpasi` body | Heaving = “sensasi dorongan bergelombang yang kuat” | “dorongan kuat dan bertahan yang terasa mengangkat jari/telapak pemeriksa (kuat angkat)” | “Bergelombang” (dari slide) ambigu dan mudah tertukar dengan thrill; istilah “kuat angkat” juga dipakai di keyPoint materi yang sama. |
| 16 | R | Simulasi 2 `s8` pilihan a | “segera ke fasilitas kesehatan bila sesak memberat” | Ditambah “sesak saat berbaring, atau kaki membengkak” | Tanda bahaya awam yang relevan untuk pasien sesak dengan kesan pembesaran jantung. |
| 17 | R | `sources` | Hanya slide 2021 | Ditambah Student Book I.1 (tautan Drive) | Benar-benar dibaca dan dipakai (lihat tabel sumber). |

Ringkasan: **4 salah klinis, 9 tidak selaras checklist, 4 redaksi** (17 perubahan). Kunci jawaban pretest tidak ada
yang diubah; kesepuluh soal tetap memiliki satu jawaban terbaik dan pengecoh yang jelas salah. Skor simulasi tidak
diubah (pilihan terbaik tetap bernilai tertinggi).

Yang diperiksa dan dinilai sudah benar (tidak diubah): lokasi ictus cordis normal (SIC 5 sedikit medial MCL sinistra),
keempat area katup, cara menghitung SIC dari angulus sterni, teknik perkusi, S1 bersamaan dengan pulsasi karotis,
posisi 45° dan menoleh ke kiri, alasan posisi datar tidak bermakna untuk JVP, penyebab ictus bergeser/tidak teraba,
alur dan penyampaian hasil skenario normal. Semua item checklist 1–15 tercakup di materi dan kini berurutan
(item 1–2: `anamnesis`; 3–5: `tujuan-persiapan`; 6: `inspeksi`; 7: `palpasi`; 8: `perkusi`; 9: `auskultasi`;
10–12: `jvp`; 3 [sesudah], 13–15: `hasil-edukasi`).

## Perlu keputusan dosen/asisten

1. **Batas JVP setelah +5 cm.** Slide 2021 menulis “≤ 10 cm”; konten memakai ≤ 3 cm di atas angulus sterni (≈ ≤ 8 cm H2O).
   Perlu dipastikan format yang diharapkan penguji 2024 (cm di atas angulus sterni, nilai +5 cm, atau notasi lain seperti
   “5 ± 2 cm H2O” yang lazim di beberapa buku ajar Indonesia).
2. **Arti “batas bawah” di checklist item 8.** Konten menafsirkannya sebagai batas kiri-bawah (apeks). Slide 2024 tidak
   dapat diakses; bila slide 2024 mengajarkan teknik/landmark lain untuk batas bawah, materi dan simulasi perlu disesuaikan.
3. **Landmark batas jantung.** Slide: batas kanan SIC 4 linea *parasternal* dextra, batas atas SIC 2 linea parasternal
   sinistra. Sebagian buku ajar menyebut batas kanan di linea *sternalis* dextra dan batas atas/pinggang jantung di SIC 3.
   Konten mengikuti slide.
4. **Thrill.** Slide menulis thrill akibat murmur “derajat tiga atau lebih”; pada skala Levine, thrill menandai derajat ≥ 4.
   Konten sengaja tidak menyebut angka (“bising yang keras”). Perlu konfirmasi bila asisten ingin angka disebut.
5. **Istilah heaving vs lifting.** Konten mengikuti slide (heaving = kuat angkat, dikaitkan dengan beban ventrikel kiri);
   perlu dipastikan apakah asisten juga mengajarkan “lifting” untuk ventrikel kanan.
6. **Urutan cuci tangan vs penjelasan/izin.** Konten mengikuti urutan checklist (cuci tangan dahulu). Secara klinis
   keduanya diterima asalkan cuci tangan sebelum menyentuh pasien; perlu konfirmasi apakah penguji menilai urutan ini.
7. **Tanda vital dan kesan umum.** Slide 2021 memuatnya, checklist 2024 tidak. Konten menyebutnya “bila diminta penguji”.
8. **Perkenalan diri.** Skenario 1 memakai “dokter muda”; perlu dipastikan sebutan yang dianjurkan untuk mahasiswa Fase I.
9. **Panduan Praktik Klinis** bab Kardiovaskular (No. 56–57) tidak terbaca karena hasil baca terpotong; bila bab itu bisa
   dibaca, nilai normal dan teknik JVP/batas jantung sebaiknya dicocokkan sekali lagi.

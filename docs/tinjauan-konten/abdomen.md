# Tinjauan konten: Pemeriksaan Abdomen (`content-src/konten/abdomen.json`)

Peninjau klinis: agen peninjau (Claude), 2 Desember 2026. Status konten tetap `draft`.

## Sumber yang dibaca

| Sumber | Bagian yang dipakai | Catatan |
|---|---|---|
| Checklist resmi `content-src/osce-fase-1/abdomen.json` (OSCE Fase I 2024, station 2) | Semua 19 item | Acuan urutan dan isi yang dinilai |
| Slide "Station 2 - IPM 2 - Pemeriksaan Abdomen" / Tentir_2_Abdomen.pptx (asisten 2020, dipakai 2021), Drive `1DUlDKQa4YNwn30CNs_ZH6KI4AVad9uAq` | Seluruh teks terbaca (persiapan, I-A-Pe-Pa, inspeksi, auskultasi, perkusi, hepar, lien, palpasi, edukasi SEHATI) | Gambar/diagram (mis. peta 13 titik perkusi) tidak terbaca sebagai teks |
| Panduan Praktik Klinis (Keterampilan Klinis).pdf, Drive `1-pWgMJBLwlPGAHN3EXynpB9drUA3WUWP` | Bab 12–15: tekanan darah, denyut nadi, pernapasan, suhu | Hasil baca terpotong sekitar hlm. 55; bab 63 "Pemeriksaan Fisik Abdomen" (hlm. 189) **tidak terbaca** |
| Student Book I.1.pdf, Drive `1nw752OyAt2Yxmv7JtqVElEri_2WOHvX4` | Hand hygiene (WHO five moments, 6 langkah), teknik dasar perkusi, tabel bunyi perkusi | Buku blok I.1; materi abdomen ada di blok I.3 yang tidak tersedia |
| Pengetahuan standar buku pemeriksaan fisik (Bates) | Rentang bising usus, liver span, titik Castell, Traube's space | Dipakai bila sumber di atas tidak memuat |

## Ringkasan

- Total perubahan: **19** — salah klinis/teknik **3**, tidak selaras checklist **6**, redaksi **10**.
- Pretest: 10 kunci jawaban sudah benar dan masing-masing satu jawaban terbaik; pengecoh jelas salah. Hanya q10 yang diubah (redaksi).
- Semua item checklist 1–19 tercakup di `materi` dan kini urut sesuai checklist (lihat pemetaan di bawah).
- `node scripts/import-konten.mjs abdomen` dan `npm test` (46 tes) lulus.

## Tabel perubahan

| # | Lokasi | Sebelum | Sesudah | Alasan | Jenis |
|---|---|---|---|---|---|
| 1 | `sources[1].url` | `docs.google.com/presentation/d/1DUl…` | `drive.google.com/file/d/1DUl…/view` | Berkas berupa .pptx di Drive, bukan Google Slides; tautan lama berisiko tidak terbuka | redaksi |
| 2 | `sources` | 2 sumber | + Panduan Praktik Klinis, + Student Book I.1 | Keduanya benar-benar dibaca dan dipakai untuk koreksi tanda vital, cuci tangan, teknik perkusi | redaksi |
| 3 | `pretest.q10` opsi C | "…Hasil ini akan saya sampaikan ke dokter untuk diperiksa lebih lanjut." | "…Keluhan ini masih perlu diperiksa lebih lanjut untuk mengetahui penyebabnya." | Mahasiswa berperan sebagai dokter (pasien memanggil "Dok"); merujuk "ke dokter" tidak konsisten dengan peran | redaksi |
| 4 | `pretest.q10` explanation | "…di luar kewenangan pemeriksaan ini" | "…hanya dari pemeriksaan fisik ini" | Sejalan dengan perubahan peran di #3 | redaksi |
| 5 | `materi.tujuan-persiapan` body & steps | Langkah item 8 (berdiri di kanan, buka abdomen, tekuk lutut 2 bantal) diletakkan sebelum tanda vital | Langkah item 8 dipindah ke topik `inspeksi-auskultasi` (sesudah tanda vital); topik 1 berisi item 1–2 + "posisikan pasien nyaman untuk tanda vital" + cuci tangan | Urutan materi harus mengikuti checklist: item 8 berada sesudah tanda vital (item 3–6); item 2 juga menilai memposisikan pasien dengan nyaman | tidak selaras checklist |
| 6 | `materi.tujuan-persiapan` body (cuci tangan) | "Cuci tangan … sebelum menyentuh pasien dan setelah pemeriksaan; dinilai di item 7 dan 17" | Ditambah: item 7 tercantum sesudah tanda vital, tepat sebelum pemeriksaan abdomen; praktik aman = cuci tangan sebelum menyentuh pasien pertama kali, bersihkan lagi sebelum abdomen bila tangan memegang benda lain, cuci tangan setelah selesai; lakukan terlihat oleh penguji | Open point (a): menjelaskan praktik yang benar (WHO five moments, Student Book) tanpa menyatakan checklist salah, dan tidak bertentangan dengan penilaian item 7 | tidak selaras checklist |
| 7 | `materi.tanda-vital` steps TD | Pompa sampai denyut hilang lalu naikkan 20–30 mmHg, langsung auskultasi; tepi manset 2–3 cm | Estimasi palpatoir: denyut hilang + 30 mmHg sebagai target, kempiskan dan tunggu 15–30 detik; lalu auskultasi, pompa ke target, kempiskan 2–3 mmHg/detik; tepi manset 2,5 cm | Teknik tidak lengkap dibanding Panduan Praktik Klinis (langkah kempis-tunggu dan kecepatan kempis hilang) | salah klinis |
| 8 | `materi.tanda-vital` step suhu | Tanpa pembersihan termometer | + "bersihkan termometer dengan kapas alkohol", "termometer digital berbunyi" | Sesuai Panduan Praktik Klinis | redaksi |
| 9 | `materi.tanda-vital` keyPoints | "nadi 60–100, napas 12–20"; "suhu 36,5–37,5 °C (bervariasi menurut lokasi)" | Ditambah keterangan bahwa batasnya sedikit berbeda antarsumber | Panduan Praktik Klinis memakai nadi 50–90, napas 14–20, suhu 36,1–37,2 °C; angka penulis tetap (lazim di buku teks) tetapi tidak disajikan sebagai satu-satunya acuan | redaksi |
| 10 | `materi.inspeksi-auskultasi` title, body, steps | "Inspeksi dan auskultasi"; tanpa item 7–8 | "Posisi pasien, inspeksi, dan auskultasi"; paragraf pembuka item 7–8; langkah: pastikan tangan bersih, berdiri di kanan, buka abdomen + selimut, tekuk lutut 2 bantal | Item 7 dan 8 kini tercakup tepat sebelum inspeksi (item 9), sesuai urutan checklist | tidak selaras checklist |
| 11 | `materi.inspeksi-auskultasi` keyPoint aorta | "Aorta abdominalis kadang terdengar pada orang kurus…" | Auskultasi aorta (antara xiphoid–umbilikus) bertujuan mencari bruit; bunyi aliran kadang terdengar pada orang kurus, teredam pada orang gemuk | Kalimat lama tidak menjelaskan apa yang didengar/dicari; diperjelas tanpa menambah klaim | redaksi |
| 12 | `materi.perkusi` body (teknik) | "Jari tengah … ditempelkan rapat ke kulit dengan jari lain direnggangkan" | + "jari lain … tidak menempel kulit (bila rapat, bunyinya teredam)" | Sesuai slide dan Student Book (hindari kontak bagian tangan lain dengan kulit) | redaksi |
| 13 | `materi.perkusi` body (13 titik) | "perkusi dilakukan di 13 titik yang tersebar di 4 kuadran (atau 9 regio)" | Kutipan bunyi checklist item 11; letak ke-13 titik tidak dijabarkan dalam teks slide, ikuti peta titik dari asisten; perkusi sistematis seluruh kuadran/regio | Open point (b): tidak mengarang letak titik | tidak selaras checklist |
| 14 | `materi.perkusi` body (lobus kiri, lien) | Lobus kiri: hanya cara menemukan batas timpani→redup; lien "(slide: SIC 8–9, metode Castell)" | Lobus kiri: rentang redup di garis tengah yang dibandingkan dengan normal; lien: "titik Castell, menurut slide SIC 8 atau 9" | Memperjelas; lokasi Castell (sela iga terbawah linea axillaris anterior kiri) sesuai buku teks, nomor SIC dari slide | redaksi |
| 15 | `materi.perkusi` keyPoints | — | + Traube's space: normal timpani, redup mengarah splenomegali | Slide 2021 menyebut Traube's test "yang ada di checklist"; mahasiswa perlu mengenal keduanya (lihat poin terbuka 2) | tidak selaras checklist |
| 16 | `materi.hasil-edukasi` body | "Edukasi … (di slide diringkas sebagai SEHATI)"; "hasilnya akan disampaikan ke dokter" | Enam poin checklist (= urutan akronim CERDIK); SEHATI di slide isinya mirip tetapi tidak sama (awasi tekanan darah); ikuti checklist. "Temuan masih perlu diperiksa lebih lanjut" | Klaim lama keliru: poin checklist bukan SEHATI; peran dokter (#3) | tidak selaras checklist |
| 17 | `materi.hasil-edukasi` keyPoint contoh abnormal | "…Hasil ini akan saya sampaikan ke dokter." | "…Keluhan ini masih perlu diperiksa lebih lanjut untuk mengetahui penyebabnya." | Peran dokter (#3) | redaksi |
| 18 | `simulasi.abdomen-normal` s2 (opsi a teks, opsi b feedback), s3 narration | Opsi a "mengukur TD dan suhu, lalu langsung menyentuh pasien tanpa cuci tangan" (tidak logis: mengukur TD sudah menyentuh); feedback b tanpa nomor item; s3 tanpa cuci tangan | Opsi a "langsung mengukur tanda vital tanpa cuci tangan"; feedback b menyebut item 3–6 dan item 7/17; s3: membersihkan tangan lagi dengan handrub sebelum abdomen | Selaras dengan item 7 (sebelum pemeriksaan abdomen) dan item 17 tanpa menyalahkan checklist; perbaiki logika opsi | salah klinis (logika opsi) / redaksi |
| 19 | `simulasi.abdomen-normal` s8 opsi a; `simulasi.abdomen-nyeri-epigastrium` s3 narration, s8 opsi c | s8a "Traube space tidak redup" (padahal yang dilakukan Castell); s3 tanpa cuci tangan; s8c "sampaikan ke dokter" | s8a "perkusi lien timpani saat inspirasi dalam"; s3 "membersihkan tangan lagi"; s8c "Nyeri di ulu hati ini masih perlu diperiksa lebih lanjut…" | Konsistensi temuan dengan langkah perkusi yang dilakukan; item 7; peran dokter | salah klinis (temuan tidak konsisten) |

Catatan klasifikasi: #7, #18 (opsi a), #19 (temuan Traube vs Castell) dihitung sebagai salah klinis/teknik (3); #5, #6, #10, #13, #15, #16 tidak selaras checklist (6); sisanya redaksi (10).

## Hal yang diperiksa dan dinilai sudah benar (tidak diubah)

- Urutan I–A–Pe–Pa dan alasannya (q1, materi, simulasi) — sesuai slide.
- Bising usus normal: klik dan gurgle, ±5–35/menit didengar 1 menit dengan diafragma (slide 5–35; Bates 5–34/menit — praktis sama).
- Timpani di sebagian besar abdomen; redup di area hepar dan suprapubik bila kandung kemih terisi.
- Liver span lobus kanan di linea midclavicularis kanan 6–12 cm; lobus kiri di garis tengah 4–8 cm (slide; Bates sama).
- Perkusi lien Castell: normal tetap timpani saat ekspirasi dan inspirasi dalam; redup saat inspirasi → splenomegali.
- Palpasi: superfisial → dalam → bimanual hepar/lien/ginjal; area nyeri paling akhir; tidak mengulang tekanan di titik nyeri; pemeriksa tetap di kanan saat ginjal kiri.
- 9 regio dan 4 kuadran; epigastrium (q9, simulasi 2 s7).
- Skor simulasi: setiap langkah tepat satu `best`, pilihan terbaik mendapat skor tertinggi pada aspek yang relevan.

## Pemetaan checklist → materi (setelah revisi)

| Item | Topik/langkah |
|---|---|
| 1–2 | `tujuan-persiapan` (salam, identitas, penjelasan, izin, posisi nyaman) |
| 3–6 | `tanda-vital` (TD → suhu → nadi → respirasi) |
| 7 | `tujuan-persiapan` (prinsip & cuci tangan awal) + `inspeksi-auskultasi` langkah 1 (tangan bersih sebelum abdomen) |
| 8 | `inspeksi-auskultasi` langkah 2–4 |
| 9–10, 18 | `inspeksi-auskultasi` (inspeksi; hangatkan stetoskop; auskultasi 1 titik) |
| 11–13 | `perkusi` |
| 14 | `palpasi` |
| 15–17, 19 | `hasil-edukasi` (cuci tangan setelah pemeriksaan, simpulkan, bahasa pasien, edukasi 6 poin) |
| 7 & 17 (dua kali) | disebut eksplisit di `tujuan-persiapan` dan `kesalahan-umum` |

## Poin yang perlu keputusan dosen/asisten

1. **Posisi cuci tangan (item 7).** Checklist menaruh cuci tangan sesudah tanda vital. Konten mengajarkan cuci tangan sebelum menyentuh pasien pertama kali, lalu membersihkan tangan lagi sebelum abdomen. Mohon konfirmasi apakah penguji mengharapkan cuci tangan tepat sebelum pemeriksaan abdomen saja, atau cukup sekali sebelum tanda vital.
2. **Metode perkusi lien: Castell vs Traube.** Slide 2021 menulis Traube's test "yang ada di checklist", sedangkan bunyi item 13 checklist 2024 (ekspirasi lalu inspirasi dalam di titik yang sama) adalah metode Castell. Konten memakai Castell sebagai langkah utama dan Traube sebagai keyPoint. Slide 2021 juga menulis batas Traube's space "SIC 6 linea axillaris anterior"; buku teks umumnya memakai linea midaxillaris sebagai batas lateral — konten sengaja tidak menyebut garisnya.
3. **Peta 13 titik perkusi (item 11).** Letak titik tidak ada di teks slide (kemungkinan di gambar) dan tidak ada di checklist. Bila asisten punya peta baku, sebaiknya ditambahkan ke materi.
4. **Batas lobus kiri hepar.** Slide hanya menjelaskan perkusi dari umbilikus ke atas (timpani → redup) lalu memberi normal 4–8 cm, tanpa menjelaskan batas atasnya. Buku teks mengukur rentang redup di linea midsternal (perkusi dari atas dan dari bawah). Perlu kepastian cara yang diajarkan 2024.
5. **Nilai normal tanda vital.** Panduan Praktik Klinis: nadi 50–90/menit, napas 14–20/menit, suhu 36,1–37,2 °C; konten: nadi 60–100, napas 12–20, suhu 36,5–37,5 °C (lazim di buku teks). Konten kini menyebut adanya perbedaan antarsumber; mohon tetapkan angka acuan station.
6. **Lama menghitung nadi.** Panduan Praktik Klinis: 30 detik × 2 bila teratur, 60 detik bila tidak teratur/sangat cepat/lambat. Konten (pretest q2, simulasi) memakai 1 menit penuh — tidak salah, tetapi perlu konfirmasi apa yang dinilai "prosedural*" di item 3–6 (tanda * tidak dijelaskan di PDF checklist).
7. **Teknik tekanan darah.** Konten kini mengikuti Panduan Praktik Klinis (estimasi palpatoir, kempis, tunggu 15–30 detik, lalu auskultasi). Bila station mengajarkan versi satu tahap, mohon konfirmasi.
8. **Slide 2024 tidak tersedia.** Semua teknik berdasar slide 2021; bila slide 2024 berbeda (terutama auskultasi 1 titik vs semua kuadran, 13 titik, metode lien, edukasi), konten perlu disesuaikan.
9. **Bab Pemeriksaan Fisik Abdomen di Panduan Praktik Klinis** (hlm. 189) tidak terbaca karena teks terpotong; belum dibandingkan.

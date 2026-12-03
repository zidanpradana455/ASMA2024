# Tinjauan klinis konten: EKG (OSCE Fase I stase 9; OSCE KKD 1 stase 7)

File yang ditinjau: `content-src/konten/ekg.json` (status tetap `draft`).
Acuan utama: checklist resmi `content-src/osce-fase-1/ekg.json` (2024, 18 item, termasuk catatan `issues`).

## Sumber yang dibaca

| Sumber | Bagian yang benar-benar terbaca | Dipakai untuk |
|---|---|---|
| Checklist resmi `content-src/osce-fase-1/ekg.json` (salinan ceklis 2024) | Seluruhnya, termasuk `issues` | Urutan item 1–18, poin profesionalisme item 18, catatan penyebut nilai |
| Checklist Station 9 – Pemeriksaan EKG (2021), [Drive](https://drive.google.com/file/d/1mtwg9sFv5kU0SpTViYQg4l64hiirGtlX/view) | Seluruhnya | Rujukan penulis, diverifikasi. Isinya 17 item (gel tergabung dengan item membersihkan kulit, item 7 "Membersihkan elektroda pada pasien"), Skor 3 = "Sempurna (lengkap, sistematis, dan teknik tepat)", penyebut 51 |
| Checklist Station 9 – Pemeriksaan EKG (2022), [Drive](https://drive.google.com/file/d/1VL9rYlMSkTEnwMHk2zsFNOWDh7EVe0fR/view) | Seluruhnya (teks bagian keterangan skor tercampur) | Memastikan 18 item sama dengan 2024, penyebut 54 dan keterangan Skor 3 (mendukung catatan `issues` bahwa penyebut 36 di 2024 salah cetak) |
| Pencarian Drive "sadapan prekordial"/"EKG" | Hanya menemukan ceklis 2024 | Tidak ada slide/materi EKG yang terbaca |
| Buku ajar standar EKG (pengetahuan umum, tanpa membuka bukunya) | Tidak berlaku | Letak elektroda, pengaturan 25 mm/detik dan 10 mm/mV, metode heart rate, nilai normal P/PR/QRS/QT/aksis, pola kabel RA–LA tertukar |

Checklist 2022 ditambahkan ke `sources`. Slide 2024 dan video tidak dapat dibaca.

## Daftar perubahan

| # | Kategori | Lokasi | Sebelum | Sesudah | Alasan |
|---|---|---|---|---|---|
| 1 | Salah klinis (presisi) | `materi` › `membaca-ekg` › `body` ¶3 dan `keyPoints[4]` | "aksis normal (cara cepat: QRS dominan positif di lead I dan aVF)" | Ditambah rentang aksis normal sekitar −30° sampai +90° dan catatan: bila lead I positif tetapi aVF negatif, lihat lead II; bila lead II positif aksis masih normal | Rumus lama hanya mencakup 0° sampai +90°. Aksis −30° sampai 0° juga normal, sehingga mahasiswa bisa keliru menyebut deviasi aksis kiri pada EKG normal |
| 2 | Redaksi (pengecoh ambigu) | `pretest` › `q2` opsi 1 | "Di tengah antara V2 dan V6" | "Di tengah antara V2 dan V4" | Titik tengah V2–V6 secara kasar dekat dengan V4, jadi pengecoh tidak tegas salah. Opsi baru adalah letak V3, jelas salah untuk V4, dan menguji kekeliruan yang sering terjadi |
| 3 | Redaksi (klarifikasi nilai) | `materi` › `membaca-ekg` › `body` ¶3 | "QRS sempit, kurang dari 0,12 detik" | Ditambah "(umumnya 0,06–0,10 detik)" | Batas < 0,12 detik adalah batas "QRS sempit"; durasi QRS normal yang lazim 0,06–0,10 detik. Keduanya kini disebut agar tidak bertentangan dengan rujukan lain |
| 4 | Redaksi (kelengkapan pola) | `pretest` › `q7` › `explanation` | "…pola khas tertukarnya kabel RA–LA. Kesalahan…" | Ditambah "(aVR dan aVL ikut bertukar, demikian pula lead II dan III; aVF dan V1–V6 tidak berubah)" | Melengkapi pola RA–LA tertukar sesuai buku ajar, sehingga mahasiswa tahu kenapa aVR tampak positif dan sadapan prekordial normal |
| 5 | Redaksi (presisi) | `materi` › `kesalahan-umum` › `steps[3]` | "Memeriksa lead I pada hasil: P dan QRS normalnya positif" | "…gelombang P normalnya positif (QRS umumnya juga positif)" | Penanda paling andal untuk kabel lengan tertukar adalah P terbalik di lead I. QRS di lead I bisa negatif pada deviasi aksis kanan tanpa salah pasang |
| 6 | Redaksi (konsistensi narasi) | `simulasi` › `ekg-kabel-tertukar` › `s3` › `narration` | "Anda memasang keempat jepit ekstremitas dan keenam elektroda prekordial…" | "Keempat jepit ekstremitas sudah terpasang; karena kabel menyilang dari sisi kiri bed, labelnya belum dicocokkan ulang. Sekarang Anda memasang keenam elektroda prekordial…" | Pilihan di s3 hanya soal prekordial, tetapi s4 mengungkap kabel lengan tertukar. Narasi kini menjelaskan asal kesalahan (kabel menyilang, label belum dicek ulang) sehingga alur s2 → s4 konsisten |
| 7 | Sumber | `sources` | 2 entri (2024, 2021) | Ditambah checklist 2022 (url Drive) | Dibaca dan dipakai untuk memverifikasi item serta skala skor |

Ringkasan: 1 salah klinis, 0 tidak selaras checklist, 5 redaksi (ditambah 1 pembaruan `sources`).

## Yang diperiksa dan dinyatakan sudah benar (tidak diubah)

- **Cakupan checklist 1–18:** semua item tercakup di materi, berurutan. Item 1–4 ada di `persiapan-pasien`, item 5–7 di `persiapan-alat`, item 8–10 di `elektroda-ekstremitas` dan `elektroda-prekordial`, item 11–13 di `perekaman`, item 14–15 (dan cuci tangan sesudah, item 6) di `menyelesaikan`, item 16 di `membaca-ekg`, item 17–18 di `menyampaikan-hasil`. Kedua simulasi mengikuti urutan yang sama (elektroda dilepas dan gel dibersihkan sebelum interpretasi, sesuai urutan item 14–16). Konten tidak menyebut skor maksimal, jadi masalah penyebut 36 vs 54 tidak berdampak.
- **Letak elektroda:** V1 sela iga 4 tepi kanan sternum, V2 sela iga 4 tepi kiri, V4 sela iga 5 linea midklavikularis kiri, V3 di tengah V2–V4, V5 linea aksilaris anterior dan V6 linea aksilaris media sejajar horizontal dengan V4. Penentuan sela iga dari angulus sterni, elektroda di bawah payudara pada perempuan, dan RL sebagai elektroda netral juga benar. Label IEC (R/L/N/F, C1–C6) benar. Warna kabel sengaja tidak ditulis (tepat, karena berbeda antarstandar).
- **Pengaturan dan kertas:** 25 mm/detik dan 10 mm/mV; 1 kotak kecil = 0,04 detik dan 0,1 mV; 1 kotak besar = 0,20 detik; pulsa kalibrasi 10 mm.
- **Heart rate:** 300/kotak besar, 1500/kotak kecil, dan untuk irama tidak teratur jumlah QRS dalam 10 detik (50 kotak besar) × 6. Metode 6 detik × 10 yang disebut dalam catatan penulis tidak dipakai di konten, tetapi metode 10 detik × 6 sama benarnya.
- **Nilai normal:** P < 0,12 detik dan < 2,5 mm, PR 0,12–0,20 detik, ST isoelektrik, T positif di I, II, V3–V6 dan negatif di aVR, irama sinus 60–100 x/menit. QTc "tidak lebih dari sekitar 0,44 detik, dengan batas yang sedikit berbeda antar-rujukan dan jenis kelamin" dibiarkan: 0,44 detik adalah batas klasik, dan rujukan lain memakai sekitar 0,45 (laki-laki) dan 0,46 detik (perempuan). Rumusan "sekitar" dan catatan perbedaan sudah cukup hati-hati.
- **Pretest:** kunci q1–q10 adalah satu-satunya jawaban terbaik. Posisi kunci 1, 3, 0, 2, 1, 0, 3, 2, 1, 0 tersebar. Hitungan q4 (300/4 = 1500/20 = 75) dan q8 (4 × 0,04 = 0,16 detik) benar.
- **Simulasi 1:** R-R 4 kotak besar → 75 x/menit, PR 4 kotak kecil = 0,16 detik, P positif di I dan II, QRS sempit, sesuai irama sinus normal. Pengecoh "300/5 = 60" dijelaskan dengan benar.
- **Simulasi 2 (RA–LA tertukar):** rekaman pertama P, QRS, dan T negatif di lead I, aVR positif, prekordial normal dengan progresi R wajar. Ini sesuai pola kabel lengan tertukar dan membedakannya dari dekstrokardia (yang progresi R di prekordialnya buruk). Setelah diperbaiki, P/QRS di I dan II positif, aVR negatif, prekordial tidak berubah (konsisten). R-R 18 kotak kecil → 1500/18 ≈ 83 x/menit; pengecoh 300/1,8 ≈ 167 dan koreksinya (18 kotak kecil = 3,6 kotak besar → 300/3,6 ≈ 83) benar. Penjelasan kepada pasien jujur ("kabel tertukar, bukan jantung Ibu") dan tidak mendiagnosis berlebihan.
- **Skor simulasi:** di setiap langkah pilihan `best` memiliki total skor tertinggi.

## Perlu keputusan dosen/asisten

1. **Batas QTc dan QRS.** Konten memakai QTc "sekitar ≤ 0,44 detik" dan QRS < 0,12 detik (umumnya 0,06–0,10). Slide 2024 tidak terbaca; mohon samakan dengan angka yang diajarkan di blok/skills lab.
2. **Cara cepat menentukan aksis.** Konten kini menyebut aksis normal −30° sampai +90° dengan metode lead I–aVF–II. Bila stase hanya mengajarkan metode lead I dan aVF (0° sampai +90°), mohon dikonfirmasi agar tidak membingungkan.
3. **Elektroda pada perempuan.** Konten menyebut V4–V6 di dinding dada di bawah payudara. Sebagian rujukan menyebut V3–V6. Bila slide mengatur cara tertentu (mis. mengangkat payudara), samakan.
4. **Membersihkan elektroda dengan alkohol (item 7).** Konten menerapkan ini pada jepit dan balon isap. Untuk elektroda tempel sekali pakai (tercantum di `alat`) langkah ini tidak relevan. Mohon konfirmasi jenis elektroda yang dipakai saat ujian.
5. **Nadi 50–90 x/menit.** Catatan panduan keterampilan klinis nasional (nadi 50–90) dipertahankan di `membaca-ekg` sesuai brief, berdampingan dengan 60–100 untuk irama sinus normal. Mohon tetapkan acuan yang dipakai penguji.
6. **Penyebut nilai checklist 2024 (36).** Ceklis 2021 memakai 51 (17 item) dan 2022 memakai 54 (18 item). Ini mendukung dugaan salah cetak di 2024; konten tidak terpengaruh.

## Verifikasi

- `node scripts/import-konten.mjs ekg`: berhasil (pretest 10 · materi 9 topik · simulasi 2 · rubrik 1).
- `npm test`: 74/74 lulus (keempat tes `ekg` lulus).

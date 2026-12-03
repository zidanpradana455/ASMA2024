# Tinjauan klinis konten: Tiroid (OSCE Fase I, station 1)

File yang ditinjau: `content-src/konten/tiroid.json` (status tetap `draft`).
Acuan utama: checklist resmi `content-src/osce-fase-1/tiroid.json` (item 1–14).

## Sumber yang dibaca

| Sumber | Bagian yang benar-benar terbaca | Dipakai untuk |
|---|---|---|
| Checklist resmi `content-src/osce-fase-1/tiroid.json` (salinan ceklis 2024) | Seluruhnya | Urutan item, bunyi item 6 (retroaurikular), item 8 (tiga instruksi), item 10 (palpasi dari belakang, di bawah krikoid), item 11 (perintah penguji) |
| Tentir OSCE 1 Stase 1 – Kelenjar Tiroid (slide asisten 2021), [Drive](https://drive.google.com/file/d/1BQK4fTQkwNHmsOVRmcKffDFRAckShJXk/view) | Seluruh teks slide (gambar tidak terbaca) | "Tanya ke penguji apakah ada pembesaran", pengukuran tinggi benjolan dengan pita ukur, auskultasi dengan sisi **diafragma** sambil menahan napas, tiroid normal tidak tampak saat menelan, palpasi dari belakang sesuai checklist |
| Notulensi Thyroid Examination (asisten, pembahasan checklist 2024), [Docs](https://docs.google.com/document/d/142KhES9jEmMe-klosLGAEMnnjeLfg5bx7y6IxY9D_sY/edit) | Seluruhnya | Prosedur palpasi (kutipan Skill Lab Book I.6: kepala menunduk untuk merelaksasi sternokleidomastoideus), item 11 ("mengikuti arahan penguji… tetap ditanyakan"), auskultasi dengan sisi **bell** yang dihangatkan, CERDIK, cuci tangan sebelum menyampaikan hasil |
| Buku ajar standar pemeriksaan fisik (pengetahuan umum, tanpa membuka bukunya) | Tidak berlaku | Anatomi ismus/lobus, alasan tiroid ikut naik saat menelan, teknik geser trakea dari belakang, tanda inflamasi yang dapat dilihat vs diraba |

Kedua sumber Drive sudah tercantum di `sources` oleh penulis dan sudah saya baca ulang; `sources` tidak diubah.

## Daftar perubahan

| # | Kategori | Lokasi | Sebelum | Sesudah | Alasan |
|---|---|---|---|---|---|
| 1 | Salah klinis | `materi` › `inspeksi` › `keyPoints[2]` | "Tanda inflamasi: kemerahan, bengkak, kulit tampak hangat/mengkilap, luka" | "Tanda inflamasi yang dapat dilihat: kemerahan, bengkak, kulit tampak mengkilap, luka (rasa hangat dinilai saat palpasi)" | Rasa hangat tidak bisa dinilai dengan inspeksi |
| 2 | Salah klinis | `sim tiroid-normal` › `s2` › pilihan b › `feedback` | Hanya "Menenangkan pasien tanpa data tidak tepat…" | Ditambah bahwa pernyataan "gondok tidak menurun" keliru: penyakit tiroid bisa ditemukan pada beberapa anggota keluarga | Pernyataan salah di pilihan tidak dikoreksi di feedback, padahal riwayat keluarga adalah faktor risiko (item 3) |
| 3 | Tidak selaras checklist | `sim tiroid-nodul` › `s1` › pilihan a › `text` dan `feedback` | Tidak menyebut faktor memperberat/memperingan, padahal feedback pilihan c menyebutnya "juga dinilai" | Ditambah "hal yang memperberat atau memperingan"; feedback menyebut riwayat pengobatan dan faktor memperberat/memperingan (item 2) | Item 2 checklist mencantumkan faktor memperberat dan memperingan; pilihan terbaik harus memuatnya |
| 4 | Redaksi/keputusan teknik | `pretest` › `q8` › `explanation`; `materi` › `persetujuan-persiapan` › `body` ¶3; `pengukuran-auskultasi` › `body` ¶2, `keyPoints[3]`, `steps[2]`; `sim tiroid-nodul` › `s5` › pilihan a | "diafragma/bell", atau keyPoint "Sumber asisten berbeda soal sisi stetoskop…" | Sisi **bell** yang dihangatkan; keyPoint menyebut bahwa tentir 2021 memakai diafragma | Notulensi 2024 (paling dekat dengan checklist 2024) menetapkan bell; bell juga lazim untuk bruit vaskular bernada rendah (seperti bruit karotis). Perbedaan dengan tentir 2021 dicatat untuk keputusan dosen |
| 5 | Redaksi/akurasi | `materi` › `inspeksi` › `body` ¶3 | "kelenjar tiroid biasanya tidak tampak… yang terlihat naik-turun adalah laring dan trakea" | "biasanya tidak tampak jelas… terutama laring dan trakea (pada leher yang kurus, ismus kadang terlihat ikut naik)" | Pada leher kurus ismus normal kadang terlihat; notulensi juga melaporkan gerakan tiroid saat menelan sebagai temuan normal. Kalimat lama terlalu mutlak |
| 6 | Redaksi | `materi` › `pengukuran-auskultasi` › `body` ¶1 | "mahasiswa menjawab perintah penguji. Setelah palpasi, tanyakan…" | "…menjawab perintah penguji, artinya mengikuti arahan penguji. Setelah palpasi, tanyakan…" | Menjelaskan bunyi item 11 sesuai notulensi ("Mengikuti arahan dari penguji") |
| 7 | Redaksi/akurasi teknik | `sim tiroid-nodul` › `s4` › pilihan a | "meraba lobus kiri, lalu menggeser trakea ke kanan dan meraba lobus kanan" | "menggeser trakea ke kiri dan meraba lobus kiri, lalu menggeser trakea ke kanan dan meraba lobus kanan, masing-masing sambil pasien menelan" | Teknik dari belakang memakai geser trakea untuk kedua lobus (sesuai materi dan notulensi) |
| 8 | Redaksi | `sim tiroid-normal` › `s3` › pilihan a | "leher akan diamati dan diraba dari belakang serta meminta izin" | "…diraba dari belakang, dan bila perlu diukur serta didengarkan dengan stetoskop, lalu meminta izin" | Menyamakan dengan materi dan contoh kalimat consent di notulensi (item 5: cara pemeriksaan) |
| 9 | Redaksi | `sim tiroid-nodul` › `s7` › pilihan a | "konsultasi ke dokter" | "konsultasi ke dokter spesialis" | Yang berbicara adalah dokter; notulensi menyebut rujukan ke dokter spesialis penyakit dalam |

Ringkasan: 2 salah klinis, 1 tidak selaras checklist, 6 redaksi.

## Yang diperiksa dan dinyatakan sudah benar (tidak diubah)

- **Catatan penulis yang diverifikasi:**
  - Item 6 (retroaurikular): sesuai bunyi checklist dan tentir; tercakup di q6, materi, dan kedua simulasi ("belakang telinga").
  - Item 11 sebagai "bertanya kepada penguji apakah ada pembesaran": tafsiran ini setia pada sumber. Tentir: "Tanya ke penguji apakah ada pembesaran". Notulensi: mengikuti arahan penguji, "tetap ditanyakan" walaupun tahun lalu tidak ada pembesaran.
  - Kepala sedikit menunduk saat palpasi: ada di notulensi (mengutip Skill Lab Book I.6) dan sesuai buku ajar standar, yaitu untuk merelaksasi sternokleidomastoideus. Tengadah dipakai saat inspeksi.
  - CERDIK: dipakai sesuai kepanjangan resminya (Cek kesehatan berkala, Enyahkan asap rokok, Rajin aktivitas fisik, Diet seimbang, Istirahat cukup, Kelola stres), sama dengan notulensi. Diberi label sebagai edukasi umum, bukan bunyi checklist.
- **Cakupan checklist 1–14:** semua item tercakup di materi secara berurutan (item 1–4 di `pembuka-anamnesis`, 5–7 di `persetujuan-persiapan`, 8 di `instruksi-landmark`, 9 di `inspeksi`, 10 di `palpasi`, 11 di `pengukuran-auskultasi`, 12–14 di `hasil-edukasi`). Simulasi mengikuti urutan yang sama.
- **Pretest:** kunci q1–q10 adalah jawaban terbaik tunggal dan pengecohnya jelas salah. Posisi jawaban tersebar (2, 0, 3, 1, 2, 1, 3, 0, 2, 1). Anatomi ismus di bawah krikoid, mekanisme ikut naik saat menelan, dan teknik geser trakea dari belakang (q10) benar.
- **Skenario nodul:** temuannya konsisten. Ada tonjolan kanan di bawah krikoid yang ikut naik saat menelan, nodul tunggal lobus kanan sekitar 2 × 2 cm, kenyal padat, rata, batas tegas, tidak nyeri, mobil, tidak melekat pada kulit, dan tanpa bruit. Lobus kiri dan ismus normal, tidak ada gejala penyerta. Kesimpulan "sesuai dengan nodul tunggal tiroid lobus kanan; perlu pemeriksaan lanjutan" menggambarkan pola, bukan diagnosis. Penjelasan dengan bahasa awam tidak menakut-nakuti atau meremehkan. Tidak ada keputusan terapi.
- **Edukasi garam beryodium "secukupnya":** dibiarkan. Notulensi juga memuat saran "1 sdt garam" dan "hipertiroid → tidak boleh [yodium] sama sekali"; penulis sengaja tidak memakainya, dan itu tepat karena saran tersebut terlalu mutlak serta bergantung pada diagnosis yang belum ada.

## Perlu keputusan dosen/asisten

1. **Sisi stetoskop untuk bruit tiroid.** Notulensi 2024 menyebut bell, tentir 2021 menyebut diafragma. Konten sekarang memakai bell. Mohon konfirmasi apa yang diharapkan penguji.
2. **Titik auskultasi.** Notulensi menyebut tiga titik per lobus yang dibandingkan kanan-kiri. Konten hanya menulis "dengarkan kedua lobus dan bandingkan". Perlu diputuskan apakah jumlah titik dinilai.
3. **Apa yang diukur dengan pita ukur.** Tentir: tinggi benjolan dari dasar ke puncak tonjolan. Notulensi: ukuran per lobus (normal panjang 3–4 cm, lebar 2 cm). Konten menulis "ukur nodul/pembesaran dan sebutkan dalam cm" tanpa angka normal. Mohon ditetapkan cara dan acuannya.
4. **Melaporkan keadaan umum/tanda vital.** Notulensi menyarankan menyampaikan TTV dan keadaan umum setelah cuci tangan bila datanya ada. Checklist tidak memuatnya, jadi konten tidak memasukkannya.
5. **Kalimat normal untuk gerakan saat menelan.** Notulensi melaporkan "kelenjar tiroid bergerak naik-turun saat menelan" sebagai temuan inspeksi normal, sedangkan tentir menyebut tiroid normal tidak tampak walau menelan. Konten mengambil jalan tengah ("biasanya tidak tampak jelas"). Mohon tetapkan kalimat laporan yang diharapkan.
6. **Edukasi yodium pada notulensi** ("garam dikurangi menjadi 1 sdt", "hipertiroid tidak boleh sama sekali") sebaiknya ditinjau, karena tidak sesuai anjuran umum dan tidak dipakai di konten.

## Verifikasi

- `node scripts/import-konten.mjs tiroid`: berhasil (pretest 10 · materi 8 topik · simulasi 2 · rubrik 1).
- `npm test`: 74/74 lulus.

// Konten skill antropometri. Pretest, materi, dan simulasi dari content-src/konten/antropometri.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Seorang pasien memiliki berat badan 70 kg dan tinggi badan 160 cm. Indeks massa tubuh (IMT) pasien tersebut adalah …",
      "options": [
        "43,8 kg/m²",
        "2,7 kg/m²",
        "27,3 kg/m²",
        "0,44 kg/m²"
      ],
      "answer": 2,
      "explanation": "IMT = BB (kg) ÷ TB (m)². Tinggi harus diubah ke meter dulu: 70 ÷ (1,60 × 1,60) = 70 ÷ 2,56 = 27,3 kg/m². Angka 43,8 muncul bila lupa mengkuadratkan tinggi badan."
    },
    {
      "id": "q2",
      "question": "Slide stase ini merujuk klasifikasi IMT dewasa dari CDC. Menurut klasifikasi tersebut, IMT 31,2 kg/m² termasuk kategori …",
      "options": [
        "Obesitas",
        "Berat badan normal",
        "Berat badan kurang",
        "Berat badan berlebih (overweight), belum obesitas"
      ],
      "answer": 0,
      "explanation": "Pada klasifikasi CDC: < 18,5 berat badan kurang, 18,5–24,9 normal, 25,0–29,9 berat badan berlebih, dan ≥ 30 obesitas. Rujukan untuk populasi Asia memakai batas yang lebih rendah (mis. WHO Asia-Pasifik: normal 18,5–22,9), jadi gunakan satu tabel klasifikasi secara konsisten sesuai yang disediakan. IMT 31,2 termasuk obesitas baik menurut CDC maupun tabel untuk populasi Asia."
    },
    {
      "id": "q3",
      "question": "Titik yang tepat untuk melingkarkan pita ukur saat mengukur lingkar perut adalah …",
      "options": [
        "Setinggi umbilikus, pita boleh miring mengikuti lipatan perut",
        "Setinggi prosesus xifoideus",
        "Di bagian perut yang paling menonjol, di atas baju pasien",
        "Setinggi pinggang, di pertengahan antara tepi bawah iga terbawah dan puncak krista iliaka, dengan pita horizontal"
      ],
      "answer": 3,
      "explanation": "Checklist menyebut lingkar perut diukur setinggi pinggang; slide menjelaskan letaknya di antara tepi bawah iga (iga ke-10) dan puncak krista iliaka, dan cara baku menempatkan pita tepat di pertengahan keduanya. Pita dilingkarkan horizontal sejajar lantai langsung di kulit, bukan di atas baju."
    },
    {
      "id": "q4",
      "question": "Saat mengukur tinggi badan dengan anthropometer vertikal (stadiometer), posisi kepala pasien yang benar adalah …",
      "options": [
        "Menunduk agar bagian kepala belakang menempel di alat",
        "Pada bidang Frankfort: tepi bawah rongga mata sejajar horizontal dengan liang telinga",
        "Mendongak setinggi mungkin agar tinggi maksimal",
        "Menoleh ke samping supaya pemeriksa mudah membaca skala"
      ],
      "answer": 1,
      "explanation": "Slide menyebut kepala dijaga pada bidang (planum) Frankfort, yaitu garis dari tepi bawah orbita ke liang telinga dalam posisi horizontal. Menunduk atau mendongak membuat vertex bergeser dan hasilnya tidak akurat."
    },
    {
      "id": "q5",
      "question": "Menurut checklist, posisi dokter yang tepat saat mengukur lingkar perut adalah …",
      "options": [
        "Di belakang pasien sambil melihat dari atas bahu",
        "Duduk di depan pasien dengan mata setinggi dada",
        "Di samping pasien",
        "Di mana saja asalkan pita ukur terbaca"
      ],
      "answer": 2,
      "explanation": "Checklist item 10 menyebut dokter di samping pasien saat mengukur lingkar perut, stadiometer di belakang pasien saat mengukur tinggi badan, dan dokter di depan skala timbangan saat mengukur berat badan. Dari samping pemeriksa dapat memastikan pita tetap horizontal di depan dan belakang."
    },
    {
      "id": "q6",
      "question": "Instruksi yang paling tepat sebelum mengukur berat badan adalah …",
      "options": [
        "“Silakan naik ke timbangan, Bu, sepatunya tidak usah dilepas supaya cepat.”",
        "“Mohon lepas alas kaki dan letakkan barang bawaan, lalu berdiri tegak di tengah timbangan dengan berat bertumpu rata di kedua kaki, tanpa berpegangan.”",
        "“Silakan berdiri dengan satu kaki di timbangan agar seimbang.”",
        "“Pegang dinding ya, Bu, supaya tidak goyang saat ditimbang.”"
      ],
      "answer": 1,
      "explanation": "Checklist meminta alas kaki dan barang bawaan dilepas, dan berat tubuh dibagi rata pada kedua telapak kaki. Berpegangan atau berdiri pada satu kaki mengubah angka timbangan."
    },
    {
      "id": "q7",
      "question": "Berapa kali setiap pengukuran antropometri dilakukan menurut checklist, dan bagaimana mencatatnya?",
      "options": [
        "Minimal dua kali, hasil pertama dan kedua dicatat di blangko pengukuran",
        "Cukup satu kali bila pasien kooperatif",
        "Tiga kali, tetapi hanya hasil tertinggi yang dicatat",
        "Dua kali, tetapi cukup disampaikan lisan ke penguji tanpa blangko"
      ],
      "answer": 0,
      "explanation": "Item 10 menyebut pengukuran dilakukan minimal dua kali, dan item 11 meminta blangko pengukuran diisi (hasil pertama dan kedua untuk TB, BB, IMT, dan lingkar perut) lalu diserahkan ke penguji."
    },
    {
      "id": "q8",
      "question": "Slide stase ini menyebut peningkatan risiko penyakit jantung dan penyakit terkait obesitas pada lingkar perut di atas batas tertentu. Batas untuk perempuan menurut slide tersebut adalah …",
      "options": [
        "> 60 cm",
        "> 70 cm",
        "> 120 cm",
        "> 35 inci (sekitar 88 cm)"
      ],
      "answer": 3,
      "explanation": "Slide menyebut lingkar perut > 40 inci (sekitar 102 cm) pada laki-laki dan > 35 inci (sekitar 88 cm) pada perempuan. Rujukan untuk populasi Asia memakai batas yang lebih rendah (WHO Asia-Pasifik: ≥ 90 cm laki-laki, ≥ 80 cm perempuan); ikuti tabel yang dipakai di stase dan jangan mencampur rujukan."
    },
    {
      "id": "q9",
      "question": "IMT pasien ternyata masuk kategori obesitas. Cara menyampaikan hasil yang paling tepat adalah …",
      "options": [
        "“Ibu ini kegemukan karena malas olahraga dan makan terus.”",
        "“Dari pengukuran, IMT Ibu 30,8, termasuk kategori obesitas. Ini meningkatkan risiko beberapa penyakit, jadi mari kita bahas apa yang bisa dilakukan bersama-sama.”",
        "Tidak menyampaikan hasil agar pasien tidak tersinggung",
        "“Ibu pasti sudah kena diabetes, harus langsung minum obat.”"
      ],
      "answer": 1,
      "explanation": "Hasil disampaikan apa adanya, dengan angka dan artinya dalam bahasa awam, tanpa menyalahkan atau menghakimi. Hasil antropometri saja tidak cukup untuk menegakkan penyakit seperti diabetes; perlu pemeriksaan lanjutan."
    },
    {
      "id": "q10",
      "question": "Edukasi CERDIK yang disebut di checklist terdiri atas …",
      "options": [
        "Cuci tangan, Enyah rokok, Rutin minum obat, Diet rendah garam, Imunisasi, Kontrol gula",
        "Cek gula darah, Enyah alkohol, Rajin minum air, Diet ketat, Istirahat, Kurangi garam",
        "Cek kesehatan, Enyah rokok, Rajin olahraga, Diet sehat seimbang, Istirahat cukup, Kelola stres",
        "Cek kolesterol, Enyah lemak, Rajin puasa, Diet tinggi protein, Ikut senam, Kurangi tidur"
      ],
      "answer": 2,
      "explanation": "Checklist item 13 menjabarkan CERDIK sebagai cek kesehatan, enyah rokok, rajin olahraga, diet yang sehat seimbang, istirahat yang cukup, dan kelola stres. Edukasi disesuaikan dengan keluhan dan faktor risiko pasien."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan",
        "title": "Tujuan, persiapan, dan membuka interaksi",
        "body": "Stase antropometri dewasa menilai tiga pengukuran: berat badan (BB), tinggi badan (TB), dan lingkar perut. Dari BB dan TB dihitung indeks massa tubuh (IMT), sedangkan lingkar perut menggambarkan penumpukan lemak di perut (obesitas sentral). Keduanya dipakai untuk skrining status gizi dan faktor risiko penyakit tidak menular seperti penyakit jantung, diabetes tipe 2, dan hipertensi.\n\nKasus di stase ini biasanya berupa skrining kesehatan atau pasien yang khawatir dengan berat badannya. Checklist tidak hanya menilai cara mengukur: ada anamnesis singkat, informed consent, cuci tangan, pengisian blangko, penyampaian hasil, dan edukasi CERDIK.\n\nPastikan alat siap sebelum pasien masuk: timbangan di lantai datar dan menunjuk angka nol, stadiometer terpasang tegak, pita ukur tidak melar atau terlipat. Pengukuran lingkar perut memerlukan perut terbuka, jadi siapkan tirai atau ruang tertutup.\n\nMateri ini juga berlaku untuk OSCE KKD 1 stase ‘Tanda vital + antropometri’, yang memuat lingkar perut; teknik pengukurannya sama.",
        "keyPoints": [
          "Tiga pengukuran: BB, TB, lingkar perut → IMT dan penilaian lingkar perut",
          "Buka dengan salam, perkenalan diri, dan menanyakan identitas (item 1)",
          "Alat dicek dulu: timbangan di angka nol, stadiometer tegak, pita ukur tidak melar",
          "Privasi disiapkan untuk pengukuran lingkar perut"
        ],
        "steps": [
          "Memberi salam kepada pasien",
          "Memperkenalkan diri (nama dan peran)",
          "Menanyakan identitas pasien (nama, umur, alamat/pekerjaan)",
          "Memastikan alat siap: timbangan di angka nol, stadiometer tegak, pita ukur baik"
        ],
        "redFlag": false
      },
      {
        "id": "anamnesis",
        "title": "Anamnesis singkat dan resume masalah",
        "body": "Checklist item 2 meminta keluhan utama digali dengan unsur location, chronology, quantity, severity, modifying factor, dan associated manifestation. Pada keluhan berat badan, misalnya: sejak kapan berat badan naik, berapa banyak, apakah terasa mengganggu aktivitas, apa yang memperberat atau memperbaiki, serta gejala penyerta. Menurut catatan checklist, menyebutkan dua keluhan penyerta sudah dianggap sempurna untuk unsur ini.\n\nItem 3 meminta riwayat penyakit dahulu (mis. hipertensi, diabetes, kolesterol, penyakit jantung), riwayat kesehatan keluarga, dan riwayat pribadi atau sosial: pola makan, aktivitas fisik, merokok, alkohol, tidur, dan stres. Bagian ini penting karena edukasi CERDIK di akhir harus berangkat dari faktor risiko yang ditemukan.\n\nItem 4: tutup anamnesis dengan resume masalah yang mencakup keluhan utama, riwayat penyakit sekarang, dahulu, keluarga, dan sosial (gaya hidup), lalu konfirmasi ke pasien.",
        "keyPoints": [
          "Mulai dengan pertanyaan terbuka: “Apa yang bisa saya bantu?”",
          "Gali minimal dua gejala penyerta (mis. mudah lelah, sesak saat aktivitas, nyeri lutut)",
          "Riwayat keluarga dan gaya hidup menjadi dasar edukasi CERDIK",
          "Resume diucapkan ke pasien dan dikonfirmasi"
        ],
        "steps": [
          "Menanyakan keluhan utama dengan pertanyaan terbuka",
          "Menggali lokasi, kronologi, kuantitas, dan tingkat keparahan keluhan",
          "Menanyakan faktor yang memperberat atau memperingan",
          "Menanyakan minimal dua gejala penyerta",
          "Menanyakan riwayat penyakit dahulu",
          "Menanyakan riwayat kesehatan keluarga",
          "Menanyakan riwayat pribadi dan sosial (pola makan, aktivitas fisik, rokok, alkohol, tidur, stres)",
          "Menyampaikan resume masalah dan mengonfirmasinya kepada pasien"
        ],
        "redFlag": false
      },
      {
        "id": "consent-instrumen",
        "title": "Informed consent, cuci tangan, dan memilih instrumen",
        "body": "Item 5: jelaskan tujuan dan cara pemeriksaan tinggi badan, berat badan, dan lingkar perut, lalu minta persetujuan lisan. Sampaikan sejak awal bahwa alas kaki perlu dilepas dan perut perlu dibuka sebentar untuk mengukur lingkar perut, supaya pasien tidak kaget.\n\nItem 6: cuci tangan dengan alcuta (handrub) metode WHO sebelum dan setelah pemeriksaan. Keduanya dinilai.\n\nItem 7: pilih instrumen yang sesuai dengan yang diukur — timbangan berat untuk BB, anthropometer vertikal (stadiometer) untuk TB, dan pita ukur untuk lingkar perut. Sebutkan instrumennya saat mengambil, agar penguji melihat Anda memilih dengan sadar.",
        "keyPoints": [
          "Consent menyebut ketiga pengukuran dan bahwa perut akan dibuka",
          "Cuci tangan alcuta metode WHO sebelum DAN sesudah pemeriksaan",
          "Timbangan berat → BB; anthropometer vertikal → TB; pita ukur → lingkar perut"
        ],
        "steps": [
          "Menjelaskan tujuan pemeriksaan BB, TB, dan lingkar perut",
          "Menjelaskan cara pemeriksaan, termasuk melepas alas kaki dan membuka perut",
          "Meminta persetujuan lisan pasien",
          "Mencuci tangan dengan alcuta metode WHO sebelum pemeriksaan",
          "Memilih timbangan berat untuk mengukur berat badan",
          "Memilih anthropometer vertikal (stadiometer) untuk mengukur tinggi badan",
          "Memilih pita ukur untuk mengukur lingkar perut"
        ],
        "redFlag": false
      },
      {
        "id": "berat-badan",
        "title": "Mengukur berat badan",
        "body": "Item 8 meminta pasien melepas alas kaki dan barang bawaan (ponsel, dompet, kunci, jaket tebal). Slide menambahkan: subjek berdiri di timbangan dengan pakaian minimal, tanpa tumpuan, dan berat seimbang di kedua kaki — tidak berjinjit atau berdiri dengan satu kaki.\n\nItem 9 (landmark untuk BB; checklist menulisnya ‘BT’, berat tubuh): berat tubuh dibagi rata ke kedua telapak kaki. Pasien berdiri tegak di tengah alas timbangan dan memandang ke depan.\n\nItem 10: dokter berada di depan skala timbangan sehingga angka terbaca lurus, bukan dari samping. Baca setelah angka stabil, catat dalam kilogram, lalu ulangi pengukuran (minimal dua kali).",
        "keyPoints": [
          "Timbangan di permukaan datar dan menunjuk nol sebelum dipakai",
          "Tanpa alas kaki dan barang bawaan, berat dibagi rata ke kedua kaki, tanpa berpegangan",
          "Dokter di depan skala timbangan; baca saat angka stabil",
          "Ulangi minimal dua kali dan catat keduanya"
        ],
        "steps": [
          "Memastikan timbangan di permukaan datar dan menunjuk angka nol",
          "Meminta pasien melepas alas kaki dan meletakkan barang bawaan",
          "Meminta pasien berdiri tegak di tengah timbangan, berat dibagi rata pada kedua telapak kaki, tanpa berpegangan",
          "Berdiri di depan skala timbangan dan membaca hasil setelah angka stabil",
          "Mencatat hasil dalam kilogram",
          "Mengulangi pengukuran (minimal dua kali) dan mencatat hasil kedua"
        ],
        "redFlag": false
      },
      {
        "id": "tinggi-badan",
        "title": "Mengukur tinggi badan",
        "body": "Tinggi badan diukur sebagai jarak tegak lurus dari vertex (titik tertinggi kepala) ke telapak kaki. Pasien melepas alas kaki serta penutup kepala atau ikatan rambut yang menonjol di puncak kepala.\n\nStadiometer berada di belakang pasien (item 10). Pasien berdiri tegak membelakangi alat dengan tumit rapat; tumit, bokong, dan punggung atas menempel ke papan bila memungkinkan, lengan lurus di samping badan. Kepala dijaga pada bidang Frankfort, yaitu tepi bawah rongga mata sejajar horizontal dengan liang telinga. Slide juga menyebut subjek menarik napas dan menahannya saat pembacaan.\n\nTurunkan bagian kepala (headpiece) alat sampai menyentuh vertex (item 9) dengan menekan rambut, lalu baca skala setinggi mata pemeriksa. Catat hasilnya dan ulangi minimal dua kali. Untuk IMT, tinggi diubah ke meter (mis. 168 cm = 1,68 m).",
        "keyPoints": [
          "Landmark TB: vertex",
          "Stadiometer di belakang pasien; tumit rapat, tubuh tegak",
          "Kepala pada bidang Frankfort — tidak menunduk atau mendongak",
          "Headpiece menyentuh vertex; skala dibaca setinggi mata; ulangi minimal dua kali"
        ],
        "steps": [
          "Meminta pasien melepas alas kaki dan penutup kepala atau ikatan rambut di puncak kepala",
          "Memposisikan pasien berdiri tegak membelakangi stadiometer dengan tumit rapat",
          "Memastikan tumit, bokong, dan punggung atas menempel ke alat bila memungkinkan",
          "Mengatur posisi kepala pada bidang Frankfort",
          "Meminta pasien menarik napas dan menahannya sebentar",
          "Menurunkan headpiece sampai menyentuh vertex",
          "Membaca skala setinggi mata dan mencatat hasil",
          "Mengulangi pengukuran (minimal dua kali) dan mencatat hasil kedua"
        ],
        "redFlag": false
      },
      {
        "id": "lingkar-perut",
        "title": "Mengukur lingkar perut",
        "body": "Lingkar perut menggambarkan lemak di area perut (obesitas sentral), yang berkaitan dengan risiko penyakit jantung dan penyakit terkait obesitas, bahkan bila IMT belum tinggi. Checklist menyebut landmarknya ‘setinggi pinggang’ (item 9); slide merinci lokasinya di antara tepi bawah iga (slide menyebut iga ke-10, yaitu iga terbawah yang teraba di sisi lateral) dan puncak krista iliaka. Cara baku: raba kedua titik itu di sisi lateral tubuh (linea aksilaris media) dan lingkarkan pita tepat di pertengahannya.\n\nItem 8: minta pasien membuka perut (pakaian disingkap), jangan mengukur di atas baju. Jaga privasi dengan tirai. Pasien berdiri tegak, kaki rapat, lengan rileks di samping badan, dan perut santai — tidak dikempiskan atau ditahan. Item 10: dokter di samping pasien. Pita dilingkarkan horizontal sejajar lantai, pas di kulit tanpa menekan, dan dibaca pada akhir ekspirasi normal. Ulangi minimal dua kali dan catat dalam cm.\n\nBatas lingkar perut: slide menyebut risiko meningkat bila lingkar perut > 40 inci (sekitar 102 cm) pada laki-laki atau > 35 inci (sekitar 88 cm) pada perempuan. Rujukan lain yang khusus untuk populasi Asia memakai batas yang lebih rendah; sebagai perbandingan, WHO Asia-Pasifik memakai ≥ 90 cm pada laki-laki dan ≥ 80 cm pada perempuan. Saat ujian, pakai tabel atau rujukan yang disediakan di stase dan sebutkan rujukannya; jangan mencampur batas dari rujukan yang berbeda.",
        "keyPoints": [
          "Landmark: setinggi pinggang, di pertengahan antara tepi bawah iga terbawah yang teraba (iga ke-10) dan puncak krista iliaka",
          "Langsung di kulit, pita horizontal, pas tanpa menekan, dibaca di akhir ekspirasi normal",
          "Dokter di samping pasien; perut pasien rileks",
          "Batas menurut slide: > 102 cm (40 inci) laki-laki, > 88 cm (35 inci) perempuan; perbandingan WHO Asia-Pasifik: ≥ 90 cm laki-laki, ≥ 80 cm perempuan (jangan dicampur)",
          "Contoh normal: laki-laki, lingkar perut 82 cm. Contoh abnormal: perempuan, lingkar perut 96 cm → sesuai dengan obesitas sentral"
        ],
        "steps": [
          "Menjelaskan bahwa perut perlu dibuka dan menjaga privasi pasien (tirai)",
          "Meminta pasien berdiri tegak, kaki rapat, lengan rileks di samping badan, perut santai",
          "Meraba tepi bawah iga terbawah yang teraba dan puncak krista iliaka di sisi lateral",
          "Menentukan titik setinggi pinggang di pertengahan keduanya",
          "Berdiri di samping pasien dan melingkarkan pita ukur horizontal sejajar lantai",
          "Memastikan pita pas di kulit tanpa menekan",
          "Membaca hasil pada akhir ekspirasi normal dan mencatat dalam cm",
          "Mengulangi pengukuran (minimal dua kali) dan mencatat hasil kedua"
        ],
        "redFlag": false
      },
      {
        "id": "imt-blangko",
        "title": "Menghitung IMT, mengisi blangko, dan menafsirkan hasil",
        "body": "IMT = berat badan (kg) ÷ tinggi badan (m)². Contoh: BB 62 kg, TB 168 cm → 62 ÷ (1,68 × 1,68) = 62 ÷ 2,82 = 22,0 kg/m². Kesalahan paling sering adalah lupa mengubah tinggi ke meter atau lupa mengkuadratkan.\n\nItem 11: isi blangko pengukuran lalu serahkan ke penguji. Blangko di slide berisi kolom hasil pertama dan hasil kedua untuk TB (m), BB (kg), IMT (kg/m²), dan lingkar perut (cm), disertai penilaian hasil IMT dan lingkar perut.\n\nKlasifikasi IMT dewasa yang dirujuk slide adalah CDC (2022): < 18,5 berat badan kurang; 18,5–24,9 berat badan normal; 25,0–29,9 berat badan berlebih (overweight); ≥ 30,0 obesitas. Slide menyebut risiko penyakit jantung dan penyakit terkait obesitas meningkat mulai IMT ≥ 25. Rujukan lain memakai batas yang lebih rendah untuk populasi Asia. Sebagai perbandingan saja: WHO Asia-Pasifik memakai < 18,5 berat badan kurang; 18,5–22,9 normal; 23,0–24,9 berat badan berlebih (berisiko); 25,0–29,9 obesitas I; ≥ 30,0 obesitas II. Pedoman nasional (Kemenkes) memakai 18,5–25,0 normal; > 25,0–27,0 berat badan lebih; > 27,0 obesitas. Pakai satu tabel klasifikasi secara konsisten — yang disediakan di stase bila ada — dan tuliskan rujukannya.",
        "keyPoints": [
          "IMT = BB (kg) ÷ TB (m)²; tinggi diubah ke meter dulu",
          "Klasifikasi CDC: < 18,5 kurang · 18,5–24,9 normal · 25,0–29,9 berlebih · ≥ 30 obesitas",
          "Perbandingan (jangan dicampur): WHO Asia-Pasifik normal 18,5–22,9 · berlebih 23,0–24,9 · obesitas I 25,0–29,9 · obesitas II ≥ 30; Kemenkes normal 18,5–25,0 · lebih > 25,0–27,0 · obesitas > 27,0",
          "Contoh normal: BB 62 kg, TB 168 cm → IMT 22,0",
          "Contoh abnormal: BB 74 kg, TB 155 cm → IMT 30,8 (obesitas)",
          "Blangko memuat hasil pertama dan kedua, lalu diserahkan ke penguji"
        ],
        "steps": [
          "Menghitung IMT dari hasil BB dan TB (tinggi dalam meter)",
          "Mengisi hasil pertama dan kedua TB, BB, IMT, dan lingkar perut di blangko",
          "Menentukan kategori IMT dengan tabel klasifikasi yang dipakai",
          "Menilai lingkar perut terhadap batas pada rujukan yang sama",
          "Menyerahkan blangko kepada penguji"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyampaikan hasil, edukasi CERDIK, dan profesionalisme",
        "body": "Item 12: rangkum hasil pemeriksaan fisik dan sampaikan kepada pasien dalam bahasa awam — angka, kategorinya, dan artinya bagi kesehatan. Bila hasil di luar batas normal, sampaikan secara netral dan tanpa menghakimi: jelaskan bahwa ini faktor risiko yang bisa diperbaiki, bukan kesalahan pasien. Hasil antropometri saja tidak menegakkan penyakit; bila ada faktor risiko lain, sampaikan bahwa perlu pemeriksaan lanjutan (mis. tekanan darah, gula darah, kolesterol) atau konsultasi.\n\nItem 13: edukasi CERDIK disesuaikan dengan keluhan dan gaya hidup pasien — Cek kesehatan secara berkala, Enyah rokok, Rajin olahraga (mis. aktivitas fisik intensitas sedang minimal 150 menit per minggu menurut WHO), Diet yang sehat seimbang, Istirahat yang cukup, dan Kelola stres. Beri saran konkret yang realistis dan beri kesempatan bertanya.\n\nItem 14 (profesionalisme): bekerja hati-hati agar pasien tidak jatuh saat naik-turun timbangan, menjaga kenyamanan dan privasi, menghormati pasien, dan tahu kapan merujuk. Akhiri dengan cuci tangan dan ucapan terima kasih.",
        "keyPoints": [
          "Sampaikan angka + kategori + artinya, dengan bahasa awam",
          "Hasil abnormal: netral, tanpa menyalahkan; ‘sesuai dengan…’, ‘perlu pemeriksaan lanjutan’",
          "CERDIK: Cek kesehatan, Enyah rokok, Rajin olahraga, Diet sehat seimbang, Istirahat cukup, Kelola stres",
          "Profesionalisme: keamanan pasien, privasi, hormat, tahu batas dan merujuk bila perlu"
        ],
        "steps": [
          "Merangkum hasil BB, TB, IMT, dan lingkar perut",
          "Menyampaikan kategori hasil dan artinya dalam bahasa awam, tanpa menghakimi",
          "Menyarankan pemeriksaan lanjutan atau konsultasi bila ada faktor risiko",
          "Memberi edukasi CERDIK yang sesuai dengan keluhan dan gaya hidup pasien",
          "Memberi kesempatan pasien bertanya",
          "Mencuci tangan setelah pemeriksaan dan mengucapkan terima kasih"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Sebagian besar nilai yang hilang di stase antropometri bukan karena tidak bisa membaca alat, melainkan karena detail kecil yang tertulis di checklist terlewat: alas kaki tidak dilepas, pengukuran hanya sekali, posisi dokter keliru, atau blangko tidak diserahkan.\n\nKesalahan lain yang sering terjadi adalah salah hitung IMT dan menyampaikan hasil abnormal dengan nada menyalahkan. Hitung pelan-pelan, tulis rumusnya di blangko, dan pilih kata yang netral.",
        "keyPoints": [
          "Lupa melepas alas kaki atau barang bawaan sebelum BB dan TB",
          "Mengukur hanya sekali — checklist meminta minimal dua kali",
          "Kepala tidak di bidang Frankfort; headpiece tidak menyentuh vertex",
          "Mengukur lingkar perut di atas baju, pita miring, terlalu kencang, atau saat pasien menahan/mengempiskan perut",
          "Salah posisi: dokter harus di samping pasien (lingkar perut), stadiometer di belakang pasien, dokter di depan skala timbangan",
          "Lupa mengubah tinggi ke meter atau lupa mengkuadratkan saat menghitung IMT",
          "Mencampur batas dari rujukan berbeda (mis. IMT dari satu tabel, lingkar perut dari tabel lain)",
          "Blangko tidak diisi lengkap atau tidak diserahkan ke penguji",
          "Menyampaikan hasil obesitas dengan nada menyalahkan, atau langsung menyebut diagnosis penyakit",
          "Lupa cuci tangan sesudah pemeriksaan"
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Timbangan berat badan (terkalibrasi, dapat diatur ke angka nol)",
      "Anthropometer vertikal (stadiometer)",
      "Pita ukur nonelastis untuk lingkar perut",
      "Blangko pengukuran dan alat tulis",
      "Kalkulator (bila disediakan)",
      "Alcuta (handrub) untuk cuci tangan",
      "Tirai atau ruang tertutup untuk menjaga privasi"
    ]
  },
  "simulasi": [
    {
      "id": "skrining-normal",
      "title": "Skrining antropometri pada pasien dengan hasil normal",
      "intro": "Tn. Rudi, 32 tahun, pegawai kantor, datang ke layanan primer karena ingin mengetahui apakah berat badannya masih ideal sebelum mulai rutin berolahraga. Lakukan anamnesis singkat, ukur BB, TB, dan lingkar perut, isi blangko, lalu sampaikan hasil dan edukasi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Pasien masuk dan duduk di kursi di depan meja Anda.",
          "patient": "“Selamat pagi, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Membalas salam, memperkenalkan diri sebagai dokter yang bertugas, lalu menanyakan nama, umur, dan pekerjaan pasien.",
              "feedback": "Tepat. Item 1 checklist: memberi salam, mengenalkan diri, dan menanyakan identitas.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung meminta pasien naik ke timbangan karena tujuannya hanya mengukur berat badan.",
              "feedback": "Kurang tepat. Salam, perkenalan, identitas, anamnesis, dan consent harus dilakukan sebelum pengukuran.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Membalas salam lalu langsung bertanya keluhan tanpa memperkenalkan diri atau menanyakan identitas.",
              "feedback": "Kurang lengkap. Perkenalan diri dan identitas pasien adalah bagian dari item 1 dan mudah terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Menggali keluhan utama",
          "narration": "Tn. Rudi bercerita bahwa ia ingin cek berat badan.",
          "patient": "“Sejak kerja kantoran setahun ini, celana saya rasanya agak sesak, Dok. Saya mau mulai olahraga, tapi ingin tahu dulu berat badan saya masih ideal atau tidak.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan sejak kapan dan berapa banyak berat badan naik, apakah mengganggu aktivitas, apa yang memperberat atau memperbaiki, serta gejala penyerta seperti mudah lelah, sesak saat aktivitas, atau nyeri sendi.",
              "feedback": "Tepat. Unsur keluhan utama di item 2 tergali, termasuk gejala penyerta. Menurut catatan checklist, dua gejala penyerta sudah dianggap sempurna. Pasien menyangkal mudah lelah, sesak, maupun nyeri sendi.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengatakan “Kalau begitu langsung saja kita timbang, Pak” tanpa bertanya lebih lanjut.",
              "feedback": "Kurang tepat. Item 2–4 menilai anamnesis; hasil pengukuran baru bermakna bila dikaitkan dengan keluhan dan faktor risiko.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Hanya menanyakan berapa berat badan pasien terakhir kali ditimbang.",
              "feedback": "Kurang lengkap. Kronologi saja tidak cukup; gali juga kuantitas, keparahan, faktor yang memengaruhi, dan gejala penyerta.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Riwayat dan resume",
          "narration": "Keluhan utama sudah tergali. Anda melanjutkan anamnesis.",
          "patient": "“Saya tidak pernah sakit berat, Dok. Bapak saya darah tinggi. Saya tidak merokok, olahraga jarang karena sibuk.”",
          "choices": [
            {
              "id": "a",
              "text": "Melengkapi riwayat penyakit dahulu, keluarga, dan pribadi (pola makan, aktivitas fisik, rokok, alkohol, tidur, stres), lalu menyampaikan resume dan meminta pasien mengonfirmasi.",
              "feedback": "Tepat. Item 3 dan 4 terpenuhi. Resume: berat badan terasa naik sejak setahun, tanpa gejala penyerta, ayah hipertensi, kurang aktivitas fisik, tidak merokok.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menanyakan riwayat keluarga saja karena pasien sudah menyebut tidak pernah sakit.",
              "feedback": "Kurang lengkap. Riwayat pribadi dan gaya hidup juga dinilai, dan resume masalah (item 4) belum dilakukan.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menegur pasien karena jarang berolahraga sebelum melanjutkan pemeriksaan.",
              "feedback": "Kurang tepat. Menegur di tengah anamnesis tidak menghormati pasien; gaya hidup dibahas saat edukasi, dan resume belum dilakukan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "interpretasi": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Consent, cuci tangan, dan instrumen",
          "narration": "Anda akan mulai mengukur. Di meja tersedia timbangan berat, stadiometer, pita ukur, dan meteran kain penjahit yang sudah melar.",
          "patient": "“Apa saja yang akan diukur, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan bahwa akan diukur tinggi badan, berat badan, dan lingkar perut (alas kaki dilepas dan perut dibuka sebentar), meminta persetujuan, mencuci tangan dengan alcuta metode WHO, lalu mengambil timbangan berat, anthropometer vertikal, dan pita ukur nonelastis.",
              "feedback": "Tepat. Item 5–7: tujuan dan cara dijelaskan, persetujuan lisan diminta, cuci tangan dilakukan, dan instrumen dipilih sesuai yang diukur.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Menjawab “Nanti juga tahu, Pak” lalu mencuci tangan dan mulai mengukur.",
              "feedback": "Kurang tepat. Tujuan dan cara pemeriksaan harus dijelaskan dan persetujuan diminta (item 5), termasuk bahwa perut akan dibuka.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menjelaskan dan meminta izin, lalu memakai meteran kain yang melar untuk lingkar perut tanpa mencuci tangan.",
              "feedback": "Kurang tepat. Cuci tangan dinilai (item 6), dan pita yang melar membuat hasil tidak akurat; pilih pita ukur yang baik (item 7).",
              "scores": {
                "komunikasi": 2,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Mengukur berat badan",
          "narration": "Timbangan menunjuk angka nol. Pasien masih memakai sepatu dan menggenggam ponsel serta kunci motor.",
          "patient": "“Langsung naik saja, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien melepas sepatu dan meletakkan barang bawaan, berdiri tegak di tengah timbangan dengan berat rata di kedua kaki tanpa berpegangan; Anda berdiri di depan skala, membaca saat stabil (62,0 kg), lalu mengulang (62,2 kg).",
              "feedback": "Tepat. Instruksi (item 8), landmark berat dibagi rata kedua telapak kaki (item 9), posisi dokter di depan skala, dan pengulangan (item 10) terpenuhi.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Membiarkan pasien naik dengan sepatu lalu mengurangi “kira-kira 1 kg” dari hasilnya.",
              "feedback": "Kurang tepat. Checklist meminta alas kaki dan barang bawaan dilepas; mengira-ngira koreksi membuat hasil tidak akurat.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Meminta pasien melepas sepatu, lalu membaca timbangan dari samping satu kali saja.",
              "feedback": "Kurang lengkap. Dokter seharusnya di depan skala timbangan, barang bawaan juga dilepas, dan pengukuran dilakukan minimal dua kali.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1,
                "urutan": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Mengukur tinggi badan",
          "narration": "Pasien sudah tanpa alas kaki dan berdiri di depan stadiometer. Kepalanya agak menunduk melihat lantai.",
          "patient": "“Begini posisinya sudah benar, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien berdiri membelakangi stadiometer, tumit rapat, tumit-bokong-punggung atas menempel, kepala diatur pada bidang Frankfort, menarik napas dan menahan; headpiece diturunkan sampai vertex, dibaca setinggi mata (168,0 cm), lalu diulang (168,2 cm).",
              "feedback": "Tepat. Stadiometer di belakang pasien, landmark vertex, posisi kepala benar, dan pengukuran diulang sesuai item 8–10.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Membiarkan kepala menunduk dan membaca skala setinggi ubun-ubun dari posisi berjongkok.",
              "feedback": "Kurang tepat. Kepala yang menunduk menurunkan vertex sehingga tinggi tercatat lebih rendah; kepala harus pada bidang Frankfort dan skala dibaca setinggi mata.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Meminta pasien menghadap ke stadiometer agar lebih mudah berdiri tegak.",
              "feedback": "Kurang tepat. Pasien berdiri membelakangi alat (stadiometer di belakang pasien) agar tumit, bokong, dan punggung dapat menempel.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Mengukur lingkar perut",
          "narration": "Tirai sudah ditutup. Pasien memakai kemeja yang dimasukkan ke celana.",
          "patient": "“Perlu buka baju, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien menyingkap kemeja sampai perut terbuka, berdiri tegak dengan perut santai; Anda meraba tepi bawah iga terbawah dan puncak krista iliaka, berdiri di samping pasien, melingkarkan pita horizontal di pertengahannya tanpa menekan, membaca di akhir ekspirasi normal (82,0 cm), lalu mengulang (82,5 cm).",
              "feedback": "Tepat. Perut diekspos dengan privasi terjaga, landmark setinggi pinggang, dokter di samping pasien, dan pengukuran diulang (item 8–10).",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengukur di atas kemeja setinggi ikat pinggang supaya pasien tidak perlu membuka baju.",
              "feedback": "Kurang tepat. Mengukur di atas baju dan mengikuti ikat pinggang membuat hasil tidak akurat. Checklist meminta perut diekspos; privasi dijaga dengan tirai.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Meminta pasien membuka perut, lalu menarik pita sekencang mungkin saat pasien menarik napas dalam.",
              "feedback": "Kurang tepat. Pita harus pas tanpa menekan kulit dan dibaca pada akhir ekspirasi normal, bukan saat inspirasi dalam.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 2
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Blangko, hasil, dan edukasi",
          "narration": "Hasil: BB 62,0 dan 62,2 kg; TB 168,0 dan 168,2 cm; lingkar perut 82,0 dan 82,5 cm. Anda menghitung IMT ≈ 22,0 kg/m² pada kedua pengukuran.",
          "patient": "“Jadi bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Mengisi blangko (hasil pertama dan kedua) dan menyerahkannya ke penguji, lalu menjelaskan: “IMT Bapak 22,0, termasuk berat badan normal, dan lingkar perut 82 cm masih di bawah batas.” Kemudian memberi edukasi CERDIK — terutama rajin olahraga dan diet sehat seimbang, dengan cek kesehatan berkala karena ayah hipertensi — memberi kesempatan bertanya, mencuci tangan, dan berterima kasih.",
              "feedback": "Tepat. Item 11–14 terpenuhi: blangko diserahkan, hasil disampaikan dengan bahasa awam, dan edukasi disesuaikan dengan gaya hidup serta riwayat keluarga pasien.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "Mengatakan “Semua normal, Pak, tidak perlu apa-apa” tanpa mengisi blangko.",
              "feedback": "Kurang tepat. Blangko harus diisi dan diserahkan (item 11), dan edukasi CERDIK tetap diberikan (item 13) karena pasien kurang aktivitas fisik dan punya riwayat keluarga hipertensi.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1,
                "urutan": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Menghitung IMT dengan tinggi dalam cm (62 ÷ 168²) lalu menyampaikan bahwa IMT pasien sangat rendah.",
              "feedback": "Kurang tepat. Tinggi harus dalam meter: 62 ÷ 1,68² = 22,0. Salah satuan menghasilkan interpretasi yang keliru dan bisa membuat pasien cemas.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0,
                "urutan": 1
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "obesitas-sentral",
      "title": "Pasien dengan IMT obesitas dan lingkar perut di atas batas",
      "intro": "Ny. Sari, 45 tahun, ibu rumah tangga, datang karena berat badannya terus naik. Lakukan anamnesis singkat, pengukuran antropometri, kenali hasil yang abnormal, lalu sampaikan dan beri edukasi tanpa menghakimi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan keluhan utama",
          "narration": "Pasien masuk sambil tersenyum canggung.",
          "patient": "“Dok, berat badan saya naik terus dua tahun ini. Saya agak malu sebenarnya mau periksa.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, menanyakan identitas, lalu berkata “Terima kasih sudah mau datang, Bu,” dan menggali berapa kenaikannya, kapan mulai, apakah mengganggu aktivitas, faktor yang memengaruhi, dan gejala penyerta.",
              "feedback": "Tepat. Item 1–2 terpenuhi dengan sikap yang membuat pasien nyaman. Pasien menyebut berat naik sekitar 10 kg dalam dua tahun, mudah lelah, dan lutut pegal saat naik tangga — dua gejala penyerta tergali.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Berkata “Memang kelihatan gemuk, Bu,” lalu menanyakan identitas.",
              "feedback": "Kurang tepat. Komentar tentang penampilan membuat pasien yang sudah malu makin tidak nyaman. Penilaian dilakukan dengan pengukuran, bukan kesan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "interpretasi": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memberi salam dan menanyakan identitas, lalu hanya bertanya berapa berat badan sekarang.",
              "feedback": "Kurang lengkap. Perkenalan diri terlewat, dan keluhan utama belum digali (kronologi, kuantitas, keparahan, faktor yang memengaruhi, gejala penyerta).",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Riwayat dan resume",
          "narration": "Anda melanjutkan anamnesis riwayat dan gaya hidup.",
          "patient": "“Bapak saya kencing manis, ibu saya darah tinggi. Saya suka teh manis, sehari bisa tiga gelas. Olahraga hampir tidak pernah. Tidak merokok.”",
          "choices": [
            {
              "id": "a",
              "text": "Melengkapi riwayat penyakit dahulu dan riwayat pribadi (pola makan, aktivitas, tidur, stres), lalu meresume: berat badan naik sekitar 10 kg dalam dua tahun dengan mudah lelah dan lutut pegal, riwayat keluarga diabetes dan hipertensi, sering minum manis, jarang beraktivitas fisik — dan meminta pasien mengonfirmasi.",
              "feedback": "Tepat. Item 3–4 terpenuhi. Faktor risiko yang tergali menjadi dasar edukasi di akhir.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Berkata “Pantas saja, Bu, kebanyakan teh manis,” lalu melanjutkan pemeriksaan.",
              "feedback": "Kurang tepat. Nada menyalahkan merusak hubungan dengan pasien, dan resume belum dilakukan. Kebiasaan ini dibahas netral saat edukasi.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Mencatat riwayat keluarga lalu langsung ke pemeriksaan tanpa resume.",
              "feedback": "Kurang lengkap. Riwayat penyakit dahulu belum ditanyakan dan resume masalah (item 4) terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Consent dan persiapan",
          "narration": "Pasien tampak ragu ketika mendengar perutnya akan diukur.",
          "patient": "“Perut saya harus dibuka, Dok? Malu…”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan dengan tenang tujuan dan cara pengukuran TB, BB, dan lingkar perut, bahwa pengukuran di kulit diperlukan agar akurat dan hanya perut yang disingkap sebentar di balik tirai, meminta persetujuan, lalu mencuci tangan dengan alcuta metode WHO dan menyiapkan timbangan, anthropometer vertikal, serta pita ukur.",
              "feedback": "Tepat. Kekhawatiran pasien ditanggapi dengan empati dan privasi dijaga, consent diminta (item 5), cuci tangan (item 6), dan instrumen tepat (item 7).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Berkata “Kalau malu, diukur di atas baju saja tidak apa-apa, Bu.”",
              "feedback": "Kurang tepat. Mengukur di atas baju membuat hasil tidak akurat. Atasi rasa malu dengan penjelasan dan tirai, bukan dengan mengorbankan teknik.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Melewatkan lingkar perut karena pasien malu, tanpa menjelaskan apa-apa.",
              "feedback": "Kurang tepat. Lingkar perut adalah bagian penting checklist. Jelaskan manfaatnya dan tawarkan privasi; bila pasien tetap menolak, keputusannya dihormati setelah dijelaskan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Mengukur berat dan tinggi badan",
          "narration": "Pasien melepas sandal dan meletakkan tasnya. Saat di timbangan, ia berpegangan pada dinding karena takut jatuh.",
          "patient": "“Saya pegangan dulu ya, Dok, takut oleng.”",
          "choices": [
            {
              "id": "a",
              "text": "Berdiri dekat untuk berjaga, meminta pasien perlahan melepas pegangan dan berdiri tegak di tengah timbangan dengan berat rata di kedua kaki; membaca dari depan skala (74,0 kg) dan mengulang (74,2 kg). Lalu mengukur TB dengan stadiometer di belakang pasien, kepala pada bidang Frankfort, headpiece di vertex (155,0 cm; ulangan 155,1 cm).",
              "feedback": "Tepat. Keamanan pasien dijaga tanpa mengorbankan akurasi: berpegangan mengubah angka timbangan. Posisi dan pengulangan sesuai item 8–10.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Membiarkan pasien tetap berpegangan dan mencatat hasilnya.",
              "feedback": "Kurang tepat. Tumpuan pada dinding mengurangi berat yang terbaca. Berjagalah di dekat pasien agar ia merasa aman berdiri tanpa pegangan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menimbang dengan benar satu kali, lalu memperkirakan tinggi badan dari keterangan pasien (“kira-kira 155 cm, Dok”).",
              "feedback": "Kurang tepat. Setiap ukuran diukur langsung dengan alat dan diulang minimal dua kali; keterangan pasien tidak menggantikan pengukuran.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Mengukur lingkar perut",
          "narration": "Di balik tirai, pasien menyingkap bajunya. Anda melihat ia menahan napas dan mengempiskan perutnya.",
          "patient": "“Sudah, Dok, cepat diukur saja.”",
          "choices": [
            {
              "id": "a",
              "text": "Berkata pelan “Santai saja, Bu, bernapas biasa,” lalu meraba tepi bawah iga terbawah dan puncak krista iliaka, berdiri di samping pasien, melingkarkan pita horizontal di pertengahannya tanpa menekan, membaca di akhir ekspirasi normal (96,0 cm), dan mengulang (96,5 cm).",
              "feedback": "Tepat. Perut yang dikempiskan menghasilkan angka lebih kecil dari sebenarnya. Pasien diminta rileks, landmark dan posisi benar, pengukuran diulang.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung mengukur saat perut dikempiskan agar pasien tidak lama menyingkap baju.",
              "feedback": "Kurang tepat. Hasil akan lebih kecil dari sebenarnya. Minta pasien bernapas biasa dan baca pada akhir ekspirasi normal.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Melingkarkan pita setinggi bagian perut yang paling menonjol dengan posisi pita miring ke bawah di depan.",
              "feedback": "Kurang tepat. Landmark checklist adalah setinggi pinggang, dan pita harus horizontal di sekeliling tubuh. Berdiri di samping pasien membantu memeriksa hal ini.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menghitung IMT dan mengisi blangko",
          "narration": "Hasil: BB 74,0 dan 74,2 kg; TB 155,0 dan 155,1 cm; lingkar perut 96,0 dan 96,5 cm. Tabel klasifikasi di stase memakai klasifikasi IMT CDC dan batas lingkar perut sesuai slide.",
          "patient": "“Dok, angkanya bagaimana?”",
          "choices": [
            {
              "id": "a",
              "text": "Menghitung IMT 74,0 ÷ (1,55 × 1,55) = 30,8 kg/m² (ulangan juga ≈ 30,8), mengisi blangko hasil pertama dan kedua, menuliskan penilaian: IMT kategori obesitas dan lingkar perut di atas batas 88 cm untuk perempuan (sesuai dengan obesitas sentral), lalu menyerahkan blangko ke penguji.",
              "feedback": "Tepat. Perhitungan benar, kategori diambil dari satu rujukan secara konsisten, dan blangko diserahkan (item 11).",
              "scores": {
                "interpretasi": 2,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Menuliskan IMT 47,7 (74 ÷ 1,55) dan kategori obesitas berat.",
              "feedback": "Kurang tepat. Tinggi badan harus dikuadratkan: 74 ÷ 2,40 = 30,8. Salah hitung menghasilkan kategori yang keliru.",
              "scores": {
                "interpretasi": 0,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Menghitung IMT dengan benar, tetapi menilai lingkar perut dengan batas dari rujukan lain tanpa menyebutkan rujukannya dan tidak menyerahkan blangko.",
              "feedback": "Kurang tepat. Jangan mencampur batas dari rujukan yang berbeda; gunakan tabel yang disediakan dan sebutkan rujukannya. Blangko wajib diserahkan ke penguji.",
              "scores": {
                "interpretasi": 1,
                "teknik": 1,
                "urutan": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyampaikan hasil tanpa menghakimi",
          "narration": "Pasien menatap Anda dengan cemas.",
          "patient": "“Saya sudah gemuk sekali ya, Dok? Apa saya sudah kena kencing manis seperti Bapak?”",
          "choices": [
            {
              "id": "a",
              "text": "“Dari pengukuran, IMT Ibu 30,8, termasuk kategori obesitas, dan lingkar perut 96 cm, di atas batas untuk perempuan. Artinya ada penumpukan lemak di perut yang meningkatkan risiko kencing manis, darah tinggi, dan penyakit jantung. Pengukuran ini belum bisa menentukan apakah Ibu sudah kencing manis, jadi perlu pemeriksaan lanjutan seperti tekanan darah dan gula darah. Kabar baiknya, ini bisa diperbaiki bertahap.”",
              "feedback": "Tepat. Hasil disampaikan jujur dan netral (item 12), dengan angka dan artinya, tanpa memvonis penyakit, dan menyebut perlunya pemeriksaan lanjutan — sesuai profesionalisme untuk merujuk atau berkonsultasi bila perlu (item 14).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "“Iya, Bu, dengan berat segini hampir pasti sudah kena kencing manis.”",
              "feedback": "Kurang tepat. Antropometri tidak menegakkan diabetes. Diagnosis yang berlebihan membuat pasien cemas tanpa dasar; sampaikan risiko dan perlunya pemeriksaan lanjutan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "“Tidak apa-apa, Bu, hasilnya bagus kok,” agar pasien tidak sedih.",
              "feedback": "Kurang tepat. Menutupi hasil abnormal menghilangkan kesempatan pasien memperbaiki faktor risikonya. Sampaikan dengan empati, bukan disembunyikan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Edukasi CERDIK dan menutup pertemuan",
          "narration": "Pasien tampak lebih tenang dan bertanya apa yang bisa ia lakukan.",
          "patient": "“Terus saya harus bagaimana, Dok? Saya sudah pernah coba diet, gagal terus.”",
          "choices": [
            {
              "id": "a",
              "text": "Menghargai usahanya, lalu memberi edukasi CERDIK yang realistis: cek kesehatan (tekanan darah, gula darah) secara berkala, tetap tidak merokok, mulai rajin olahraga bertahap seperti jalan kaki, diet sehat seimbang dengan mengurangi teh manis sedikit demi sedikit, istirahat cukup, dan kelola stres; memberi kesempatan bertanya, mencuci tangan, dan berterima kasih.",
              "feedback": "Tepat. Edukasi CERDIK (item 13) disesuaikan dengan faktor risiko pasien, bertahap dan tidak menyalahkan, lalu pertemuan ditutup dengan cuci tangan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Pokoknya Ibu harus berhenti makan manis total dan olahraga dua jam setiap hari mulai besok.”",
              "feedback": "Kurang tepat. Target yang ekstrem sulit dijalankan, terutama pada pasien yang pernah gagal diet. Saran sebaiknya bertahap, realistis, dan mencakup komponen CERDIK lainnya.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1,
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Memberi brosur diet lalu mempersilakan pasien pulang tanpa penjelasan dan tanpa cuci tangan.",
              "feedback": "Kurang tepat. Edukasi perlu dijelaskan langsung dan dikaitkan dengan keluhan pasien; cuci tangan setelah pemeriksaan juga dinilai (item 6).",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0,
                "urutan": 0
              },
              "next": null
            }
          ]
        }
      ]
    }
  ],
  "rubrics": [
    {
      "id": "osce-fase-1-antropometri",
      "title": "OSCE FASE 1 Pemeriksaan Antropometri Dewasa",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, mengenalkan diri, menanyakan identitas",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan keluhan utama, Location, chronology, Quantity, Severity , Modifying factor , Associated manifestation: gejala-gejala yang menyertai *",
          "competency": "MENGUMPULKAN INFORMASI",
          "guide": "Apabila dapat menyebutkan dua keluhan penyerta, sudah dianggap sempurna (skor 3)"
        },
        {
          "id": "i3",
          "name": "Menanyakan riwayat penyakit dahulu , riwayat kesehatan keluarga , dan riwayat pribadi pasien",
          "competency": "MENGUMPULKAN INFORMASI"
        },
        {
          "id": "i4",
          "name": "Melakukan resume masalah ((Keluhan utama, riwayat penyakit sekarang, dahulu, keluarga dan sosial (lifestyle))",
          "competency": "MENGUMPULKAN INFORMASI"
        },
        {
          "id": "i5",
          "name": "Menyampaikan tujuan dan cara pemeriksaan serta meminta persetujuan pasien secara lisan untuk dilakukan pemeriksaan Tinggi dan berat Tubuh serta lingkar perut.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan dengan alcuta (alternatif cuci tangan) metode WHO",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Memilih instrumen yang tepat sesuai yang diukur (timbangan berat, anthropometer vertikal, pita ukur)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Memberi instruksi kepada pasien untuk melepaskan alas kaki, melepas barang bawaan saat mengukur BB dan TB, mengekspos perut saat mengukur lingkar perut serta berdiri dengan posisi yang benar.*",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Menempatkan alat sesuai titik landmark pada tubuh.** TB (vertex), Lingkar perut (setinggi pinggang), BT (berat tubuh dibagi rata kedua telapak kaki)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Melakukan pengukuran dengan posisi dokter, pasien dan alat dengan tepat (lingkar perut) (dokter di samping pasien), stadiometer di belakang pasien, dokter di depan skala timbangan berat. Pengukuran dilakukan minimal dua kali.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Melakukan pengisian blangko pengukuran untuk penilaian hasil indeks massa tubuh dan penilaian hasil lingkar perut. (diserahkan ke penguji)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Menyimpulkan rangkuman hasil pemeriksaan fisik dan menyampaikan kepada pasien.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Menyampaikan edukasi sederhana kepada pasien terkait keluhannya (CERDIK, cek kesehatan, enyah rokok, rajin olahraga, diet yang sehat seimbang, istirahat yang cukup, kelola stress).",
          "competency": "EDUKASI"
        },
        {
          "id": "i14",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan: (Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri, memperhatikan kenyamanan pasien, melakukan tindakan sesuai prioritas, menunjukkan rasa hormat kepada pasien, mengetahui keterbatasan dengan merujuk atau melakukan konsultasi lanjutan bila diperlukan).",
          "competency": "PERILAKU PROFESIONAL"
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 1 (Anthropometri) untuk peserta.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      },
      "notes": [
        "* Apabila dapat menyebutkan dua keluhan penyerta, sudah dianggap sempurna (skor 3)",
        "GLOSARIUM Global rating scale adalah kesan penguji setelah melihat kemampuan peserta dalam melakukan pemeriksaan secara keseluruhan dengan mengacu pada tujuan belajar Fase 1. Tujuan belajar Fase 1 adalah melakukan keterampilan klinis dasar pemeriksaan antropometri. Kategori penilaian terdiri atas gagal (fail), minimal kemampuan untuk dinyatakan lulus (borderline), lulus (pass), dan sempurna (excellent)"
      ]
    }
  ],
  "references": [
    {
      "title": "Checklist OSCE Fase I – Pemeriksaan Antropometri Dewasa (2024)",
      "url": "https://drive.google.com/file/d/1lMiQ4ZrOGoZ1wpB-hJdPI7XtMGg8BFCr/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 1A & B – Pemeriksaan Antropometri Dewasa (2021)",
      "url": "https://drive.google.com/file/d/1pee9oR_M2f6ZXoftKKmJwS-Dl14WzgKV/view"
    },
    {
      "title": "Slide tentir Station 1A & B – Antropometri Dewasa (2021)",
      "url": "https://docs.google.com/presentation/d/1L6jnpUUT7IO1cXB4fdngUts3Qy_ddQUOXhAMjmjsnSU/edit"
    }
  ]
};

export default content;

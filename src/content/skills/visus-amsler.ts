// Konten skill visus-amsler. Pretest, materi, dan simulasi dari content-src/konten/visus-amsler.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Menurut checklist, pada jarak berapa pasien duduk menghadap Snellen chart saat pemeriksaan visus?",
      "options": [
        "1 meter",
        "30–40 cm",
        "6 meter",
        "Sejauh pasien masih bisa melihat huruf terbesar"
      ],
      "answer": 2,
      "explanation": "Checklist meminta pasien duduk menghadap Snellen chart pada jarak 6 meter, sehingga visus normal ditulis 6/6. Jarak 30–40 cm adalah jarak untuk Amsler grid, bukan Snellen chart."
    },
    {
      "id": "q2",
      "question": "Cara menutup mata yang tidak diperiksa saat pemeriksaan visus yang benar adalah …",
      "options": [
        "Menutup mata kiri tanpa menekannya, lalu memeriksa mata kanan lebih dulu",
        "Menekan bola mata kiri kuat-kuat dengan telapak tangan agar tidak mengintip",
        "Membiarkan kedua mata terbuka dan meminta pasien memicingkan mata kiri",
        "Menutup mata kanan dan memeriksa mata kiri lebih dulu"
      ],
      "answer": 0,
      "explanation": "Checklist meminta mata yang tidak diperiksa ditutup tanpa ditekan dan pemeriksaan dimulai dari mata kanan. Menekan bola mata membuat penglihatan mata itu kabur sementara sehingga hasil saat gilirannya diperiksa bisa keliru."
    },
    {
      "id": "q3",
      "question": "Hasil visus mata kanan ditulis 6/18. Artinya …",
      "options": [
        "Pasien membaca 18 huruf dengan benar dari jarak 6 meter",
        "Penglihatan pasien 18 kali lebih buruk daripada normal",
        "Pasien harus mendekat sampai 18 meter agar bisa membaca",
        "Pada jarak 6 meter pasien hanya dapat membaca baris yang oleh mata normal dapat dibaca dari jarak 18 meter"
      ],
      "answer": 3,
      "explanation": "Angka atas adalah jarak pemeriksaan, angka bawah adalah jarak ketika mata normal masih dapat membaca baris terkecil yang dibaca pasien. Jadi 6/18 berarti tajam penglihatan lebih rendah daripada normal (6/6)."
    },
    {
      "id": "q4",
      "question": "Pasien tidak dapat membaca huruf terbesar di Snellen chart, tetapi dapat menghitung jari pemeriksa dengan benar dari jarak 2 meter. Visusnya ditulis …",
      "options": [
        "6/60",
        "2/60",
        "2/300",
        "1/∞"
      ],
      "answer": 1,
      "explanation": "Mata normal dapat menghitung jari dari jarak 60 meter, sehingga hasil hitung jari ditulis jarak (meter)/60. Hitung jari pada 2 meter berarti 2/60; 1/300 dipakai untuk lambaian tangan dan 1/∞ untuk persepsi cahaya."
    },
    {
      "id": "q5",
      "question": "Pasien tidak dapat menghitung jari, tetapi masih dapat melihat lambaian tangan pemeriksa pada jarak 1 meter. Visusnya ditulis …",
      "options": [
        "1/300",
        "1/60",
        "1/∞",
        "0"
      ],
      "answer": 0,
      "explanation": "Lambaian tangan dapat dilihat mata normal dari jarak 300 meter, sehingga lambaian tangan pada 1 meter ditulis 1/300. Bila hanya bisa membedakan terang–gelap, visus 1/∞; bila cahaya pun tidak terlihat, visus 0."
    },
    {
      "id": "q6",
      "question": "Visus mata kanan 6/12 dan membaik menjadi 6/6 saat pasien melihat melalui pinhole. Temuan ini paling sesuai dengan …",
      "options": [
        "Gangguan pada saraf optik",
        "Visus normal sehingga tidak perlu dicatat",
        "Kelainan refraksi (penurunan tajam penglihatan yang dapat dikoreksi lensa)",
        "Kebutaan warna"
      ],
      "answer": 2,
      "explanation": "Pinhole hanya meloloskan berkas cahaya di tengah sehingga mengurangi pengaruh kelainan pembiasan. Visus yang membaik dengan pinhole mengarah ke kelainan refraksi; bila tidak membaik, perlu dipikirkan penyebab lain dan pemeriksaan lanjutan."
    },
    {
      "id": "q7",
      "question": "Mengapa checklist meminta pasien memandang santai tanpa memicingkan mata saat membaca Snellen chart?",
      "options": [
        "Agar pemeriksaan lebih cepat selesai",
        "Karena memicingkan mata membuat pupil melebar sehingga silau",
        "Karena memicingkan mata hanya dilarang untuk mata kiri",
        "Karena memicingkan mata bekerja seperti pinhole sehingga visus tampak lebih baik daripada sebenarnya"
      ],
      "answer": 3,
      "explanation": "Celah kelopak yang menyempit meniru efek pinhole dan dapat membuat hasil visus lebih baik dari kenyataan. Visus tanpa koreksi harus dinilai dalam kondisi mata terbuka santai."
    },
    {
      "id": "q8",
      "question": "Cara melakukan pemeriksaan Amsler grid yang benar adalah …",
      "options": [
        "Kedua mata terbuka, kartu dipasang pada jarak 6 meter, pasien diminta membaca angka di setiap kotak",
        "Satu mata ditutup tanpa ditekan (mulai mata kanan), kartu dipegang 30–40 cm, pasien terus menatap titik hitam di tengah",
        "Pasien menggerakkan mata menyusuri setiap garis dari tepi ke tengah",
        "Kartu didekatkan perlahan dari samping sampai pasien melihatnya"
      ],
      "answer": 1,
      "explanation": "Checklist: tutup mata yang tidak diperiksa tanpa menekan, mulai mata kanan, lihat Amsler grid pada jarak 30–40 cm sambil fokus pada titik hitam di tengah. Bila mata berpindah dari titik tengah, bagian grid yang terganggu bisa tidak terdeteksi."
    },
    {
      "id": "q9",
      "question": "Saat menatap titik tengah Amsler grid dengan mata kanan, pasien mengatakan beberapa garis di dekat tengah tampak bergelombang; dengan mata kiri semua garis lurus. Interpretasi yang tepat adalah …",
      "options": [
        "Normal, karena mata kiri tidak bermasalah",
        "Pasien pasti mengalami katarak",
        "Ada gangguan penglihatan sentral mata kanan yang sesuai dengan kelainan di daerah makula; perlu pemeriksaan lanjutan oleh dokter mata",
        "Pasien perlu kacamata baru dan tidak perlu pemeriksaan lain"
      ],
      "answer": 2,
      "explanation": "Garis berkelok (distorsi) atau area hilang/gelap pada Amsler grid menunjukkan gangguan penglihatan sentral yang sesuai dengan kelainan makula. Mahasiswa mengenali polanya dan menyarankan pemeriksaan lanjutan, bukan menegakkan diagnosis pasti."
    },
    {
      "id": "q10",
      "question": "Bagaimana cara menyampaikan hasil Amsler grid yang abnormal kepada pasien?",
      "options": [
        "Menjelaskan dengan bahasa awam bahwa ada garis yang tampak bergelombang di mata kanan, artinya bagian tengah lapisan saraf mata perlu diperiksa lebih lanjut, lalu menyarankan pemeriksaan ke dokter spesialis mata",
        "Mengatakan pasien akan buta bila tidak segera dioperasi",
        "Tidak menyampaikan apa pun agar pasien tidak cemas",
        "Menyebut istilah medis tanpa penjelasan lalu mempersilakan pasien pulang"
      ],
      "answer": 0,
      "explanation": "Edukasi sederhana (item 15) disampaikan jujur, dengan bahasa awam, tanpa menakut-nakuti dan tanpa diagnosis pasti. Mengetahui keterbatasan dan merujuk bila perlu termasuk penilaian perilaku profesional (item 16)."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan",
        "title": "Tujuan, persiapan, dan membuka interaksi",
        "body": "Station ini menilai dua hal: tajam penglihatan jauh (visus) dengan Snellen chart, dan penglihatan sentral dengan Amsler grid. Visus menunjukkan seberapa jelas mata melihat detail dari jauh; Amsler grid membantu menemukan gangguan di bagian tengah lapang pandang, yaitu daerah yang diolah oleh makula.\n\nPemeriksaan dimulai dengan komunikasi: salam, perkenalan diri, konfirmasi identitas, pertanyaan terbuka tentang keluhan, lalu eksplorasi riwayat penyakit sekarang, dahulu, keluarga, dan pengobatan. Tanyakan juga hal yang relevan untuk mata: mata mana yang terganggu, sejak kapan, apakah memakai kacamata (untuk jauh atau baca), serta riwayat penyakit seperti kencing manis atau darah tinggi. Akhiri anamnesis dengan resume singkat.\n\nSebelum memeriksa, jelaskan tujuan dan langkah pemeriksaan dengan bahasa awam dan minta izin (informed consent). Cuci tangan sebelum dan sesudah pemeriksaan — keduanya dinilai. Siapkan ruangan dengan jarak 6 meter dari Snellen chart dan penerangan yang cukup.",
        "keyPoints": [
          "Item 1: salam, identitas, pertanyaan terbuka, dan resume",
          "Item 2: riwayat penyakit sekarang, dahulu, keluarga, dan pengobatan; tanyakan pemakaian kacamata",
          "Item 3: jelaskan maksud, tujuan, dan tindakan, lalu minta izin",
          "Item 4: cuci tangan sebelum DAN sesudah pemeriksaan"
        ],
        "steps": [
          "Mengucapkan salam dan memperkenalkan diri",
          "Menanyakan dan mengonfirmasi identitas pasien",
          "Menggali keluhan dengan pertanyaan terbuka",
          "Menanyakan riwayat penyakit sekarang, dahulu, keluarga, dan riwayat pengobatan (termasuk pemakaian kacamata)",
          "Membuat resume singkat hasil anamnesis",
          "Menjelaskan maksud, tujuan, dan langkah pemeriksaan visus dan Amsler grid dengan bahasa awam",
          "Meminta izin pasien untuk diperiksa",
          "Mencuci tangan sebelum pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "notasi-visus",
        "title": "Snellen chart dan cara menuliskan visus",
        "body": "Snellen chart berisi baris huruf (atau angka/simbol) yang makin ke bawah makin kecil. Di samping setiap baris tercantum angka jarak ketika mata normal masih dapat membaca baris tersebut, misalnya 60, 36, 24, 18, 12, 9, dan 6 meter.\n\nVisus ditulis sebagai pecahan: angka atas = jarak pasien ke chart saat diperiksa, angka bawah = angka pada baris terkecil yang dapat dibaca pasien dengan benar. Pada jarak 6 meter, visus normal ditulis 6/6. Bila pasien hanya sampai baris bertanda 12, visusnya 6/12: yang dibaca pasien dari 6 meter dapat dibaca mata normal dari 12 meter. Checklist versi lama menyebut jarak 5 atau 6 meter; bila dipakai jarak 5 meter, visus normal ditulis 5/5. Checklist 2024 memakai 6 meter.\n\nBila huruf terbesar (baris 60) pun tidak terbaca, pemeriksaan dilanjutkan dengan hitung jari, lambaian tangan, lalu persepsi cahaya. Penulisan hasilnya mengikuti logika yang sama: mata normal dapat menghitung jari dari 60 meter, melihat lambaian tangan dari 300 meter, dan melihat cahaya dari jarak tak terhingga.",
        "keyPoints": [
          "Normal: 6/6 (atau 5/5 bila chart dipakai pada 5 meter)",
          "6/12, 6/18, 6/60: makin besar angka bawah, makin rendah tajam penglihatan",
          "Hitung jari: jarak/60, misalnya 1/60 atau 3/60",
          "Lambaian tangan: 1/300",
          "Persepsi cahaya: 1/∞; tidak melihat cahaya sama sekali: 0",
          "Catat visus tiap mata terpisah, tanpa dan dengan kacamata (bila ada)"
        ],
        "redFlag": false
      },
      {
        "id": "langkah-snellen",
        "title": "Langkah pemeriksaan visus dengan Snellen chart",
        "body": "Pasien duduk menghadap Snellen chart pada jarak 6 meter, chart cukup terang dan setinggi mata. Bila pasien memakai kacamata, minta ia melepaskannya lebih dulu karena visus pertama yang dinilai adalah visus tanpa koreksi.\n\nMata yang tidak diperiksa ditutup tanpa ditekan (dengan penutup mata atau telapak tangan pasien yang ditangkupkan). Pemeriksaan dimulai dari mata kanan. Minta pasien memandang ke depan dengan santai tanpa memicingkan mata, lalu membaca huruf satu per satu dari baris paling atas ke bawah. Pemeriksa dapat menunjuk huruf satu per satu agar pasien tidak kehilangan baris. Catat baris terkecil yang masih terbaca dengan benar.\n\nBila pasien memiliki kacamata, ulangi pembacaan dengan kacamata terpasang dan catat hasilnya terpisah. Setelah mata kanan selesai, lakukan prosedur yang sama pada mata kiri dengan mata kanan ditutup tanpa ditekan.",
        "keyPoints": [
          "Jarak 6 meter, chart terang, kacamata dilepas dulu",
          "Mulai mata kanan; mata kiri ditutup tanpa ditekan",
          "Mata terbuka santai, tidak memicingkan mata",
          "Baca dari baris paling atas ke bawah, satu per satu",
          "Tanpa kacamata lalu dengan kacamata (bila ada), catat terpisah",
          "Ulangi seluruh langkah untuk mata kiri"
        ],
        "steps": [
          "Meminta pasien duduk menghadap Snellen chart pada jarak 6 meter",
          "Meminta pasien melepas kacamata bila memakainya",
          "Meminta pasien menutup mata kiri tanpa menekannya (mulai memeriksa mata kanan)",
          "Meminta pasien memandang ke depan dengan santai tanpa memicingkan mata",
          "Meminta pasien membaca huruf satu per satu mulai dari baris paling atas lalu menurun",
          "Mencatat baris terkecil yang dapat dibaca dengan benar sebagai visus mata kanan tanpa kacamata",
          "Mengulangi pembacaan dengan kacamata terpasang (bila pasien punya) dan mencatat hasilnya",
          "Melakukan prosedur yang sama pada mata kiri dengan mata kanan ditutup tanpa ditekan"
        ],
        "redFlag": false
      },
      {
        "id": "visus-rendah",
        "title": "Bila huruf terbesar tidak terbaca: hitung jari, lambaian tangan, persepsi cahaya",
        "body": "Checklist item 9 meminta pemeriksa memakai Snellen chart, hitung jari, lambaian tangan, atau daya tangkap terhadap cahaya dengan cara yang benar sesuai temuan. Artinya, pemeriksaan turun bertahap hanya bila tahap sebelumnya tidak berhasil.\n\nHitung jari: pemeriksa memperlihatkan sejumlah jari dengan latar belakang yang kontras, mulai dari jarak yang lebih jauh lalu mendekat perlahan. Jarak terjauh tempat pasien menghitung jari dengan benar dicatat sebagai jarak/60 (misalnya 3/60, 1/60). Ganti jumlah jari tiap kali agar pasien tidak menebak.\n\nLambaian tangan: bila pada jarak 1 meter jari pun tidak terhitung, lambaikan tangan perlahan di depan mata yang diperiksa pada jarak 1 meter dan tanyakan apakah pasien melihat gerakan; bila ya, visus 1/300. Persepsi cahaya: bila lambaian tangan tidak terlihat, sinarkan senter ke mata yang diperiksa (mata lain tertutup rapat) dan tanyakan apakah pasien melihat cahaya saat senter dinyalakan dan dimatikan; bila ya, visus 1/∞. Bila cahaya pun tidak terlihat, visus 0.",
        "keyPoints": [
          "Urutan bertahap: Snellen → hitung jari → lambaian tangan → persepsi cahaya",
          "Hitung jari: catat jarak terjauh yang benar, ditulis jarak/60",
          "Lambaian tangan pada 1 meter: 1/300",
          "Persepsi cahaya dengan senter: 1/∞; tidak ada persepsi cahaya: 0",
          "Mata yang tidak diperiksa tetap tertutup sepanjang tahap ini"
        ],
        "steps": [
          "Menilai bahwa huruf terbesar Snellen chart tidak terbaca sebelum pindah ke hitung jari",
          "Memperlihatkan jumlah jari yang berganti-ganti, mulai dari jarak lebih jauh lalu mendekat, dan mencatat hasil sebagai jarak/60",
          "Bila jari tidak terhitung pada 1 meter, menilai lambaian tangan pada jarak 1 meter (1/300)",
          "Bila lambaian tangan tidak terlihat, menilai persepsi cahaya dengan senter (1/∞) atau mencatat 0 bila cahaya tidak terlihat"
        ],
        "redFlag": false
      },
      {
        "id": "pinhole",
        "title": "Visus dengan kacamata dan uji pinhole",
        "body": "Checklist meminta huruf dibaca tanpa kacamata dan dengan kacamata (bila ada). Bila visus dengan kacamata kembali 6/6, kacamata pasien masih mengoreksi penglihatan jauhnya dengan baik. Bila visus tetap rendah, perlu dicari tahu apakah penyebabnya kelainan pembiasan (refraksi) atau hal lain.\n\nUji pinhole adalah cara sederhana untuk membedakannya. Checklist 2024 tidak menuliskannya sebagai item tersendiri, tetapi pinhole umum dipakai di skills lab bila visus kurang dari 6/6. Pasien melihat Snellen chart melalui lubang kecil pada penutup pinhole dengan mata yang diperiksa, mata lain tetap tertutup. Bila visus membaik, penurunan visus sesuai dengan kelainan refraksi yang biasanya dapat dikoreksi dengan kacamata. Bila tidak membaik, penyebab lain perlu dipikirkan (misalnya kekeruhan media mata atau gangguan retina/saraf) dan pasien perlu pemeriksaan lanjutan.\n\nDalam OSCE fase ini, mahasiswa cukup mencatat hasil dan menyampaikan artinya secara sederhana; penentuan ukuran kacamata bukan bagian checklist.",
        "keyPoints": [
          "Visus dengan kacamata 6/6: koreksi kacamata masih baik",
          "Visus membaik dengan pinhole: sesuai kelainan refraksi",
          "Visus tidak membaik dengan pinhole: perlu pemeriksaan lanjutan oleh dokter mata",
          "Memicingkan mata meniru efek pinhole, jadi jangan dibiarkan saat menilai visus tanpa koreksi"
        ],
        "steps": [
          "Mencatat visus tanpa kacamata dan dengan kacamata secara terpisah",
          "Bila visus kurang dari 6/6 dan pinhole tersedia, meminta pasien membaca melalui pinhole dengan mata yang sama",
          "Mencatat apakah visus membaik dengan pinhole"
        ],
        "redFlag": false
      },
      {
        "id": "amsler",
        "title": "Langkah pemeriksaan Amsler grid",
        "body": "Amsler grid adalah kartu berisi kotak-kotak kecil dengan garis lurus horizontal dan vertikal serta satu titik hitam di tengah. Saat mata menatap titik tengah, kotak-kotak di sekitarnya jatuh pada bagian tengah retina (makula), sehingga gangguan di daerah itu tampak sebagai garis yang berkelok atau bagian yang hilang/gelap.\n\nPasien menutup mata yang tidak diperiksa tanpa menekannya; pemeriksaan dimulai dari mata kanan. Kartu dipegang pada jarak 30–40 cm (jarak baca) dengan penerangan cukup. Bila pasien biasa memakai kacamata baca, kacamata itu dipakai agar grid terlihat tajam. Minta pasien terus menatap titik hitam di tengah selama pemeriksaan.\n\nSambil tetap menatap titik tengah, tanyakan: apakah garis-garisnya tampak lurus atau ada yang berkelok? Apakah ada bagian yang tertutup area kehitaman atau hilang (putih tanpa garis)? Bila ada, minta pasien menunjukkan lokasinya pada kartu dan catat. Lalu lakukan prosedur yang sama pada mata kiri.",
        "keyPoints": [
          "Satu mata ditutup tanpa ditekan, mulai mata kanan",
          "Jarak 30–40 cm, penerangan cukup, kacamata baca dipakai bila biasa dipakai",
          "Pasien terus fokus pada titik hitam di tengah",
          "Dua pertanyaan checklist: garis lurus atau berkelok? ada area gelap/hilang?",
          "Normal: semua garis lurus, semua kotak terlihat, tidak ada area hilang"
        ],
        "steps": [
          "Meminta pasien menutup mata kiri tanpa menekannya (mulai memeriksa mata kanan)",
          "Memegang/meminta pasien memegang Amsler grid pada jarak 30–40 cm dengan penerangan cukup",
          "Meminta pasien terus fokus pada titik hitam di tengah grid",
          "Menanyakan apakah garis-garis tampak lurus atau berkelok",
          "Menanyakan apakah ada bagian yang tertutup area kehitaman atau hilang (putih tanpa garis)",
          "Meminta pasien menunjukkan lokasi kelainan pada kartu bila ada, lalu mencatatnya",
          "Melakukan prosedur yang sama pada mata kiri"
        ],
        "redFlag": false
      },
      {
        "id": "interpretasi",
        "title": "Temuan normal dan contoh abnormal dasar",
        "body": "Temuan normal: visus 6/6 pada tiap mata, dan pada Amsler grid semua garis lurus tanpa area gelap atau hilang. Tuliskan hasil per mata, misalnya visus mata kanan 6/6, mata kiri 6/6; Amsler grid kedua mata normal.\n\nContoh abnormal dasar pada visus: visus 6/12 tanpa kacamata yang menjadi 6/6 dengan kacamata atau pinhole — sesuai kelainan refraksi. Visus yang rendah dan tidak membaik dengan pinhole, atau visus yang hanya sampai hitung jari, lambaian tangan, atau persepsi cahaya, perlu pemeriksaan lanjutan.\n\nContoh abnormal dasar pada Amsler grid: garis tampak bergelombang/berkelok (distorsi) atau ada area gelap/hilang di sekitar titik tengah pada satu mata. Pola ini sesuai dengan gangguan penglihatan sentral di daerah makula, yang dapat ditemukan misalnya pada degenerasi makula terkait usia. Mahasiswa cukup mengenali polanya, mencatat lokasinya, dan menyarankan pemeriksaan lanjutan ke dokter spesialis mata, tanpa menegakkan diagnosis pasti.",
        "keyPoints": [
          "Normal: visus 6/6 dan Amsler grid lurus tanpa area hilang pada tiap mata",
          "Visus turun yang membaik dengan kacamata/pinhole: sesuai kelainan refraksi",
          "Visus turun yang tidak membaik dengan pinhole: perlu pemeriksaan lanjutan",
          "Garis berkelok atau area gelap/hilang: gangguan penglihatan sentral, sesuai kelainan makula; sarankan pemeriksaan dokter mata",
          "Amsler grid bisa abnormal walaupun visus masih baik, karena itu keduanya diperiksa"
        ],
        "redFlag": false
      },
      {
        "id": "edukasi",
        "title": "Menyampaikan hasil, edukasi, dan perilaku profesional",
        "body": "Item 15 meminta edukasi sederhana tentang hasil visus dan Amsler grid. Sampaikan hasil tiap mata dengan bahasa awam, misalnya: “Penglihatan jauh kedua mata Ibu baik, dan garis-garis pada kartu terlihat lurus semua, jadi bagian tengah penglihatan Ibu juga baik.” Hindari istilah seperti metamorfopsia atau skotoma tanpa penjelasan.\n\nBila ada temuan abnormal, jelaskan apa yang ditemukan dan apa artinya secara sederhana, tanpa menakut-nakuti dan tanpa diagnosis pasti. Contoh: garis bergelombang di mata kanan berarti bagian tengah lapisan saraf mata kanan perlu diperiksa lebih teliti oleh dokter spesialis mata. Beri kesempatan bertanya dan pastikan pasien memahami rencana selanjutnya.\n\nItem 16 menilai profesionalisme: berhati-hati dan teliti, memperhatikan kenyamanan pasien (misalnya posisi duduk dan tidak menekan mata), melakukan tindakan sesuai prioritas, menghormati pasien, dan mengetahui keterbatasan dengan merujuk atau berkonsultasi bila diperlukan. Tutup dengan mencuci tangan setelah pemeriksaan.",
        "keyPoints": [
          "Sampaikan hasil per mata dengan bahasa awam",
          "Temuan abnormal: jelaskan jujur, tanpa diagnosis pasti, sarankan pemeriksaan ke dokter spesialis mata",
          "Beri kesempatan bertanya dan cek pemahaman pasien",
          "Profesionalisme: hati-hati, nyaman, sesuai prioritas, hormat, tahu kapan merujuk",
          "Cuci tangan setelah pemeriksaan"
        ],
        "steps": [
          "Menyampaikan hasil visus tiap mata dengan bahasa awam",
          "Menyampaikan hasil Amsler grid tiap mata dengan bahasa awam",
          "Menyarankan pemeriksaan lanjutan ke dokter spesialis mata bila ada temuan abnormal",
          "Memberi kesempatan pasien bertanya",
          "Mencuci tangan setelah pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Kesalahan paling sering di station ini justru pada hal sederhana: menekan bola mata saat menutupnya, lupa meminta pasien melepas kacamata, membiarkan pasien memicingkan mata, atau memeriksa kedua mata sekaligus. Semua ini membuat hasil visus tidak akurat.\n\nPada Amsler grid, kesalahan umum adalah memegang kartu terlalu dekat atau terlalu jauh, membiarkan mata pasien berpindah-pindah menyusuri garis, dan lupa menanyakan dua hal yang diminta checklist (garis berkelok dan area hilang/gelap).\n\nKesalahan lain: lupa mengulang pemeriksaan pada mata kiri, menulis visus tanpa keterangan mata, langsung memakai hitung jari padahal pasien masih bisa membaca Snellen chart, tidak menyampaikan hasil kepada pasien, dan menyebut diagnosis pasti atau menakut-nakuti pasien saat temuan abnormal.",
        "keyPoints": [
          "Menutup mata dengan menekan bola mata",
          "Lupa melepas kacamata sebelum menilai visus tanpa koreksi, atau lupa menilai dengan kacamata",
          "Membiarkan pasien memicingkan mata",
          "Tidak memulai dari mata kanan atau lupa memeriksa mata kiri",
          "Langsung memakai hitung jari/lambaian tangan tanpa mencoba Snellen chart",
          "Amsler grid: jarak tidak 30–40 cm, pasien tidak fokus ke titik tengah, dua pertanyaan tidak ditanyakan",
          "Tidak menyampaikan hasil, memakai istilah medis tanpa penjelasan, atau menyebut diagnosis pasti",
          "Lupa cuci tangan sebelum atau sesudah pemeriksaan"
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Snellen chart",
      "Ruangan dengan jarak 6 meter dari chart (penanda jarak di lantai) dan penerangan cukup",
      "Penutup mata (occluder) atau telapak tangan pasien",
      "Penutup pinhole (bila tersedia)",
      "Senter/penlight untuk menilai persepsi cahaya",
      "Kartu Amsler grid",
      "Alat tulis untuk mencatat hasil per mata",
      "Cairan cuci tangan (handrub) atau wastafel dan sabun"
    ]
  },
  "simulasi": [
    {
      "id": "sim-normal",
      "title": "Pemeriksaan mata untuk syarat kerja",
      "intro": "Nona Rina, 22 tahun, datang untuk pemeriksaan mata sebagai syarat melamar kerja. Ia tidak memakai kacamata dan tidak memiliki keluhan. Lakukan pemeriksaan visus dan Amsler grid sesuai checklist.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan anamnesis",
          "narration": "Pasien masuk dan duduk di depan meja pemeriksaan.",
          "patient": "“Selamat pagi, Dok. Saya perlu surat keterangan periksa mata untuk melamar kerja.”",
          "choices": [
            {
              "id": "b",
              "text": "Langsung meminta pasien berdiri di depan Snellen chart karena ia tidak punya keluhan.",
              "feedback": "Kurang tepat. Walaupun tanpa keluhan, anamnesis (item 1–2) tetap dinilai. Riwayat penyakit dan kacamata bisa mengubah cara pemeriksaan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, mengonfirmasi identitas, lalu bertanya terbuka: “Bagaimana penglihatan Mbak selama ini?” dilanjutkan riwayat keluhan mata, penyakit dahulu, keluarga, pengobatan, pemakaian kacamata, dan diakhiri resume singkat.",
              "feedback": "Tepat. Item 1 (salam, identitas, pertanyaan terbuka, resume) dan item 2 (eksplorasi riwayat) terpenuhi. Menanyakan kacamata penting karena menentukan apakah visus perlu dinilai dengan kacamata.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "Memperkenalkan diri, lalu hanya bertanya “Matanya tidak ada masalah, kan?” dan segera memeriksa.",
              "feedback": "Kurang tepat. Pertanyaan tertutup yang mengarahkan membuat informasi penting terlewat. Gunakan pertanyaan terbuka, gali riwayat, lalu buat resume.",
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
          "title": "Informed consent dan cuci tangan",
          "narration": "Anamnesis selesai; tidak ada keluhan mata, tidak ada riwayat penyakit mata, dan pasien tidak memakai kacamata atau lensa kontak.",
          "patient": "“Jadi nanti saya diperiksa apa saja, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Menjawab “Nanti juga tahu sendiri” lalu mulai memeriksa.",
              "feedback": "Kurang tepat. Pasien berhak tahu apa yang akan dilakukan. Tanpa penjelasan dan izin, item 3 tidak terpenuhi.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menjelaskan bahwa akan diperiksa ketajaman penglihatan jauh dengan membaca huruf di papan, lalu penglihatan bagian tengah dengan melihat kartu bergaris, masing-masing satu mata bergantian; meminta izin; lalu mencuci tangan.",
              "feedback": "Tepat. Informed consent (item 3) menjelaskan maksud, tujuan, dan tindakan dengan bahasa awam, lalu meminta izin. Cuci tangan sebelum pemeriksaan (item 4) dilakukan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Menjelaskan pemeriksaan dengan baik dan meminta izin, tetapi tidak mencuci tangan karena merasa tidak akan menyentuh pasien.",
              "feedback": "Kurang lengkap. Cuci tangan sebelum dan sesudah pemeriksaan tetap dinilai (item 4), termasuk karena Anda akan memegang alat dan mungkin membantu pasien menutup mata.",
              "scores": {
                "komunikasi": 2,
                "urutan": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menyiapkan posisi untuk Snellen chart",
          "narration": "Snellen chart tergantung di dinding dengan penerangan cukup. Ada penanda jarak di lantai.",
          "patient": "“Saya duduk di mana, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Meminta pasien berdiri sekitar 3 meter dari chart supaya lebih mudah membaca.",
              "feedback": "Kurang tepat. Angka pada Snellen chart dihitung untuk jarak tertentu; bila jaraknya salah, hasil visus tidak dapat dibandingkan dengan nilai normal 6/6.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Meminta pasien duduk di mana saja yang nyaman, asalkan huruf terlihat.",
              "feedback": "Kurang tepat. Jarak harus terstandar 6 meter. Kenyamanan tetap diperhatikan, tetapi tidak dengan mengubah jarak pemeriksaan.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Meminta pasien duduk di kursi pada penanda 6 meter, menghadap lurus ke Snellen chart.",
              "feedback": "Tepat. Checklist item 5: duduk menghadap Snellen chart pada jarak 6 meter. Pasien ini tidak berkacamata, jadi tidak ada kacamata yang perlu dilepas.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            }
          ]
        },
        {
          "id": "s4",
          "title": "Memeriksa visus mata kanan",
          "narration": "Pasien sudah duduk pada jarak 6 meter.",
          "patient": "“Mata yang mana dulu, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien menutup mata kiri dengan telapak tangan tanpa menekannya, memandang santai ke depan tanpa memicingkan mata, lalu membaca huruf satu per satu dari baris paling atas ke bawah.",
              "feedback": "Tepat. Ini memenuhi item 6 (tutup tanpa menekan, mulai mata kanan), item 7 (santai, tanpa memicingkan), dan item 8 (membaca dari atas ke bawah satu per satu).",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "komunikasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien menekan mata kiri dengan kuat agar benar-benar tertutup, lalu langsung membaca baris paling bawah.",
              "feedback": "Kurang tepat. Menekan bola mata membuat penglihatan mata kiri kabur saat nanti diperiksa. Pembacaan dimulai dari baris paling atas lalu turun.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meminta pasien membaca dengan kedua mata terbuka sekaligus agar lebih cepat.",
              "feedback": "Kurang tepat. Visus dinilai per mata, satu per satu. Dengan dua mata terbuka, gangguan pada satu mata bisa tertutupi oleh mata lainnya.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Mencatat hasil dan memeriksa mata kiri",
          "narration": "Dengan mata kanan, pasien membaca semua huruf dengan benar sampai baris bertanda 6 pada jarak 6 meter, tanpa memicingkan mata.",
          "patient": "“Sudah semua, Dok. Hurufnya jelas.”",
          "choices": [
            {
              "id": "b",
              "text": "Mencatat 6/6, lalu tetap memeriksa hitung jari dan lambaian tangan pada mata kanan agar lengkap.",
              "feedback": "Kurang tepat. Hitung jari, lambaian tangan, dan persepsi cahaya hanya dipakai bila huruf terbesar Snellen chart tidak terbaca. Melakukannya pada visus 6/6 tidak sesuai temuan dan membuang waktu.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menyimpulkan kedua mata normal tanpa memeriksa mata kiri karena mata kanan sudah 6/6.",
              "feedback": "Kurang tepat. Mata kiri harus diperiksa tersendiri (item 10). Visus kedua mata bisa berbeda.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Mencatat visus mata kanan 6/6, lalu meminta pasien menutup mata kanan tanpa menekannya dan mengulangi prosedur yang sama untuk mata kiri.",
              "feedback": "Tepat. Visus 6/6 adalah normal, sehingga pinhole atau hitung jari tidak diperlukan (item 9: sesuai temuan). Item 10: prosedur diulang pada mata kiri — hasilnya juga 6/6.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            }
          ]
        },
        {
          "id": "s6",
          "title": "Pemeriksaan Amsler grid",
          "narration": "Visus kedua mata 6/6. Anda mengambil kartu Amsler grid.",
          "patient": "“Ini kartu kotak-kotak untuk apa, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Memasang kartu di dinding 6 meter di samping Snellen chart dan meminta pasien melihatnya dengan kedua mata.",
              "feedback": "Kurang tepat. Amsler grid diperiksa pada jarak 30–40 cm, satu mata bergantian. Dari 6 meter, garis-garis kecil tidak dapat dinilai.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s7"
            },
            {
              "id": "a",
              "text": "Meminta pasien menutup mata kiri tanpa menekan, memegang kartu pada jarak 30–40 cm, terus menatap titik hitam di tengah, lalu menanyakan apakah garis tampak lurus atau berkelok dan apakah ada bagian yang gelap atau hilang; kemudian mengulanginya untuk mata kiri.",
              "feedback": "Tepat. Ini memenuhi item 11–14. Pasien menjawab semua garis lurus dan tidak ada bagian yang hilang pada kedua mata: Amsler grid normal.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "komunikasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "c",
              "text": "Memegang kartu pada jarak yang benar, tetapi meminta pasien menelusuri setiap garis dengan matanya dari tepi ke tengah.",
              "feedback": "Kurang tepat. Mata harus tetap fokus pada titik hitam di tengah. Bila mata bergerak, bagian grid yang terganggu bisa berpindah ke bagian retina yang sehat sehingga kelainan tidak terdeteksi.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyampaikan hasil dan menutup",
          "narration": "Visus mata kanan 6/6, mata kiri 6/6. Amsler grid kedua mata: garis lurus, tidak ada area gelap atau hilang.",
          "patient": "“Jadi bagaimana hasilnya, Dok? Mata saya baik?”",
          "choices": [
            {
              "id": "a",
              "text": "“Penglihatan jauh kedua mata Mbak baik, sama dengan penglihatan normal. Garis-garis di kartu juga terlihat lurus dan lengkap, jadi bagian tengah penglihatan Mbak baik.” Lalu memberi kesempatan bertanya dan mencuci tangan.",
              "feedback": "Tepat. Edukasi sederhana tentang hasil visus dan Amsler grid (item 15) dengan bahasa awam, diakhiri cuci tangan sesudah pemeriksaan (item 4) dan sikap profesional (item 16).",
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
              "text": "“Visus ODS 6/6, Amsler grid tidak ada metamorfopsia maupun skotoma.” lalu mempersilakan pasien keluar.",
              "feedback": "Kurang tepat. Hasilnya benar, tetapi disampaikan dengan istilah yang tidak dipahami pasien, tanpa kesempatan bertanya, dan tanpa cuci tangan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 2,
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Hasilnya baik, tetapi sebaiknya Mbak tetap pakai kacamata supaya lebih jelas.”",
              "feedback": "Kurang tepat. Visus 6/6 tidak memerlukan kacamata. Saran yang tidak sesuai temuan dapat membingungkan pasien.",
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
      "id": "sim-abnormal",
      "title": "Garis tampak bergelombang di mata kanan",
      "intro": "Bapak Hadi, 64 tahun, mengeluh beberapa minggu ini garis lurus (misalnya kusen pintu) tampak agak bengkok bila dilihat dengan mata kanan. Ia memakai kacamata untuk melihat jauh dan membawa kacamata baca. Lakukan pemeriksaan visus dan Amsler grid sesuai checklist.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan anamnesis",
          "narration": "Pasien masuk sambil memakai kacamata.",
          "patient": "“Dok, akhir-akhir ini kalau saya lihat pakai mata kanan, garis pintu kok kelihatan agak bengkok.”",
          "choices": [
            {
              "id": "b",
              "text": "Mengatakan “Itu biasa, Pak, karena faktor usia” lalu langsung memeriksa.",
              "feedback": "Kurang tepat. Keluhan garis yang tampak bengkok tidak boleh dianggap biasa sebelum diperiksa. Anamnesis yang lengkap juga dinilai (item 2).",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan identitas dan keluhan, tetapi tidak menanyakan pemakaian kacamata, riwayat penyakit, dan pengobatan.",
              "feedback": "Kurang lengkap. Riwayat penyakit dahulu, keluarga, pengobatan, dan kacamata termasuk item 2 dan berpengaruh pada cara pemeriksaan visus.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Memberi salam, mengonfirmasi identitas, lalu menggali keluhan: sejak kapan, mata kanan saja atau keduanya, ada bagian yang tampak gelap/hilang atau tidak, riwayat kacamata, kencing manis, darah tinggi, penyakit mata dalam keluarga, dan obat yang dipakai; lalu membuat resume.",
              "feedback": "Tepat. Item 1–2 terpenuhi. Pertanyaan tentang satu/dua mata, area gelap, dan riwayat penyakit membantu mengarahkan pemeriksaan tanpa langsung menyimpulkan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            }
          ]
        },
        {
          "id": "s2",
          "title": "Informed consent dan cuci tangan",
          "narration": "Keluhan sekitar satu bulan, hanya pada mata kanan. Pasien memakai kacamata jauh dan kacamata baca. Ada riwayat darah tinggi yang rutin kontrol.",
          "patient": "“Matanya mau diapakan, Dok? Tidak sakit, kan?”",
          "choices": [
            {
              "id": "b",
              "text": "“Tidak sakit kok, Pak” lalu langsung mengarahkan pasien ke kursi pemeriksaan.",
              "feedback": "Kurang tepat. Menenangkan pasien baik, tetapi tujuan dan langkah pemeriksaan perlu dijelaskan dan izin perlu diminta. Cuci tangan juga terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menjelaskan bahwa pemeriksaan tidak sakit: membaca huruf di papan untuk menilai penglihatan jauh dan melihat kartu bergaris untuk menilai bagian tengah penglihatan, tiap mata bergantian; meminta izin, lalu mencuci tangan.",
              "feedback": "Tepat. Penjelasan dengan bahasa awam menjawab kecemasan pasien, diikuti permintaan izin (item 3) dan cuci tangan (item 4).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Mencuci tangan lalu menjelaskan pemeriksaan dengan istilah “visus Snellen dan Amsler grid” tanpa penjelasan lebih lanjut.",
              "feedback": "Kurang tepat. Istilah medis tanpa penjelasan tidak membantu pasien memahami apa yang akan dilakukan, dan izin belum diminta.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menyiapkan pemeriksaan visus",
          "narration": "Pasien duduk pada jarak 6 meter dari Snellen chart, masih memakai kacamata jauhnya.",
          "patient": "“Kacamatanya dipakai, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien melepas kacamata lebih dulu, lalu menutup mata kiri tanpa menekan, memandang santai tanpa memicingkan mata, dan membaca huruf dari baris paling atas ke bawah dengan mata kanan.",
              "feedback": "Tepat. Item 5 meminta kacamata dilepas lebih dulu; visus dengan kacamata dinilai sesudahnya (item 8). Item 6–7 juga terpenuhi.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "komunikasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Membiarkan kacamata tetap dipakai dan hanya menilai visus dengan kacamata.",
              "feedback": "Kurang tepat. Checklist meminta pembacaan tanpa kacamata dan dengan kacamata (bila ada), dimulai dengan kacamata dilepas.",
              "scores": {
                "urutan": 0,
                "teknik": 1,
                "komunikasi": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Meminta pasien melepas kacamata dan membaca dengan kedua mata terbuka.",
              "feedback": "Kurang tepat. Visus diperiksa satu mata bergantian, dimulai mata kanan dengan mata kiri ditutup tanpa ditekan.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Visus mata kanan tanpa kacamata",
          "narration": "Tanpa kacamata, mata kanan pasien membaca dengan benar sampai baris bertanda 12; baris di bawahnya tidak terbaca. Pasien mulai menyipitkan mata.",
          "patient": "“Yang bawah-bawah buram, Dok. Kalau saya sipitkan sedikit kelihatan.”",
          "choices": [
            {
              "id": "b",
              "text": "Membiarkan pasien menyipitkan mata sampai bisa membaca baris bertanda 6, lalu mencatat 6/6.",
              "feedback": "Kurang tepat. Hasil 6/6 dengan mata disipitkan tidak menggambarkan visus sebenarnya. Checklist item 7 meminta pasien tidak memicingkan mata.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0,
                "urutan": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Karena tidak semua baris terbaca, langsung beralih ke pemeriksaan hitung jari.",
              "feedback": "Kurang tepat. Hitung jari hanya dipakai bila huruf terbesar tidak terbaca. Pasien membaca sampai baris 12, jadi visusnya 6/12 dari Snellen chart (item 9: sesuai temuan).",
              "scores": {
                "teknik": 0,
                "interpretasi": 0,
                "urutan": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Meminta pasien tetap membuka mata dengan santai, mencatat visus mata kanan tanpa kacamata 6/12, lalu mengulangi pembacaan dengan kacamata terpasang.",
              "feedback": "Tepat. Memicingkan mata meniru efek pinhole dan membuat visus tampak lebih baik. Hasil 6/12 dicatat, lalu visus dengan kacamata dinilai sesuai item 8.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2,
                "urutan": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Dengan kacamata dan mata kiri",
          "narration": "Dengan kacamata, mata kanan membaca sampai baris bertanda 6. Mata kiri diperiksa dengan cara yang sama: tanpa kacamata 6/12, dengan kacamata 6/6.",
          "patient": "“Pakai kacamata jadi jelas, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat: mata kanan 6/12 tanpa kacamata, 6/6 dengan kacamata; mata kiri 6/12 tanpa kacamata, 6/6 dengan kacamata. Menyimpulkan kacamata jauhnya masih mengoreksi dengan baik, lalu melanjutkan ke Amsler grid.",
              "feedback": "Tepat. Visus yang kembali 6/6 dengan kacamata sesuai kelainan refraksi yang terkoreksi. Namun keluhan garis bengkok belum terjelaskan oleh visus, sehingga Amsler grid tetap penting.",
              "scores": {
                "interpretasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan keluhan garis bengkok pasti karena kacamata, sehingga Amsler grid tidak perlu dilakukan.",
              "feedback": "Kurang tepat. Dengan kacamata visus sudah 6/6, jadi keluhan garis bengkok belum terjelaskan. Amsler grid adalah bagian checklist dan justru relevan untuk keluhan ini.",
              "scores": {
                "interpretasi": 0,
                "urutan": 0,
                "teknik": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mencatat hanya “visus 6/6” tanpa menyebut mata dan kondisi kacamata.",
              "feedback": "Kurang tepat. Hasil visus harus dicatat per mata, tanpa dan dengan kacamata. Catatan yang tidak lengkap menyulitkan pemantauan berikutnya.",
              "scores": {
                "interpretasi": 1,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menyiapkan Amsler grid",
          "narration": "Anda mengambil kartu Amsler grid. Pasien masih memakai kacamata jauhnya dan mengatakan biasanya membaca dengan kacamata baca.",
          "patient": "“Kalau baca dekat saya biasa pakai kacamata yang satunya, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Meminta pasien melepas semua kacamata dan memegang kartu sedekat mungkin agar lebih jelas.",
              "feedback": "Kurang tepat. Jarak yang diminta checklist 30–40 cm. Tanpa koreksi dekat, garis bisa tampak buram karena kesulitan melihat dekat, bukan karena kelainan di bagian tengah retina.",
              "scores": {
                "teknik": 0,
                "urutan": 1,
                "komunikasi": 1
              },
              "next": "s7"
            },
            {
              "id": "a",
              "text": "Meminta pasien memakai kacamata bacanya, menutup mata kiri tanpa menekan, memegang kartu pada jarak 30–40 cm dengan penerangan cukup, dan terus menatap titik hitam di tengah.",
              "feedback": "Tepat. Amsler grid dilihat pada jarak baca, jadi koreksi dekat dipakai agar garis terlihat tajam. Item 11–12 terpenuhi: mata kanan dulu, mata kiri ditutup tanpa ditekan, fokus pada titik tengah.",
              "scores": {
                "teknik": 2,
                "urutan": 2,
                "komunikasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "c",
              "text": "Memegang kartu pada 30–40 cm dan meminta pasien melihat kartu dengan kedua mata terbuka.",
              "feedback": "Kurang tepat. Amsler grid diperiksa satu mata bergantian. Dengan kedua mata terbuka, mata kiri yang normal dapat menutupi kelainan di mata kanan.",
              "scores": {
                "teknik": 0,
                "urutan": 1,
                "komunikasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Temuan Amsler grid",
          "narration": "Sambil menatap titik tengah dengan mata kanan, pasien mengatakan beberapa garis di dekat bagian tengah tampak bergelombang dan ada bercak agak keabuan sedikit di atas titik tengah. Dengan mata kiri, semua garis lurus dan lengkap.",
          "patient": "“Yang kanan ini garisnya meliuk-liuk, Dok, ada yang agak abu-abu. Yang kiri lurus.”",
          "choices": [
            {
              "id": "b",
              "text": "Menganggap temuan ini wajar karena visus dengan kacamata sudah 6/6.",
              "feedback": "Kurang tepat. Amsler grid bisa abnormal walaupun visus masih baik. Garis bergelombang dan bercak gelap pada satu mata adalah temuan abnormal yang perlu ditindaklanjuti.",
              "scores": {
                "interpretasi": 0,
                "teknik": 1,
                "urutan": 1
              },
              "next": "s8"
            },
            {
              "id": "a",
              "text": "Meminta pasien menunjukkan lokasi garis bergelombang dan bercak keabuan pada kartu, mencatatnya untuk mata kanan, dan mencatat Amsler grid mata kiri normal. Menyimpulkan ada gangguan penglihatan sentral mata kanan yang sesuai dengan kelainan di daerah makula dan perlu pemeriksaan lanjutan.",
              "feedback": "Tepat. Dua pertanyaan checklist (garis berkelok, area gelap/hilang) terjawab dan kedua mata dibandingkan (item 13–14). Temuan dikenali sebagai pola, bukan diagnosis pasti.",
              "scores": {
                "interpretasi": 2,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "c",
              "text": "Langsung menyimpulkan pasien menderita degenerasi makula stadium lanjut tanpa mencatat lokasi temuan.",
              "feedback": "Kurang tepat. Pemeriksaan ini hanya menunjukkan pola gangguan penglihatan sentral; diagnosis memerlukan pemeriksaan lanjutan oleh dokter mata. Lokasi temuan juga perlu dicatat.",
              "scores": {
                "interpretasi": 1,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pemeriksaan selesai. Pasien tampak cemas menunggu penjelasan.",
          "patient": "“Bagaimana, Dok? Mata kanan saya kenapa? Apa saya bisa buta?”",
          "choices": [
            {
              "id": "b",
              "text": "“Bapak kena degenerasi makula, nanti lama-lama bisa buta.”",
              "feedback": "Kurang tepat. Diagnosis pasti belum bisa ditegakkan dari pemeriksaan ini, dan cara penyampaian menakut-nakuti pasien. Jelaskan temuan dan sarankan pemeriksaan lanjutan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0,
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tidak apa-apa, Pak, kacamatanya masih cocok. Kalau masih bengkok nanti saja periksa lagi.”",
              "feedback": "Kurang tepat. Temuan abnormal pada Amsler grid tidak boleh diabaikan. Pasien perlu diberi tahu dan disarankan pemeriksaan lanjutan ke dokter spesialis mata.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0,
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“Penglihatan jauh kedua mata Bapak dengan kacamata masih baik. Tetapi pada kartu bergaris, mata kanan melihat garis bergelombang dan ada bercak keabuan. Ini menandakan bagian tengah lapisan saraf mata kanan perlu diperiksa lebih teliti. Saya sarankan Bapak segera periksa ke dokter spesialis mata agar penyebabnya diketahui.” Lalu menjawab pertanyaan pasien dan mencuci tangan.",
              "feedback": "Tepat. Edukasi sederhana (item 15) disampaikan jujur dengan bahasa awam, tanpa diagnosis pasti dan tanpa menakut-nakuti. Menyarankan pemeriksaan ke dokter spesialis mata menunjukkan mengetahui keterbatasan (item 16). Cuci tangan sesudah pemeriksaan (item 4).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            }
          ]
        }
      ]
    }
  ],
  "rubrics": [
    {
      "id": "osce-fase-1-visus-amsler",
      "title": "OSCE FASE 1 Station 4 - Pemeriksaan Mata (Visus dan Amsler Grid)",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi permasalahan (kebutuhan pasien, riwayat penyakit sekarang, dahulu, keluarga, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "INFORMED CONSENT: Menjelaskan maksud dan tujuan pemeriksaan yang akan dilakukan, tindakan/pemeriksaan yang akan dilakukan, dan meminta ijin untuk melakukannya",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i4",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Minta pasien agar duduk menghadap Snellen chart dengan jarak 6 meter. Jika pasien memakai kacamata, minta agar ia melepaskannya.",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i6",
          "name": "Minta pasien agar menutup sebelah mata satu persatu yang tidak diperiksa tanpa menekannya, pemeriksaan dimulai pada mata kanan",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i7",
          "name": "Minta pasien agar memandang ke depan dengan santai, tanpa memicingkan mata.",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i8",
          "name": "Minta pasien untuk mengidentifikasi semua huruf yang tercetak pada Snellen chart, dimulai dari deretan paling atas kemudian menurun, satu persatu tanpa kaca mata dan dengan kaca mata (bila ada)",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i9",
          "name": "Gunakan Snellen chart, menghitung jari, lambaian tangan, atau daya tangkap terhadap cahaya dengan cara yang benar sesuai temuan",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i10",
          "name": "Lakukan prosedur yang sama pada mata kiri",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i11",
          "name": "Minta pasien untuk menutup sebelah mata yang tidak diperiksa tanpa menekannya, dimulai pada mata kanan",
          "competency": "PEMERIKSAAN AMSLER GRID"
        },
        {
          "id": "i12",
          "name": "Minta pasien untuk melihat amsler grid (Fokus pada titik hitam di central) pada jarak 30-40cm",
          "competency": "PEMERIKSAAN AMSLER GRID"
        },
        {
          "id": "i13",
          "name": "Minta pasien untuk mendeskripsikan apa yang dilihat dari amsler grid",
          "competency": "PEMERIKSAAN AMSLER GRID",
          "points": [
            "Apakah garis yang ada tampak lurus / berkelok?",
            "Apakah ada yang tertutup area kehitaman / hilang (putih tanpa garis)?"
          ]
        },
        {
          "id": "i14",
          "name": "Lakukan prosedur yang sama pada mata kiri",
          "competency": "PEMERIKSAAN AMSLER GRID"
        },
        {
          "id": "i15",
          "name": "Menyampaikan edukasi sederhana (hasil pemeriksaan visus dan Amsler Grid) kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i16",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan:",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan hati-hati & teliti sehingga tidak membahayakan pasien & diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 4 (Visus dan Amsler Grid) untuk peserta.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      }
    }
  ],
  "references": [
    {
      "title": "Checklist OSCE Fase I – Pemeriksaan Mata (Visus dan Amsler Grid) (2024)",
      "url": "https://drive.google.com/file/d/1p2UpsvquYtp-17topoDLz1YJdW5NM7wM/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 4 – IPM 4 – Pemeriksaan Mata (Visus dan Amsler Grid) (2021)",
      "url": "https://drive.google.com/file/d/1qrT25LKdDmyuXKZG6ltyfDglnu8r3jXy/view"
    },
    {
      "title": "Checklist Pemeriksaan Mata – Amsler Grid (2022)",
      "url": "https://drive.google.com/file/d/1rUnMntRjhv6JhEOqsBLAtRGx6kXorKw7/view"
    },
    {
      "title": "Panduan FGD Penyamaan Persepsi Stase IPM – bagian prosedur pemeriksaan fisik mata (catatan belajar)",
      "url": "https://docs.google.com/document/d/1Cx-RCpUI4VYvpFxDuBfxJlwaFE0t4kWOy1JWD94WXGM/edit"
    }
  ]
};

export default content;

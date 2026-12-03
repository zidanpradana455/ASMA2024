// Konten skill bls. Pretest, materi, dan simulasi dari content-src/konten/bls.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Anda melihat seorang laki-laki dewasa tiba-tiba roboh di pinggir jalan parkir. Tindakan pertama yang paling tepat adalah …",
      "options": [
        "Langsung melakukan kompresi dada",
        "Memastikan lingkungan aman bagi korban dan penolong",
        "Meraba arteri karotis selama 30 detik",
        "Memberikan 2 kali bantuan napas"
      ],
      "answer": 1,
      "explanation": "Sesuai checklist, penolong memastikan lingkungan aman (lalu lintas, listrik, api, lantai licin) sebelum mendekati korban. Penolong yang ikut celaka tidak bisa menolong siapa pun."
    },
    {
      "id": "q2",
      "question": "Cara memeriksa respons korban yang sesuai checklist adalah …",
      "options": [
        "Menggoyang-goyangkan kepala korban dengan kuat",
        "Menekan kuku korban sampai ia mengerang",
        "Menyiramkan air ke wajah korban",
        "Menepuk bahu korban dengan lembut sambil memanggil dengan suara keras"
      ],
      "answer": 3,
      "explanation": "Checklist meminta menepuk bahu dengan lembut sambil memanggil dengan suara keras. Mengguncang kepala atau leher dapat mencederai korban yang mungkin jatuh dengan cedera leher."
    },
    {
      "id": "q3",
      "question": "Penilaian napas dan nadi pada korban dewasa yang tidak berespons dilakukan dengan cara …",
      "options": [
        "Melihat napas (apnea atau gasping) sambil secara bersamaan meraba arteri karotis, tidak lebih dari 10 detik",
        "Meraba arteri radialis selama satu menit penuh, lalu menilai napas",
        "Mendengarkan bunyi jantung dengan stetoskop sebelum memutuskan RJP",
        "Menilai napas saja selama 30 detik karena nadi tidak perlu diperiksa"
      ],
      "answer": 0,
      "explanation": "Checklist menilai apnea atau napas gasping sambil simultan meraba arteri karotis kurang dari 10 detik. Pemeriksaan yang lebih lama hanya menunda kompresi dada."
    },
    {
      "id": "q4",
      "question": "Korban tidak berespons, nadi karotis tidak teraba, dan hanya terlihat tarikan napas megap-megap yang jarang dan tidak teratur. Sikap yang benar adalah …",
      "options": [
        "Menganggap korban masih bernapas dan menempatkannya ke posisi pulih",
        "Menunggu satu menit untuk melihat apakah napasnya membaik",
        "Menganggapnya sebagai napas gasping (tidak normal) dan segera memulai kompresi dada",
        "Memberi minum agar jalan napas lembap"
      ],
      "answer": 2,
      "explanation": "Napas gasping/agonal bukan napas normal dan sering terjadi pada menit-menit awal henti jantung. Korban tidak berespons tanpa nadi dengan napas gasping ditangani sebagai henti jantung: mulai RJP."
    },
    {
      "id": "q5",
      "question": "Kecepatan dan kedalaman kompresi dada pada korban dewasa menurut checklist adalah …",
      "options": [
        "60–80 kali per menit, kedalaman 2–3 cm",
        "100–120 kali per menit, kedalaman 5–6 cm",
        "140–160 kali per menit, kedalaman 3–4 cm",
        "100–120 kali per menit, kedalaman 8–10 cm"
      ],
      "answer": 1,
      "explanation": "Kompresi berkualitas: 100–120 kali per menit, kedalaman 5–6 cm, recoil sempurna, dan interupsi minimal. Terlalu dangkal tidak menghasilkan aliran darah yang cukup; terlalu dalam meningkatkan risiko cedera."
    },
    {
      "id": "q6",
      "question": "Posisi tangan dan lengan saat kompresi dada yang benar adalah …",
      "options": [
        "Kedua tangan saling mengunci (interlocking), pangkal telapak di setengah bawah sternum, lengan lurus tegak lurus terhadap tubuh korban",
        "Satu tangan di atas prosesus xifoideus, siku ditekuk",
        "Kedua tangan di dada kiri di atas apeks jantung",
        "Kedua tangan di perut bagian atas, mendorong ke arah kepala"
      ],
      "answer": 0,
      "explanation": "Checklist meminta tangan interlocking di setengah bawah sternum dan lengan tegak lurus dengan tubuh korban, sehingga tekanan berasal dari berat badan, bukan otot lengan. Menekan prosesus xifoideus atau perut berisiko mencederai organ di bawahnya."
    },
    {
      "id": "q7",
      "question": "Pada RJP oleh penolong di station ini, perbandingan kompresi dan bantuan napas serta jumlah siklus sebelum evaluasi adalah …",
      "options": [
        "15:2 selama 10 siklus",
        "5:1 selama 5 siklus",
        "30:1 selama 3 siklus",
        "30:2 selama 5 siklus"
      ],
      "answer": 3,
      "explanation": "Checklist meminta 5 siklus kompresi dan bantuan napas dengan rasio 30:2, kemudian memeriksa kembali respons, napas, dan nadi karotis. Lima siklus kira-kira setara dengan 2 menit."
    },
    {
      "id": "q8",
      "question": "Bantuan napas dianggap adekuat bila …",
      "options": [
        "Udara ditiupkan sekuat-kuatnya sampai perut korban mengembang",
        "Penolong mendengar udara keluar dari hidung korban yang tidak ditutup",
        "Setelah head-tilt chin-lift, dinding dada korban terlihat mengembang pada setiap tiupan",
        "Tiupan diberikan terus-menerus selama 10 detik"
      ],
      "answer": 2,
      "explanation": "Checklist menilai volume adekuat dari pengembangan dinding dada. Jalan napas dibuka dengan head-tilt chin-lift dan hidung ditutup pada mouth-to-mouth; tiupan berlebihan justru memasukkan udara ke lambung."
    },
    {
      "id": "q9",
      "question": "AED menyatakan “shock dianjurkan” dan Anda sudah menekan tombol shock. Langkah berikutnya adalah …",
      "options": [
        "Meraba nadi karotis selama 1 menit sebelum melakukan apa pun",
        "Segera melanjutkan kompresi dada",
        "Melepas pads AED dan memasangnya kembali",
        "Menunggu AED menganalisis ulang tanpa melakukan apa pun"
      ],
      "answer": 1,
      "explanation": "Checklist meminta segera melanjutkan kompresi dada setelah shock (atau bila irama tidak perlu di-shock). AED akan meminta analisis ulang sekitar 2 menit kemudian; jeda tanpa kompresi menurunkan peluang hidup."
    },
    {
      "id": "q10",
      "question": "Setelah 5 siklus RJP, korban bernapas spontan dan nadi karotis teraba, tetapi belum sadar penuh. Tindakan yang tepat adalah …",
      "options": [
        "Menempatkan korban ke posisi pulih, memastikan tim ahli dalam perjalanan, dan memeriksa ulang korban secara periodik setiap 2 menit",
        "Melanjutkan kompresi dada sampai tim ahli datang",
        "Meninggalkan korban karena sudah selamat",
        "Mendudukkan korban dan memberinya minum"
      ],
      "answer": 0,
      "explanation": "Sesuai item 13–15 checklist, korban yang bernapas spontan dan nadinya teraba ditempatkan ke posisi pulih, lalu penolong memastikan tim ahli dalam perjalanan dan memeriksa ulang setiap 2 menit karena henti jantung bisa berulang."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "tujuan-persiapan",
        "title": "Tujuan, persiapan, dan memastikan keamanan",
        "body": "Bantuan Hidup Dasar (BHD/BLS) pada dewasa bertujuan mempertahankan aliran darah ke otak dan jantung dengan kompresi dada dan bantuan napas, serta menghubungkan korban secepat mungkin ke AED dan tim ahli. Pada henti jantung, setiap menit tanpa RJP menurunkan peluang hidup, sehingga station ini menilai kecepatan sekaligus ketepatan urutan.\n\nDi ujian, korban diperankan oleh manekin dewasa yang terbaring di lantai, dan penguji atau probandus berperan sebagai orang di sekitar korban. Bicarakan setiap langkah dengan suara jelas agar penguji bisa menilai apa yang Anda lakukan.\n\nChecklist dibuka dengan dua hal: memperkenalkan diri kepada orang di sekitar korban sambil menyatakan bahwa Anda mampu melakukan BHD, dan memastikan lingkungan aman bagi korban dan penolong. Amati bahaya seperti lalu lintas, kabel listrik, api, atau lantai licin. Bila tidak aman dan memungkinkan, singkirkan bahayanya atau pindahkan korban ke tempat aman yang datar dan keras.",
        "keyPoints": [
          "Perkenalkan diri ke orang sekitar dan nyatakan kemampuan melakukan BHD (item 1)",
          "Nilai keamanan lingkungan sebelum mendekati korban (item 2)",
          "Korban telentang di permukaan datar dan keras agar kompresi efektif",
          "Ucapkan setiap tindakan dengan jelas supaya penguji bisa menilai"
        ],
        "steps": [
          "Memperkenalkan diri kepada orang di sekitar korban",
          "Menyatakan kemampuan untuk melakukan Bantuan Hidup Dasar",
          "Mengamati lingkungan dan memastikan aman untuk korban dan penolong",
          "Memastikan korban berbaring telentang di permukaan datar dan keras"
        ],
        "redFlag": false
      },
      {
        "id": "respons-bantuan",
        "title": "Memeriksa respons dan memanggil bantuan",
        "body": "Respons diperiksa dengan menepuk kedua bahu korban dengan lembut sambil memanggil dengan suara keras, misalnya “Pak! Pak! Bangun, Pak!”. Jangan mengguncang kepala atau leher. Korban yang tidak membuka mata, tidak bersuara, dan tidak bergerak dinyatakan tidak berespons.\n\nBegitu korban tidak berespons, segera panggil bantuan orang di sekitar dengan suara keras (“Tolong! Ada orang tidak sadar!”). Bantuan yang dipanggil sejak awal akan siap diberi tugas setelah Anda menilai napas dan nadi.",
        "keyPoints": [
          "Tepuk bahu dengan lembut + panggil dengan suara keras (item 3)",
          "Tidak ada respons = lanjut ke langkah berikutnya tanpa menunda",
          "Panggil bantuan orang sekitar segera setelah korban tidak berespons (item 4)"
        ],
        "steps": [
          "Menepuk bahu korban dengan lembut sambil memanggil korban dengan suara keras",
          "Menyatakan korban tidak berespons",
          "Memanggil bantuan orang di sekitar dengan suara keras"
        ],
        "redFlag": false
      },
      {
        "id": "napas-nadi-119",
        "title": "Menilai napas dan nadi, lalu menelepon 119 dan meminta AED",
        "body": "Penolong tenaga kesehatan menilai napas dan nadi secara bersamaan dalam waktu kurang dari 10 detik. Lihat dada dan perut: apakah ada napas normal, tidak ada napas (apnea), atau hanya napas gasping? Pada saat yang sama, raba arteri karotis di sisi terdekat: letakkan dua atau tiga jari di tengah leher (jakun/trakea), lalu geser ke lekukan antara trakea dan otot sternokleidomastoideus.\n\nNapas gasping (agonal) adalah tarikan napas megap-megap yang jarang, tidak teratur, dan sering terjadi di menit-menit awal henti jantung. Napas gasping BUKAN napas normal. Korban yang tidak berespons, tidak teraba nadinya, dan apnea atau gasping ditangani sebagai henti jantung. Bila nadi teraba jelas tetapi korban tidak bernapas normal, keadaannya bukan henti jantung: berikan bantuan napas saja, 1 napas setiap 6 detik, dan periksa nadi ulang sekitar tiap 2 menit; mulai kompresi bila nadi menghilang. Skenario ujian station ini umumnya memakai korban tanpa nadi.\n\nSesuai checklist 2024, setelah penilaian ini minta orang tertentu di sekitar untuk menelepon 119 dan mengambil AED. Tunjuk orangnya dan beri instruksi spesifik, misalnya “Bapak yang berbaju biru, tolong telepon 119, katakan ada orang dewasa tidak sadar dan tidak bernapas di lobi, lalu ambilkan AED.” Nomor 119 adalah layanan gawat darurat medis nasional; checklist 2021 masih menulis 118 (nomor ambulans lama), jadi pakailah 119.\n\nUrutan ini perlu dipahami. Checklist 2021 dan algoritma AHA untuk tenaga kesehatan meminta orang menelepon dan mengambil AED segera setelah korban dinyatakan tidak berespons, sebelum napas dan nadi dinilai. Algoritma ERC menelepon setelah dipastikan korban tidak berespons dan tidak bernapas normal, sama seperti urutan checklist 2024. Keduanya bertujuan sama, yaitu mengaktifkan sistem gawat darurat sedini mungkin. Di ujian, ikuti urutan checklist 2024: orang sekitar sudah dipanggil di item 4 dan penilaian napas–nadi selesai kurang dari 10 detik, sehingga aktivasi tidak tertunda.",
        "keyPoints": [
          "Napas dan nadi karotis dinilai simultan, kurang dari 10 detik (item 5)",
          "Gasping = tidak bernapas normal → mulai RJP",
          "Bila ragu nadi teraba atau tidak, jangan menunda: mulai kompresi",
          "Nadi teraba tetapi tidak bernapas normal → bantuan napas 1 kali tiap 6 detik, tanpa kompresi",
          "Tunjuk orang tertentu untuk menelepon 119 (bukan 118) dan mengambil AED (item 6)"
        ],
        "steps": [
          "Menilai ada tidaknya napas (apnea atau napas gasping) dengan melihat dada dan perut",
          "Secara simultan meraba arteri karotis pada sisi terdekat",
          "Menyelesaikan penilaian napas dan nadi dalam waktu kurang dari 10 detik",
          "Menunjuk orang tertentu di sekitar untuk menelepon 119",
          "Meminta orang di sekitar mengambil AED"
        ],
        "redFlag": false
      },
      {
        "id": "kompresi-dada",
        "title": "Kompresi dada berkualitas",
        "body": "Berlutut di samping dada korban. Letakkan pangkal telapak tangan pertama di setengah bawah sternum (tengah dada), letakkan tangan kedua di atasnya, lalu kaitkan jari-jari (interlocking) sehingga jari tidak menekan iga. Luruskan siku dan posisikan bahu tepat di atas tangan, sehingga lengan tegak lurus dengan tubuh korban dan tekanan berasal dari berat badan.\n\nTekan dengan kecepatan 100–120 kali per menit dan kedalaman 5–6 cm. Setelah setiap tekanan, biarkan dada mengembang kembali sepenuhnya (recoil sempurna) tanpa bersandar pada dada korban, karena pengisian jantung terjadi saat recoil. Hitung keras-keras agar ritme terjaga.\n\nInterupsi kompresi harus minimal: jeda hanya untuk bantuan napas, analisis AED, atau evaluasi, masing-masing sesingkat mungkin (idealnya kurang dari 10 detik). Bila ada penolong kedua, bergantian sebagai pengompresi sekitar setiap 2 menit agar kualitas tidak turun karena lelah.",
        "keyPoints": [
          "Kecepatan 100–120/menit, kedalaman 5–6 cm (item 7)",
          "Recoil sempurna: jangan bertumpu pada dada di antara tekanan",
          "Tangan interlocking di setengah bawah sternum; lengan lurus, tegak lurus terhadap tubuh korban",
          "Interupsi minimal; ganti pengompresi sekitar tiap 2 menit bila ada penolong lain"
        ],
        "steps": [
          "Berlutut di samping dada korban",
          "Meletakkan pangkal telapak tangan di setengah bawah sternum dengan kedua tangan interlocking",
          "Meluruskan lengan tegak lurus dengan tubuh korban dengan bahu di atas tangan",
          "Menekan dengan kecepatan 100–120 kali per menit sedalam 5–6 cm",
          "Membiarkan dada recoil sempurna setelah setiap tekanan",
          "Meminimalkan interupsi kompresi"
        ],
        "redFlag": false
      },
      {
        "id": "bantuan-napas",
        "title": "Membuka jalan napas, bantuan napas, siklus 30:2, dan evaluasi pertama",
        "body": "Setelah 30 kompresi, buka jalan napas. Periksa mulut: bila tampak benda asing, keluarkan yang terlihat saja (hindari menyapu buta dengan jari). Lakukan head-tilt chin-lift: satu tangan di dahi menengadahkan kepala, ujung jari tangan lain mengangkat dagu pada bagian tulangnya, bukan menekan jaringan lunak di bawah dagu.\n\nBerikan 2 kali bantuan napas. Pada mouth-to-mouth, tutup hidung korban dan rapatkan mulut penolong ke mulut korban; pada mouth-to-mask, rapatkan masker resusitasi ke wajah korban. Tiup kira-kira selama 1 detik per napas dengan volume yang cukup sampai dinding dada terlihat mengembang, lalu biarkan dada turun. Jangan meniup berlebihan.\n\nLakukan 5 siklus 30:2 (sekitar 2 menit). Setelah itu periksa kembali respons, napas, dan nadi karotis dalam kurang dari 10 detik (item 10). Bila nadi tidak teraba dan napas belum normal, lanjutkan BHD sampai tim ahli datang (item 11).\n\nCatatan setting pandemi: checklist 2021 dan 2022 menyatakan bahwa selama pandemi bantuan napas dilakukan dengan simulasi, peserta tetap memakai masker, dan pengembangan dada tidak dinilai. Checklist 2024 kembali menilai pengembangan dada. Bila penguji menyebut setting pandemi, ikuti instruksi penguji.",
        "keyPoints": [
          "Periksa benda asing di mulut, lalu head-tilt chin-lift (item 8)",
          "2 kali bantuan napas, adekuat bila dinding dada terlihat mengembang",
          "Rasio 30:2, 5 siklus ≈ 2 menit, sebelum evaluasi (item 9)",
          "Evaluasi pertama: respons, napas, nadi karotis < 10 detik (item 10); belum ada nadi → lanjutkan BHD sampai tim ahli datang (item 11)",
          "Setting pandemi (checklist 2021–2022): napas disimulasikan, penolong bermasker, pengembangan dada tidak dinilai"
        ],
        "steps": [
          "Memeriksa adanya benda asing dalam mulut korban",
          "Membuka jalan napas dengan head-tilt dan chin-lift",
          "Memberikan 2 kali bantuan napas mouth to mouth atau mouth to mask",
          "Memastikan volume adekuat dengan melihat pengembangan dinding dada",
          "Melakukan 5 siklus kompresi dada dan bantuan napas dengan rasio 30:2",
          "Setelah 5 siklus, memeriksa respons korban, napas, dan pulsasi arteri karotis",
          "Melanjutkan Bantuan Hidup Dasar sampai tim ahli datang bila nadi tidak teraba dan napas belum normal"
        ],
        "redFlag": false
      },
      {
        "id": "aed",
        "title": "Menggunakan AED",
        "body": "Item AED di checklist diberi catatan “disesuaikan dengan kasus”: penguji menentukan kapan AED datang dan apakah AED menganjurkan shock. Prinsipnya, AED dipakai segera setelah tersedia. Bila ada penolong lain, kompresi tetap berjalan selama AED dinyalakan dan pads dipasang.\n\nNyalakan AED dan ikuti perintah suaranya. Buka dada korban dan pastikan kering. Tempelkan pads dewasa sesuai gambar pada pads: satu di dada kanan bagian atas (tepat di bawah klavikula, di kanan sternum) dan satu di dada kiri bagian bawah di sisi samping (pada linea midaksilaris, beberapa sentimeter di bawah ketiak, kira-kira setinggi apeks jantung), sehingga arus listrik melewati jantung. Saat AED menganalisis irama, pastikan tidak ada yang menyentuh korban.\n\nBila shock dianjurkan, umumkan dengan keras agar semua menjauh, pastikan dengan melihat bahwa tidak ada yang menyentuh korban, lalu tekan tombol shock. Segera lanjutkan RJP dimulai dari kompresi dada, baik setelah shock maupun bila AED menyatakan shock tidak dianjurkan. Jangan meraba nadi dulu; AED akan meminta analisis ulang sekitar 2 menit kemudian.",
        "keyPoints": [
          "Urutan checklist: nyalakan → pasang pads → analisis tanpa ada yang menyentuh → shock bila dianjurkan → segera kompresi (item 12)",
          "Pads: dada kanan atas dan dada kiri bawah-samping",
          "Saat analisis dan shock: semua menjauh dari korban",
          "Setelah shock ATAU bila shock tidak dianjurkan: langsung kompresi dada"
        ],
        "steps": [
          "Menyalakan AED",
          "Menempelkan pads AED pada dada kanan bagian atas dan dada kiri bagian bawah",
          "Melakukan analisis irama dengan memastikan tidak ada yang menyentuh pasien",
          "Menekan tombol shock jika dianjurkan setelah memastikan semua menjauh",
          "Segera melanjutkan kompresi dada setelah shock atau bila shock tidak dianjurkan"
        ],
        "redFlag": false
      },
      {
        "id": "evaluasi-posisi-pulih",
        "title": "Evaluasi ulang, posisi pulih, dan serah terima ke tim ahli",
        "body": "Pemeriksaan respons, napas, dan nadi karotis (kurang dari 10 detik) diulang setiap 5 siklus 30:2 atau sekitar 2 menit, termasuk saat AED menganalisis ulang. Checklist mencantumkan pemeriksaan ini dua kali dengan kalimat yang hampir sama: item 10 adalah evaluasi pertama setelah 5 siklus, sedangkan item 13 adalah evaluasi berikutnya yang menilai juga apakah korban perlu ditempatkan ke posisi pulih. Bila nadi teraba tetapi napas belum normal, berikan bantuan napas saja (1 napas tiap 6 detik).\n\nBila korban bernapas spontan dan nadi karotis teraba, tempatkan korban ke posisi pulih: miring ke salah satu sisi dengan kepala sedikit tengadah agar jalan napas tetap terbuka dan cairan dari mulut bisa keluar. Pastikan bantuan tim ahli sudah dalam perjalanan (tanyakan kepada orang yang menelepon), lalu periksa kondisi korban secara periodik setiap 2 menit sampai tim ahli datang, karena henti jantung bisa berulang.\n\nSaat tim ahli datang, serahkan korban dengan laporan singkat: kapan korban roboh, kapan RJP dimulai, berapa siklus atau shock yang sudah diberikan, dan kondisi terakhir. Perilaku profesional dinilai sepanjang station: bertindak hati-hati agar tidak membahayakan korban dan diri sendiri, percaya diri, dan mengetahui keterbatasan sebagai penolong.",
        "keyPoints": [
          "Evaluasi diulang tiap 5 siklus (≈ 2 menit): respons, napas, nadi karotis (item 13)",
          "Bernapas spontan + nadi teraba → posisi pulih (item 13)",
          "Pastikan tim ahli dalam perjalanan, periksa ulang tiap 2 menit (item 14–15)",
          "Serah terima singkat; tahu batas kemampuan sebagai penolong (item 16)"
        ],
        "steps": [
          "Setelah lima siklus berikutnya, memeriksa ulang respons korban, napas, dan pulsasi arteri karotis",
          "Menempatkan korban ke posisi pulih bila bernapas spontan dan nadi karotis teraba",
          "Memastikan bantuan tim ahli sudah dalam perjalanan",
          "Memeriksa kondisi korban secara periodik setiap 2 menit sampai tim ahli datang",
          "Menyerahkan korban kepada tim ahli dengan laporan singkat"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Banyak peserta kehilangan nilai bukan karena tidak tahu, melainkan karena terburu-buru melewati langkah awal: langsung menekan dada tanpa menilai keamanan, tidak memperkenalkan diri, atau lupa meminta orang menelepon 119 dan mengambil AED.\n\nKesalahan teknik yang paling sering adalah kompresi terlalu dangkal atau terlalu lambat, siku ditekuk, tangan terlalu rendah (di atas prosesus xifoideus), dan tidak membiarkan dada recoil. Jeda yang panjang saat memberi napas atau menunggu AED juga dinilai sebagai interupsi.\n\nKesalahan penilaian: menganggap napas gasping sebagai napas normal, meraba nadi terlalu lama (lebih dari 10 detik), dan memeriksa nadi segera setelah shock alih-alih langsung melanjutkan kompresi.",
        "keyPoints": [
          "Melewatkan perkenalan diri dan cek keamanan lingkungan",
          "Napas gasping dianggap bernapas → RJP tertunda",
          "Cek napas/nadi lebih dari 10 detik",
          "Kompresi dangkal, terlalu lambat/cepat, siku ditekuk, recoil tidak sempurna",
          "Tidak menunjuk orang tertentu untuk menelepon 119 dan mengambil AED",
          "Ada yang menyentuh korban saat analisis/shock AED",
          "Meraba nadi setelah shock alih-alih langsung kompresi",
          "Lupa posisi pulih dan pemeriksaan ulang tiap 2 menit setelah korban bernapas"
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Manekin RJP dewasa",
      "AED latihan (AED trainer) dengan pads dewasa",
      "Masker resusitasi (pocket mask) atau pelindung wajah untuk bantuan napas",
      "Alas datar dan keras (lantai)",
      "Masker wajah untuk penolong (setting pandemi)"
    ]
  },
  "simulasi": [
    {
      "id": "henti-jantung-lobi",
      "title": "Korban roboh di lobi gedung",
      "intro": "Seorang laki-laki sekitar 50 tahun tiba-tiba roboh di lobi gedung perkuliahan. Beberapa orang berkerumun. Penguji meminta Anda melakukan Bantuan Hidup Dasar. Korban diperankan oleh manekin dewasa.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Tiba di lokasi",
          "narration": "Korban terbaring telentang di lantai lobi yang kering. Tidak ada kabel atau benda berbahaya di sekitarnya. Seorang pengunjung tampak panik.",
          "patient": "“Tolong, Mas! Bapak ini tiba-tiba jatuh!”",
          "choices": [
            {
              "id": "a",
              "text": "Memperkenalkan diri kepada orang sekitar, menyatakan bahwa Anda mampu melakukan Bantuan Hidup Dasar, sambil mengamati dan menyatakan lingkungan aman untuk korban dan penolong.",
              "feedback": "Tepat. Item 1 dan 2 checklist: perkenalan diri dengan menyatakan kemampuan BHD, lalu memastikan keamanan lingkungan sebelum menyentuh korban.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung berlutut dan mulai menekan dada korban.",
              "feedback": "Terlalu cepat. Kompresi belum boleh dimulai sebelum keamanan, respons, serta napas dan nadi dinilai. Perkenalan diri dan cek keamanan juga hilang dari penilaian.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memastikan lingkungan aman, tetapi tidak berbicara kepada orang di sekitar.",
              "feedback": "Belum lengkap. Keamanan sudah dinilai, tetapi memperkenalkan diri dan menyatakan kemampuan BHD adalah item komunikasi pertama.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Memeriksa respons dan memanggil bantuan",
          "narration": "Anda berlutut di samping korban.",
          "choices": [
            {
              "id": "a",
              "text": "Menepuk kedua bahu korban dengan lembut sambil memanggil keras, “Pak! Pak! Bangun, Pak!”, lalu karena tidak ada respons berseru, “Tolong! Ada orang tidak sadar!”",
              "feedback": "Tepat. Item 3 dan 4: menepuk bahu dengan lembut sambil memanggil keras, lalu segera memanggil bantuan orang sekitar.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengguncang kepala korban dengan kuat sambil memanggilnya.",
              "feedback": "Kurang tepat. Mengguncang kepala atau leher dapat memperberat cedera leher. Tepuk bahu dengan lembut sambil memanggil keras, lalu panggil bantuan.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Memanggil korban dengan suara pelan tanpa menyentuhnya, lalu menilai napas tanpa memanggil bantuan.",
              "feedback": "Belum lengkap. Rangsang suara dan sentuhan harus cukup kuat untuk menilai respons, dan bantuan orang sekitar perlu dipanggil segera setelah korban tidak berespons.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menilai napas dan nadi",
          "narration": "Korban tidak berespons. Dua orang mendekat untuk membantu.",
          "choices": [
            {
              "id": "a",
              "text": "Melihat dada dan perut sambil bersamaan meraba arteri karotis di sisi terdekat, sambil menghitung, selesai dalam kurang dari 10 detik.",
              "feedback": "Tepat. Item 5: napas (apnea/gasping) dan nadi karotis dinilai simultan dalam kurang dari 10 detik. Hasilnya: dada tidak bergerak dan nadi karotis tidak teraba.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menilai napas dengan look–listen–feel selama 10 detik, lalu meraba nadi radialis selama 10 detik berikutnya.",
              "feedback": "Kurang tepat. Penilaian berurutan memakan waktu 20 detik dan nadi radialis tidak andal pada syok/henti jantung. Nilai napas dan nadi karotis bersamaan, kurang dari 10 detik.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Meraba nadi karotis selama 30 detik agar yakin.",
              "feedback": "Terlalu lama. Pemeriksaan lebih dari 10 detik menunda kompresi. Bila ragu nadi teraba atau tidak, mulai RJP.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Menelepon 119 dan meminta AED",
          "narration": "Korban apnea dan nadi karotis tidak teraba. Dua orang berdiri di dekat Anda.",
          "patient": "“Apa yang bisa kami bantu, Mas?”",
          "choices": [
            {
              "id": "a",
              "text": "Menunjuk langsung, “Ibu yang berkerudung hijau, tolong telepon 119, sampaikan ada laki-laki dewasa tidak sadar dan tidak bernapas di lobi. Bapak yang berbaju biru, tolong ambilkan AED dan bawa ke sini.”",
              "feedback": "Tepat. Item 6: instruksi spesifik kepada orang tertentu untuk menelepon 119 dan mengambil AED, sehingga tidak ada yang saling menunggu.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Berkata kepada kerumunan, “Ada yang bisa panggil bantuan?” lalu langsung mulai RJP.",
              "feedback": "Kurang efektif. Permintaan umum sering tidak dikerjakan karena setiap orang mengira orang lain yang akan bertindak. Tunjuk orang tertentu, sebut nomor 119, dan minta AED.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meninggalkan korban sebentar untuk mencari AED sendiri.",
              "feedback": "Kurang tepat. Ada orang yang bisa diminta mengambil AED; penolong terlatih tetap di samping korban dan segera memulai kompresi.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Kompresi dada",
          "narration": "Bantuan sedang dihubungi. Anda memulai RJP.",
          "choices": [
            {
              "id": "a",
              "text": "Meletakkan pangkal telapak tangan di setengah bawah sternum dengan kedua tangan interlocking, lengan lurus tegak lurus tubuh korban, menekan 100–120 kali per menit sedalam 5–6 cm sambil menghitung keras dan membiarkan dada recoil sempurna.",
              "feedback": "Tepat. Semua komponen item 7 terpenuhi: posisi tangan, lengan tegak lurus, kecepatan, kedalaman, recoil sempurna, dan ritme terjaga.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Meletakkan tangan di atas prosesus xifoideus dan menekan dengan siku ditekuk sekitar 80 kali per menit.",
              "feedback": "Kurang tepat. Posisi terlalu rendah berisiko mencederai organ, siku ditekuk membuat kompresi dangkal dan cepat lelah, dan kecepatannya terlalu lambat. Tangan di setengah bawah sternum, lengan lurus, 100–120 kali per menit.",
              "scores": {
                "urutan": 2,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menekan dengan posisi tangan benar dan cepat, tetapi tetap bertumpu pada dada korban di antara tekanan.",
              "feedback": "Belum sempurna. Bertumpu pada dada mencegah recoil sempurna, padahal jantung terisi darah saat dada mengembang kembali. Angkat berat badan setelah setiap tekanan tanpa melepas tangan.",
              "scores": {
                "urutan": 2,
                "teknik": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Bantuan napas dan siklus 30:2",
          "narration": "Tiga puluh kompresi selesai. Di samping Anda tersedia masker resusitasi.",
          "choices": [
            {
              "id": "a",
              "text": "Memeriksa mulut dari benda asing, melakukan head-tilt chin-lift, memberikan 2 napas mouth to mask masing-masing sekitar 1 detik sambil melihat dada mengembang, lalu segera kembali kompresi dan melanjutkan sampai 5 siklus 30:2.",
              "feedback": "Tepat. Item 8 dan 9: jalan napas dibuka, napas adekuat dinilai dari pengembangan dada, dan jeda kompresi singkat.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Meniup sekuat-kuatnya tanpa menengadahkan kepala, karena dada tidak mengembang meniup lagi beberapa kali sebelum kembali kompresi.",
              "feedback": "Kurang tepat. Tanpa head-tilt chin-lift jalan napas tertutup lidah, tiupan kuat masuk ke lambung, dan pengulangan memperpanjang interupsi. Buka jalan napas dulu, berikan 2 napas efektif, lalu segera kompresi.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Memberikan 2 napas dengan head-tilt chin-lift, tetapi tidak memeriksa mulut dan menghentikan RJP setelah setiap siklus untuk meraba nadi.",
              "feedback": "Belum tepat. Pemeriksaan benda asing di mulut termasuk item 8, dan nadi baru dievaluasi setelah 5 siklus. Pemeriksaan nadi tiap siklus menambah interupsi.",
              "scores": {
                "urutan": 0,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Evaluasi setelah 5 siklus",
          "narration": "Lima siklus selesai. AED belum tiba. Anda memeriksa respons, napas, dan nadi karotis selama kurang dari 10 detik. Korban mulai bernapas spontan dengan teratur dan nadi karotis teraba, tetapi belum membuka mata.",
          "choices": [
            {
              "id": "a",
              "text": "Menghentikan kompresi dan menempatkan korban ke posisi pulih (miring dengan kepala sedikit tengadah) sambil terus mengamati napasnya.",
              "feedback": "Tepat. Evaluasi setelah 5 siklus (item 10) menunjukkan napas spontan dan nadi teraba, sehingga korban ditempatkan ke posisi pulih agar jalan napas tetap terbuka (item 13).",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Melanjutkan kompresi dada sampai tim ahli datang.",
              "feedback": "Kurang tepat. Korban sudah bernapas spontan dan nadinya teraba, sehingga kompresi tidak lagi diperlukan. Tempatkan korban ke posisi pulih dan pantau.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Mendudukkan korban dan memintanya minum air.",
              "feedback": "Tidak tepat. Korban belum sadar penuh sehingga berisiko tersedak dan jalan napas tidak terlindungi. Gunakan posisi pulih.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menunggu tim ahli",
          "narration": "Korban dalam posisi pulih dan bernapas. Orang yang menelepon kembali kepada Anda.",
          "patient": "“Saya sudah telepon 119, Mas. Katanya ambulans akan datang.”",
          "choices": [
            {
              "id": "a",
              "text": "Memastikan bahwa ambulans sudah dalam perjalanan, memeriksa respons, napas, dan nadi korban setiap 2 menit, lalu menyerahkan korban kepada tim ahli dengan laporan singkat waktu roboh, lama RJP, dan kondisi terakhir.",
              "feedback": "Tepat. Item 14–15 dan perilaku profesional: memastikan tim ahli dalam perjalanan, memantau tiap 2 menit karena henti jantung bisa berulang, dan serah terima yang jelas.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "Meninggalkan korban kepada orang di sekitar karena korban sudah bernapas.",
              "feedback": "Kurang tepat. Korban masih belum sadar dan bisa kembali henti jantung. Tetap bersama korban, periksa tiap 2 menit sampai tim ahli datang.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Tetap di samping korban, tetapi tidak memeriksa ulang dan tidak memastikan ambulans dalam perjalanan.",
              "feedback": "Belum lengkap. Item 14 dan 15 menuntut memastikan tim ahli dalam perjalanan dan memeriksa kondisi korban secara periodik setiap 2 menit.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 0
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "gasping-aed-shock",
      "title": "Napas gasping dan AED yang menganjurkan shock",
      "intro": "Seorang perempuan sekitar 55 tahun roboh di area parkir kampus. Mobil masih lalu-lalang di dekatnya. Seorang satpam menemani Anda dan AED tersedia di pos satpam terdekat. Penguji meminta Anda melakukan Bantuan Hidup Dasar dan menggunakan AED sesuai kasus.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Lingkungan belum aman",
          "narration": "Korban tergeletak di jalur kendaraan parkir. Sebuah mobil pelan-pelan mendekat.",
          "patient": "“Dok, ibu ini tiba-tiba ambruk!”",
          "choices": [
            {
              "id": "a",
              "text": "Memperkenalkan diri dan menyatakan mampu melakukan BHD, meminta satpam menghentikan kendaraan, lalu bersama-sama memindahkan korban ke trotoar yang datar dan keras.",
              "feedback": "Tepat. Lingkungan tidak aman sehingga bahaya diatasi lebih dulu (item 2), dan perkenalan diri tetap dilakukan (item 1). RJP di jalur kendaraan membahayakan korban dan penolong.",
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
              "text": "Langsung memeriksa korban di jalur kendaraan karena waktu sangat berharga.",
              "feedback": "Berbahaya. Penolong dan korban bisa tertabrak. Pastikan lingkungan aman lebih dulu; pemindahan singkat ke tempat aman sepadan dengan risikonya.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menunggu sampai area parkir benar-benar kosong sebelum mendekati korban.",
              "feedback": "Terlalu lama. Bahaya dapat diatasi dengan meminta bantuan menghentikan kendaraan, lalu memindahkan korban; menunggu tanpa batas menunda pertolongan.",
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
          "title": "Respons dan panggilan bantuan",
          "narration": "Korban kini terbaring telentang di trotoar.",
          "choices": [
            {
              "id": "a",
              "text": "Menepuk bahu korban dengan lembut sambil memanggil keras, “Bu! Bu! Bangun, Bu!”, lalu berseru meminta bantuan orang sekitar.",
              "feedback": "Tepat. Item 3 dan 4. Korban tidak membuka mata, tidak bersuara, dan tidak bergerak.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung meraba nadi karotis tanpa memeriksa respons.",
              "feedback": "Kurang tepat. Respons dinilai lebih dulu; korban yang berespons tidak memerlukan RJP. Tepuk bahu sambil memanggil keras, lalu panggil bantuan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Napas megap-megap",
          "narration": "Saat Anda menilai napas sambil meraba arteri karotis (kurang dari 10 detik), nadi tidak teraba. Korban sesekali menarik napas megap-megap yang tidak teratur, hanya sekali dalam beberapa detik.",
          "patient": "“Dok, ibunya masih bernapas, kan? Berarti aman?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan singkat bahwa itu napas gasping, bukan napas normal, menunjuk satpam untuk menelepon 119 dan mengambil AED dari pos, lalu segera memulai kompresi dada.",
              "feedback": "Tepat. Korban tidak berespons, nadi tidak teraba, dan napasnya gasping: ini henti jantung (item 5). Item 6 dikerjakan dengan instruksi spesifik, lalu RJP dimulai tanpa menunda.",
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
              "text": "Menyetujui bahwa korban masih bernapas dan menempatkannya ke posisi pulih sambil menunggu ambulans.",
              "feedback": "Keliru dan berbahaya. Napas gasping sering terjadi pada menit-menit awal henti jantung dan bukan napas normal. Tanpa nadi, korban perlu RJP dan AED segera.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Mengamati napas dan meraba nadi satu menit lagi untuk memastikan.",
              "feedback": "Kurang tepat. Penilaian maksimal 10 detik. Gasping tanpa nadi sudah cukup untuk memulai RJP; menunggu satu menit menurunkan peluang hidup.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "RJP sambil menunggu AED",
          "narration": "Anda melakukan RJP 30:2. Seorang mahasiswa lain yang terlatih BLS datang menawarkan bantuan.",
          "choices": [
            {
              "id": "a",
              "text": "Melanjutkan kompresi 100–120 kali per menit sedalam 5–6 cm dengan recoil sempurna, memberi 2 napas setiap 30 kompresi dengan jeda singkat, dan meminta penolong kedua bersiap menggantikan kompresi sekitar 2 menit kemudian.",
              "feedback": "Tepat. Kualitas kompresi dijaga (item 7–9) dan pergantian pengompresi sekitar tiap 2 menit mencegah kompresi melemah karena lelah.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Berhenti kompresi untuk menjelaskan kronologi kepada penolong kedua.",
              "feedback": "Kurang tepat. Interupsi harus minimal. Informasi singkat bisa disampaikan sambil tetap menekan dada.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Mempercepat kompresi sampai sekitar 150 kali per menit agar lebih efektif.",
              "feedback": "Kurang tepat. Kompresi terlalu cepat membuat recoil tidak sempurna dan kedalaman berkurang. Pertahankan 100–120 kali per menit.",
              "scores": {
                "urutan": 2,
                "teknik": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "AED tiba",
          "narration": "Satpam datang membawa AED di tengah siklus ketiga.",
          "patient": "“Dok, ini AED-nya!”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta penolong kedua melanjutkan kompresi, sementara Anda menyalakan AED, membuka dada korban, dan menempelkan pads di dada kanan atas (di bawah klavikula) dan dada kiri bawah di sisi samping.",
              "feedback": "Tepat. AED dipakai segera setelah tersedia (item 12, disesuaikan dengan kasus). Kompresi tetap berjalan selama persiapan sehingga interupsi minimal.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyelesaikan 5 siklus dulu, baru menyalakan AED.",
              "feedback": "Kurang tepat. AED digunakan segera setelah tersedia; menunda defibrilasi menurunkan peluang keberhasilan. Kompresi tetap bisa dilanjutkan oleh penolong lain saat pads dipasang.",
              "scores": {
                "urutan": 0,
                "teknik": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menempelkan kedua pads berdampingan di tengah sternum.",
              "feedback": "Kurang tepat. Pads harus mengapit jantung: dada kanan atas dan dada kiri bawah sisi samping, sesuai gambar pada pads.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Analisis irama: shock dianjurkan",
          "narration": "AED berbunyi: “Menganalisis irama jantung. Jangan sentuh pasien.” Beberapa detik kemudian: “Shock dianjurkan. Menjauh dari pasien.” Satpam masih memegang tangan korban.",
          "choices": [
            {
              "id": "a",
              "text": "Berseru, “Semua menjauh dari korban!”, memastikan dengan melihat bahwa tidak ada yang menyentuh korban termasuk satpam, lalu menekan tombol shock.",
              "feedback": "Tepat. Saat analisis dan shock tidak boleh ada yang menyentuh korban; penolong wajib memastikan secara visual sebelum menekan tombol shock.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung menekan tombol shock karena AED sudah menganjurkannya.",
              "feedback": "Berbahaya. Satpam masih memegang korban dan bisa ikut tersengat. Umumkan agar semua menjauh dan pastikan secara visual sebelum shock.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Meraba nadi karotis dulu sebelum memutuskan menekan tombol shock.",
              "feedback": "Kurang tepat. Keputusan shock diambil oleh analisis AED, bukan perabaan nadi. Pemeriksaan nadi di sini hanya menambah interupsi.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Setelah shock",
          "narration": "Shock telah diberikan. AED berbunyi: “Shock diberikan. Mulai RJP.”",
          "choices": [
            {
              "id": "a",
              "text": "Segera melanjutkan RJP dimulai dari kompresi dada, tanpa meraba nadi lebih dulu, sampai AED meminta analisis ulang sekitar 2 menit kemudian.",
              "feedback": "Tepat. Langkah terakhir item 12: segera lanjutkan kompresi setelah shock. Jantung jarang langsung memompa efektif sesaat setelah shock, sehingga kompresi tetap dibutuhkan.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Meraba nadi karotis dan menilai napas selama 10 detik sebelum memutuskan.",
              "feedback": "Kurang tepat. Setelah shock, kompresi dilanjutkan segera tanpa cek nadi; evaluasi dilakukan saat AED menganalisis ulang.",
              "scores": {
                "urutan": 0,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Melepas pads karena shock sudah diberikan.",
              "feedback": "Tidak tepat. Pads tetap terpasang agar AED dapat menganalisis ulang dan memberikan shock berikutnya bila diperlukan.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Evaluasi dan menunggu tim ahli",
          "narration": "Sekitar 2 menit kemudian AED kembali menganalisis. Saat Anda menilai respons, napas, dan nadi karotis (kurang dari 10 detik), korban masih tidak berespons, napas tidak normal, dan nadi tidak teraba. AED menyatakan shock tidak dianjurkan.",
          "choices": [
            {
              "id": "a",
              "text": "Segera melanjutkan RJP 30:2 bergantian dengan penolong kedua, mengikuti perintah AED, memastikan bahwa tim ahli sudah dalam perjalanan, lalu menyerahkan korban dengan laporan waktu roboh, lama RJP, dan jumlah shock saat tim tiba.",
              "feedback": "Tepat. Shock tidak dianjurkan tidak berarti korban pulih; kompresi segera dilanjutkan (item 12), BHD diteruskan sampai tim ahli datang (item 11 dan 14), dan serah terima disampaikan dengan jelas.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "Menghentikan RJP karena AED menyatakan shock tidak dianjurkan.",
              "feedback": "Keliru. Korban masih tanpa nadi dan tanpa napas normal; “shock tidak dianjurkan” berarti iramanya tidak dapat di-shock, bukan berarti jantung sudah berdenyut efektif. Lanjutkan kompresi segera.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Melanjutkan RJP sendirian tanpa bergantian dan tidak menanyakan apakah tim ahli sudah dalam perjalanan.",
              "feedback": "Belum lengkap. RJP sudah benar dilanjutkan, tetapi pengompresi yang lelah menurunkan kualitas, dan item 14 meminta memastikan tim ahli sudah dalam perjalanan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "interpretasi": 1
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
      "id": "osce-fase-1-bls",
      "title": "OSCE FASE 1 Bantuan Hidup Dasar",
      "items": [
        {
          "id": "i1",
          "name": "Memperkenalkan diri pada orang di sekitar korban dan menyatakan kemampuan untuk melakukan Bantuan Hidup Dasar.",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Memastikan lingkungan aman untuk korban dan penolong",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i3",
          "name": "Memeriksa respon korban = Tidak respon (Menepuk bahu korban dengan lembut sambil memanggil korban dengan suara keras)",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i4",
          "name": "Memanggil bantuan orang sekitar",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i5",
          "name": "Menilai apneu atau napas gasping sambil secara simultan melakukan palpasi arteri karotis kurang dari 10 detik.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i6",
          "name": "Meminta orang di sekitar untuk menelpon 119 dan mengambil AED.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i7",
          "name": "Kompresi dada",
          "competency": "KETERAMPILAN PROSEDURAL",
          "points": [
            "Kecepatan 100-120 kali per menit, kedalaman 5-6 cm, recoil sempurna, interupsi minimal, posisi kedua tangan interlocking dan diletakkan di setengah bawah sternum, lengan tegak lurus dengan tubuh korban."
          ]
        },
        {
          "id": "i8",
          "name": "Bantuan napas.",
          "competency": "KETERAMPILAN PROSEDURAL",
          "points": [
            "Membuka jalan napas: memeriksa adanya benda asing dalam mulut, head-tilt dan chin-lift. Memberikan 2 kali bantuan napas: mouth to mouth/ mouth to mask dengan volume adekuat dilihat dari pengembangan dinding dada."
          ]
        },
        {
          "id": "i9",
          "name": "Melakukan 5 siklus kompresi dada dan bantuan napas dengan rasio 30:2",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i10",
          "name": "Setelah lima siklus Kompresi dada-bantuan napas, memeriksa respon korban, napas, dan pulsasi arteri karotis.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i11",
          "name": "Melanjutkan Bantuan Hidup Dasar sampai datang bantuan tim ahli.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i12",
          "name": "Melakukan pemasangan dan penggunaan AED dengan cara:",
          "competency": "KETERAMPILAN PROSEDURAL",
          "points": [
            "Menyalakan AED",
            "Menempelkan pads AED pada dada kanan bagian atas dan dada kiri bagian bawah",
            "Melakukan analisis irama dengan memastikan tidak ada yang menyentuh pasien",
            "Menekan tombol shock jika dianjurkan",
            "Segera melanjutkan kompresi dada setelah dilakukan shock ATAU irama yang muncul tidak dilakukan shock"
          ]
        },
        {
          "id": "i13",
          "name": "Setelah lima siklus Kompresi dada-bantuan napas, memeriksa respon korban, napas, dan pulsasi arteri karotis. Jika korban bernapas spontan dan ada pulsasi arteri karotis, menempatkan korban ke posisi pulih.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i14",
          "name": "Memastikan bantuan tim ahli sudah dalam perjalanan.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i15",
          "name": "Memeriksa kondisi korban secara periodik setiap 2 menit sampai datang bantuan tim ahli.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i16",
          "name": "Lakukan poin berikut",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan hati-hati dan teliti sehingga tidak membahayakan korban dan diri sendiri.",
            "Melakukan setiap tindakan dengan percaya diri.",
            "Mengetahui keterbatasan sebagai penolong."
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 11 (BLS) untuk peserta.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      },
      "notes": [
        "*disuaikan dengan kasus"
      ]
    }
  ],
  "references": [
    {
      "title": "Checklist OSCE Fase I – Bantuan Hidup Dasar (2024)",
      "url": "https://drive.google.com/file/d/1jXt1s57mp3aUUKMoDH3qd6JdRXIQ1MGP/view"
    },
    {
      "title": "Checklist OSCE Fase I Station 11 – Bantuan Hidup Dasar (2022, setting pandemi)",
      "url": "https://drive.google.com/file/d/1j8hAhhvkQFLIDc2IatcImuxTaqYwrVcB/view"
    },
    {
      "title": "Checklist OSCE Fase I Station 11 – Bantuan Hidup Dasar (2021, setting pandemi)",
      "url": "https://drive.google.com/file/d/1SO6mvRwRW7gAO1BxeSB7d5VEFoPbceo2/view"
    }
  ]
};

export default content;

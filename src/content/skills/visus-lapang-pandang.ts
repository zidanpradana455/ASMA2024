// Konten skill visus-lapang-pandang. Pretest, materi, dan simulasi dari content-src/konten/visus-lapang-pandang.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Menurut checklist OSCE Fase I 2024, untuk pemeriksaan visus pasien diminta duduk menghadap Snellen chart pada jarak …",
      "options": [
        "1 meter",
        "3 meter",
        "6 meter",
        "10 meter"
      ],
      "answer": 2,
      "explanation": "Checklist 2024 menyebut jarak 6 meter (versi lama menulis 5 atau 6 meter, disesuaikan dengan kalibrasi chart). Pada jarak ini sinar dari huruf hampir sejajar sehingga mata praktis tidak perlu berakomodasi."
    },
    {
      "id": "q2",
      "question": "Dengan mata kanan, pasien tidak dapat membaca huruf terbesar di Snellen chart, tetapi dapat menghitung jari pemeriksa dengan benar pada jarak 3 meter. Visus mata kanan ditulis …",
      "options": [
        "3/60",
        "6/60",
        "1/300",
        "3/6"
      ],
      "answer": 0,
      "explanation": "Mata normal dapat menghitung jari pada jarak 60 meter. Pembilang adalah jarak saat pasien mampu menghitung jari, sehingga visusnya 3/60."
    },
    {
      "id": "q3",
      "question": "Pasien tidak dapat menghitung jari pada jarak 1 meter, tetapi dapat melihat lambaian tangan pemeriksa. Visusnya ditulis …",
      "options": [
        "1/60",
        "0 (tidak ada persepsi cahaya)",
        "1/∞ (tak hingga)",
        "1/300"
      ],
      "answer": 3,
      "explanation": "Mata normal dapat melihat lambaian tangan pada jarak 300 meter, sehingga visusnya 1/300. Bila lambaian tangan pun tidak terlihat, lanjutkan dengan persepsi cahaya (1/∞); bila cahaya tidak terlihat, visus 0."
    },
    {
      "id": "q4",
      "question": "Cara menutup mata yang tidak diperiksa yang benar adalah …",
      "options": [
        "Menekan bola mata kuat-kuat dengan jari agar pasien tidak mengintip",
        "Menutup dengan telapak tangan atau penutup mata tanpa menekan bola mata",
        "Cukup memicingkan mata yang tidak diperiksa",
        "Tidak perlu ditutup; kedua mata membaca bersama"
      ],
      "answer": 1,
      "explanation": "Checklist meminta mata ditutup tanpa ditekan. Penekanan bola mata membuat penglihatan mata itu kabur sementara sehingga hasilnya keliru saat gilirannya diperiksa, sedangkan menutup dengan jari renggang atau memicingkan memungkinkan pasien mengintip."
    },
    {
      "id": "q5",
      "question": "Visus mata kiri 6/18, dan dengan pinhole membaik menjadi 6/6. Temuan ini paling sesuai dengan …",
      "options": [
        "Gangguan saraf optik",
        "Lapang pandang yang menyempit",
        "Kelainan refraksi yang kemungkinan dapat dikoreksi dengan lensa",
        "Tidak bermakna karena pinhole tidak dipakai di klinik"
      ],
      "answer": 2,
      "explanation": "Pinhole hanya meloloskan sinar di bagian tengah sehingga pengaruh kelainan refraksi berkurang. Visus yang membaik dengan pinhole sesuai dengan kelainan refraksi; bila tidak membaik, curigai penyebab lain dan perlu pemeriksaan lanjutan."
    },
    {
      "id": "q6",
      "question": "Pada tes konfrontasi untuk mata kanan, pasien menutup mata kirinya. Mata pemeriksa yang ditutup adalah …",
      "options": [
        "Mata kiri pemeriksa",
        "Mata kanan pemeriksa, yaitu mata yang berhadapan dengan mata kiri pasien yang ditutup",
        "Tidak ada; kedua mata pemeriksa terbuka sejak awal",
        "Bebas, yang penting pemeriksa tetap dapat melihat jari"
      ],
      "answer": 1,
      "explanation": "Checklist: pemeriksa menutup matanya pada sisi yang berhadapan dengan mata pasien yang ditutup. Dengan begitu mata kiri pemeriksa yang terbuka berhadapan dengan mata kanan pasien, sehingga lapang pandang keduanya bisa dibandingkan sisi demi sisi."
    },
    {
      "id": "q7",
      "question": "Pada tes konfrontasi, objek atau jari pemeriksa diletakkan …",
      "options": [
        "Sekitar 10 cm di depan mata pasien",
        "Di belakang kepala pasien",
        "Dekat wajah pemeriksa agar pemeriksa melihatnya jelas",
        "Tepat di tengah antara pasien dan pemeriksa"
      ],
      "answer": 3,
      "explanation": "Bila jarak objek ke pasien sama dengan jarak ke pemeriksa, objek berada pada posisi yang sebanding di lapang pandang keduanya. Lapang pandang pemeriksa, yang dianggap normal, menjadi pembanding."
    },
    {
      "id": "q8",
      "question": "Gerakan objek pada pemeriksaan Donders 1 sesuai checklist adalah …",
      "options": [
        "Dari samping luar ke tengah, perlahan langkah demi langkah, lurus searah radier menuju sentral",
        "Dari tengah ke luar dengan cepat",
        "Melingkar terus-menerus mengelilingi kepala pasien",
        "Objek diam di tengah, pasien yang menggerakkan kepalanya"
      ],
      "answer": 0,
      "explanation": "Objek digerakkan dari daerah yang belum terlihat ke daerah yang terlihat, perlahan dan bertahap, sehingga saat pertama kali terlihat dapat dibandingkan dengan pemeriksa. Kepala dan pandangan pasien tetap diam."
    },
    {
      "id": "q9",
      "question": "Saat jari digerakkan dari sisi temporal mata kiri pasien, pemeriksa sudah melihat jari, tetapi pasien baru melihatnya ketika jari hampir di tengah. Arah lain sama dengan pemeriksa. Kesimpulan yang tepat adalah …",
      "options": [
        "Lapang pandang normal karena pasien akhirnya melihat jari",
        "Pasti ada stroke, sehingga pasien langsung diberi obat",
        "Lapang pandang sisi temporal mata kiri lebih sempit dibanding pemeriksa; perlu pemeriksaan lapang pandang formal (perimetri)",
        "Visus mata kiri pasti buruk"
      ],
      "answer": 2,
      "explanation": "Tes konfrontasi hanya membandingkan dengan pemeriksa dan bersifat kasar. Temuan cukup digambarkan per mata dan per sisi/kuadran, lalu dirujuk untuk perimetri; tes ini tidak cukup untuk menetapkan diagnosis."
    },
    {
      "id": "q10",
      "question": "Visus kedua mata 6/6 dan lapang pandang perifer normal. Cara menyampaikan hasil yang paling tepat adalah …",
      "options": [
        "“VOD VOS 6/6, Donders normal,” lalu pasien dipersilakan keluar",
        "“Ketajaman penglihatan kedua mata Bapak normal, dan luas penglihatan ke samping, atas, dan bawah juga normal. Ada yang ingin ditanyakan?”",
        "“Mata Bapak sempurna dan tidak akan pernah bermasalah.”",
        "Hasil tidak perlu disampaikan karena semuanya normal"
      ],
      "answer": 1,
      "explanation": "Edukasi (item 20) memakai bahasa awam, menyebut kedua pemeriksaan, dan memberi kesempatan bertanya. Istilah teknis saja tidak dipahami pasien, dan menjanjikan mata tidak akan pernah bermasalah berlebihan."
    }
  ],
  "materi": {
    "alat": [
      "Snellen chart yang tergantung setinggi mata dan cukup terang",
      "Penanda jarak 6 meter di lantai dan kursi untuk pasien",
      "Penutup mata (occluder); bila tidak ada, telapak tangan pasien",
      "Pinhole occluder",
      "Senter kecil (penlight) untuk persepsi cahaya",
      "Dua kursi yang berhadapan untuk tes konfrontasi",
      "Objek kecil (mis. ujung pena) atau jari pemeriksa",
      "Sarana cuci tangan atau hand rub"
    ],
    "topics": [
      {
        "id": "tujuan-persiapan",
        "title": "Tujuan dan persiapan",
        "body": "Stase ini menilai dua fungsi penglihatan. Visus (tajam penglihatan) menilai kemampuan mata melihat detail di pusat penglihatan, dengan membaca huruf di Snellen chart. Lapang pandang perifer menilai seberapa luas daerah yang dapat dilihat mata ketika pandangan terpaku ke satu titik; di sini diperiksa secara kasar dengan tes konfrontasi, yaitu membandingkan lapang pandang pasien dengan lapang pandang pemeriksa.\n\nKedua pemeriksaan dilakukan satu mata demi satu mata, dimulai dari mata kanan. Sebelum mulai, pastikan Snellen chart terang dan tergantung setinggi mata, jarak 6 meter sudah ditandai, serta ruang cukup untuk duduk berhadapan saat tes konfrontasi.\n\nVisus juga menjadi bagian pertama pemeriksaan mata lain di stase yang sama (Amsler grid, buta warna, gerak bola mata), jadi tekniknya perlu benar-benar dikuasai.",
        "keyPoints": [
          "Visus = fungsi penglihatan sentral; lapang pandang perifer = luas penglihatan ke tepi",
          "Selalu satu mata demi satu mata, mulai dari mata kanan",
          "Tes konfrontasi hanya membandingkan dengan pemeriksa, yang lapang pandangnya dianggap normal"
        ],
        "steps": [
          "Menyiapkan Snellen chart yang terang dan setinggi mata pasien",
          "Memastikan penanda jarak 6 meter dan kursi pasien tersedia",
          "Menyiapkan penutup mata, pinhole, dan senter kecil",
          "Menyiapkan dua kursi berhadapan untuk tes konfrontasi"
        ],
        "redFlag": false
      },
      {
        "id": "membuka-anamnesis-consent",
        "title": "Membuka interaksi, anamnesis, dan informed consent",
        "body": "Item pertama checklist menilai komunikasi: memberi salam, menanyakan identitas, memakai pertanyaan terbuka, dan membuat resume (merangkum kembali apa yang disampaikan pasien). Anamnesis singkat menggali keluhan dan kebutuhan pasien: penglihatan kabur jauh atau dekat, satu atau kedua mata, sejak kapan, sering menabrak benda di satu sisi, riwayat penyakit mata dan penyakit umum (mis. kencing manis, darah tinggi), riwayat keluarga, serta pemakaian kacamata atau obat.\n\nSebelum memeriksa, jelaskan maksud, tujuan, dan cara pemeriksaan, lalu minta izin. Contoh: “Saya akan memeriksa ketajaman penglihatan Bapak dengan membaca huruf di papan, lalu memeriksa luas penglihatan dengan jari saya. Pemeriksaannya tidak sakit. Apakah Bapak bersedia?” Cuci tangan sebelum dan sesudah pemeriksaan.",
        "keyPoints": [
          "Pertanyaan terbuka dulu, misalnya “Ada keluhan apa dengan penglihatan Bapak?”",
          "Tanyakan apakah pasien memakai kacamata dan untuk melihat jauh atau dekat",
          "Consent mencakup maksud, tujuan, cara pemeriksaan, dan permintaan izin",
          "Cuci tangan tetap dinilai walaupun pemeriksaan hampir tanpa menyentuh pasien"
        ],
        "steps": [
          "Memberi salam, memperkenalkan diri, dan menanyakan identitas pasien",
          "Menggali keluhan dengan pertanyaan terbuka",
          "Menanyakan riwayat penyakit sekarang, dahulu, keluarga, dan pengobatan (termasuk kacamata)",
          "Membuat resume singkat dari anamnesis",
          "Menjelaskan maksud, tujuan, dan cara pemeriksaan visus dan lapang pandang",
          "Meminta izin pasien",
          "Mencuci tangan sebelum pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "visus-snellen",
        "title": "Pemeriksaan visus dengan Snellen chart",
        "body": "Pasien duduk menghadap Snellen chart pada jarak 6 meter. Bila memakai kacamata, minta dilepas dulu: visus diperiksa tanpa kacamata, lalu diulang dengan kacamata (bila ada). Pasien menutup mata yang tidak diperiksa tanpa menekannya; pemeriksaan dimulai dari mata kanan, sehingga mata kiri ditutup lebih dahulu. Minta pasien memandang ke depan dengan santai tanpa memicingkan mata, karena memicingkan mata dapat membuat huruf tampak lebih jelas daripada visus sebenarnya.\n\nPasien membaca huruf satu per satu mulai dari baris paling atas lalu turun. Visus dicatat sebagai baris terkecil yang masih dapat dibaca dengan benar. Notasinya pecahan: pembilang adalah jarak pemeriksaan (6 meter), penyebut adalah jarak di mana mata normal masih dapat membaca baris tersebut (angka yang tertera di samping baris). Visus normal 6/6 (setara 20/20 dalam satuan kaki). Contoh: pasien hanya dapat membaca sampai baris bertanda 12, maka visusnya 6/12.\n\nSetelah mata kanan selesai, lakukan prosedur yang sama pada mata kiri. Catat hasil per mata, misalnya VOD (visus oculi dextra) dan VOS (visus oculi sinistra), dan pisahkan hasil tanpa dan dengan kacamata.",
        "keyPoints": [
          "Jarak 6 meter; kacamata dilepas dulu, lalu diulang dengan kacamata bila ada",
          "Mata kanan dulu; mata yang tidak diperiksa ditutup tanpa ditekan",
          "Pandangan santai, tidak memicingkan mata",
          "Notasi: jarak periksa / jarak baris tersebut terbaca oleh mata normal; normal 6/6",
          "Baris teratas Snellen chart umumnya bertanda 60 (visus 6/60)"
        ],
        "steps": [
          "Meminta pasien duduk menghadap Snellen chart pada jarak 6 meter",
          "Meminta pasien melepas kacamata bila memakainya",
          "Meminta pasien menutup mata kiri tanpa menekan, untuk memeriksa mata kanan lebih dahulu",
          "Meminta pasien memandang ke depan dengan santai tanpa memicingkan mata",
          "Meminta pasien membaca huruf satu per satu dari baris paling atas lalu menurun",
          "Mencatat baris terkecil yang terbaca benar sebagai visus mata kanan",
          "Mengulang dengan kacamata bila pasien memakai kacamata",
          "Melakukan prosedur yang sama pada mata kiri (mata kanan ditutup tanpa ditekan)"
        ],
        "redFlag": false
      },
      {
        "id": "visus-rendah",
        "title": "Bila huruf terbesar tidak terbaca: hitung jari, lambaian tangan, cahaya, dan pinhole",
        "body": "Item 9 checklist menilai apakah cara pemeriksaan dipilih sesuai temuan. Bila pasien tidak dapat membaca huruf terbesar (6/60), lanjutkan dengan hitung jari: pemeriksa menunjukkan jari dengan latar belakang yang kontras, dimulai dari jarak yang agak jauh lalu mendekat, sampai pasien dapat menyebut jumlah jari dengan benar. Mata normal dapat menghitung jari pada 60 meter, sehingga bila pasien baru bisa menghitung pada 2 meter, visusnya 2/60.\n\nBila pada jarak 1 meter jari tidak dapat dihitung, gunakan lambaian tangan: tangan pemeriksa digerakkan di depan mata pasien dan pasien diminta menyebut ada gerakan atau arah gerakannya. Mata normal melihat lambaian tangan pada 300 meter, sehingga visusnya 1/300. Bila lambaian tangan pun tidak terlihat, periksa persepsi cahaya dengan senter yang dinyalakan dan dimatikan di depan mata: bila cahaya terlihat, visus 1/∞ (tak hingga); bila tidak, visus 0.\n\nPinhole tidak tertulis sebagai item di checklist 2024, tetapi lazim dipakai bila visus kurang dari 6/6. Pasien membaca lagi melalui pinhole: bila visus membaik, penurunan visus sesuai dengan kelainan refraksi; bila tidak membaik, curigai penyebab lain dan pasien perlu pemeriksaan lanjutan.",
        "keyPoints": [
          "Hitung jari: visus = jarak (meter)/60, mis. 3/60, 1/60",
          "Lambaian tangan: 1/300",
          "Persepsi cahaya: 1/∞ (tak hingga); tidak ada persepsi cahaya: 0",
          "Pinhole membaik → sesuai kelainan refraksi; tidak membaik → perlu pemeriksaan lanjutan"
        ],
        "steps": [
          "Bila baris 6/60 tidak terbaca, melakukan hitung jari dari jarak jauh lalu mendekat",
          "Mencatat visus hitung jari sebagai jarak/60",
          "Bila jari tidak terhitung pada 1 meter, melakukan lambaian tangan (1/300)",
          "Bila lambaian tangan tidak terlihat, memeriksa persepsi cahaya dengan senter (1/∞ atau 0)",
          "Bila visus kurang dari 6/6, mengulang pembacaan dengan pinhole"
        ],
        "redFlag": false
      },
      {
        "id": "konfrontasi-posisi",
        "title": "Lapang pandang perifer: posisi dan fiksasi",
        "body": "Pemeriksa dan pasien duduk berhadapan dengan mata setinggi mata, berjarak sekitar 60 cm sampai 1 meter. Pemeriksaan dimulai dari mata kanan pasien: pasien menutup mata kirinya tanpa menekan. Pemeriksa menutup matanya sendiri pada sisi yang berhadapan dengan mata pasien yang ditutup, yaitu mata kanan pemeriksa. Hasilnya, mata kiri pemeriksa yang terbuka berhadapan lurus dengan mata kanan pasien yang terbuka.\n\nPasien diminta memusatkan pandangan (fiksasi) pada mata pemeriksa yang terbuka; checklist juga menyebut hidung pemeriksa sebagai titik fiksasi. Selama pemeriksaan pandangan pasien tidak boleh berpindah ke arah objek. Objek atau jari pemeriksa diletakkan tepat di tengah antara pasien dan pemeriksa, sehingga jaraknya ke pasien sama dengan jaraknya ke pemeriksa.\n\nPrinsipnya, lapang pandang pemeriksa dianggap normal. Karena kedua mata yang terbuka saling berhadapan dan objek berada di tengah, objek seharusnya mulai terlihat oleh pasien pada saat yang kira-kira sama dengan pemeriksa.",
        "keyPoints": [
          "Duduk berhadapan, mata setinggi mata, jarak sekitar 60 cm–1 m",
          "Pasien tutup mata kiri → pemeriksa tutup mata kanan (sisi yang berhadapan)",
          "Fiksasi pada mata (atau hidung) pemeriksa, bukan mengikuti objek",
          "Objek tepat di tengah antara pasien dan pemeriksa"
        ],
        "steps": [
          "Duduk berhadapan dengan pasien, mata setinggi mata pasien",
          "Meminta pasien menutup mata kiri tanpa menekan (memeriksa mata kanan dulu)",
          "Menutup mata pemeriksa sendiri pada sisi yang berhadapan dengan mata pasien yang ditutup",
          "Meminta pasien memandang mata atau hidung pemeriksa dan tidak melirik",
          "Meletakkan objek/jari tepat di tengah antara pasien dan pemeriksa"
        ],
        "redFlag": false
      },
      {
        "id": "donders",
        "title": "Donders 1 dan Donders 2, lalu mata kiri",
        "body": "Pada Donders 1, objek atau jari digerakkan perlahan, langkah demi langkah (tidak terus-menerus), dari samping luar menuju tengah dengan jalur lurus searah radier ke titik sentral. Ulangi dari beberapa arah agar semua kuadran terwakili: temporal, nasal, atas, bawah, dan arah diagonal (temporal atas, temporal bawah, nasal atas, nasal bawah). Pasien diminta mengatakan “ya” atau memberi isyarat ketika mulai melihat objek, dan pemeriksa membandingkannya dengan saat ia sendiri mulai melihat objek.\n\nPada Donders 2, pemeriksa membuka kedua matanya. Pasien tetap menutup salah satu mata dan memandang mata atau ujung hidung pemeriksa. Pemeriksa meletakkan kedua tangannya di sisi yang berlawanan pada dua kuadran yang berbeda (misalnya temporal atas dan nasal bawah), lalu meminta pasien mengatakan apa yang tampak, misalnya tangan mana yang jarinya bergerak atau berapa jari yang ditunjukkan. Ulangi pada pasangan kuadran yang lain.\n\nSetelah mata kanan selesai, lakukan prosedur yang sama pada mata kiri: pasien menutup mata kanan dan pemeriksa menutup mata kirinya.",
        "keyPoints": [
          "Donders 1: dari luar ke tengah, bertahap, lurus radier, dari semua arah",
          "Pasien memberi tanda saat pertama kali melihat objek; bandingkan dengan pemeriksa",
          "Donders 2: kedua mata pemeriksa terbuka, dua tangan di dua kuadran berlawanan",
          "Ulangi seluruh prosedur untuk mata kiri dengan posisi penutup mata dibalik"
        ],
        "steps": [
          "Menggerakkan objek perlahan langkah demi langkah dari luar ke tengah secara radier (Donders 1)",
          "Mengulang dari arah temporal, nasal, atas, bawah, dan diagonal",
          "Meminta pasien mengatakan atau memberi isyarat saat mulai melihat objek",
          "Membandingkan dengan saat pemeriksa sendiri mulai melihat objek",
          "Membuka kedua mata pemeriksa; pasien tetap menutup satu mata dan fiksasi pada mata/ujung hidung pemeriksa",
          "Meletakkan kedua tangan di sisi berlawanan pada dua kuadran berbeda dan meminta pasien menyebut apa yang tampak (Donders 2)",
          "Melakukan prosedur yang sama pada mata kiri"
        ],
        "redFlag": false
      },
      {
        "id": "temuan",
        "title": "Temuan normal dan contoh abnormal dasar",
        "body": "Visus normal adalah 6/6. Visus di bawahnya ditulis apa adanya (mis. 6/12, 6/60, 3/60, 1/300) untuk tiap mata, tanpa dan dengan kacamata. Visus yang membaik dengan kacamata atau pinhole sesuai dengan kelainan refraksi; visus yang tidak membaik perlu pemeriksaan lanjutan.\n\nPada tes konfrontasi normal, pasien mulai melihat objek pada saat yang kira-kira sama dengan pemeriksa dari semua arah. Lapang pandang satu mata paling luas di sisi temporal (sekitar 90°) dan lebih sempit di sisi nasal dan atas (sekitar 60°) serta bawah (sekitar 70°); tes konfrontasi tidak mengukur sudut, hanya membandingkan.\n\nTemuan abnormal digambarkan per mata dan per sisi atau kuadran, misalnya “lapang pandang mata kanan menyempit di sisi temporal (atas dan bawah) dibanding pemeriksa; mata kiri normal”. Tes konfrontasi bersifat kasar dan hanya menangkap defek yang cukup besar, sehingga temuan abnormal dirujuk untuk pemeriksaan lapang pandang formal (perimetri). Di tingkat ini jangan menyimpulkan letak kelainan di jalur penglihatan atau penyebabnya.",
        "keyPoints": [
          "Visus normal 6/6; catat per mata, tanpa dan dengan kacamata",
          "Konfrontasi normal: pasien melihat objek bersamaan dengan pemeriksa dari semua arah",
          "Abnormal: pasien baru melihat objek jauh lebih ke tengah daripada pemeriksa di satu sisi/kuadran",
          "Gambarkan defek per mata dan kuadran, lalu rujuk untuk perimetri",
          "Tes konfrontasi tidak cukup untuk menentukan penyebab"
        ],
        "redFlag": false
      },
      {
        "id": "edukasi-profesional",
        "title": "Menyampaikan hasil, edukasi, dan profesionalisme",
        "body": "Sampaikan hasil kedua pemeriksaan dengan bahasa awam. Contoh normal: “Ketajaman penglihatan kedua mata Bapak normal, dan luas penglihatan ke samping, atas, dan bawah juga normal.” Contoh abnormal: “Dengan kacamata, ketajaman penglihatan Ibu baik. Namun, penglihatan bagian luar mata kanan Ibu terlihat lebih sempit daripada normal. Pemeriksaan ini masih sederhana, jadi Ibu perlu diperiksa dengan alat khusus pengukur luas penglihatan di dokter mata.”\n\nBeri kesempatan bertanya, buat resume, lalu cuci tangan setelah pemeriksaan. Profesionalisme (item 21) mencakup bekerja hati-hati dan teliti, memperhatikan kenyamanan pasien, bekerja sesuai prioritas, menghormati pasien, dan mengetahui keterbatasan dengan merujuk atau berkonsultasi bila perlu.",
        "keyPoints": [
          "Sampaikan hasil visus dan lapang pandang, per mata, dengan bahasa awam",
          "Temuan abnormal: jelaskan apa adanya, tidak menakut-nakuti, dan sebutkan rencana rujukan",
          "Tutup dengan kesempatan bertanya, resume, dan cuci tangan",
          "Mengetahui keterbatasan: rujuk bila ada temuan abnormal"
        ],
        "steps": [
          "Menyampaikan hasil visus kedua mata dengan bahasa awam",
          "Menyampaikan hasil lapang pandang perifer kedua mata dengan bahasa awam",
          "Menjelaskan rencana rujukan atau pemeriksaan lanjutan bila ada temuan abnormal",
          "Memberi kesempatan bertanya dan membuat resume",
          "Mencuci tangan setelah pemeriksaan",
          "Menjaga kenyamanan, keamanan, dan rasa hormat kepada pasien sepanjang pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Banyak nilai hilang bukan karena tidak tahu teorinya, tetapi karena detail teknik. Kesalahan pada visus biasanya terkait cara menutup mata, kacamata, dan notasi. Kesalahan pada tes konfrontasi biasanya terkait mata pemeriksa yang ditutup, posisi objek, fiksasi pasien, dan arah gerakan objek.\n\nKesalahan lain adalah lupa memeriksa mata kiri setelah mata kanan normal, dan menyampaikan kesimpulan yang berlebihan (menyebut penyakit tertentu) dari tes yang sifatnya kasar.",
        "keyPoints": [
          "Menekan bola mata saat menutup, atau membiarkan pasien mengintip lewat celah jari",
          "Lupa melepas kacamata, atau lupa mengulang dengan kacamata",
          "Memulai dari mata kiri, membiarkan pasien memicingkan mata, atau jarak tidak 6 meter",
          "Notasi terbalik (mis. menulis 12/6) atau langsung hitung jari padahal huruf terbesar terbaca",
          "Pemeriksa menutup mata yang salah sehingga lapang pandang tidak sebanding",
          "Objek tidak di tengah, digerakkan cepat/terus-menerus atau dari tengah ke luar",
          "Pasien melirik mengikuti objek dan tidak ditegur untuk kembali fiksasi",
          "Hanya memeriksa satu arah, lupa Donders 2, atau lupa mata kiri",
          "Menyebut diagnosis spesifik dari tes konfrontasi alih-alih merujuk untuk perimetri"
        ],
        "redFlag": true
      }
    ]
  },
  "simulasi": [
    {
      "id": "normal",
      "title": "Pemeriksaan kesehatan untuk syarat kerja",
      "intro": "Seorang laki-laki 32 tahun datang untuk pemeriksaan kesehatan sebagai syarat kerja. Ia tidak mengeluhkan penglihatannya dan tidak memakai kacamata. Penguji meminta Anda memeriksa visus dan lapang pandang perifer, lalu menyampaikan hasilnya kepada pasien.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka interaksi dan anamnesis",
          "narration": "Pasien masuk dan duduk di kursi di depan Anda.",
          "patient": "“Selamat pagi, Dok. Saya diminta periksa mata untuk syarat kerja.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, menanyakan nama dan usia, lalu bertanya terbuka tentang penglihatannya: keluhan kabur jauh/dekat, sering menabrak benda, riwayat penyakit mata dan penyakit umum, riwayat keluarga, kacamata dan obat, kemudian merangkum jawabannya.",
              "feedback": "Tepat. Item 1 dan 2 terpenuhi: salam, identitas, pertanyaan terbuka, eksplorasi riwayat, dan resume.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung meminta pasien duduk di depan Snellen chart karena ia tidak punya keluhan.",
              "feedback": "Kurang tepat. Walaupun untuk syarat kerja, salam, identitas, dan anamnesis singkat tetap dinilai.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan nama lalu bertanya, “Matanya sehat-sehat saja, kan?”",
              "feedback": "Kurang. Pertanyaan tertutup yang mengarahkan membuat informasi penting (kacamata, riwayat penyakit, keluarga) terlewat.",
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
          "narration": "Anamnesis tidak menemukan keluhan atau riwayat penting.",
          "patient": "“Terus diperiksanya bagaimana, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Meminta izin lalu langsung memeriksa tanpa cuci tangan karena pemeriksaan mata hampir tidak menyentuh pasien.",
              "feedback": "Kurang. Cuci tangan sebelum dan sesudah pemeriksaan adalah item checklist tersendiri.",
              "scores": {
                "komunikasi": 2,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menjelaskan bahwa ia akan membaca huruf di papan untuk menilai ketajaman penglihatan, lalu luas penglihatannya diperiksa dengan jari, pemeriksaannya tidak sakit, meminta izin, lalu mencuci tangan.",
              "feedback": "Tepat. Consent menjelaskan maksud, tujuan, dan cara pemeriksaan serta meminta izin (item 3), lalu cuci tangan (item 4).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Mencuci tangan lalu berkata, “Nanti ikuti saja instruksi saya.”",
              "feedback": "Kurang. Pasien belum tahu apa yang akan diperiksa dan belum dimintai izin.",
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
          "title": "Posisi untuk pemeriksaan visus",
          "narration": "Snellen chart tergantung di dinding dan terang.",
          "choices": [
            {
              "id": "b",
              "text": "Meminta pasien berdiri 3 meter dari chart dan menutup mata kiri dengan menekan bola matanya agar tidak mengintip.",
              "feedback": "Kurang tepat. Jarak harus 6 meter, dan penekanan bola mata membuat mata kiri kabur sementara sehingga hasilnya keliru saat gilirannya diperiksa.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Meminta pasien duduk menghadap chart pada jarak 6 meter, menutup mata kiri dengan telapak tangan tanpa menekan, lalu memandang ke depan dengan santai tanpa memicingkan mata.",
              "feedback": "Tepat. Jarak 6 meter, mulai dari mata kanan, mata kiri ditutup tanpa ditekan, dan pandangan santai (item 5–7).",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Meminta pasien membaca dengan kedua mata terbuka supaya lebih cepat.",
              "feedback": "Kurang tepat. Visus dinilai per mata; dengan kedua mata terbuka, mata yang lebih baik menutupi kelemahan mata lainnya.",
              "scores": {
                "teknik": 0,
                "urutan": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Membaca Snellen chart dengan mata kanan",
          "narration": "Pasien membaca huruf satu per satu dari baris teratas. Ia membaca benar seluruh huruf sampai baris bertanda 6, tetapi tidak dapat membaca baris bertanda 5 di bawahnya.",
          "patient": "“Yang paling bawah ini tidak kelihatan, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Mencatat VOD 6/5 karena baris 5 adalah baris berikutnya.",
              "feedback": "Kurang tepat. Visus dicatat dari baris terkecil yang terbaca benar, yaitu baris 6, bukan baris yang gagal dibaca.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Melanjutkan dengan hitung jari untuk memastikan.",
              "feedback": "Kurang tepat. Hitung jari hanya dipakai bila huruf terbesar (6/60) tidak terbaca.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Mencatat visus mata kanan (VOD) 6/6. Hitung jari dan pinhole tidak diperlukan karena visus sudah normal.",
              "feedback": "Tepat. Baris terkecil yang terbaca benar adalah baris 6, sehingga visusnya 6/6 (normal). Cara pemeriksaan dipilih sesuai temuan (item 9).",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Visus mata kiri",
          "narration": "Mata kanan sudah selesai diperiksa.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien membuka mata kiri dan menutup mata kanan tanpa menekan, lalu membaca dari baris teratas. Ia membaca sampai baris 6: VOS 6/6.",
              "feedback": "Tepat. Prosedur yang sama dilakukan pada mata kiri (item 10).",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Tidak memeriksa mata kiri karena mata kanan normal dan pasien tidak mengeluh.",
              "feedback": "Kurang tepat. Kedua mata harus diperiksa; kelainan pada satu mata sering tidak disadari pasien.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Memeriksa mata kiri sambil membiarkan pasien memicingkan mata agar lebih jelas.",
              "feedback": "Kurang. Memicingkan mata membuat huruf tampak lebih jelas sehingga visus terlihat lebih baik daripada sebenarnya.",
              "scores": {
                "urutan": 2,
                "teknik": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Persiapan tes konfrontasi",
          "narration": "Anda beralih ke pemeriksaan lapang pandang perifer, mulai dari mata kanan pasien.",
          "choices": [
            {
              "id": "b",
              "text": "Pasien menutup mata kiri dan Anda juga menutup mata kiri Anda.",
              "feedback": "Kurang tepat. Pemeriksa menutup mata yang berhadapan dengan mata pasien yang ditutup, yaitu mata kanan pemeriksa. Bila mata kiri yang ditutup, kedua mata yang terbuka tidak berhadapan sehingga lapang pandang tidak bisa dibandingkan.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Berdiri di samping pasien dan meminta pasien melihat ke arah jari Anda.",
              "feedback": "Kurang tepat. Pemeriksa dan pasien harus duduk berhadapan, dan pasien fiksasi pada mata/hidung pemeriksa, bukan pada objek.",
              "scores": {
                "teknik": 0,
                "urutan": 0
              },
              "next": "s7"
            },
            {
              "id": "a",
              "text": "Duduk berhadapan dengan mata setinggi mata pasien, sekitar 60 cm–1 m. Pasien menutup mata kiri tanpa menekan, Anda menutup mata kanan Anda, pasien memandang mata Anda yang terbuka, dan jari diletakkan tepat di tengah antara Anda dan pasien.",
              "feedback": "Tepat. Mata kiri Anda yang terbuka berhadapan dengan mata kanan pasien, fiksasi jelas, dan objek di tengah (item 11–14).",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s7",
              "best": true
            }
          ]
        },
        {
          "id": "s7",
          "title": "Donders 1, Donders 2, lalu mata kiri",
          "narration": "Pasien sudah fiksasi pada mata Anda.",
          "patient": "“Saya lihat mata Dokter terus, ya?”",
          "choices": [
            {
              "id": "b",
              "text": "Menggerakkan jari dengan cepat dan terus-menerus dari tengah ke arah luar.",
              "feedback": "Kurang tepat. Objek digerakkan dari luar ke tengah, perlahan dan bertahap, agar saat pertama kali terlihat dapat dinilai.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s8"
            },
            {
              "id": "a",
              "text": "Menggerakkan jari perlahan langkah demi langkah dari luar ke tengah secara radier dari arah temporal, nasal, atas, bawah, dan diagonal, meminta pasien berkata “ya” saat mulai melihat, lalu membuka kedua mata Anda dan meletakkan kedua tangan di dua kuadran berlawanan sambil menanyakan apa yang tampak. Seluruh prosedur diulang untuk mata kiri. Pasien selalu melihat bersamaan dengan Anda.",
              "feedback": "Tepat. Donders 1 dan Donders 2 dilakukan dengan benar (item 15–18) dan diulang pada mata kiri (item 19). Lapang pandang kedua mata normal.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "c",
              "text": "Hanya memeriksa dari arah temporal mata kanan, lalu menyimpulkan lapang pandang normal.",
              "feedback": "Kurang. Semua arah perlu diperiksa, Donders 2 dilakukan, dan mata kiri juga diperiksa.",
              "scores": {
                "teknik": 1,
                "urutan": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan menutup",
          "narration": "Visus kedua mata 6/6 dan tes konfrontasi kedua mata normal.",
          "patient": "“Bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Ketajaman penglihatan kedua mata Bapak normal, dan luas penglihatan ke samping, atas, dan bawah juga normal. Kalau nanti penglihatan terasa kabur atau Bapak sering menyenggol benda di satu sisi, sebaiknya periksa lagi. Ada yang ingin ditanyakan?” Lalu merangkum dan mencuci tangan.",
              "feedback": "Tepat. Hasil kedua pemeriksaan disampaikan dengan bahasa awam, ada kesempatan bertanya, resume, dan cuci tangan setelah pemeriksaan (item 1, 4, 20).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“VOD VOS 6/6, Donders 1 dan 2 dalam batas normal.”",
              "feedback": "Kurang. Hasilnya benar, tetapi istilah teknis tidak dipahami pasien.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 2
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Mata Bapak sempurna dan tidak akan pernah bermasalah.”",
              "feedback": "Kurang tepat. Hasil normal saat ini tidak menjamin mata tidak akan bermasalah kelak; hindari janji yang berlebihan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "defek-temporal",
      "title": "Sering menyenggol benda di sisi kanan",
      "intro": "Seorang perempuan 56 tahun mengeluh beberapa bulan terakhir sering menyenggol benda dan orang di sisi kanannya. Ia memakai kacamata untuk melihat jauh. Penguji meminta Anda memeriksa visus dan lapang pandang perifer, lalu menyampaikan temuan. Fokus Anda: mengenali dan menggambarkan temuan serta merujuk, bukan menentukan diagnosis atau terapi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka interaksi dan anamnesis",
          "narration": "Pasien masuk sambil memegang kacamatanya.",
          "patient": "“Dok, akhir-akhir ini saya sering menabrak pintu atau menyenggol orang di sebelah kanan, padahal kacamata sudah saya pakai.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, mengonfirmasi identitas, lalu menggali dengan pertanyaan terbuka: sejak kapan, satu atau kedua mata, ada penglihatan kabur atau nyeri kepala, riwayat penyakit mata, kencing manis, darah tinggi, riwayat keluarga, kacamata dan obat, kemudian merangkum.",
              "feedback": "Tepat. Keluhan digali lengkap tanpa langsung menyimpulkan (item 1–2).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "“Itu pasti karena kacamata Ibu kurang tebal,” lalu langsung memeriksa visus.",
              "feedback": "Kurang tepat. Kesimpulan dibuat sebelum anamnesis dan pemeriksaan, dan keluhan menyenggol benda di satu sisi tidak selalu terkait kacamata.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan nama, lalu langsung meminta pasien ke depan Snellen chart.",
              "feedback": "Kurang. Anamnesis dan pertanyaan terbuka dilewatkan, padahal keluhan pasien perlu digali.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Consent, cuci tangan, dan posisi visus",
          "narration": "Pasien masih memakai kacamatanya.",
          "patient": "“Kacamatanya dilepas atau tidak, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Meminta izin, mencuci tangan, lalu memeriksa dengan kacamata saja karena pasien sehari-hari memakainya.",
              "feedback": "Kurang. Checklist meminta kacamata dilepas dulu, lalu pemeriksaan diulang dengan kacamata.",
              "scores": {
                "komunikasi": 2,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Langsung memeriksa tanpa menjelaskan dan tanpa meminta izin, kacamata dilepas.",
              "feedback": "Kurang tepat. Informed consent adalah item tersendiri yang harus dilakukan sebelum pemeriksaan.",
              "scores": {
                "komunikasi": 0,
                "teknik": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menjelaskan pemeriksaan dan meminta izin, mencuci tangan, lalu meminta pasien duduk 6 meter dari chart, melepas kacamata dulu, menutup mata kiri tanpa menekan, dan memandang santai tanpa memicingkan mata. Dijelaskan bahwa pemeriksaan nanti diulang dengan kacamata.",
              "feedback": "Tepat. Consent, cuci tangan, dan persiapan visus sesuai item 3–7; visus diperiksa tanpa kacamata lalu dengan kacamata.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Visus tanpa dan dengan kacamata",
          "narration": "Tanpa kacamata, mata kanan dapat membaca sampai baris bertanda 12; mata kiri juga sampai baris 12. Dengan kacamata, kedua mata dapat membaca sampai baris 6.",
          "choices": [
            {
              "id": "b",
              "text": "Mencatat VOD dan VOS 12/6.",
              "feedback": "Kurang tepat. Pembilang adalah jarak pemeriksaan (6 meter), jadi notasinya 6/12. Hasil dengan kacamata juga perlu dicatat.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Mencatat: VOD 6/12 tanpa kacamata, 6/6 dengan kacamata; VOS 6/12 tanpa kacamata, 6/6 dengan kacamata. Penurunan visus terkoreksi penuh dengan kacamata.",
              "feedback": "Tepat. Hasil dicatat per mata, tanpa dan dengan kacamata (item 8–10). Visus yang menjadi 6/6 dengan kacamata sesuai dengan kelainan refraksi yang terkoreksi baik; jadi ketajaman penglihatan sentral pasien baik.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Hanya mencatat 6/12 dan menyimpulkan penglihatan pasien menurun berat.",
              "feedback": "Kurang tepat. 6/12 tanpa kacamata yang menjadi 6/6 dengan kacamata bukan penurunan berat; hasil dengan kacamata harus dinilai.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Persiapan tes konfrontasi mata kanan",
          "narration": "Anda beralih ke pemeriksaan lapang pandang perifer.",
          "choices": [
            {
              "id": "a",
              "text": "Duduk berhadapan setinggi mata sekitar 60 cm–1 m, pasien menutup mata kiri tanpa menekan, Anda menutup mata kanan Anda, pasien fiksasi pada mata Anda yang terbuka, dan jari diletakkan tepat di tengah.",
              "feedback": "Tepat. Posisi, penutup mata, fiksasi, dan letak objek sesuai item 11–14.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien mengikuti jari Anda dengan matanya supaya ia tahu ke mana harus melihat.",
              "feedback": "Kurang tepat. Bila mata pasien mengikuti objek, yang dinilai bukan lagi lapang pandang perifer. Pasien harus fiksasi pada mata/hidung pemeriksa.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Duduk 2 meter dari pasien dan memegang jari dekat wajah pasien.",
              "feedback": "Kurang tepat. Jaraknya terlalu jauh dan objek tidak di tengah, sehingga lapang pandang pemeriksa tidak dapat dipakai sebagai pembanding.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Donders 1 mata kanan: temuan di sisi temporal",
          "narration": "Dari arah nasal, atas, dan bawah, pasien berkata “ya” bersamaan dengan saat Anda melihat jari. Dari arah temporal (sisi kanan pasien), baik atas maupun bawah, Anda sudah melihat jari sejak jauh di tepi, tetapi pasien baru melihatnya ketika jari hampir di garis tengah.",
          "patient": "“Nah, sekarang baru kelihatan, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Menganggap normal karena pasien akhirnya dapat melihat jari.",
              "feedback": "Kurang tepat. Yang dinilai adalah kapan objek mulai terlihat dibanding pemeriksa. Pasien yang baru melihat jauh lebih ke tengah menunjukkan lapang pandang yang menyempit.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Meminta pasien melirik ke arah kanan agar jarinya lebih cepat terlihat.",
              "feedback": "Kurang tepat. Melirik merusak fiksasi sehingga defek tertutupi dan hasil tidak dapat dinilai.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Mengingatkan pasien tetap memandang mata Anda tanpa melirik, mengulang gerakan dari temporal atas dan temporal bawah langkah demi langkah, lalu mencatat bahwa batas penglihatan pasien di sisi temporal jauh lebih sempit dibanding pemeriksa.",
              "feedback": "Tepat. Temuan abnormal dikonfirmasi dengan memastikan fiksasi dan mengulang pemeriksaan sebelum dicatat.",
              "scores": {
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
          "title": "Donders 2 dan mata kiri",
          "narration": "Dengan kedua mata Anda terbuka dan pasien tetap menutup mata kiri, Anda meletakkan tangan di kuadran temporal atas dan nasal bawah mata kanan pasien. Pasien hanya menyebut jari di sisi nasal yang bergerak.",
          "choices": [
            {
              "id": "a",
              "text": "Mengulang Donders 2 pada pasangan kuadran lain (nasal atas dan temporal bawah), lalu memeriksa mata kiri dengan cara yang sama: pasien menutup mata kanan, Anda menutup mata kiri. Hasil mata kiri sama dengan pemeriksa dari semua arah.",
              "feedback": "Tepat. Donders 2 dilengkapi (item 17–18) dan mata kiri diperiksa dengan posisi penutup mata yang dibalik (item 19).",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Tidak memeriksa mata kiri karena kelainan sudah ditemukan di mata kanan.",
              "feedback": "Kurang tepat. Mata kiri tetap wajib diperiksa; hasilnya penting untuk menggambarkan temuan secara lengkap.",
              "scores": {
                "urutan": 0,
                "teknik": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Memeriksa mata kiri pasien sambil Anda tetap menutup mata kanan Anda.",
              "feedback": "Kurang tepat. Saat pasien menutup mata kanan, pemeriksa menutup mata kirinya agar mata yang terbuka saling berhadapan.",
              "scores": {
                "urutan": 2,
                "teknik": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menggambarkan temuan",
          "narration": "Penguji meminta Anda menyebutkan hasil pemeriksaan.",
          "choices": [
            {
              "id": "b",
              "text": "“Hemianopia bitemporal karena tumor hipofisis.”",
              "feedback": "Kurang tepat. Defek hanya ditemukan di mata kanan, dan tes konfrontasi tidak cukup untuk menentukan letak atau penyebab kelainan. Gambarkan temuan dan rujuk.",
              "scores": {
                "interpretasi": 0,
                "komunikasi": 1
              },
              "next": "s8"
            },
            {
              "id": "a",
              "text": "“Visus kedua mata 6/12 tanpa kacamata dan 6/6 dengan kacamata. Tes konfrontasi: lapang pandang mata kanan menyempit di sisi temporal, kuadran atas dan bawah, dibanding pemeriksa; mata kiri sesuai pemeriksa. Perlu pemeriksaan lapang pandang formal (perimetri).”",
              "feedback": "Tepat. Temuan digambarkan per mata dan per kuadran, tanpa menyimpulkan penyebab, dan disertai rencana perimetri.",
              "scores": {
                "interpretasi": 2,
                "komunikasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "c",
              "text": "“Visus terkoreksi baik, jadi lapang pandang dianggap normal; keluhannya karena kacamata.”",
              "feedback": "Kurang tepat. Visus menilai penglihatan sentral, sedangkan lapang pandang perifer dinilai terpisah. Visus normal tidak menyingkirkan defek lapang pandang.",
              "scores": {
                "interpretasi": 0,
                "komunikasi": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Edukasi dan rujukan",
          "narration": "Pasien tampak cemas.",
          "patient": "“Jadi mata saya kenapa, Dok? Bahaya tidak?”",
          "choices": [
            {
              "id": "b",
              "text": "“Kemungkinan Ibu ada tumor di otak. Segera ke rumah sakit.”",
              "feedback": "Kurang tepat. Kesimpulan ini berlebihan dari tes konfrontasi dan membuat pasien takut. Gambarkan temuan dan jelaskan perlunya pemeriksaan lanjutan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“Dengan kacamata, ketajaman penglihatan kedua mata Ibu baik. Namun, penglihatan bagian luar mata kanan Ibu lebih sempit daripada normal, ini mungkin yang membuat Ibu sering menyenggol benda di kanan. Pemeriksaan tadi masih sederhana, jadi Ibu perlu diperiksa dengan alat khusus pengukur luas penglihatan di dokter mata untuk mencari penyebabnya. Sementara itu, berhati-hatilah saat berjalan di tempat ramai atau berkendara. Ada yang ingin ditanyakan?” Lalu merangkum dan mencuci tangan.",
              "feedback": "Tepat. Hasil disampaikan apa adanya dengan bahasa awam, tidak menakut-nakuti, disertai rujukan (item 20 dan 21: mengetahui keterbatasan), kesempatan bertanya, dan cuci tangan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "“Tidak apa-apa, Bu. Cukup ganti kacamata yang baru.”",
              "feedback": "Kurang tepat. Kacamata sudah mengoreksi visus menjadi 6/6; penyempitan lapang pandang tidak dapat diperbaiki dengan kacamata dan perlu dirujuk.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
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
      "id": "osce-fase-1-visus-lapang-pandang",
      "title": "OSCE FASE 1 Station 4 - Pemeriksaan Mata (Visus dan Lapang Pandang Perifer)",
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
          "name": "Minta pasien untuk mengidentifikasi huruf yang tercetak pada Snellen chart, dimulai dari deretan paling atas kemudian menurun, satu persatu tanpa kaca mata dan dengan kaca mata (bila ada)",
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
          "name": "Dengan posisi duduk berhadapan dengan pasien, minta pasien untuk menutup sebelah mata yang tidak diperiksa tanpa menekannya, dimulai pada mata kanan",
          "competency": "PEMERIKSAAN LAPANG PANDANG PERIFER"
        },
        {
          "id": "i12",
          "name": "Pemeriksa menutup matanya sendiri pada sisi yang berhadapan dengan mata pasien yang ditutup",
          "competency": "PEMERIKSAAN LAPANG PANDANG PERIFER"
        },
        {
          "id": "i13",
          "name": "Minta pasien untuk fiksasi pandangan pada hidung / mata pemeriksa.",
          "competency": "PEMERIKSAAN LAPANG PANDANG PERIFER"
        },
        {
          "id": "i14",
          "name": "Letakkan objek/jari pemeriksa tepat ditengah antara pasien dan pemeriksa (jarak objek/jari ke pemeriksa dan jarak objek/jari ke pasien adalah sama)",
          "competency": "PEMERIKSAAN LAPANG PANDANG PERIFER"
        },
        {
          "id": "i15",
          "name": "Gerakkan objek/jari perlahan (langkah demi langkah, tidak secara berkelanjutan) dari samping luar ke tengah dengan jalur membentuk garis lurus dengan arah radier ke sentral (Donders 1)",
          "competency": "PEMERIKSAAN LAPANG PANDANG PERIFER"
        },
        {
          "id": "i16",
          "name": "Minta pasien mengatakan atau memberi isyarat ketika ia mulai melihat jari/objek.",
          "competency": "PEMERIKSAAN LAPANG PANDANG PERIFER"
        },
        {
          "id": "i17",
          "name": "Melanjutkan dengan kedua mata pemeriksa terbuka, pasien diminta untuk melihat ke mata / ujung hidung pemeriksa dengan tetap menutup salah satu mata",
          "competency": "PEMERIKSAAN LAPANG PANDANG PERIFER"
        },
        {
          "id": "i18",
          "name": "Pemeriksa meletakkan kedua tangannya di sisi yang berlawanan di dua kuadran yang berbeda (Donders 2) dan minta pasien mengatakan apa yang tampak",
          "competency": "PEMERIKSAAN LAPANG PANDANG PERIFER"
        },
        {
          "id": "i19",
          "name": "Lakukan prosedur yang sama pada mata kiri",
          "competency": "PEMERIKSAAN LAPANG PANDANG PERIFER"
        },
        {
          "id": "i20",
          "name": "Menyampaikan edukasi sederhana (hasil pemeriksaan visus dan lapang pandang perifer) kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i21",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 4 (Visus dan Lapang Pandang Perifer) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Pemeriksaan Mata (Visus dan Lapang Pandang Perifer) (2024)",
      "url": "https://drive.google.com/file/d/1bE4UNcwBFvjBWjuBGDeDBT8w5f7hYTKy/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 4 – IPM 4 – Pemeriksaan Mata (Visus dan Lapang Pandang Perifer) (2022)",
      "url": "https://drive.google.com/file/d/1AZwxlA3gexEF1TcQobB83woW4mUO20TM/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 4 – IPM 4 – Pemeriksaan Mata (Visus dan Lapang Pandang Perifer) (2021)",
      "url": "https://drive.google.com/file/d/1kfMOE-I6sXkIUs8MS0XeP3foQD5ZTieS/view"
    }
  ]
};

export default content;

// Konten skill gcs-batang-otak. Pretest, materi, dan simulasi dari content-src/konten/gcs-batang-otak.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Pasien membuka mata hanya setelah diberi rangsang nyeri. Berapa skor E-nya?",
      "options": [
        "E1",
        "E2",
        "E3",
        "E4"
      ],
      "answer": 1,
      "explanation": "E4 spontan, E3 karena suara, E2 karena nyeri, E1 tidak membuka mata."
    },
    {
      "id": "q2",
      "question": "Urutan rangsang yang benar saat menilai respons mata adalah …",
      "options": [
        "Rangsang nyeri dulu, lalu panggil bila tidak ada respons",
        "Amati dulu, lalu panggil, lalu rangsang nyeri",
        "Panggil dan rangsang nyeri bersamaan supaya cepat",
        "Buka kelopak mata dengan tangan, lalu panggil pasien"
      ],
      "answer": 1,
      "explanation": "Rangsang diberikan bertahap dari yang paling ringan, supaya yang tercatat benar-benar respons terbaik pasien."
    },
    {
      "id": "q3",
      "question": "Pasien hanya mengerang “aaaa…” saat diberi rangsang nyeri. Berapa skor V-nya?",
      "options": [
        "V1",
        "V3",
        "V4",
        "V2"
      ],
      "answer": 3,
      "explanation": "Suara tanpa kata adalah V2. V3 berarti ada kata yang jelas, tetapi tidak nyambung."
    },
    {
      "id": "q4",
      "question": "Saat dirangsang nyeri di supraorbital, tangan pasien bergerak naik dan menepis tangan pemeriksa. Berapa skor M-nya?",
      "options": [
        "M5",
        "M6",
        "M4",
        "M3"
      ],
      "answer": 0,
      "explanation": "Tangan yang menuju lokasi nyeri berarti melokalisasi nyeri (M5). M4 hanya menarik diri dari nyeri."
    },
    {
      "id": "q5",
      "question": "Pasien E2 V2 M3. Cara melaporkan yang paling tepat adalah …",
      "options": [
        "GCS 7 saja, karena komponennya tidak penting",
        "GCS E2 V2 M3, total 8",
        "GCS E2 V2 M3, total 7",
        "GCS rendah, pasien tidak sadar"
      ],
      "answer": 2,
      "explanation": "Laporkan skor tiap komponen dan totalnya. Total yang sama bisa berasal dari kondisi yang berbeda."
    },
    {
      "id": "q6",
      "question": "Senter diarahkan ke mata kanan, lalu pupil kiri ikut mengecil. Respons pupil kiri ini disebut …",
      "options": [
        "Refleks cahaya langsung",
        "Refleks akomodasi",
        "Refleks vestibulo-okular",
        "Refleks cahaya konsensual"
      ],
      "answer": 3,
      "explanation": "Refleks langsung dinilai pada mata yang disinari, sedangkan konsensual pada mata seberangnya."
    },
    {
      "id": "q7",
      "question": "Bagian mata yang disentuh saat memeriksa refleks kornea adalah …",
      "options": [
        "Tepi kornea",
        "Konjungtiva kelopak bawah",
        "Tengah sklera",
        "Bulu mata atas"
      ],
      "answer": 0,
      "explanation": "Checklist meminta sentuhan lembut di pinggir kornea (limbus). Menyentuh sklera atau bulu mata tidak menguji refleks ini."
    },
    {
      "id": "q8",
      "question": "Saraf yang membawa rangsang dan yang membuat mata berkedip pada refleks kornea adalah …",
      "options": [
        "N. II dan N. III",
        "N. V dan N. VII",
        "N. VIII dan N. VI",
        "N. VII dan N. V"
      ],
      "answer": 1,
      "explanation": "Rangsang sentuh dibawa N. V, lalu kedipan dihasilkan N. VII."
    },
    {
      "id": "q9",
      "question": "Pada pasien koma, kepala diputar ke kanan dan kedua mata bergerak ke kiri. Artinya …",
      "options": [
        "Doll’s eye negatif, batang otak rusak",
        "Pasien sebenarnya sadar penuh",
        "Doll’s eye positif, batang otak masih berfungsi",
        "Ada kelumpuhan N. III di sisi kanan"
      ],
      "answer": 2,
      "explanation": "Mata yang bergerak berlawanan dengan arah putaran kepala adalah respons normal pada pasien koma."
    },
    {
      "id": "q10",
      "question": "Pasien tidak sadar setelah jatuh dari motor dan memakai collar neck. Pemeriksaan yang harus ditunda adalah …",
      "options": [
        "Refleks cahaya",
        "Refleks kornea",
        "Doll’s eye",
        "GCS"
      ],
      "answer": 2,
      "explanation": "Memutar kepala bisa memperparah cedera leher. Tunda sampai cedera servikal disingkirkan."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan",
        "title": "Persiapan dan urutan",
        "body": "Stase ini menilai dua hal: seberapa sadar pasien (GCS) dan apakah batang otaknya masih bekerja. GCS diperiksa pada pasien simulasi, sedangkan refleks batang otak pada manekin.\n\nPasien bisa tidak menjawab, tetapi tetap beri salam, perkenalkan diri, dan pastikan identitasnya lewat keluarga atau gelang identitas. Tanyakan juga riwayat jatuh atau cedera leher, karena ini menentukan apakah kepala boleh diputar.",
        "keyPoints": [
          "Urutan: GCS → refleks cahaya → refleks kornea → doll’s eye → laporan."
        ],
        "steps": [
          "Beri salam dan perkenalkan diri",
          "Pastikan identitas pasien",
          "Tanyakan riwayat jatuh atau cedera leher",
          "Jelaskan apa yang akan dilakukan",
          "Cuci tangan"
        ],
        "redFlag": false
      },
      {
        "id": "respons-mata",
        "title": "GCS: respons mata (E)",
        "body": "Mulai dengan mengamati. Kalau mata sudah terbuka sendiri, skornya E4. Kalau tertutup, minta pasien membuka mata dengan suara yang jelas. Kalau tetap tertutup, beri rangsang nyeri dengan menekan area supraorbital atau sternum.\n\nJangan menekan supraorbital bila ada luka atau curiga patah tulang wajah.",
        "keyPoints": [
          "E4: spontan",
          "E3: karena suara",
          "E2: karena nyeri",
          "E1: tidak membuka mata"
        ],
        "steps": [
          "Amati apakah mata terbuka spontan",
          "Minta pasien membuka mata",
          "Beri rangsang nyeri bila mata tetap tertutup",
          "Catat skor E"
        ],
        "redFlag": false
      },
      {
        "id": "respons-verbal",
        "title": "GCS: respons verbal (V)",
        "body": "Kalau pasien membuka mata, ajukan dua pertanyaan sederhana, misalnya nama dan tempatnya sekarang. Kalau tidak bisa menjawab, nilai suaranya saat diberi rangsang nyeri.\n\nRangsang nyeri cukup diberikan sekali. Amati mata, suara, dan gerakan sekaligus supaya pasien tidak disakiti berulang kali.",
        "keyPoints": [
          "V5: menjawab dengan benar",
          "V4: menjawab, tetapi bingung",
          "V3: ada kata, tetapi tidak nyambung",
          "V2: hanya suara atau erangan",
          "V1: tidak bersuara"
        ],
        "steps": [
          "Ajukan dua pertanyaan sederhana bila pasien membuka mata",
          "Nilai suara yang keluar saat diberi rangsang nyeri",
          "Catat skor V"
        ],
        "redFlag": false
      },
      {
        "id": "respons-motorik",
        "title": "GCS: respons motorik (M)",
        "body": "Minta pasien melakukan dua perintah sederhana, misalnya mengepalkan tangan kiri lalu kanan. Kalau tidak bisa mengikuti perintah, nilai gerakannya saat diberi rangsang nyeri.\n\nBila respons kanan dan kiri berbeda, pakai yang terbaik untuk skor GCS dan laporkan perbedaannya.",
        "keyPoints": [
          "M6: mengikuti perintah",
          "M5: tangan menuju lokasi nyeri",
          "M4: menarik diri dari nyeri",
          "M3: fleksi abnormal, siku menekuk",
          "M2: ekstensi, siku lurus",
          "M1: tidak ada gerakan"
        ],
        "steps": [
          "Beri dua perintah gerakan sederhana",
          "Nilai gerakan saat diberi rangsang nyeri bila perintah tidak diikuti",
          "Catat respons terbaik sebagai skor M"
        ],
        "redFlag": false
      },
      {
        "id": "refleks-cahaya",
        "title": "Refleks cahaya",
        "body": "Lihat dulu ukuran dan bentuk kedua pupil. Arahkan senter dari samping ke satu mata, lalu lihat apakah pupil itu mengecil. Ini refleks langsung. Segera lihat mata seberangnya untuk menilai refleks konsensual, lalu ulangi dari sisi lain.\n\nCahaya dibawa N. II dan pupil dikecilkan N. III. Pusatnya di otak tengah.",
        "keyPoints": [
          "Normal: kedua pupil sama besar dan mengecil dengan cepat.",
          "Satu pupil lebar dan tidak bereaksi adalah tanda bahaya."
        ],
        "steps": [
          "Nilai ukuran kedua pupil",
          "Sinari satu mata dan nilai refleks langsung",
          "Nilai refleks konsensual di mata seberang",
          "Ulangi pada mata satunya"
        ],
        "redFlag": false
      },
      {
        "id": "refleks-kornea",
        "title": "Refleks kornea",
        "body": "Gulung ujung kapas atau tisu sampai runcing. Datangi mata dari samping supaya pasien tidak berkedip karena melihat tangan Anda. Sentuh pinggir kornea dengan lembut, lalu amati kedipan.\n\nSentuhan dibawa N. V dan kedipan dihasilkan N. VII. Pusatnya di pons. Lepas lensa kontak sebelum memeriksa pasien sungguhan.",
        "keyPoints": [
          "Normal: kedua mata berkedip saat satu kornea disentuh."
        ],
        "steps": [
          "Siapkan kapas atau tisu yang digulung",
          "Sentuh pinggir kornea dari samping",
          "Amati kedipan",
          "Ulangi pada mata satunya"
        ],
        "redFlag": false
      },
      {
        "id": "dolls-eye",
        "title": "Doll’s eye (refleks vestibulo-okular)",
        "body": "Berdiri di sisi kepala pasien dan pegang kedua pipinya. Buka kelopak mata dengan ibu jari supaya gerakan mata terlihat. Putar kepala ke satu sisi dengan hati-hati, amati mata, kembalikan ke tengah, lalu putar ke sisi lain.\n\nPada pasien koma dengan batang otak yang masih bekerja, kedua mata bergerak bersama ke arah yang berlawanan dengan putaran kepala.",
        "keyPoints": [
          "Normal pada pasien koma: mata bergerak berlawanan dengan putaran kepala.",
          "Abnormal: mata diam dan ikut arah kepala.",
          "Jangan dilakukan bila curiga cedera leher."
        ],
        "steps": [
          "Pastikan tidak ada cedera leher",
          "Pegang kedua pipi dari sisi kepala pasien",
          "Putar kepala ke satu sisi dan amati gerakan mata",
          "Kembalikan kepala ke tengah",
          "Ulangi ke sisi berlawanan"
        ],
        "redFlag": false
      },
      {
        "id": "laporan",
        "title": "Melaporkan hasil",
        "body": "Sebutkan skor tiap komponen dan totalnya, lalu hasil refleks di kedua sisi. Contoh: “GCS E2 V2 M3, total 7. Refleks cahaya langsung dan konsensual, refleks kornea, dan refleks vestibulo-okular positif di kedua sisi. Refleks batang otak masih baik.”\n\nGCS 8 atau kurang berarti kesadaran sangat menurun. Jalan napas pasien perlu diamankan dan pasien segera dikonsultasikan atau dirujuk.",
        "keyPoints": [
          "Skor GCS paling rendah 3 dan paling tinggi 15."
        ],
        "steps": [
          "Laporkan skor E, V, M, dan total",
          "Laporkan ketiga refleks di kedua sisi",
          "Simpulkan fungsi batang otak",
          "Cuci tangan setelah pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Kesalahan di stase ini biasanya soal urutan dan kelengkapan, bukan teknik yang sulit.",
        "keyPoints": [
          "Langsung memberi rangsang nyeri tanpa memanggil pasien.",
          "Memberi rangsang nyeri berulang kali untuk E, V, dan M.",
          "Lupa menilai refleks konsensual.",
          "Hanya memeriksa satu sisi.",
          "Memutar kepala tanpa menanyakan cedera leher.",
          "Hanya menyebut skor total."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Senter",
      "Kapas atau tisu yang digulung",
      "Manekin untuk refleks batang otak",
      "Handrub"
    ]
  },
  "simulasi": [
    {
      "id": "sulit-dibangunkan",
      "title": "Sulit dibangunkan sejak pagi",
      "intro": "Tn. Budi, 60 tahun, dibawa keluarganya karena sulit dibangunkan sejak pagi. Periksa GCS dan refleks batang otaknya, lalu laporkan hasilnya.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Memulai",
          "narration": "Tn. Budi berbaring dengan mata tertutup. Anaknya berdiri di samping tempat tidur.",
          "patient": "“Dari pagi Bapak dibangunkan tidak mau, Dok.” (diucapkan anak)",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, memastikan identitas, dan menanyakan riwayat jatuh atau cedera leher.",
              "feedback": "Tepat. Anaknya memastikan Tn. Budi tidak jatuh, jadi semua pemeriksaan aman dilakukan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung menekan sternum untuk melihat respons pasien.",
              "feedback": "Terlalu cepat. Identitas dan riwayat cedera perlu dipastikan dulu.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memberi salam dan memastikan nama pasien, lalu langsung memeriksa.",
              "feedback": "Sudah baik, tetapi riwayat cedera leher belum ditanyakan.",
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
          "title": "Menilai respons mata",
          "narration": "Mata Tn. Budi tetap tertutup saat Anda mengamatinya.",
          "choices": [
            {
              "id": "b",
              "text": "Membuka kelopak mata pasien dengan jari lalu mencatat E4.",
              "feedback": "Keliru. Yang dinilai adalah mata yang dibuka oleh pasien sendiri.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Langsung memberi rangsang nyeri karena mata tertutup.",
              "feedback": "Respons nyeri terlihat, tetapi respons terhadap suara terlewat.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Meminta pasien membuka mata dengan suara jelas, lalu menekan supraorbital bila tidak ada respons.",
              "feedback": "Tepat. Mata tidak terbuka saat dipanggil, tetapi terbuka saat dirangsang nyeri. Skornya E2.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menilai suara dan gerakan",
          "narration": "Saat dirangsang nyeri, Tn. Budi mengerang dan kedua sikunya menekuk.",
          "patient": "“Eeee…”",
          "choices": [
            {
              "id": "b",
              "text": "Mencatat V3 dan M5 karena pasien bersuara dan bergerak.",
              "feedback": "Keliru. V3 perlu ada kata, dan M5 perlu tangan yang menuju lokasi nyeri.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Mencatat V2 dan M3 dari rangsang nyeri yang sama.",
              "feedback": "Tepat. Erangan adalah V2 dan fleksi abnormal adalah M3. Pasien tidak perlu disakiti berulang kali.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Mengulang rangsang nyeri beberapa kali untuk memastikan skor.",
              "feedback": "Skornya bisa benar, tetapi pasien disakiti tanpa perlu.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Refleks cahaya",
          "narration": "Anda sudah mencuci tangan dan beralih ke manekin.",
          "choices": [
            {
              "id": "a",
              "text": "Menilai ukuran pupil, menyinari satu mata, melihat kedua pupil, lalu mengulang di mata satunya.",
              "feedback": "Tepat. Refleks langsung dan konsensual positif di kedua sisi.",
              "scores": {
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyinari kedua mata sekaligus dari depan.",
              "feedback": "Kurang tepat. Refleks langsung dan konsensual jadi tidak bisa dibedakan.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menyinari tiap mata dan hanya melihat pupil yang disinari.",
              "feedback": "Refleks konsensual belum dinilai.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Refleks kornea",
          "narration": "Anda memegang kapas yang sudah digulung runcing.",
          "choices": [
            {
              "id": "b",
              "text": "Menyentuh bulu mata sampai pasien berkedip.",
              "feedback": "Kurang tepat. Yang diuji adalah sentuhan pada kornea.",
              "scores": {
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menyentuh kornea satu sisi saja karena kedua mata sudah berkedip.",
              "feedback": "Tekniknya benar, tetapi sisi lain tetap harus diperiksa.",
              "scores": {
                "teknik": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Mendatangi mata dari samping, menyentuh pinggir kornea, lalu mengulang di sisi lain.",
              "feedback": "Tepat. Kedua mata berkedip di setiap sentuhan.",
              "scores": {
                "teknik": 2
              },
              "next": "s6",
              "best": true
            }
          ]
        },
        {
          "id": "s6",
          "title": "Doll’s eye",
          "narration": "Tidak ada riwayat cedera leher.",
          "choices": [
            {
              "id": "a",
              "text": "Memegang kedua pipi dari sisi kepala, memutar kepala ke tiap sisi, dan mengamati gerakan mata.",
              "feedback": "Tepat. Mata bergerak berlawanan dengan putaran kepala, artinya refleksnya baik.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Memutar kepala ke satu sisi, lalu menyimpulkan negatif karena mata tidak ikut arah kepala.",
              "feedback": "Terbalik. Mata yang bergerak berlawanan justru normal pada pasien koma.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Memutar kepala ke satu sisi dan menyimpulkan positif.",
              "feedback": "Simpulannya benar, tetapi sisi lain belum diperiksa.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Melaporkan hasil",
          "narration": "Penguji meminta hasil pemeriksaan.",
          "choices": [
            {
              "id": "b",
              "text": "“Pasien koma dan batang otaknya rusak.”",
              "feedback": "Keliru. Semua refleks batang otaknya positif.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“GCS E2 V2 M3, total 7. Refleks cahaya, kornea, dan vestibulo-okular positif di kedua sisi. Batang otak masih baik, pasien perlu penanganan segera.”",
              "feedback": "Tepat. Lengkap dan langsung bisa dipakai untuk tindakan berikutnya.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "“GCS 7, refleks batang otak positif.”",
              "feedback": "Benar, tetapi skor komponen dan kedua sisi belum disebut.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "jatuh-dari-motor",
      "title": "Tidak sadar setelah jatuh dari motor",
      "intro": "Seorang laki-laki 24 tahun dibawa setelah jatuh dari motor. Ia memakai collar neck. Periksa kesadaran dan refleks batang otaknya dengan aman.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Memulai",
          "narration": "Pasien berbaring, matanya tertutup. Jalan napasnya sudah ditangani tim.",
          "patient": "“Tadi sempat bangun sebentar, Dok, terus tidur lagi.” (diucapkan teman)",
          "choices": [
            {
              "id": "b",
              "text": "Melepas collar neck supaya pemeriksaan lebih mudah.",
              "feedback": "Berbahaya. Leher yang cedera bisa bergerak.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memastikan identitas, lalu langsung menilai GCS.",
              "feedback": "Urutannya cukup baik, tetapi kejadian dan risiko cedera belum digali.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Memastikan identitas lewat temannya, menanyakan kejadian, dan membiarkan collar neck terpasang.",
              "feedback": "Tepat. Leher dianggap cedera sampai terbukti tidak.",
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
          "title": "Menilai GCS",
          "narration": "Mata terbuka saat supraorbital ditekan. Pasien mengerang dan tangan kanannya menepis tangan Anda.",
          "patient": "“Uuuh…”",
          "choices": [
            {
              "id": "a",
              "text": "E2 V2 M5, total 9",
              "feedback": "Tepat. Tangan yang menepis berarti melokalisasi nyeri.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "E3 V3 M6, total 12",
              "feedback": "Keliru. Mata terbuka karena nyeri, tidak ada kata, dan pasien tidak mengikuti perintah.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "E2 V2 M4, total 8",
              "feedback": "Hampir. Tangan yang menuju lokasi nyeri adalah M5, bukan M4.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Refleks cahaya",
          "narration": "Pupil kanan lebih lebar. Saat mata kanan disinari, pupil kanan diam dan pupil kiri mengecil.",
          "choices": [
            {
              "id": "b",
              "text": "Mata kanan buta karena pupilnya tidak mengecil.",
              "feedback": "Keliru. Bila cahaya tidak tertangkap, pupil kiri juga tidak akan mengecil.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Pupil kanan tidak bereaksi, tetapi mata kanan masih menangkap cahaya. Mengarah ke gangguan N. III kanan.",
              "feedback": "Tepat. Pupil kiri ikut mengecil, jadi jalur masuk cahaya dari mata kanan masih baik.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Pupil kanan abnormal, tanpa penjelasan lain.",
              "feedback": "Benar, tetapi refleks konsensualnya bisa memberi petunjuk lebih.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Memilih pemeriksaan berikutnya",
          "narration": "Refleks kornea positif di kedua sisi.",
          "choices": [
            {
              "id": "b",
              "text": "Melakukan doll’s eye dengan cepat supaya lengkap.",
              "feedback": "Berbahaya. Kelengkapan tidak lebih penting daripada keselamatan pasien.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Menunda doll’s eye dan menyampaikan alasannya kepada penguji.",
              "feedback": "Tepat. Kepala tidak boleh diputar selama cedera leher belum disingkirkan.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Melewati doll’s eye tanpa mengatakan apa-apa.",
              "feedback": "Aman, tetapi penguji bisa mengira Anda lupa.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menanggapi temuan",
          "narration": "Pasien makin sulit dibangunkan.",
          "choices": [
            {
              "id": "b",
              "text": "Menunggu satu jam, lalu menilai ulang.",
              "feedback": "Terlambat. Kondisi ini gawat.",
              "scores": {
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mengulang refleks cahaya beberapa kali dulu sebelum melapor.",
              "feedback": "Memastikan temuan itu baik, tetapi jangan menunda laporan.",
              "scores": {
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Menilai ulang GCS dan segera melapor karena pupil tidak sama besar dan kesadaran menurun.",
              "feedback": "Tepat. Kombinasi ini bisa berarti tekanan di dalam kepala meningkat dan perlu penanganan segera.",
              "scores": {
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            }
          ]
        },
        {
          "id": "s6",
          "title": "Melaporkan hasil",
          "narration": "Dokter jaga datang dan meminta laporan singkat.",
          "choices": [
            {
              "id": "a",
              "text": "“Laki-laki 24 tahun, jatuh dari motor, GCS E2 V2 M5. Pupil kanan lebar dan tidak bereaksi. Doll’s eye ditunda karena curiga cedera leher.”",
              "feedback": "Tepat. Temuan terpenting dan alasan penundaan tersampaikan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Pasien kecelakaan, kondisinya kurang baik.”",
              "feedback": "Terlalu umum. Dokter jaga belum tahu apa yang harus ditangani.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“GCS 9, refleks kornea positif.”",
              "feedback": "Temuan pupil yang paling penting belum disebut.",
              "scores": {
                "komunikasi": 1,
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
      "id": "osce-fase-1-gcs-batang-otak",
      "title": "OSCE FASE 1 Pemeriksaan Kesadaran dengan GCS dan Pemeriksaan Refleks Batang Otak",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam dan memastikan identitas pasien",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Respons Mata Terbaik (E):",
          "competency": "PEMERIKSAAN KESADARAN DENGAN GCS (GLASGOW COMA SCALE)",
          "points": [
            "Peserta mengamati apakah mata terbuka secara spontan.",
            "Jika mata tertutup, peserta memberikan instruksi verbal kepada pasien untuk membuka mata. Jika mata pasien masih tertutup, peserta memberikan rangsangan nyeri (menekan area supraorbital atau sternum)",
            "Peserta mengamati ada atau tidaknya respons buka mata pada pasien.",
            "Respon pasien: Pasien membuka mata saat dirangsang nyeri (E2)"
          ]
        },
        {
          "id": "i3",
          "name": "Pemeriksaan Respons Verbal Terbaik (V):",
          "competency": "PEMERIKSAAN KESADARAN DENGAN GCS (GLASGOW COMA SCALE)",
          "points": [
            "Peserta bisa mengajukan dua pertanyaan sederhana (contohnya, nama pasien, waktu, lokasi) jika pasien membuka mata.",
            "Peserta memberikan rangsangan nyeri (menekan area supraorbital atau sternum), yang dilakukan simultan dengan menilai respons mata dan motoric.",
            "Peserta mengevaluasi respons verbal terbaik pasien.",
            "Respon pasien: Pasien mengerang (mengeluarkan suara “aaaaaa….” Atau “eeee…” setelah diberikan rangsangan nyeri (V2)"
          ]
        },
        {
          "id": "i4",
          "name": "Pemeriksaan Respons Motorik Terbaik (M):",
          "competency": "PEMERIKSAAN KESADARAN DENGAN GCS (GLASGOW COMA SCALE)",
          "points": [
            "Peserta bisa memberikan dua perintah motorik sederhana jika pasien membuka mata (misalnya, buat kepalan tangan kiri/kanan), lalu peserta menilai respons pasien.",
            "Jika pasien tidak dapat mengikuti perintah, berikan rangsangan nyeri yang sesuai dan nilai respons motorik terbaik, yang dilakukan simultan dengan menilai respons mata dan verbal.",
            "Respon pasien: pasien memfleksikan kedua sikunya setelah diberikan rangsangan nyeri (M3)"
          ]
        },
        {
          "id": "i5",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "PEMERIKSAAN REFLEKS BATANG OTAK"
        },
        {
          "id": "i6",
          "name": "Pemeriksaan Refleks pupil/cahaya: (dilakukan pada manekin)",
          "competency": "PEMERIKSAAN REFLEKS BATANG OTAK",
          "points": [
            "Peserta mengarahkan senter ke satu mata manekin, lalu evaluasi respons kontraksi pupil pada mata tersebut (Refleks pupil langsung).",
            "Secara segera, peserta mengarahkan senter ke mata yang berlawanan (kontralateral) untuk mendeteksi respons konsensual.",
            "Peserta mengulangi prosedur ini pada mata kontralateral.",
            "Evaluasi seharusnya mencakup penilaian ukuran pupil dan reaksi pupil."
          ]
        },
        {
          "id": "i7",
          "name": "Pemeriksaan Refleks Kornea: (dilakukan pada manekin)",
          "competency": "PEMERIKSAAN REFLEKS BATANG OTAK",
          "points": [
            "Sentuh dengan lembut pinggiran kornea (limbus kornea) menggunakan tisu yang digulung atau kapas, lalu amati respons kedipan yang timbul.",
            "Stimulus ini diulang pada kornea yang berlawanan (kontralateral)."
          ]
        },
        {
          "id": "i8",
          "name": "Pemeriksaan Refleks Vestibulo-okular/Doll’s eye phenomenon: (dilakukan pada manekin)",
          "competency": "PEMERIKSAAN REFLEKS BATANG OTAK",
          "points": [
            "Peserta memposisikan diri di sisi kepala pasien, memegang pipi kanan kiri pasien dengan kedua tangan pemeriksa",
            "Peserta dengan berhati-hati memutar kepala ke salah satu sisi dan amati respons gerakan mata, lalu mengembalikan kepala ke posisi normal/netral.",
            "Peserta mengulangi prosedur ini dengan memutar kepala ke sisi yang berlawanan.",
            "Peserta mengamati gerakan bersama (konjugat) dari kedua mata selama prosedur ini."
          ]
        },
        {
          "id": "i9",
          "name": "Peserta melaporkan Skor GCS (baik sebagai skor total maupun skor individu dari setiap komponen) = GCS total",
          "competency": "PENYAMPAIAN HASIL PEMERIKSAAN"
        },
        {
          "id": "i10",
          "name": "Peserta melaporkan bahwa refleks cahaya/pupil direk dan konsensual, refleks kornea, dan refleks vestibulo-okular bilateral positif, menunjukkan refleks batang otak intak",
          "competency": "PENYAMPAIAN HASIL PEMERIKSAAN"
        },
        {
          "id": "i11",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak",
            "membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 5 (GCS dan Refleks batang otak) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – GCS dan Refleks Batang Otak (2024)",
      "url": "https://drive.google.com/file/d/1hTOAlYoHfv0RynOgm7dUgWE-kLLLCRPe/view"
    }
  ]
};

export default content;

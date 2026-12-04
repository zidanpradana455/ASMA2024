// Konten skill baby-delivery. Pretest, materi, dan simulasi dari content-src/konten/baby-delivery.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Kala II dimulai saat …",
      "options": [
        "Pembukaan lengkap",
        "Ketuban pecah",
        "His pertama muncul",
        "Bayi lahir"
      ],
      "answer": 0,
      "explanation": "Kala II berlangsung dari pembukaan lengkap sampai bayi lahir."
    },
    {
      "id": "q2",
      "question": "Ibu dipimpin mengejan saat …",
      "options": [
        "Kontraksi sudah selesai",
        "Ibu merasa lapar",
        "Denyut jantung janin dihitung",
        "Ada kontraksi"
      ],
      "answer": 3,
      "explanation": "Di antara kontraksi ibu beristirahat dan minum."
    },
    {
      "id": "q3",
      "question": "Pada checklist 2024, DJJ dipantau …",
      "options": [
        "Hanya sebelum ibu mengejan",
        "Setiap selesai kontraksi",
        "Setiap 2 jam",
        "Setelah kepala lahir"
      ],
      "answer": 1,
      "explanation": "Pemantauan ini membantu menemukan janin yang tidak pulih setelah kontraksi."
    },
    {
      "id": "q4",
      "question": "Saat kepala lahir, tangan penolong …",
      "options": [
        "Menarik kepala sekuat mungkin supaya bayi segera lahir",
        "Menahan perineum dan menjaga kepala tidak keluar terlalu cepat",
        "Menekan perut ibu dari atas",
        "Memutar kepala bayi berulang kali"
      ],
      "answer": 1,
      "explanation": "Kepala yang keluar perlahan mengurangi robekan perineum."
    },
    {
      "id": "q5",
      "question": "Tali pusat melilit leher dengan longgar. Tindakannya …",
      "options": [
        "Langsung memotong tali pusat",
        "Mendorong kepala kembali",
        "Menarik bayi lebih cepat",
        "Melonggarkannya melewati kepala bayi"
      ],
      "answer": 3,
      "explanation": "Tali pusat dijepit dan dipotong hanya bila lilitannya erat."
    },
    {
      "id": "q6",
      "question": "Oksitosin setelah bayi lahir diberikan …",
      "options": [
        "10 IU intramuskular di paha luar",
        "10 IU intravena cepat di lengan",
        "5 IU subkutan di perut",
        "20 IU intramuskular di bokong"
      ],
      "answer": 0,
      "explanation": "Oksitosin membantu rahim berkontraksi dan mengurangi perdarahan."
    },
    {
      "id": "q7",
      "question": "Sebelum memberi oksitosin, pastikan …",
      "options": [
        "Plasenta sudah lahir",
        "Ibu sudah makan",
        "Tidak ada bayi kedua",
        "Bayi sudah selesai menyusu"
      ],
      "answer": 2,
      "explanation": "Kontraksi kuat berbahaya bila masih ada bayi di dalam rahim."
    },
    {
      "id": "q8",
      "question": "Tanda plasenta sudah lepas adalah …",
      "options": [
        "Ibu merasa mengantuk setelah kelelahan mengejan",
        "Rahim menjadi lembek",
        "Tali pusat berhenti berdenyut",
        "Tali pusat memanjang dan darah keluar tiba-tiba"
      ],
      "answer": 3,
      "explanation": "Bentuk dan tinggi rahim juga berubah."
    },
    {
      "id": "q9",
      "question": "Saat tali pusat ditarik terkendali, tangan satunya …",
      "options": [
        "Menahan rahim ke arah dorsokranial",
        "Menekan fundus ke bawah",
        "Memijat betis ibu",
        "Menahan kepala bayi"
      ],
      "answer": 0,
      "explanation": "Menahan rahim mencegah rahim ikut terbalik keluar."
    },
    {
      "id": "q10",
      "question": "Setelah plasenta lahir, rahim masih lembek. Tindakan pertama adalah …",
      "options": [
        "Menjahit perineum",
        "Masase fundus",
        "Memandikan bayi",
        "Meminta ibu berjalan"
      ],
      "answer": 1,
      "explanation": "Rahim yang lembek adalah penyebab utama perdarahan setelah melahirkan."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "anamnesis",
        "title": "Anamnesis singkat",
        "body": "Ibu sedang kesakitan, jadi bertanyalah singkat dan jelas di antara kontraksi.",
        "steps": [
          "Beri salam dan tanyakan identitas",
          "Tanyakan keluhan utama",
          "Tanyakan usia kehamilan dan kehamilan keberapa",
          "Tanyakan kapan kontraksi mulai, ketuban pecah, dan gerak janin",
          "Tanyakan persalinan sebelumnya, penyakit, dan alergi",
          "Jelaskan prosedur dan minta persetujuan"
        ],
        "redFlag": false
      },
      {
        "id": "persiapan",
        "title": "Persiapan alat, diri, dan ibu",
        "body": "Siapkan alat untuk ibu dan bayi sebelum ibu mulai mengejan. Alat resusitasi harus siap walaupun persalinan tampak normal.",
        "steps": [
          "Siapkan set persalinan dan obat",
          "Siapkan alat resusitasi neonatus",
          "Nyalakan lampu",
          "Pakai apron dan pelindung, cuci tangan, pakai sarung tangan steril",
          "Posisikan ibu litotomi",
          "Kosongkan kandung kemih"
        ],
        "redFlag": false
      },
      {
        "id": "memastikan-kala",
        "title": "Memastikan kala II",
        "body": "Periksa kontraksi dan DJJ, lalu lakukan pemeriksaan dalam di antara kontraksi.",
        "keyPoints": [
          "DJJ normal sekitar 120–160 per menit.",
          "Tanda kala II: pembukaan lengkap, ingin mengejan, perineum menonjol."
        ],
        "steps": [
          "Nilai kontraksi: jumlah dalam 10 menit, lama, dan kekuatan",
          "Hitung DJJ",
          "Lakukan pemeriksaan dalam: pembukaan, ketuban, dan turunnya kepala"
        ],
        "redFlag": false
      },
      {
        "id": "memimpin-mengejan",
        "title": "Memimpin mengejan",
        "body": "Ajari ibu menarik napas, menempelkan dagu ke dada, lalu mengejan seperti BAB saat kontraksi. Minta ibu beristirahat saat kontraksi hilang.",
        "steps": [
          "Latih cara mengejan",
          "Siapkan linen di bawah bokong dan handuk di perut ibu",
          "Pimpin mengejan saat kontraksi",
          "Minta asisten mengecek DJJ setiap selesai kontraksi"
        ],
        "redFlag": false
      },
      {
        "id": "melahirkan-kepala",
        "title": "Melahirkan kepala",
        "body": "Satu tangan menahan perineum dengan kain, tangan lain menjaga kepala tetap menunduk supaya keluar perlahan. Begitu kepala lahir, minta ibu berhenti mengejan dan bernapas pendek.",
        "steps": [
          "Tahan perineum dan kendalikan kepala",
          "Seka hidung dan mulut bayi, isap bila perlu",
          "Periksa lilitan tali pusat",
          "Lilitan longgar: lewatkan di atas kepala",
          "Lilitan erat: jepit di dua tempat, potong di antaranya"
        ],
        "redFlag": false
      },
      {
        "id": "melahirkan-badan",
        "title": "Bahu, badan, dan penilaian bayi",
        "body": "Tunggu kepala berputar sendiri. Pegang kepala di kedua sisi, arahkan perlahan ke bawah untuk bahu depan, lalu ke atas untuk bahu belakang. Susuri badan sampai kaki.",
        "keyPoints": [
          "Bayi tidak bernapas atau lemas: segera resusitasi."
        ],
        "steps": [
          "Lahirkan bahu depan, lalu bahu belakang",
          "Susuri badan sampai kaki",
          "Nilai cepat: menangis atau bernapas, dan tonus otot",
          "Letakkan bayi di perut ibu dan keringkan",
          "Jepit dan potong tali pusat",
          "Anjurkan ibu memeluk bayi dan mulai menyusui"
        ],
        "redFlag": false
      },
      {
        "id": "kala-tiga",
        "title": "Melahirkan plasenta",
        "body": "Pastikan tidak ada bayi kedua, lalu beri oksitosin secepatnya setelah bayi lahir. Tarik tali pusat hanya saat rahim berkontraksi dan tangan lain menahan rahim.",
        "keyPoints": [
          "Plasenta belum lahir dalam 30 menit perlu tindakan lanjut."
        ],
        "steps": [
          "Beri oksitosin 10 IU intramuskular di paha luar",
          "Cari tanda plasenta lepas",
          "Tarik tali pusat terkendali sambil menahan rahim ke dorsokranial",
          "Periksa kelengkapan plasenta dan selaput",
          "Masase fundus sampai keras"
        ],
        "redFlag": false
      },
      {
        "id": "edukasi",
        "title": "Edukasi setelah melahirkan",
        "body": "Pilih pesan yang paling penting karena ibu sudah lelah.",
        "keyPoints": [
          "Menyusui sesering mungkin",
          "Menjaga kebersihan dan mengganti pembalut",
          "Makan, minum, dan BAK seperti biasa",
          "Segera lapor bila darah sangat banyak, pusing berat, atau demam"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Ada 26 item, jadi hafalkan alurnya: ibu siap, bayi lahir, plasenta lahir, rahim keras.",
        "keyPoints": [
          "Menyuruh ibu mengejan tanpa kontraksi.",
          "Lupa mengosongkan kandung kemih.",
          "Lupa memeriksa lilitan tali pusat.",
          "Oksitosin terlambat diberikan.",
          "Menarik tali pusat tanpa menahan rahim.",
          "Tidak memeriksa kelengkapan plasenta."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Set persalinan: klem, gunting tali pusat, gunting episiotomi",
      "Lampu ginekologi",
      "Oksitosin 10 IU dan lidokain",
      "Kassa dan linen steril",
      "Kateter",
      "Handuk bersih",
      "Apron, masker, kacamata pelindung, sarung tangan steril",
      "Alat resusitasi neonatus"
    ]
  },
  "simulasi": [
    {
      "id": "ingin-mengejan",
      "title": "Hamil cukup bulan, ingin mengejan",
      "intro": "Ny. Dewi, 27 tahun, hamil anak kedua, 39 minggu. Ia kenceng-kenceng sejak subuh dan sekarang ingin mengejan.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Memulai",
          "narration": "Ny. Dewi memegang tangan suaminya.",
          "patient": "“Dok, saya sudah ingin mengejan!”",
          "choices": [
            {
              "id": "b",
              "text": "“Silakan mengejan.”",
              "feedback": "Pembukaannya belum dipastikan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menenangkan ibu, memintanya bernapas pendek, lalu bertanya singkat dan meminta persetujuan periksa.",
              "feedback": "Tepat. Anak pertama lahir normal dan tidak ada penyakit.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "Bertanya panjang lebar tentang riwayat keluarga.",
              "feedback": "Informasinya bisa berguna, tetapi waktunya tidak tepat.",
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
          "title": "Memastikan kala II",
          "narration": "Kontraksi 4 kali dalam 10 menit.",
          "choices": [
            {
              "id": "b",
              "text": "Langsung memotong perineum.",
              "feedback": "Tidak ada alasan untuk episiotomi.",
              "scores": {
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Melakukan pemeriksaan dalam saja.",
              "feedback": "Pembukaan diketahui, tetapi DJJ belum.",
              "scores": {
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menghitung DJJ dan melakukan pemeriksaan dalam di antara kontraksi.",
              "feedback": "Tepat. DJJ 140 per menit, pembukaan lengkap, ketuban jernih.",
              "scores": {
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Memimpin mengejan",
          "narration": "Kontraksi baru saja hilang.",
          "patient": "“Saya terus mengejan ya?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta ibu istirahat dan minum, mengecek DJJ, lalu mengejan lagi saat kontraksi.",
              "feedback": "Tepat. Tenaga ibu tersimpan dan janin dipantau.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta ibu terus mengejan.",
              "feedback": "Ibu kelelahan dan bayi tidak maju.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Meminta ibu istirahat.",
              "feedback": "Benar, tetapi DJJ perlu dicek.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Kepala lahir",
          "narration": "Kepala mulai tampak.",
          "choices": [
            {
              "id": "b",
              "text": "Menarik kepala keluar dengan cepat.",
              "feedback": "Perineum bisa robek berat dan bayi cedera.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menahan perineum, lalu langsung melahirkan bahu.",
              "feedback": "Perineum terjaga, tetapi tali pusat belum diperiksa.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Menahan perineum, menjaga kepala keluar perlahan, menyeka wajah, lalu memeriksa tali pusat.",
              "feedback": "Tepat. Tidak ada lilitan.",
              "scores": {
                "teknik": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Bayi lahir",
          "narration": "Bayi menangis kuat.",
          "patient": "“Bayi saya sehat?”",
          "choices": [
            {
              "id": "b",
              "text": "Membawa bayi untuk dimandikan dulu.",
              "feedback": "Bayi bisa kedinginan dan menyusu dini tertunda.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Menjawab ibu, mengeringkan bayi di perutnya, memotong tali pusat, memulai menyusu dini, dan memberi oksitosin setelah memastikan tidak ada bayi kedua.",
              "feedback": "Tepat. Bayi dan ibu sama-sama ditangani.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "Meletakkan bayi di dada ibu dan menunggu plasenta.",
              "feedback": "Kontak kulit dimulai, tetapi oksitosin terlambat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Plasenta",
          "narration": "Tali pusat memanjang dan ada semburan darah.",
          "choices": [
            {
              "id": "a",
              "text": "Menarik tali pusat terkendali sambil menahan rahim, memeriksa plasenta, lalu masase fundus.",
              "feedback": "Tepat. Plasenta lengkap dan rahim keras.",
              "scores": {
                "teknik": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "Menekan fundus kuat-kuat sambil menarik tali pusat.",
              "feedback": "Rahim bisa terbalik keluar.",
              "scores": {
                "teknik": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Menarik tali pusat dengan benar, lalu langsung merapikan alat.",
              "feedback": "Plasenta dan rahim masih harus diperiksa.",
              "scores": {
                "teknik": 1
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "lilitan-dan-rahim-lembek",
      "title": "Persalinan anak pertama",
      "intro": "Ny. Nanda, 24 tahun, hamil anak pertama, 40 minggu. Pembukaan sudah lengkap dan kepala bayi baru saja lahir.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Memeriksa tali pusat",
          "narration": "Tali pusat melilit leher dengan erat dan tidak bisa dilonggarkan.",
          "choices": [
            {
              "id": "b",
              "text": "Menarik bayi lebih kuat.",
              "feedback": "Lilitan bisa makin mengencang.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Meminta ibu berhenti mengejan, menjepit tali pusat di dua tempat, lalu memotong di antaranya.",
              "feedback": "Tepat. Bayi bisa dilahirkan tanpa tertahan.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "Memotong tali pusat tanpa dijepit.",
              "feedback": "Berbahaya. Bayi bisa kehilangan banyak darah.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Melahirkan badan",
          "narration": "Tali pusat sudah dipotong.",
          "patient": "“Boleh mengejan lagi?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta ibu mengejan, melahirkan bahu depan lalu belakang, dan menyusuri badan.",
              "feedback": "Tepat. Bayi lahir dengan lancar.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Menarik lengan bayi yang terlihat.",
              "feedback": "Saraf dan tulang bayi bisa cedera.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Melahirkan bahu dan badan tanpa memberi arahan.",
              "feedback": "Tekniknya benar, tetapi ibu perlu tahu kapan mengejan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menilai bayi",
          "narration": "Bayi menangis dan menggerakkan kaki.",
          "choices": [
            {
              "id": "b",
              "text": "Melakukan ventilasi karena tadi ada lilitan.",
              "feedback": "Tidak perlu. Bayi sudah bernapas baik.",
              "scores": {
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Mengeringkan bayi, lalu mengamatinya 10 menit.",
              "feedback": "Bayi terpantau, tetapi oksitosin ibu tertunda.",
              "scores": {
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Mengeringkan bayi, meletakkannya di dada ibu, lalu memberi oksitosin ke ibu.",
              "feedback": "Tepat. Bayi tidak perlu resusitasi.",
              "scores": {
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            }
          ]
        },
        {
          "id": "s4",
          "title": "Menilai rahim",
          "narration": "Plasenta lahir lengkap. Rahim lembek dan darah terus mengalir.",
          "choices": [
            {
              "id": "a",
              "text": "Rahim tidak berkontraksi, risiko perdarahan",
              "feedback": "Tepat. Ini perlu ditangani segera.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Normal setelah melahirkan",
              "feedback": "Keliru. Rahim seharusnya keras.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Robekan perineum",
              "feedback": "Perlu diperiksa juga, tetapi rahim lembek lebih menjelaskan.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menangani",
          "narration": "Ny. Nanda mulai pucat.",
          "patient": "“Saya pusing.”",
          "choices": [
            {
              "id": "b",
              "text": "Meminta ibu duduk dan minum teh.",
              "feedback": "Penyebabnya tidak ditangani.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Memanggil bantuan, masase fundus, memastikan kandung kemih kosong, dan memantau tanda vital.",
              "feedback": "Tepat. Rahim mulai mengeras dan perdarahan berkurang.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "Melakukan masase fundus sendirian.",
              "feedback": "Tindakannya benar, tetapi bantuan harus segera dipanggil.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menjelaskan",
          "narration": "Kondisi ibu membaik.",
          "patient": "“Tadi kenapa, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Ibu hampir meninggal tadi.”",
              "feedback": "Membuat ibu ketakutan.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Menjelaskan rahim sempat kurang berkontraksi, sekarang membaik, dan ibu akan dipantau ketat.",
              "feedback": "Tepat. Ibu paham tanpa dibuat panik.",
              "scores": {
                "komunikasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "“Sudah tidak apa-apa.”",
              "feedback": "Menenangkan, tetapi belum menjawab pertanyaannya.",
              "scores": {
                "komunikasi": 1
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
      "id": "osce-fase-1-baby-delivery",
      "title": "OSCE FASE 1 Sistem Reproduksi - Baby Delivery",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan terkait dengan keluhan utama pasien",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "Melakukan anamnesis singkat",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i4",
          "name": "Melakukan informed consent",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i5",
          "name": "Menyiapkan instrument untuk persalinan (lampu ginekologi, partus set, lidokain, oksitosin, kassa, linen steril, gunting episiotomy, gunting benang, kateter) dan instrument untuk resusitasi neonatus",
          "competency": "PERSIAPAN"
        },
        {
          "id": "i6",
          "name": "Mempersiapkan diri, mencuci tangan, memakai sarung tangan steril dan apron",
          "competency": "PERSIAPAN"
        },
        {
          "id": "i7",
          "name": "Melakukan persiapan pada pasien: memposisikan posisi litotomi dan mengosongkan kandung kemih",
          "competency": "PERSIAPAN"
        },
        {
          "id": "i8",
          "name": "Melakukan pemeriksaan abdomen: HIS, DJJ",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Melakukan pemeriksaan dalam untuk memastikan kala",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Melatih pasien untuk mengejan. Ibu mengejan saat ada kontraksi.",
          "competency": "PERSALINAN"
        },
        {
          "id": "i11",
          "name": "Meminta asisten untuk monitoring DJJ setiap SELESAI kontraksi",
          "competency": "PERSALINAN"
        },
        {
          "id": "i12",
          "name": "Menyiapkan linen di bawah bokong ibu dan handuk bersih di perut ibu",
          "competency": "PERSALINAN"
        },
        {
          "id": "i13",
          "name": "Memimpin meneran saat ada KONTRAKSI",
          "competency": "PERSALINAN"
        },
        {
          "id": "i14",
          "name": "Membantu lahirnya kepala",
          "competency": "PERSALINAN"
        },
        {
          "id": "i15",
          "name": "Menyeka hidung dan mulut bayi, menghisap jika perlu",
          "competency": "PERSALINAN"
        },
        {
          "id": "i16",
          "name": "Memeriksa lilitan tali pusat dan menggunting tali pusat jika terdapat lilitan erat di leher bayi",
          "competency": "PERSALINAN"
        },
        {
          "id": "i17",
          "name": "Membantu melahirkan bahu dan badan",
          "competency": "PERSALINAN"
        },
        {
          "id": "i18",
          "name": "Menilai bayi dengan cepat, kemudian meletakkan bayi di atas perut ibu",
          "competency": "PERSALINAN"
        },
        {
          "id": "i19",
          "name": "Menjepit dan memotong tali pusat",
          "competency": "PERSALINAN"
        },
        {
          "id": "i20",
          "name": "Menganjurkan ibu memeluk bayi dan inisiasi menyusui dini",
          "competency": "PERSALINAN"
        },
        {
          "id": "i21",
          "name": "Memberikan Oksitosin 10 IU i.m. di lateral paha segera setelah bayi lahir (simulasi)",
          "competency": "PERSALINAN"
        },
        {
          "id": "i22",
          "name": "Melakukan traksi tali pusat terkendali sambil menekan perlahan uterus ke arah dorsokranial (sambil melihat tanda pelepasan plasenta: perubahan bentuk dan tinggi uterus; pemanjangan tali pusat, dan keluarnya darah)",
          "competency": "PERSALINAN"
        },
        {
          "id": "i23",
          "name": "Memeriksa lengkapnya plasenta setelah lahir",
          "competency": "PERSALINAN"
        },
        {
          "id": "i24",
          "name": "Massase uterus hingga uterus berkontraksi keras",
          "competency": "PERSALINAN"
        },
        {
          "id": "i25",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i26",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 10 (Baby Delivery) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Baby Delivery (2024)",
      "url": "https://drive.google.com/file/d/16hWVJjxUg-fWjochcgBonCxKDwvRdYuq/view"
    },
    {
      "title": "Checklist OSCE Fase I – Baby Delivery (2021)",
      "url": "https://drive.google.com/file/d/1sCSS79UuOvKQ-3T2yh2KjT_0xo_pWKdq/view"
    }
  ]
};

export default content;

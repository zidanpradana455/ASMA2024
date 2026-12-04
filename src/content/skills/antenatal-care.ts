// Konten skill antenatal-care. Pretest, materi, dan simulasi dari content-src/konten/antenatal-care.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "HPHT 10 Januari 2026. Perkiraan lahir menurut rumus Naegele adalah …",
      "options": [
        "10 Oktober 2026",
        "17 September 2026",
        "3 November 2026",
        "17 Oktober 2026"
      ],
      "answer": 3,
      "explanation": "Tanggal ditambah 7 dan bulan dikurangi 3."
    },
    {
      "id": "q2",
      "question": "Leopold 1 menentukan …",
      "options": [
        "Letak punggung janin",
        "Tinggi fundus dan bagian janin di fundus",
        "Apakah kepala sudah masuk panggul",
        "Denyut jantung janin"
      ],
      "answer": 1,
      "explanation": "Punggung dicari di Leopold 2, dan masuknya kepala di Leopold 4."
    },
    {
      "id": "q3",
      "question": "Di fundus teraba bagian bulat, keras, dan melenting. Ini adalah …",
      "options": [
        "Bokong",
        "Kepala",
        "Punggung",
        "Plasenta"
      ],
      "answer": 1,
      "explanation": "Bokong terasa lebih lunak dan tidak melenting."
    },
    {
      "id": "q4",
      "question": "Pada Leopold 2 sisi kiri teraba rata, keras, dan memanjang. Ini adalah …",
      "options": [
        "Tangan dan kaki",
        "Kepala",
        "Bokong",
        "Punggung"
      ],
      "answer": 3,
      "explanation": "Tangan dan kaki terasa sebagai bagian kecil-kecil."
    },
    {
      "id": "q5",
      "question": "Pemeriksa menghadap kaki ibu pada …",
      "options": [
        "Leopold 4",
        "Leopold 1",
        "Leopold 2",
        "Leopold 3"
      ],
      "answer": 0,
      "explanation": "Pada Leopold 1 sampai 3 pemeriksa menghadap wajah ibu."
    },
    {
      "id": "q6",
      "question": "Kedua tangan divergen pada Leopold 4. Artinya …",
      "options": [
        "Kepala belum masuk panggul",
        "Letak janin melintang",
        "Kepala sudah masuk panggul",
        "Janin kembar"
      ],
      "answer": 2,
      "explanation": "Tangan konvergen berarti kepala belum masuk panggul."
    },
    {
      "id": "q7",
      "question": "DJJ paling jelas terdengar di …",
      "options": [
        "Sisi tangan dan kaki janin",
        "Atas fundus",
        "Pusar ibu",
        "Sisi punggung janin"
      ],
      "answer": 3,
      "explanation": "Punggung menempel ke dinding rahim sehingga suara lebih mudah terdengar."
    },
    {
      "id": "q8",
      "question": "Nadi ibu diraba saat menghitung DJJ untuk …",
      "options": [
        "Memastikan yang terdengar bukan nadi ibu",
        "Menghitung tekanan darah ibu tanpa tensimeter",
        "Menilai kontraksi",
        "Memperkirakan usia kehamilan"
      ],
      "answer": 0,
      "explanation": "Keduanya bisa tertukar bila nadi ibu sedang cepat."
    },
    {
      "id": "q9",
      "question": "Sisi angka pita ukur menghadap ke perut supaya …",
      "options": [
        "Pita tidak mudah putus",
        "Hasil tidak terpengaruh perkiraan",
        "Perut ibu tidak dingin",
        "Angka lebih mudah dibaca"
      ],
      "answer": 1,
      "explanation": "Pengukuran dilakukan dua kali."
    },
    {
      "id": "q10",
      "question": "Ibu hamil 34 minggu sakit kepala berat, pandangan kabur, dan TD 160/110. Tindakannya …",
      "options": [
        "Kontrol sebulan lagi",
        "Diminta tidur lebih awal",
        "Segera dirujuk",
        "Diberi vitamin"
      ],
      "answer": 2,
      "explanation": "Gejala ini mengarah ke preeklamsia berat."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "anamnesis-kehamilan",
        "title": "Anamnesis kehamilan sekarang",
        "body": "Mulai dengan pertanyaan terbuka tentang maksud kedatangannya. Pastikan HPHT untuk menghitung usia kehamilan dan perkiraan lahir.",
        "keyPoints": [
          "Perkiraan lahir: tanggal HPHT + 7, bulan − 3, tahun + 1 bila perlu."
        ],
        "steps": [
          "Beri salam dan tanyakan maksud kedatangan",
          "Tanyakan identitas, umur, kehamilan keberapa, HPHT, dan lama menikah",
          "Tanyakan kontraksi, ketuban, gerak janin, dan perdarahan",
          "Tanyakan riwayat kontrol dan obat"
        ],
        "redFlag": false
      },
      {
        "id": "anamnesis-riwayat",
        "title": "Riwayat dan persetujuan",
        "body": "Riwayat sebelumnya membantu mengenali kehamilan yang berisiko. Tutup dengan penjelasan dan persetujuan.",
        "steps": [
          "Tanyakan persalinan dahulu: cara, berat bayi, dan penyulit",
          "Tanyakan keguguran",
          "Tanyakan penyakit, operasi, dan alergi",
          "Tanyakan penyakit keluarga",
          "Tanyakan kontrasepsi, imunisasi, pekerjaan, rokok, dan alkohol",
          "Jelaskan pemeriksaan dan minta persetujuan"
        ],
        "redFlag": false
      },
      {
        "id": "persiapan",
        "title": "Persiapan pemeriksaan",
        "body": "Minta ibu berkemih dulu. Saat berbaring, kaki bisa ditekuk supaya perut rileks. Hentikan bila ibu pusing, lalu miringkan ke kiri.",
        "steps": [
          "Cuci tangan",
          "Periksa tanda vital dan hitung IMT",
          "Baringkan ibu, buka perut, dan tutup bagian bawah badan",
          "Berdiri di kanan ibu"
        ],
        "redFlag": false
      },
      {
        "id": "leopold-1",
        "title": "Leopold 1: fundus",
        "body": "Menghadap wajah ibu. Cari batas atas rahim, lalu rasakan bagian janin di sana.",
        "keyPoints": [
          "Bulat dan keras: kepala",
          "Bulat dan lunak: bokong",
          "Kosong: letak melintang"
        ],
        "steps": [
          "Letakkan sisi telunjuk kiri di atas fundus",
          "Sebutkan tinggi fundus",
          "Tekan fundus bergantian dengan kedua tangan",
          "Sebutkan bagian janin"
        ],
        "redFlag": false
      },
      {
        "id": "leopold-2",
        "title": "Leopold 2: sisi rahim",
        "body": "Letakkan tangan di kedua sisi perut. Satu tangan menahan, tangan lain meraba dari atas ke bawah.",
        "keyPoints": [
          "Rata, keras, memanjang: punggung",
          "Kecil dan banyak: tangan dan kaki"
        ],
        "steps": [
          "Raba kedua sisi dari atas ke bawah",
          "Sebutkan letak punggung",
          "Sebutkan letak bagian kecil"
        ],
        "redFlag": false
      },
      {
        "id": "leopold-3-4",
        "title": "Leopold 3 dan 4: bagian bawah",
        "body": "Pada Leopold 3, pegang bagian bawah janin di atas simfisis dengan satu tangan. Untuk Leopold 4, berbalik menghadap kaki ibu dan arahkan kedua tangan ke pintu atas panggul.",
        "keyPoints": [
          "Konvergen: belum masuk panggul",
          "Divergen: sudah masuk panggul",
          "Belakang kepala di bawah: tonjolan searah tangan dan kaki",
          "Wajah di bawah: tonjolan searah punggung"
        ],
        "steps": [
          "Leopold 3: sebutkan bagian terbawah janin",
          "Leopold 4: letakkan ujung jari di tepi atas simfisis",
          "Sebutkan letak tonjolan kepala",
          "Gerakkan kedua tangan ke bawah",
          "Sebutkan apakah kepala sudah masuk panggul"
        ],
        "redFlag": false
      },
      {
        "id": "tfu-djj",
        "title": "Mengukur fundus dan DJJ",
        "body": "Ukur dari tepi atas simfisis ke fundus dengan sisi angka menghadap ke bawah. Setelah itu dengarkan DJJ di sisi punggung selama 1 menit.",
        "keyPoints": [
          "Usia 20–36 minggu: tinggi fundus dalam cm kira-kira sama dengan usia kehamilan, selisih sampai 2 cm",
          "Berat janin bila kepala belum masuk panggul: (tinggi fundus − 13) × 155 gram",
          "Berat janin bila kepala sudah masuk panggul: (tinggi fundus − 11) × 155 gram",
          "DJJ normal: 120–160 per menit"
        ],
        "steps": [
          "Ukur tinggi fundus dua kali",
          "Perkirakan berat janin",
          "Hitung DJJ 1 menit sambil meraba nadi ibu",
          "Sebutkan frekuensi, kekuatan, dan keteraturannya"
        ],
        "redFlag": false
      },
      {
        "id": "edukasi",
        "title": "Hasil dan edukasi",
        "body": "Sampaikan hasil dengan bahasa sederhana, lalu pastikan ibu tahu kapan harus ke fasilitas kesehatan.",
        "keyPoints": [
          "Tanda persalinan: kontraksi makin sering, lendir darah, atau ketuban pecah",
          "Tanda bahaya: perdarahan, sakit kepala berat, pandangan kabur, kejang, demam, atau gerak janin berkurang"
        ],
        "steps": [
          "Jelaskan hasil",
          "Jelaskan tanda persalinan",
          "Jelaskan tanda bahaya",
          "Tentukan jadwal kontrol",
          "Cuci tangan"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Penguji hanya bisa menilai temuan yang Anda sebutkan.",
        "keyPoints": [
          "Meraba tanpa menyebutkan hasil.",
          "Tidak berbalik menghadap kaki ibu di Leopold 4.",
          "Tertukar antara konvergen dan divergen.",
          "Pita ukur menampilkan angka.",
          "Menghitung DJJ kurang dari 1 menit.",
          "Lupa meraba nadi ibu."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Pita ukur",
      "Fetoskop Laennec atau Doppler",
      "Tensimeter, stetoskop, dan termometer",
      "Timbangan dan pengukur tinggi badan",
      "Selimut penutup",
      "Jam",
      "Handrub"
    ]
  },
  "simulasi": [
    {
      "id": "kontrol-36-minggu",
      "title": "Kontrol hamil 36 minggu",
      "intro": "Ny. Ayu, 26 tahun, hamil anak pertama, 36 minggu, datang untuk kontrol rutin.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Anamnesis",
          "narration": "Ny. Ayu tersenyum.",
          "patient": "“Saya mau kontrol, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Langsung memeriksa perut.",
              "feedback": "Anamnesis dan persetujuan belum ada.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan gerak janin.",
              "feedback": "Penting, tetapi tanda bahaya lain belum ditanyakan.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menanyakan kondisi dan harapannya, lalu kontraksi, ketuban, gerak janin, perdarahan, dan riwayat.",
              "feedback": "Tepat. Gerak janin aktif dan tidak ada keluhan.",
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
          "title": "Menyiapkan ibu",
          "narration": "Tanda vital normal.",
          "patient": "“Baju saya dibuka semua?”",
          "choices": [
            {
              "id": "a",
              "text": "“Bagian perut saja, Bu.” lalu menutup bagian bawah badan dan berdiri di kanannya.",
              "feedback": "Tepat. Privasinya terjaga.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "“Iya, supaya mudah.”",
              "feedback": "Tidak perlu dan membuat ibu tidak nyaman.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Membuka bagian perut tanpa menutup bagian bawah.",
              "feedback": "Yang dibuka tepat, tetapi privasinya kurang.",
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
          "title": "Leopold 1 dan 2",
          "narration": "Fundus teraba bulat dan lunak. Sisi kiri rata, sisi kanan kecil-kecil.",
          "choices": [
            {
              "id": "b",
              "text": "Kepala di fundus dan punggung di kanan",
              "feedback": "Keliru. Kepala terasa keras dan punggung terasa rata.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Bokong di fundus dan punggung di kanan",
              "feedback": "Bagian fundusnya benar, tetapi punggung ada di kiri.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Bokong di fundus dan punggung di kiri",
              "feedback": "Tepat. DJJ akan dicari di sisi kiri.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            }
          ]
        },
        {
          "id": "s4",
          "title": "Leopold 3 dan 4",
          "narration": "Bagian bawah bulat dan keras. Kedua tangan konvergen.",
          "choices": [
            {
              "id": "b",
              "text": "Kepala di bawah dan sudah masuk panggul",
              "feedback": "Keliru. Bila sudah masuk panggul, tangan divergen.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Kepala di bawah dan belum masuk panggul",
              "feedback": "Tepat.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Kepala di bawah",
              "feedback": "Benar, tetapi posisi terhadap panggul belum disebut.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Mengukur dan mendengar",
          "narration": "Tinggi fundus 34 cm.",
          "choices": [
            {
              "id": "a",
              "text": "Mengukur ulang, lalu menghitung DJJ 1 menit di kiri sambil meraba nadi ibu.",
              "feedback": "Tepat. DJJ 140 per menit dan teratur.",
              "scores": {
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menghitung DJJ 10 detik di kanan.",
              "feedback": "Lokasi dan waktunya kurang tepat.",
              "scores": {
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menghitung DJJ 1 menit di kiri.",
              "feedback": "Sudah baik, tetapi nadi ibu belum diraba.",
              "scores": {
                "teknik": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Edukasi",
          "narration": "Ibu duduk perlahan.",
          "patient": "“Kapan saya harus ke rumah sakit?”",
          "choices": [
            {
              "id": "b",
              "text": "“Kalau sudah sakit sekali.”",
              "feedback": "Tidak jelas dan bisa terlambat.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Menjelaskan tanda persalinan.",
              "feedback": "Menjawab pertanyaan, tetapi tanda bahayanya belum ada.",
              "scores": {
                "komunikasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Menjelaskan hasil normal, tanda persalinan, tanda bahaya, dan jadwal kontrol.",
              "feedback": "Tepat. Ibu tahu apa yang perlu diperhatikan.",
              "scores": {
                "komunikasi": 2
              },
              "next": null,
              "best": true
            }
          ]
        }
      ]
    },
    {
      "id": "penuh-di-ulu-hati",
      "title": "Perut atas terasa penuh",
      "intro": "Ny. Dian, 30 tahun, hamil anak kedua, 37 minggu. Ia merasa ada yang keras di perut atas.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Anamnesis",
          "narration": "Ny. Dian mengelus perut atasnya.",
          "patient": "“Tendangannya di bawah terus, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan kontraksi, ketuban, perdarahan, persalinan pertama, dan hasil USG sebelumnya.",
              "feedback": "Tepat. Tidak ada tanda persalinan. USG terakhir dua bulan lalu.",
              "scores": {
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan sakit lambung.",
              "feedback": "Letak tendangan adalah petunjuk posisi janin.",
              "scores": {
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan hasil USG.",
              "feedback": "Berguna, tetapi tanda persalinan juga perlu ditanyakan.",
              "scores": {
                "urutan": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Leopold 1",
          "narration": "Di fundus teraba bulat, keras, dan melenting.",
          "choices": [
            {
              "id": "b",
              "text": "Bokong berada di fundus",
              "feedback": "Keliru. Bokong lebih lunak.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Ada bagian janin di fundus",
              "feedback": "Benar, tetapi cirinya sudah cukup khas.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Kepala berada di fundus",
              "feedback": "Tepat. Janin kemungkinan sungsang.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Memastikan",
          "narration": "Penguji menunggu langkah berikutnya.",
          "choices": [
            {
              "id": "a",
              "text": "Melanjutkan Leopold 2, 3, dan 4 secara berurutan.",
              "feedback": "Tepat. Punggung di kanan dan bagian bawah lunak.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Berhenti karena sudah jelas.",
              "feedback": "Simpulan perlu didukung semua pemeriksaan.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Langsung ke Leopold 3.",
              "feedback": "Bagian bawah diketahui, tetapi punggungnya belum.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Mencari DJJ",
          "narration": "DJJ tidak terdengar di bawah pusar.",
          "choices": [
            {
              "id": "b",
              "text": "Menyimpulkan janin meninggal.",
              "feedback": "Keliru. Lokasi pencariannya belum tepat.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Mencari di sisi kanan, sekitar atau di atas pusar.",
              "feedback": "Tepat. DJJ 144 per menit. Pada sungsang suaranya sering lebih tinggi.",
              "scores": {
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Mencari di sisi kiri atas.",
              "feedback": "Tingginya mendekati, tetapi punggung janin di kanan.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menyampaikan hasil",
          "narration": "Ny. Dian cemas.",
          "patient": "“Bayi saya kenapa?”",
          "choices": [
            {
              "id": "b",
              "text": "“Harus operasi hari ini.”",
              "feedback": "Tidak ada kegawatan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "“Detak jantungnya baik. Posisinya kemungkinan sungsang, jadi perlu USG untuk memastikan dan merencanakan persalinan.”",
              "feedback": "Tepat. Jujur dan menenangkan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "“Posisinya sungsang.”",
              "feedback": "Temuan disampaikan, tetapi langkah berikutnya belum.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Edukasi",
          "narration": "Ny. Dian mulai tenang.",
          "patient": "“Boleh dipijat supaya berputar?”",
          "choices": [
            {
              "id": "b",
              "text": "“Boleh, yang pelan.”",
              "feedback": "Pijat bisa membahayakan ibu dan janin.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Jangan, Bu.”",
              "feedback": "Benar, tetapi ibu perlu tahu pilihan yang aman.",
              "scores": {
                "komunikasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Melarang pijat, merujuk ke dokter kandungan, dan meminta segera ke rumah sakit bila ketuban pecah atau ada kontraksi.",
              "feedback": "Tepat. Pijat perut berbahaya dan tali pusat bisa keluar lebih dulu saat ketuban pecah.",
              "scores": {
                "komunikasi": 2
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
      "id": "osce-fase-1-antenatal-care",
      "title": "OSCE FASE 1 Sistem Reproduksi - ANC",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, mengenalkan diri, menggunakan pertanyaan terbuka, dan menanyakan maksud pasien.",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan identitas, umur, dan paritas, Hari pertama haid terakhir, berapa lama menikah",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "Eksplorasi Keluhan pada kehamilan saat ini (kontraksi, ketuban rembes, gerakan janin, perdarahan, problem lain, riwayat ANC, pengobatan lain)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i4",
          "name": "Eksplorasi riwayat kehamilan sebelumnya (paritas atau adanya abortus, waktu kelahiran sebelumnya, cara kelahiran sebelumnya Spontan/vacuum/forceps atau vacuum, berat bayi sebelumnya, komplikasi pada kehamilan sebelumnya)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i5",
          "name": "Eksplorasi riwayat penyakit saat ini dan dahulu (penyakit jantung, DM, hipertensi, HIV, STI, TB, riwayat operasi, alergi, asma, kelainan darah, epilepsy), penyakit keluarga (hipertensi, diabetes, TB, thalassemia, dll), Eksplorasi riwayat kontrasepsi, imunisasi, riwayat sosioekonomi (edukasi, pekerjaan, merokok, alcohol)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i6",
          "name": "Menjelaskan prosedur pemeriksaan dan informed consent",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Melakukan pemeriksaan tanda vital dan BMI",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Menyilahkan pasien tidur terlentang dan membuka penutup perut sambil menutup bagian bawah badan ibu mulai dari pangkal paha",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Berdiri di sebelah kanan pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Tinggi Fundus Uteri: Menempatkan sisi lateral jari telunjuk kiri di atas fundus uteri untuk menentukan tinggi fundus. Sebutkan tinggi fundus",
          "competency": "Leopold 1:"
        },
        {
          "id": "i12",
          "name": "Berikan tekanan lembut pada area fundus dengan permukaan palmar tangan kiri dan kanan (3-4 jari) secara bergantian untuk mengetahui apa yang ada di fundus (globular dan keras adalah kepala; globular dan lunak adalah bokong; kosong berarti letak melintang) . Sebutkan bagian janin pada fundus",
          "competency": "Leopold 1:"
        },
        {
          "id": "i13",
          "name": "Memberikan tekanan lembut dengan secara bersamaan atau bergantian meletakkan tangan kiri dan kanan dari segmen atas ke bawah rahim. Turunkan tangan di sepanjang dinding perut. Rasakan bagian yang rata, keras dan memanjang (punggung) atau bagian kecil, lunak dan banyak bagian (tungkai). Sebutkan hasil dari palpasi.",
          "competency": "Leopold 2:"
        },
        {
          "id": "i14",
          "name": "Ibu jari dan jari dari satu tangan dominan memegang bagian bawah perut ibu, tepat di atas simfisis pubis, untuk meraba bagian janin yang terletak di bagian bawah (globular dan keras adalah kepala; globular dan lunak adalah bokong; kosong berarti letak melintang). Sebutkan bagian terbawah dari janin.",
          "competency": "Leopold 3:"
        },
        {
          "id": "i15",
          "name": "Berdiri di sisi kanan pasien, menghadap kaki pasien. Meletakkan ujung distal tangan kanan dan kiri pada segmen bawah uterus. Ujung jari harus diletakkan di tepi atas simfisis (Merapatkan semua jari untuk meraba segmen terbawah rahim)",
          "competency": "Leopold 4:"
        },
        {
          "id": "i16",
          "name": "Mengarahkan tangan ke arah pintu atas panggul. Pada presentasi verteks, cephalic prominence berada pada sisi yang sama dengan bagian-bagian kecil (limbs). Pada presentasi wajah, penonjolan kepala berada pada sisi yang sama dengan bagian datar dan memanjang (punggung). Sebutkan dimana letak cephalic prominence!",
          "competency": "Leopold 4:"
        },
        {
          "id": "i17",
          "name": "Sambil memberikan tekanan yang dalam ke arah pintu atas panggul, gerakkan kedua tangan ke kaudal dan coba temukan apakah kedua tangan konvergen atau divergen. (Divergen berarti kepala sudah masuk panggul, konvergen berarti kepala tidak masuk panggul). Tentukan apakah kepala janin sudah masuk panggul atau belum",
          "competency": "Leopold 4:"
        },
        {
          "id": "i18",
          "name": "Mengukur tinggi fundus uteri menggunakan pita pengukur untuk memperkirakan berat janin dan usia kehamilan. Memasang pita pengukur dari simfisis pubis ke fundus uteri. * Sisi 'cm' pita pengukur ditempatkan ke bawah untuk menghindari bias. Pengukuran dilakukan dua kali.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i19",
          "name": "Pemantauan denyut jantung janin menggunakan fetoskop laenec atau fetal Doppler selama 1 menit untuk mengevaluasi frekuensi, intensitas dan keteraturan. Periksa arteri radialis ibu sembari pengukuran DJJ untuk memastikan bahwa DJJ bukan denyut nadi ibu.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i20",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i21",
          "name": "Menyampaikan edukasi sederhana kepada pasien (edukasi tanda persalinan, edukasi tanda bahaya, follow-up selanjutnya)",
          "competency": "EDUKASI"
        },
        {
          "id": "i22",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 10 (ANC) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Antenatal Care (2024)",
      "url": "https://drive.google.com/file/d/18dwKA0neL400HTftr9U0vaXpb0JJXiuB/view"
    },
    {
      "title": "Checklist OSCE Fase I – Antenatal Care (2021)",
      "url": "https://drive.google.com/file/d/1ejSQSWW8vro4WmQoTNiiBANeBgf0YIhv/view"
    }
  ]
};

export default content;

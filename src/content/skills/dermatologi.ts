// Konten skill dermatologi. Pretest, materi, dan simulasi dari content-src/konten/dermatologi.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Perubahan warna kulit yang datar dan tidak teraba disebut …",
      "options": [
        "Papul",
        "Plak",
        "Makula",
        "Nodul"
      ],
      "answer": 2,
      "explanation": "Makula hanya terlihat. Papul, plak, dan nodul bisa diraba."
    },
    {
      "id": "q2",
      "question": "Lesi berisi cairan jernih berukuran kurang dari 1 cm disebut …",
      "options": [
        "Bula",
        "Pustul",
        "Vesikel",
        "Urtika"
      ],
      "answer": 2,
      "explanation": "Bula lebih besar, pustul berisi nanah, dan urtika adalah bentol tanpa rongga cairan."
    },
    {
      "id": "q3",
      "question": "Yang termasuk lesi sekunder adalah …",
      "options": [
        "Skuama",
        "Papul",
        "Pustul",
        "Makula"
      ],
      "answer": 0,
      "explanation": "Skuama muncul dari perubahan lesi yang sudah ada. Tiga lainnya adalah lesi primer."
    },
    {
      "id": "q4",
      "question": "Saat palpasi lesi kulit, checklist meminta menilai …",
      "options": [
        "Warna, bau, dan jumlah",
        "Ukuran, umur lesi, dan penyebabnya",
        "Rambut, kuku, dan kelembapan",
        "Konsistensi, suhu, dan nyeri"
      ],
      "answer": 3,
      "explanation": "Warna dan jumlah dinilai lewat inspeksi."
    },
    {
      "id": "q5",
      "question": "Lesi berbentuk cincin dengan bagian tengah yang lebih bersih disebut …",
      "options": [
        "Linear",
        "Anular",
        "Herpetiformis",
        "Diskret"
      ],
      "answer": 1,
      "explanation": "Linear berarti berbentuk garis, herpetiformis bergerombol, dan diskret terpisah satu sama lain."
    },
    {
      "id": "q6",
      "question": "Lampu yang disiapkan untuk pemeriksaan ini adalah …",
      "options": [
        "Lampu merah",
        "Lampu sinar putih",
        "Lampu kuning redup",
        "Lampu inframerah"
      ],
      "answer": 1,
      "explanation": "Sinar putih menampilkan warna kulit paling sesuai aslinya."
    },
    {
      "id": "q7",
      "question": "Bintik merah tidak memudar saat ditekan dengan kaca. Ini menunjukkan …",
      "options": [
        "Pelebaran pembuluh darah",
        "Kulit kering",
        "Infeksi jamur",
        "Perdarahan di kulit"
      ],
      "answer": 3,
      "explanation": "Kemerahan karena pembuluh melebar akan memudar saat ditekan. Darah yang sudah keluar dari pembuluh tidak."
    },
    {
      "id": "q8",
      "question": "Penjelasan yang paling mudah dipahami pasien adalah …",
      "options": [
        "“Ada bercak merah bersisik berbentuk cincin di perut.”",
        "“Ada plak eritematosa anular dengan skuama di regio abdomen.”",
        "“Ada UKK yang khas, mengarah ke tinea korporis.”",
        "“Ada efloresensi dengan central healing.”"
      ],
      "answer": 0,
      "explanation": "Istilah medis disampaikan ke penguji, sedangkan pasien mendapat bahasa sehari-hari."
    },
    {
      "id": "q9",
      "question": "Tahi lalat yang paling perlu dicurigai adalah yang …",
      "options": [
        "Warnanya cokelat merata dan sama sejak masih kecil",
        "Bulat, simetris, dan berukuran 3 mm",
        "Tepinya tidak rata dan berubah dalam beberapa bulan",
        "Berambut tetapi tidak pernah berubah"
      ],
      "answer": 2,
      "explanation": "Perubahan bentuk, warna, atau ukuran adalah tanda yang perlu diperiksa lebih lanjut."
    },
    {
      "id": "q10",
      "question": "Pertanyaan untuk menggali kemungkinan penularan adalah …",
      "options": [
        "“Gatalnya seberapa mengganggu tidur?”",
        "“Sudah pakai salep apa?”",
        "“Awalnya muncul di mana?”",
        "“Ada yang gatal serupa di rumah?”"
      ],
      "answer": 3,
      "explanation": "Keluhan serupa di keluarga atau lingkungan membantu menilai penularan."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "anamnesis",
        "title": "Anamnesis",
        "body": "Mulai dengan pertanyaan terbuka, lalu gali kapan lesi muncul, di mana awalnya, bagaimana menyebarnya, dan apa yang dirasakan: gatal, nyeri, panas, atau baal. Tanyakan juga obat atau salep yang sudah dipakai.\n\nLanjutkan ke faktor risiko: makanan, sabun atau bahan baru, pekerjaan, kebiasaan mandi, berbagi handuk, dan keluhan serupa di rumah. Tanyakan apa yang memperberat dan meringankan.",
        "steps": [
          "Beri salam dan tanyakan identitas",
          "Gali keluhan dengan pertanyaan terbuka",
          "Tanyakan awal muncul, penyebaran, rasa, dan pengobatan",
          "Tanyakan faktor risiko dan keluhan serupa di sekitar pasien",
          "Tanyakan yang memperberat dan meringankan",
          "Rangkum cerita pasien"
        ],
        "redFlag": false
      },
      {
        "id": "persiapan",
        "title": "Persiapan alat dan pasien",
        "body": "Siapkan lup dan lampu sinar putih. Atur posisi supaya lesi terlihat jelas dan pasien nyaman. Buka pakaian seperlunya saja, jaga privasi, dan minta izin sebelum menyentuh.\n\nPakai sarung tangan bila lesi basah, terbuka, atau mungkin menular.",
        "steps": [
          "Cuci tangan",
          "Siapkan lup dan lampu sinar putih",
          "Minta izin dan atur posisi pasien",
          "Buka area yang diperiksa dengan menjaga privasi"
        ],
        "redFlag": false
      },
      {
        "id": "inspeksi-palpasi",
        "title": "Inspeksi dan palpasi",
        "body": "Lihat dulu keadaan umum pasien. Setelah itu amati seluruh area yang terkena dari jarak biasa, baru dekati dengan lup. Jangan hanya melihat bagian yang ditunjuk pasien.\n\nRaba lesi untuk menilai konsistensi, suhu, dan nyeri. Bila ada kemerahan, tekan dengan kaca bening untuk melihat apakah warnanya memudar.",
        "steps": [
          "Nilai keadaan umum",
          "Amati letak, jumlah, dan sebaran lesi",
          "Amati detail lesi dengan lup dan lampu",
          "Raba konsistensi dan suhu",
          "Tanyakan apakah nyeri saat disentuh"
        ],
        "redFlag": false
      },
      {
        "id": "lesi-primer",
        "title": "Lesi primer",
        "body": "Lesi primer muncul langsung pada kulit yang sebelumnya normal. Kuncinya ada tiga: apakah teraba, seberapa besar, dan apa isinya.",
        "keyPoints": [
          "Makula: datar, hanya beda warna",
          "Papul: menonjol, kurang dari 1 cm",
          "Plak: menonjol dan datar, 1 cm atau lebih",
          "Nodul: padat dan teraba lebih dalam",
          "Vesikel: berisi cairan jernih, kurang dari 1 cm",
          "Bula: berisi cairan, 1 cm atau lebih",
          "Pustul: berisi nanah",
          "Urtika: bentol yang cepat muncul dan hilang"
        ],
        "redFlag": false
      },
      {
        "id": "lesi-sekunder",
        "title": "Lesi sekunder",
        "body": "Lesi sekunder muncul dari perubahan lesi primer atau karena digaruk. Sebutkan bersama lesi primernya, misalnya “plak kemerahan dengan skuama”.",
        "keyPoints": [
          "Skuama: sisik",
          "Krusta: cairan atau darah yang mengering",
          "Erosi: lecet dangkal, sembuh tanpa bekas",
          "Ekskoriasi: luka karena garukan",
          "Ulkus: luka yang lebih dalam",
          "Likenifikasi: kulit menebal dengan garis yang jelas",
          "Fisura: kulit pecah",
          "Skar: jaringan parut"
        ],
        "redFlag": false
      },
      {
        "id": "deskripsi",
        "title": "Menyusun deskripsi",
        "body": "Pakai urutan yang sama setiap kali: lokasi, jumlah, jenis lesi, warna, ukuran, batas, susunan, lalu sebaran.\n\nContoh: “Di perut terdapat satu plak kemerahan berbentuk cincin, diameter 4 cm, batas tegas, dengan skuama di tepi dan bagian tengah lebih bersih.”",
        "keyPoints": [
          "Susunan: anular (cincin), linear (garis), bergerombol, atau terpisah",
          "Sebaran: setempat, menyebar, satu sisi, atau kedua sisi"
        ],
        "steps": [
          "Sebutkan lokasi dan jumlah",
          "Sebutkan lesi primer dan sekunder",
          "Sebutkan warna, ukuran, dan batas",
          "Sebutkan susunan dan sebaran"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyampaikan hasil dan edukasi",
        "body": "Sampaikan deskripsi medis ke penguji, lalu jelaskan ke pasien dengan bahasa sehari-hari. Sesuaikan edukasi dengan penyebabnya dan sebutkan kapan pasien perlu kembali.\n\nUntuk gatal karena jamur, misalnya: jaga kulit tetap kering, ganti baju setelah berkeringat, jangan berbagi handuk, dan selesaikan pengobatan walaupun sudah membaik.",
        "steps": [
          "Jelaskan deskripsi lesi ke penguji",
          "Simpulkan hasil ke pasien",
          "Cuci tangan",
          "Beri edukasi dan waktu kontrol"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Banyak peserta tahu diagnosisnya, tetapi deskripsinya tidak lengkap.",
        "keyPoints": [
          "Langsung menyebut diagnosis tanpa deskripsi.",
          "Tidak menyebut sebaran dan susunan lesi.",
          "Hanya melihat, tidak meraba.",
          "Tidak memakai lup atau lampu.",
          "Memakai istilah medis saat bicara dengan pasien.",
          "Lupa cuci tangan setelah pemeriksaan."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Kaca pembesar (lup)",
      "Lampu periksa sinar putih atau senter",
      "Penggaris",
      "Sarung tangan bila lesi basah atau terbuka",
      "Handrub"
    ]
  },
  "simulasi": [
    {
      "id": "tahi-lalat",
      "title": "Tahi lalat di lengan",
      "intro": "Seorang perempuan 27 tahun ingin memeriksakan tahi lalat di lengan kiri setelah menonton video tentang kanker kulit.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka percakapan",
          "narration": "Pasien menunjuk tahi lalat di lengannya.",
          "patient": "“Saya takut ini kanker, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "“Saya paham kekhawatirannya. Boleh cerita, apa yang membuat Mbak curiga?”",
              "feedback": "Tepat. Pasien bercerita bahwa ia baru menonton video tentang kanker kulit.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "“Ah, itu cuma tahi lalat biasa.”",
              "feedback": "Terlalu cepat. Lesinya belum diperiksa.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "“Sejak kapan ada tahi lalat itu?”",
              "feedback": "Relevan, tetapi kekhawatiran pasien belum ditanggapi.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Menggali perubahan",
          "narration": "Tahi lalat ada sejak kecil.",
          "patient": "“Kayaknya dari dulu begini saja.”",
          "choices": [
            {
              "id": "b",
              "text": "Menanyakan makanan yang dikonsumsi tadi pagi.",
              "feedback": "Tidak relevan dengan keluhan ini.",
              "scores": {
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menanyakan perubahan bentuk, warna, dan ukuran, gatal atau berdarah, paparan matahari, dan riwayat keluarga.",
              "feedback": "Tepat. Semuanya disangkal.",
              "scores": {
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Menanyakan apakah terasa gatal.",
              "feedback": "Perlu, tetapi perubahan lesi lebih penting.",
              "scores": {
                "urutan": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menyiapkan pemeriksaan",
          "narration": "Lampu ruangan agak redup.",
          "choices": [
            {
              "id": "b",
              "text": "Memeriksa dengan cahaya seadanya.",
              "feedback": "Warna dan tepi lesi bisa salah dinilai.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Cuci tangan, menyiapkan lup dan lampu sinar putih, lalu meminta izin menggulung lengan baju.",
              "feedback": "Tepat. Lesi terlihat jelas dan pasien nyaman.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Cuci tangan dan menyalakan senter ponsel.",
              "feedback": "Cahaya terbantu, tetapi lup dan izin belum disiapkan.",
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
          "title": "Inspeksi dan palpasi",
          "narration": "Ada satu bintik cokelat di lengan kiri.",
          "choices": [
            {
              "id": "b",
              "text": "Melihat sekilas lalu menyimpulkan aman.",
              "feedback": "Detail penting terlewat.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menilai dengan lup tanpa meraba.",
              "feedback": "Inspeksinya baik, tetapi palpasi juga dinilai.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Menilai bentuk, tepi, warna, dan ukuran dengan lup, lalu meraba konsistensi, suhu, dan nyeri.",
              "feedback": "Tepat. Lesi rata dengan kulit, 3 mm, dan tidak nyeri.",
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
          "title": "Mendeskripsikan lesi",
          "narration": "Penguji meminta deskripsi.",
          "choices": [
            {
              "id": "a",
              "text": "“Satu makula cokelat di lengan bawah kiri, bulat, 3 mm, warna merata, tepi rata, batas tegas.”",
              "feedback": "Tepat. Lokasi, jumlah, jenis, dan cirinya lengkap.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "“Satu nodul cokelat di lengan kiri.”",
              "feedback": "Keliru. Nodul menonjol dan padat.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "“Ada makula cokelat.”",
              "feedback": "Jenisnya benar, tetapi deskripsinya belum lengkap.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menyampaikan hasil",
          "narration": "Pasien menunggu penjelasan.",
          "patient": "“Jadi bagaimana, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Sebaiknya dioperasi saja supaya tenang.”",
              "feedback": "Tidak perlu. Tidak ada tanda yang mencurigakan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Aman, Mbak.”",
              "feedback": "Benar, tetapi pasien belum tahu apa yang perlu dipantau.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“Tahi lalatnya bulat, warnanya merata, dan tidak berubah, jadi tidak ada tanda yang mencurigakan. Periksa lagi kalau bentuk, warna, atau ukurannya berubah, atau berdarah.”",
              "feedback": "Tepat. Menenangkan dan pasien tahu apa yang harus dipantau.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            }
          ]
        }
      ]
    },
    {
      "id": "gatal-melingkar",
      "title": "Gatal di perut",
      "intro": "Seorang laki-laki 21 tahun mengeluh bercak gatal di perut sejak dua minggu lalu. Lakukan anamnesis dan pemeriksaan kulit.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menggali keluhan",
          "narration": "Pasien menggaruk perutnya.",
          "patient": "“Bercaknya makin lebar, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan awal muncul, penyebaran, rasa gatal, dan obat yang sudah dipakai.",
              "feedback": "Tepat. Bercak awalnya kecil, gatal saat berkeringat, dan belum diobati.",
              "scores": {
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung meminta pasien membuka baju.",
              "feedback": "Anamnesis dan izin dilakukan lebih dulu.",
              "scores": {
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan sejak kapan gatalnya.",
              "feedback": "Baik, tetapi penyebaran dan pengobatannya belum digali.",
              "scores": {
                "urutan": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Menggali faktor risiko",
          "narration": "Pasien tinggal di kos.",
          "patient": "“Teman sekamar saya juga gatal-gatal.”",
          "choices": [
            {
              "id": "b",
              "text": "Mengabaikan cerita tentang temannya.",
              "feedback": "Keluhan serupa di sekitar pasien adalah petunjuk penting.",
              "scores": {
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan sejak kapan temannya gatal.",
              "feedback": "Berguna, tetapi cara penularannya belum digali.",
              "scores": {
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menanyakan kebiasaan berbagi handuk atau baju, kebiasaan setelah olahraga, dan hal yang memperberat.",
              "feedback": "Tepat. Mereka sering bergantian memakai handuk.",
              "scores": {
                "urutan": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Inspeksi dan palpasi",
          "narration": "Di perut ada bercak merah berbentuk cincin.",
          "choices": [
            {
              "id": "b",
              "text": "Mengerok bercak dengan kuku untuk melihat sisiknya.",
              "feedback": "Bisa melukai kulit dan menyebarkan infeksi.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Mengamati sebaran dulu, melihat detail dengan lup dan lampu, lalu meraba konsistensi, suhu, dan nyeri.",
              "feedback": "Tepat. Tepinya lebih merah dan bersisik, bagian tengahnya lebih bersih.",
              "scores": {
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Melihat detail bercak dengan lup saja.",
              "feedback": "Sebaran dan palpasinya belum dinilai.",
              "scores": {
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Mendeskripsikan lesi",
          "narration": "Diameternya 4 cm dan hanya ada di perut.",
          "choices": [
            {
              "id": "a",
              "text": "“Satu plak kemerahan anular di perut, 4 cm, batas tegas, skuama di tepi, bagian tengah lebih bersih.”",
              "feedback": "Tepat. Deskripsi ini sudah mengarah ke infeksi jamur.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "“Vesikel bergerombol di perut.”",
              "feedback": "Keliru. Tidak ada lesi berisi cairan.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "“Plak kemerahan bersisik di perut.”",
              "feedback": "Benar, tetapi susunan dan batasnya belum disebut.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menjelaskan ke pasien",
          "narration": "Pasien tampak bingung.",
          "patient": "“Itu apa, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Ini tinea korporis dengan central healing.”",
              "feedback": "Istilahnya sulit dipahami pasien.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "“Ini infeksi kulit.”",
              "feedback": "Mudah dipahami, tetapi terlalu umum.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "“Bercaknya berbentuk cincin dan bersisik di tepi. Kemungkinan besar karena jamur, atau kurap.”",
              "feedback": "Tepat. Bahasanya mudah dipahami.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s6",
              "best": true
            }
          ]
        },
        {
          "id": "s6",
          "title": "Edukasi",
          "narration": "Anda sudah mencuci tangan.",
          "patient": "“Supaya tidak kena lagi bagaimana?”",
          "choices": [
            {
              "id": "a",
              "text": "Menyarankan kulit tetap kering, tidak berbagi handuk, obat dipakai sampai selesai, dan temannya ikut diperiksa.",
              "feedback": "Tepat. Pengobatan dan sumber penularan sama-sama ditangani.",
              "scores": {
                "komunikasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "Menyarankan salep steroid yang dijual bebas.",
              "feedback": "Steroid bisa membuat infeksi jamur makin luas.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Menyarankan mandi lebih sering.",
              "feedback": "Membantu, tetapi belum mencegah penularan ulang.",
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
      "id": "osce-fase-1-dermatologi",
      "title": "OSCE FASE 1 Pemeriksaan Dermatologi",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi keluhan utama dan riwayat penyakit sekarang (onset penyakit, karakteristik keluhan utama, gejala penyerta, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "Eksplorasi faktor risiko (riwayat diet/ gaya hidup, riwayat penyakit serupa pada keluarga/ lingkungan) dan faktor yang memperberat dan memperingan",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i4",
          "name": "Melakukan anamnesis dengan sistematis menggunakan penalaran klinik yang tepat",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i5",
          "name": "Mencuci tangan sebelum pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Mempersiapkan alat yang akan digunakan (lup/kaca pembesar dan lampu pemeriksaan sinar putih) dan posisi pasien dengan memperhatikan aspek kenyamanan pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Menilai kondisi pasien secara umum (general examination), melakukan inspeksi lesi kulit (menggunakan kaca pembesar, dan lampu senter bila diperlukan), dan melakukan palpasi pada lesi kulit (menilai konsistensi, suhu, dan rasa nyeri)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Menjelaskan kepada penguji mengenai hasil pemeriksaan fisik (deskripsi jenis, konfigurasi dan distribusi ujud kelainan kulit) dan kepada pasien dengan bahasa yang cakap (bahasa pasien)*",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Mencuci tangan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i12",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 6 (Pemeriksaan Kulit) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Pemeriksaan Dermatologi (2024)",
      "url": "https://drive.google.com/file/d/1WdWRLjC7ToT2plrBA3e7wiAQSaJZ5QBT/view"
    },
    {
      "title": "Checklist OSCE Fase I – Pemeriksaan Dermatologi (2021)",
      "url": "https://drive.google.com/file/d/1oX3qkF0NsjYEjn6ojRo_-oe7_XPwoPfV/view"
    }
  ]
};

export default content;

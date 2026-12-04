// Konten skill konseling-laktasi. Pretest, materi, dan simulasi dari content-src/konten/konseling-laktasi.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Tanda pelekatan yang benar adalah …",
      "options": [
        "Bibir bayi hanya menjepit ujung puting dengan rapat",
        "Pipi bayi tampak cekung setiap kali mengisap",
        "Terdengar bunyi decak selama menyusu",
        "Dagu bayi menempel di payudara dan mulutnya terbuka lebar"
      ],
      "answer": 3,
      "explanation": "Pipi cekung, bunyi decak, dan isapan di ujung puting menandakan pelekatan dangkal."
    },
    {
      "id": "q2",
      "question": "Posisi badan bayi saat menyusu adalah …",
      "options": [
        "Kepala dan badan satu garis lurus, menghadap ibu",
        "Badan telentang, kepala menoleh ke payudara",
        "Kepala lebih rendah dari badan",
        "Badan menjauh dari perut ibu"
      ],
      "answer": 0,
      "explanation": "Bayi yang harus menoleh akan sulit melekat dan menelan."
    },
    {
      "id": "q3",
      "question": "Bayi 10 hari paling mungkin cukup ASI bila …",
      "options": [
        "Tidur sepanjang malam tanpa bangun",
        "Tidak pernah menangis",
        "BAK 6 kali atau lebih sehari",
        "Menyusu setiap 6 jam"
      ],
      "answer": 2,
      "explanation": "Jumlah BAK dan kenaikan berat lebih bisa dipercaya daripada tangisan atau lama tidur."
    },
    {
      "id": "q4",
      "question": "Penyebab puting lecet yang paling sering adalah …",
      "options": [
        "ASI terlalu banyak",
        "Bayi terlalu sering menyusu",
        "Payudara terlalu kecil",
        "Pelekatan yang kurang dalam"
      ],
      "answer": 3,
      "explanation": "Puting terjepit saat bayi tidak memasukkan sebagian besar areola."
    },
    {
      "id": "q5",
      "question": "Setelah selesai menyusui, puting sebaiknya diolesi …",
      "options": [
        "Sedikit ASI",
        "Sabun",
        "Alkohol",
        "Bedak bayi"
      ],
      "answer": 0,
      "explanation": "Sabun dan alkohol membuat kulit puting kering dan mudah lecet."
    },
    {
      "id": "q6",
      "question": "Payudara merah, nyeri di satu sisi, dan ibu demam 38,7 °C. Ini mengarah ke …",
      "options": [
        "Puting lecet biasa",
        "Mastitis",
        "Bendungan ASI",
        "Produksi ASI kurang"
      ],
      "answer": 1,
      "explanation": "Bendungan biasanya di kedua sisi dan tidak disertai demam tinggi."
    },
    {
      "id": "q7",
      "question": "Ibu dengan mastitis sebaiknya …",
      "options": [
        "Berhenti menyusui sampai sembuh",
        "Membuang semua ASI selama seminggu",
        "Tetap menyusui atau memerah ASI",
        "Mengikat payudara dengan kencang"
      ],
      "answer": 2,
      "explanation": "ASI yang tertahan bisa memperparah peradangan."
    },
    {
      "id": "q8",
      "question": "ASI perah di kulkas bersuhu 4 °C sebaiknya dipakai dalam …",
      "options": [
        "2 minggu",
        "1 bulan",
        "4 hari",
        "3 bulan"
      ],
      "answer": 2,
      "explanation": "Untuk disimpan lebih lama, masukkan ke freezer."
    },
    {
      "id": "q9",
      "question": "ASI perah dari kulkas dihangatkan dengan cara …",
      "options": [
        "Merendam wadahnya di air hangat",
        "Memanaskan di microwave",
        "Merebus sampai mendidih",
        "Menjemur di bawah matahari"
      ],
      "answer": 0,
      "explanation": "Microwave membuat panas tidak merata dan bisa melukai mulut bayi."
    },
    {
      "id": "q10",
      "question": "Pertanyaan yang paling baik untuk menggali pendapat ibu adalah …",
      "options": [
        "“Ibu tahu kan ASI itu wajib diberikan sampai dua tahun?”",
        "“Ibu mau pakai susu formula saja?”",
        "“Kenapa tidak dari awal belajar?”",
        "“Menurut Ibu, apa yang membuat menyusui terasa sulit?”"
      ],
      "answer": 3,
      "explanation": "Pertanyaan terbuka tanpa menghakimi membuat ibu mau bercerita."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "membuka",
        "title": "Membuka konseling",
        "body": "Sapa ibu, perkenalkan diri, tanyakan nama ibu dan bayi, lalu beri selamat atas kelahirannya. Duduk sejajar dan dengarkan tanpa terburu-buru.\n\nTanyakan keluhan utama, lalu riwayat kehamilan, persalinan, dan nifas. Cara lahir, penyulit, dan kondisi ibu bisa memengaruhi menyusui.",
        "steps": [
          "Beri salam, perkenalkan diri, tanyakan identitas",
          "Bangun suasana yang nyaman",
          "Tanyakan keluhan utama",
          "Tanyakan riwayat kehamilan, persalinan, dan nifas"
        ],
        "redFlag": false
      },
      {
        "id": "menggali",
        "title": "Menggali pendapat dan hambatan",
        "body": "Edukasi yang baik dimulai dari apa yang dipikirkan ibu. Tanyakan pendapatnya tentang menyusui, kekhawatirannya, dukungan keluarga, dan rencana bekerja.\n\nLalu tanyakan apa yang sudah ia tahu tentang empat hal: manfaat menyusui, cara pelekatan, cara memberi ASI saat bekerja, dan cara menilai payudara.",
        "keyPoints": [
          "Contoh: “Apa yang sudah Ibu dengar tentang cara menyusui?”"
        ],
        "steps": [
          "Tanyakan pendapat dan kekhawatiran ibu",
          "Tanyakan hambatan dan dukungan keluarga",
          "Tanyakan apa yang ibu tahu tentang empat hal itu"
        ],
        "redFlag": false
      },
      {
        "id": "manfaat",
        "title": "Manfaat dan tanda ASI cukup",
        "body": "Cukup jelaskan bagian yang belum diketahui ibu. Bayi mendapat gizi dan perlindungan dari infeksi. Ibu terbantu pemulihannya dan risiko kanker payudaranya lebih rendah.\n\nBayi diberi ASI saja sampai 6 bulan, lalu diteruskan bersama makanan pendamping sampai 2 tahun.",
        "keyPoints": [
          "Menyusu 8–12 kali sehari",
          "BAK 6 kali atau lebih sehari setelah usia 5 hari",
          "Berat kembali ke berat lahir sekitar usia 2 minggu"
        ],
        "redFlag": false
      },
      {
        "id": "cara-menyusui",
        "title": "Cara menyusui dengan boneka",
        "body": "Tunjukkan langkahnya sambil menjelaskan, lalu minta ibu mencoba. Ibu duduk bersandar dengan bahu rileks, dan bayi yang didekatkan ke payudara.",
        "steps": [
          "Oleskan sedikit ASI pada puting",
          "Hadapkan badan bayi ke ibu, perut bayi menempel perut ibu",
          "Letakkan kepala bayi di lipat siku ibu",
          "Letakkan satu tangan bayi di bawah ketiak ibu, satu di depan",
          "Arahkan puting di antara hidung dan mulut bayi",
          "Tunggu mulut terbuka lebar, lalu dekatkan bayi",
          "Jaga kontak mata dengan bayi",
          "Minta ibu mengulang"
        ],
        "redFlag": false
      },
      {
        "id": "pelekatan",
        "title": "Menilai pelekatan",
        "body": "Pelekatan yang baik tidak membuat ibu kesakitan. Bila terasa nyeri, masukkan jari kelingking ke sudut mulut bayi untuk melepas isapan, lalu ulangi.",
        "keyPoints": [
          "Mulut terbuka lebar",
          "Bibir bawah terlipat ke luar",
          "Dagu menempel payudara",
          "Areola lebih banyak terlihat di atas mulut daripada di bawah"
        ],
        "redFlag": false
      },
      {
        "id": "asi-perah",
        "title": "Menyusui saat ibu bekerja",
        "body": "Ibu bisa menyusui sebelum berangkat dan setelah pulang, lalu memerah ASI tiap 3 jam di tempat kerja. Mulai menabung ASI beberapa minggu sebelum kembali bekerja.\n\nBeri label tanggal dan pakai yang paling lama disimpan lebih dulu.",
        "keyPoints": [
          "Suhu ruang: paling lama 4 jam",
          "Kulkas 4 °C: sampai 4 hari",
          "Freezer: sebaiknya dipakai dalam 6 bulan",
          "Hangatkan dengan air hangat, jangan microwave"
        ],
        "redFlag": false
      },
      {
        "id": "masalah-payudara",
        "title": "Masalah payudara",
        "body": "Ajari ibu memeriksa payudaranya: adakah lecet, bagian yang keras, kemerahan, atau nyeri.",
        "keyPoints": [
          "Puting lecet: perbaiki pelekatan, oleskan ASI, mulai dari sisi yang tidak sakit",
          "Bendungan ASI: susui lebih sering, kompres dingin setelahnya, perah sedikit bila areola keras",
          "Mastitis: satu sisi merah dan nyeri disertai demam, tetap menyusui dan periksa ke dokter",
          "Abses: benjolan nyeri berisi nanah, perlu dirujuk"
        ],
        "redFlag": false
      },
      {
        "id": "kesepakatan",
        "title": "Kesepakatan dan tindak lanjut",
        "body": "Minta ibu menyebutkan ulang apa yang akan dilakukan di rumah. Sepakati satu atau dua langkah yang realistis, lalu tentukan waktu kontrol.",
        "steps": [
          "Minta ibu menyebutkan kembali rencananya",
          "Sepakati langkah di rumah",
          "Tentukan waktu kontrol",
          "Sebutkan tanda untuk segera datang"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Stase ini menilai konseling, bukan ceramah.",
        "keyPoints": [
          "Langsung memberi edukasi tanpa menggali pendapat ibu.",
          "Menyalahkan ibu atau keluarganya.",
          "Menjelaskan tanpa memperagakan dengan boneka.",
          "Membungkukkan ibu ke bayi, bukan mendekatkan bayi.",
          "Tidak membahas rencana bekerja.",
          "Menutup tanpa kesepakatan dan waktu kontrol."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Boneka bayi",
      "Manekin payudara",
      "Kursi dengan sandaran"
    ]
  },
  "simulasi": [
    {
      "id": "puting-lecet",
      "title": "Puting lecet saat menyusui",
      "intro": "Ny. Rina, 25 tahun, melahirkan anak pertama seminggu lalu. Putingnya lecet dan ia merasa ASI-nya kurang. Lakukan konseling laktasi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka",
          "narration": "Ny. Rina tampak lelah.",
          "patient": "“Perih tiap menyusui, Dok. Saya hampir menyerah.”",
          "choices": [
            {
              "id": "b",
              "text": "“Jangan menyerah, ASI itu kewajiban.”",
              "feedback": "Membuat ibu makin tertekan.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "“Selamat atas kelahirannya, Bu. Pasti melelahkan. Boleh cerita bagaimana menyusui seminggu ini?”",
              "feedback": "Tepat. Ibu merasa dihargai dan mulai bercerita.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "“Sejak kapan perihnya?”",
              "feedback": "Relevan, tetapi perasaan ibu belum ditanggapi.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Menggali pendapat",
          "narration": "Persalinannya normal.",
          "patient": "“Mertua bilang ASI saya kurang, disuruh tambah susu formula.”",
          "choices": [
            {
              "id": "a",
              "text": "“Menurut Ibu sendiri bagaimana?” lalu menanyakan frekuensi menyusu, jumlah BAK bayi, dan rencana bekerja.",
              "feedback": "Tepat. Bayi menyusu tiap 2–3 jam dan BAK 7 kali sehari. Ibu kembali bekerja tiga bulan lagi.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "“Mertua Ibu salah.”",
              "feedback": "Menyalahkan keluarga tidak membantu ibu.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan jumlah BAK bayi.",
              "feedback": "Penting, tetapi pendapat dan rencana ibu belum digali.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menilai kecukupan ASI",
          "narration": "Ibu menunggu penjelasan.",
          "patient": "“Jadi ASI saya kurang?”",
          "choices": [
            {
              "id": "b",
              "text": "“Tambah formula saja supaya aman.”",
              "feedback": "Tidak perlu, karena tandanya ASI cukup.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "“Cukup kok, Bu.”",
              "feedback": "Benar, tetapi ibu belum tahu alasannya.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "“BAK 7 kali sehari adalah tanda ASI Ibu cukup. Kita pastikan lagi dengan menimbang bayinya.”",
              "feedback": "Tepat. Ibu tenang dan ada cara memastikan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            }
          ]
        },
        {
          "id": "s4",
          "title": "Memperagakan",
          "narration": "Ibu menggendong bayi telentang dengan kepala menoleh.",
          "choices": [
            {
              "id": "a",
              "text": "Memperagakan dengan boneka: badan menghadap ibu, kepala di lipat siku, puting setinggi hidung, tunggu mulut terbuka, lalu dekatkan bayi.",
              "feedback": "Tepat. Setelah mencoba, ibu tidak merasa perih.",
              "scores": {
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta ibu membungkuk supaya puting mencapai mulut bayi.",
              "feedback": "Punggung ibu sakit dan pelekatan tetap dangkal.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menjelaskan posisi yang benar tanpa memperagakan.",
              "feedback": "Isinya benar, tetapi checklist meminta peragaan.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menjawab soal bekerja",
          "narration": "Ibu tampak lebih tenang.",
          "patient": "“Nanti kalau saya kerja bagaimana?”",
          "choices": [
            {
              "id": "b",
              "text": "“Kalau kerja, pindah ke formula saja.”",
              "feedback": "Ibu masih bisa memberi ASI perah.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Menjelaskan cara memerah tiap 3 jam, menyimpan di kulkas sampai 4 hari, dan menghangatkan dengan air hangat.",
              "feedback": "Tepat. Ibu bisa mulai bersiap dari sekarang.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "“ASI-nya bisa diperah, Bu.”",
              "feedback": "Benar, tetapi cara menyimpannya belum dijelaskan.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menutup",
          "narration": "Ibu siap pulang.",
          "choices": [
            {
              "id": "b",
              "text": "“Selamat mencoba, ya.”",
              "feedback": "Belum ada kesepakatan atau kontrol.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Meminta ibu mengulang rencananya, menyepakati perbaikan pelekatan, dan menjadwalkan kontrol dalam beberapa hari.",
              "feedback": "Tepat. Kesepakatan dan tindak lanjutnya jelas.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "Menjadwalkan kontrol.",
              "feedback": "Baik, tetapi pemahaman ibu belum dipastikan.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "payudara-merah-demam",
      "title": "Payudara merah dan demam",
      "intro": "Ny. Tari, 29 tahun, menyusui bayi 3 minggu. Payudara kirinya merah dan nyeri, dan ia demam sejak kemarin.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka",
          "narration": "Ny. Tari meringis saat duduk.",
          "patient": "“Sakit sekali, Dok. Saya takut menyusui.”",
          "choices": [
            {
              "id": "b",
              "text": "Langsung menjelaskan manfaat ASI.",
              "feedback": "Bukan itu yang ia butuhkan sekarang.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menanggapi rasa sakitnya, membantu duduk nyaman, lalu memintanya bercerita.",
              "feedback": "Tepat. Ibu merasa diperhatikan.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "Menanyakan sejak kapan sakitnya.",
              "feedback": "Baik, tetapi kenyamanan ibu belum diperhatikan.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Menggali keluhan",
          "narration": "Suhu 38,6 °C.",
          "patient": "“Awalnya keras, lalu merah.”",
          "choices": [
            {
              "id": "b",
              "text": "Menyarankan berhenti menyusui tanpa bertanya.",
              "feedback": "Penyebabnya belum diketahui dan saran itu keliru.",
              "scores": {
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menanyakan sisi yang sakit, lecet, benjolan, frekuensi menyusui, dan apa yang sudah dilakukan.",
              "feedback": "Tepat. Puting kiri lecet dan ia berhenti menyusui di sisi itu dua hari.",
              "scores": {
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Menanyakan apakah ada benjolan.",
              "feedback": "Penting, tetapi riwayat menyusuinya juga perlu digali.",
              "scores": {
                "urutan": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menarik simpulan",
          "narration": "Bagian luar payudara kiri merah, hangat, dan nyeri. Tidak ada benjolan berisi cairan.",
          "choices": [
            {
              "id": "b",
              "text": "Bendungan ASI biasa",
              "feedback": "Keliru. Bendungan biasanya di kedua sisi tanpa demam tinggi.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Kemungkinan abses",
              "feedback": "Mirip, tetapi tidak ada benjolan berisi cairan.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Kemungkinan mastitis",
              "feedback": "Tepat. Satu sisi merah dan nyeri disertai demam.",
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
          "title": "Menjawab kekhawatiran",
          "narration": "Ibu memandang bayinya.",
          "patient": "“ASI-nya beracun tidak, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Tidak, Bu. ASI tetap aman. Menyusui justru membantu payudara cepat pulih.”",
              "feedback": "Tepat. Jelas dan menenangkan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "“Sebaiknya dibuang dulu seminggu.”",
              "feedback": "ASI yang tidak dikeluarkan bisa memperparah kondisi.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "“Tidak beracun.”",
              "feedback": "Benar, tetapi ibu belum tahu bahwa ia perlu terus menyusui.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Memberi saran",
          "narration": "Ibu mau mencoba.",
          "patient": "“Tapi kalau terlalu sakit?”",
          "choices": [
            {
              "id": "b",
              "text": "Menyarankan memijat bagian yang keras dengan kuat.",
              "feedback": "Pijatan kuat bisa memperparah peradangan.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menyarankan memerah ASI saja.",
              "feedback": "Boleh, tetapi pelekatan juga perlu diperbaiki.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Memperbaiki pelekatan, menyusui seperti biasa, memerah ASI bila terlalu sakit, kompres dingin, dan istirahat.",
              "feedback": "Tepat. Ada pilihan saat nyerinya berat.",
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
          "title": "Menutup",
          "narration": "Ibu menyebutkan kembali rencananya.",
          "choices": [
            {
              "id": "b",
              "text": "Meminta ibu kembali sebulan lagi.",
              "feedback": "Terlalu lama. Bisa menjadi abses.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Mengarahkan ibu periksa ke dokter hari ini untuk obat, dan kontrol lagi bila muncul benjolan atau demam menetap.",
              "feedback": "Tepat. Mastitis dengan demam perlu diperiksa dokter.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "Meminta ibu minum obat penurun panas dan menunggu.",
              "feedback": "Meredakan gejala, tetapi pemeriksaan tetap diperlukan.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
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
      "id": "osce-fase-1-konseling-laktasi",
      "title": "OSCE Konseling Laktasi",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, dan membentuk kedekatan interpersonal",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan keluhan pasien (keluhan utama, riwayat kehamilan, riwayat persalinan,nifas)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI"
        },
        {
          "id": "i3",
          "name": "Eksplorasi pendapat, persepsi, dan hendaya dalam melakukan laktasi",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI"
        },
        {
          "id": "i4",
          "name": "Menanyakan sejauh mana pengetahuan pasien (pentingnya menyusui, cara laktasi/latching yang benar, alternatif cara menyusui apabila ibu bekerja, cara menilai kondisi payudara).",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI"
        },
        {
          "id": "i5",
          "name": "Memberikan informasi sesuai dengan penilaian berdasarkan poin poin pertanyaan sebelumnya.",
          "competency": "ACTION: EDUKASI LAKTASI"
        },
        {
          "id": "i6",
          "name": "Menunjukan cara menyusui menggunakan manekin boneka menyusui",
          "competency": "ACTION: EDUKASI LAKTASI"
        },
        {
          "id": "i7",
          "name": "Mencapai kesepakatan dan follow up (tindakan menyusui)",
          "competency": "ACTION: EDUKASI LAKTASI"
        },
        {
          "id": "i8",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — CEKLIS Station 8 - Konseling Laktasi.pdf",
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
      "title": "Checklist OSCE Fase I – Konseling Laktasi (2024)",
      "url": "https://drive.google.com/file/d/1ZGP1FG1RZPQfTJ0-mOOPadITfV3CXHfT/view"
    },
    {
      "title": "Checklist OSCE Fase I – Konseling Laktasi (2021)",
      "url": "https://drive.google.com/file/d/1qoIJLvs6G8oWYBJOPKQFIJmN1IvVrSix/view"
    }
  ]
};

export default content;

// Konten skill antropometri-pediatri. Pretest, materi, dan simulasi dari content-src/konten/antropometri-pediatri.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Sebelum ditimbang, bayi sebaiknya …",
      "options": [
        "Dilepas baju dan aksesorinya",
        "Dipakaikan selimut supaya hangat",
        "Disusui sampai kenyang dulu",
        "Dipegangi ibunya di atas timbangan"
      ],
      "answer": 0,
      "explanation": "Baju, popok basah, dan aksesori menambah berat pada hasil."
    },
    {
      "id": "q2",
      "question": "Panjang badan diukur dengan kepala menempel di …",
      "options": [
        "Bantal kecil",
        "Papan kepala",
        "Tangan ibu",
        "Papan kaki"
      ],
      "answer": 1,
      "explanation": "Kepala menempel papan kepala dan telapak kaki menempel papan kaki."
    },
    {
      "id": "q3",
      "question": "Pita lingkar kepala melewati …",
      "options": [
        "Tengah dahi, depan telinga, dan tengkuk",
        "Alis, daun telinga, dan leher belakang",
        "Glabela, atas telinga, dan tonjolan belakang kepala",
        "Puncak kepala, pipi, dan dagu"
      ],
      "answer": 2,
      "explanation": "Jalur ini mengukur lingkar terbesar kepala."
    },
    {
      "id": "q4",
      "question": "Anak 15 bulan diukur …",
      "options": [
        "Berdiri, sebagai tinggi badan",
        "Duduk, lalu ditambah panjang kaki",
        "Berbaring, sebagai panjang badan",
        "Digendong sambil berdiri"
      ],
      "answer": 2,
      "explanation": "Di bawah 24 bulan anak diukur berbaring."
    },
    {
      "id": "q5",
      "question": "BB/PB di antara −2 dan +1 SD artinya …",
      "options": [
        "Gizi baik",
        "Gizi kurang",
        "Berisiko gizi lebih",
        "Pendek"
      ],
      "answer": 0,
      "explanation": "Gizi kurang di bawah −2 SD, sedangkan berisiko gizi lebih di atas +1 SD."
    },
    {
      "id": "q6",
      "question": "PB/U di bawah −2 SD sampai −3 SD disebut …",
      "options": [
        "Gizi kurang",
        "Berat badan kurang",
        "Mikrosefali",
        "Pendek"
      ],
      "answer": 3,
      "explanation": "PB/U menilai panjang badan terhadap umur. Istilah lain dipakai untuk indikator yang berbeda."
    },
    {
      "id": "q7",
      "question": "Indikator yang dipakai untuk menentukan gizi baik atau gizi kurang adalah …",
      "options": [
        "BB/U",
        "BB/PB",
        "PB/U",
        "Lingkar kepala/U"
      ],
      "answer": 1,
      "explanation": "BB/U hanya menunjukkan berat terhadap umur. Anak pendek bisa ringan walaupun gizinya baik."
    },
    {
      "id": "q8",
      "question": "Lingkar kepala di atas +2 SD disebut …",
      "options": [
        "Mikrosefali",
        "Makrosefali",
        "Normal",
        "Ubun-ubun besar"
      ],
      "answer": 1,
      "explanation": "Di bawah −2 SD disebut mikrosefali."
    },
    {
      "id": "q9",
      "question": "Kurva yang dipakai harus sesuai dengan …",
      "options": [
        "Berat lahir dan tinggi ibu",
        "Asal daerah anak",
        "Jenis susu yang diminum",
        "Jenis kelamin dan umur anak"
      ],
      "answer": 3,
      "explanation": "Anak laki-laki dan perempuan punya kurva yang berbeda."
    },
    {
      "id": "q10",
      "question": "Bayi lahir 2 Maret dan diukur 5 September. Umur untuk plotting adalah …",
      "options": [
        "6 bulan",
        "5 bulan",
        "7 bulan",
        "6,5 bulan"
      ],
      "answer": 0,
      "explanation": "Umur dihitung dalam bulan penuh yang sudah dilewati."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan",
        "title": "Persiapan",
        "body": "Minta persetujuan dengan menjelaskan apa yang diukur, tujuannya, dan bahwa pengukuran ini tidak menyakiti bayi. Di stase ini persetujuan disampaikan kepada penguji.\n\nPastikan tanggal lahir dan jenis kelamin, karena keduanya menentukan kurva yang dipakai.",
        "steps": [
          "Minta persetujuan",
          "Pastikan tanggal lahir dan jenis kelamin",
          "Hitung umur dalam bulan penuh",
          "Siapkan alat",
          "Cuci tangan"
        ],
        "redFlag": false
      },
      {
        "id": "berat-badan",
        "title": "Berat badan",
        "body": "Letakkan timbangan di tempat rata dan keras. Lepas baju, popok, dan aksesori. Baca angka saat bayi tenang dan jaga tangan tetap dekat supaya bayi tidak jatuh.",
        "steps": [
          "Atur timbangan ke angka nol",
          "Lepas baju dan aksesori",
          "Letakkan bayi di tengah timbangan",
          "Baca angka saat bayi tenang"
        ],
        "redFlag": false
      },
      {
        "id": "panjang-badan",
        "title": "Panjang badan",
        "body": "Pengukuran ini lebih mudah dengan bantuan satu orang untuk menahan kepala. Bayi telentang lurus tanpa topi atau sepatu.",
        "keyPoints": [
          "Di bawah 24 bulan diukur berbaring.",
          "Bila terpaksa diukur berdiri, tambahkan 0,7 cm."
        ],
        "steps": [
          "Tempelkan puncak kepala ke papan kepala",
          "Pastikan badan lurus di tengah papan",
          "Tekan lutut perlahan sampai lurus",
          "Tempelkan papan kaki ke kedua telapak kaki",
          "Baca angka sampai 0,1 cm"
        ],
        "redFlag": false
      },
      {
        "id": "lingkar-kepala",
        "title": "Lingkar kepala",
        "body": "Pakai pita yang tidak melar. Pita harus menempel, tetapi tidak menekan kulit.",
        "steps": [
          "Letakkan pita di glabela, di antara kedua alis",
          "Lewatkan di atas kedua telinga",
          "Lewatkan di tonjolan belakang kepala",
          "Baca angka sampai 0,1 cm"
        ],
        "redFlag": false
      },
      {
        "id": "plotting",
        "title": "Membaca kurva WHO",
        "body": "Pilih kurva sesuai jenis kelamin. Cari umur atau panjang badan di garis mendatar, hasil ukur di garis tegak, lalu beri titik di pertemuannya. Lihat titik itu berada di antara garis SD yang mana.\n\nPerhatikan sumbu mendatar kurva BB/PB: isinya panjang badan, bukan umur.",
        "steps": [
          "Beri titik di kurva BB/U",
          "Beri titik di kurva PB/U",
          "Beri titik di kurva BB/PB",
          "Beri titik di kurva lingkar kepala/U",
          "Sampaikan tiap hasil ke penguji"
        ],
        "redFlag": false
      },
      {
        "id": "interpretasi",
        "title": "Arti hasilnya",
        "body": "Satu indikator tidak cukup untuk menyimpulkan. Anak bisa punya berat kurang menurut umur karena tubuhnya pendek, padahal BB/PB-nya baik.",
        "keyPoints": [
          "BB/U: di bawah −3 sangat kurang, −3 sampai di bawah −2 kurang, −2 sampai +1 normal, di atas +1 risiko berat lebih",
          "PB/U: di bawah −3 sangat pendek, −3 sampai di bawah −2 pendek, −2 sampai +3 normal, di atas +3 tinggi",
          "BB/PB: di bawah −3 gizi buruk, −3 sampai di bawah −2 gizi kurang, −2 sampai +1 gizi baik",
          "BB/PB: di atas +1 sampai +2 berisiko gizi lebih, di atas +2 sampai +3 gizi lebih, di atas +3 obesitas",
          "Lingkar kepala: di bawah −2 mikrosefali, di atas +2 makrosefali"
        ],
        "redFlag": false
      },
      {
        "id": "edukasi",
        "title": "Sembilan poin edukasi",
        "body": "Checklist meminta 9 edukasi tanpa merincinya. Sembilan poin ini bisa dipakai, lalu sesuaikan dengan umur dan hasil anak.",
        "keyPoints": [
          "1. Arti hasil pengukuran hari ini",
          "2. ASI saja sampai 6 bulan, lalu diteruskan sampai 2 tahun",
          "3. MPASI mulai 6 bulan dengan tekstur bertahap",
          "4. Protein hewani setiap hari, seperti telur, ikan, atau ayam",
          "5. Jadwal makan teratur tanpa paksaan",
          "6. Cuci tangan dan kebersihan alat makan",
          "7. Imunisasi sesuai jadwal",
          "8. Bermain dan stimulasi sesuai umur",
          "9. Timbang dan ukur tiap bulan, serta kembali bila berat tidak naik"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Salah sedikit saat mengukur bisa memindahkan titik ke kategori lain.",
        "keyPoints": [
          "Menimbang bayi dengan baju atau popok basah.",
          "Kaki tidak menempel di papan kaki.",
          "Pita lingkar kepala miring.",
          "Memakai kurva jenis kelamin yang salah.",
          "Memakai umur di kurva BB/PB.",
          "Menyimpulkan status gizi hanya dari BB/U."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Timbangan bayi",
      "Papan ukur panjang badan (infantometer)",
      "Pita ukur yang tidak melar",
      "Kurva pertumbuhan WHO sesuai jenis kelamin",
      "Handrub"
    ]
  },
  "simulasi": [
    {
      "id": "timbang-bayi-6-bulan",
      "title": "Timbang bayi 6 bulan",
      "intro": "Bayi Dito, laki-laki, tepat 6 bulan, dibawa ibunya untuk ditimbang dan diukur. Lakukan pengukuran dan nilai dengan kurva WHO.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Memulai",
          "narration": "Dito memakai jaket dan gelang kaki.",
          "patient": "“Berat badan anak saya sudah bagus belum, Dok?” (diucapkan ibu)",
          "choices": [
            {
              "id": "b",
              "text": "Menjawab “sudah bagus” karena Dito tampak gemuk.",
              "feedback": "Penampilan tidak cukup untuk menilai pertumbuhan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menjelaskan pengukuran, meminta persetujuan, memastikan tanggal lahir, lalu cuci tangan.",
              "feedback": "Tepat. Umur yang pasti diperlukan untuk kurva.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "Meminta persetujuan lalu langsung menimbang.",
              "feedback": "Izinnya sudah, tetapi umur dan cuci tangan terlewat.",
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
          "title": "Menimbang",
          "narration": "Timbangan sudah menunjukkan nol.",
          "choices": [
            {
              "id": "b",
              "text": "Menimbang dengan jaket lalu menebak berat jaketnya.",
              "feedback": "Hasilnya tidak akurat.",
              "scores": {
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Meminta ibu melepas baju, popok, dan gelang, lalu membaca angka saat Dito tenang.",
              "feedback": "Tepat. Beratnya 7,9 kg.",
              "scores": {
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Melepas jaket saja.",
              "feedback": "Lebih baik, tetapi popok dan gelang masih menambah berat.",
              "scores": {
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Mengukur panjang badan",
          "narration": "Dito menendang-nendang.",
          "choices": [
            {
              "id": "b",
              "text": "Mengukur dengan pita dari kepala ke tumit saat Dito digendong.",
              "feedback": "Badan tidak lurus, jadi hasilnya salah.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menempelkan papan kaki ke ujung jari kaki.",
              "feedback": "Yang menempel harus seluruh telapak kaki.",
              "scores": {
                "teknik": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Meminta ibu menahan kepala di papan kepala, meluruskan lutut dengan lembut, dan menempelkan papan kaki.",
              "feedback": "Tepat. Panjangnya 67,6 cm.",
              "scores": {
                "teknik": 2
              },
              "next": "s4",
              "best": true
            }
          ]
        },
        {
          "id": "s4",
          "title": "Mengukur lingkar kepala",
          "narration": "Anda memegang pita ukur.",
          "choices": [
            {
              "id": "a",
              "text": "Melewatkan pita di glabela, atas telinga, dan tonjolan belakang kepala.",
              "feedback": "Tepat. Lingkar kepalanya 43,3 cm.",
              "scores": {
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Melewatkan pita di tengah dahi dan tengkuk.",
              "feedback": "Jalurnya salah, jadi hasilnya bisa lebih kecil.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Memakai jalur yang benar, tetapi menarik pita sampai kulit tertekan.",
              "feedback": "Jalurnya tepat, tetapi hasilnya jadi lebih kecil.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Membaca kurva",
          "narration": "Semua titik dekat garis tengah.",
          "choices": [
            {
              "id": "b",
              "text": "“Dito berisiko gizi lebih.”",
              "feedback": "Keliru. Titiknya dekat garis tengah.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "“Gizi Dito baik.”",
              "feedback": "Benar, tetapi tiga indikator lain belum disampaikan.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "“Berat normal, panjang normal, gizi baik, dan lingkar kepala normal.”",
              "feedback": "Tepat. Keempat indikator disebut.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            }
          ]
        },
        {
          "id": "s6",
          "title": "Memberi edukasi",
          "narration": "Dito baru minum ASI.",
          "patient": "“Mulai makan kapan, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Menyarankan MPASI mulai usia 8 bulan.",
              "feedback": "Terlambat. MPASI dimulai sekitar 6 bulan.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Menjelaskan hasil, menyarankan MPASI mulai sekarang dengan protein hewani, meneruskan ASI, dan menimbang tiap bulan.",
              "feedback": "Tepat. Edukasinya sesuai umur Dito.",
              "scores": {
                "komunikasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "Menyarankan mulai MPASI dan kontrol bulan depan.",
              "feedback": "Benar, tetapi isi MPASI dan ASI belum dijelaskan.",
              "scores": {
                "komunikasi": 1
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "berat-susah-naik",
      "title": "Berat badan susah naik",
      "intro": "Anak Kirana, perempuan, 12 bulan, dibawa ibunya karena berat badannya hampir tidak naik selama tiga bulan.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menanggapi ibu",
          "narration": "Kirana tampak aktif.",
          "patient": "“Saya sudah coba semua, Dok. Saya merasa gagal.” (diucapkan ibu)",
          "choices": [
            {
              "id": "b",
              "text": "“Ibu kurang telaten memberi makan.”",
              "feedback": "Menyalahkan membuat ibu sulit terbuka.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "“Kita timbang dulu, ya.”",
              "feedback": "Sopan, tetapi perasaan ibu belum ditanggapi.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "“Ibu sudah berusaha dan tepat membawa Kirana ke sini. Kita ukur dulu, lalu cari jalan keluarnya bersama.”",
              "feedback": "Tepat. Ibu merasa didukung.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s2",
              "best": true
            }
          ]
        },
        {
          "id": "s2",
          "title": "Mengukur",
          "narration": "Berat 6,8 kg. Saat panjang diukur, kaki Kirana menekuk.",
          "choices": [
            {
              "id": "b",
              "text": "Mencatat angka saat kaki menekuk.",
              "feedback": "Kirana akan tampak lebih pendek dari sebenarnya.",
              "scores": {
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Meluruskan lutut dengan lembut dan mengulang pengukuran.",
              "feedback": "Tepat. Panjangnya 71,5 cm.",
              "scores": {
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Mengukur lagi sambil Kirana digendong berdiri.",
              "feedback": "Pengukuran diulang, tetapi posisinya salah.",
              "scores": {
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Membaca BB/U dan PB/U",
          "narration": "BB/U di antara −3 dan −2 SD. PB/U sekitar −1 SD.",
          "choices": [
            {
              "id": "a",
              "text": "“Berat badan kurang, panjang badan normal.”",
              "feedback": "Tepat. Kedua indikator dibaca terpisah.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "“Kirana pendek dan gizi buruk.”",
              "feedback": "Keliru. Panjangnya normal dan BB/PB belum dinilai.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "“Berat badannya kurang.”",
              "feedback": "Benar, tetapi panjang badannya belum disebut.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Membaca BB/PB",
          "narration": "Titik BB/PB di antara −3 dan −2 SD.",
          "choices": [
            {
              "id": "b",
              "text": "Gizi baik",
              "feedback": "Keliru. Gizi baik ada di antara −2 dan +1 SD.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Gizi buruk",
              "feedback": "Hampir. Gizi buruk di bawah −3 SD.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Gizi kurang",
              "feedback": "Tepat. Status gizi ditentukan dari BB/PB.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menggali penyebab",
          "narration": "Lingkar kepala normal.",
          "patient": "“Makannya cuma bubur dan kuah sayur.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan jumlah dan jenis makanan, ASI, batuk lama, demam, diare, dan kondisi keluarga.",
              "feedback": "Tepat. Kirana jarang makan protein hewani dan sering pilek.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan ibu salah memberi makan.",
              "feedback": "Penyakit juga bisa menghambat kenaikan berat.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menanyakan menu makan sehari-hari.",
              "feedback": "Penting, tetapi riwayat penyakit juga perlu digali.",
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
          "title": "Memberi edukasi",
          "narration": "Ibu siap mendengarkan.",
          "patient": "“Lalu saya harus bagaimana?”",
          "choices": [
            {
              "id": "b",
              "text": "Menyarankan menunggu tiga bulan lagi.",
              "feedback": "Terlambat. Kirana bisa jatuh ke gizi buruk.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Menjelaskan gizi kurang, menyarankan telur, ikan, atau ayam setiap makan dan tambahan minyak, lalu merujuk ke dokter dan petugas gizi.",
              "feedback": "Tepat. Ada langkah di rumah dan tindak lanjut.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "Menyarankan makan lebih banyak.",
              "feedback": "Arahnya benar, tetapi ibu perlu contoh makanan dan tindak lanjut.",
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
      "id": "osce-fase-1-antropometri-pediatri",
      "title": "OSCE Pemeriksaan Antropometri Pediatri",
      "items": [
        {
          "id": "i1",
          "name": "Melakukan 9 informed consent pemeriksaan (kepada penguji).",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Mencuci tangan sebelum dan setelah pengukuran",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i3",
          "name": "Melakukan pengukuran berat badan secara lege artis (melepas baju dan asesoris)",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i4",
          "name": "Melakukan pengukuran panjang badan secara lege artis (memastikan kepala menempel headboard dan kaki menempel foot board)",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i5",
          "name": "Melakukan pengukuran lingkar kepala secara lege artis (memastikan pita meter melalui glabela, atas telinga dan protuberantia occipitalis externa)",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i6",
          "name": "Melakukan penilaian indikator BB/U sesuai kurva pertumbuhan WHO dan sampaikan kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i7",
          "name": "Melakukan penilaian indikator PB/U sesuai kurva pertumbuhan WHO dan sampaikan kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i8",
          "name": "Melakukan penilaian indikator BB/PB sesuai kurva pertumbuhan WHO 2006 sampaikan kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i9",
          "name": "Melakukan penilaian status gizi bayi sesuai dengan kurva pertumbuhan WHO 2006 untuk indikator Lingkar Kepala/U dan sampaikan kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i10",
          "name": "Menyebutkan 9 edukasi yang perlu diberikan kepada orang tua berdasarkan hasil yang diperoleh (sampaikan kepada penguji)",
          "competency": "EDUKASI"
        },
        {
          "id": "i11",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — CEKLIS Station 7 - Soal Pediatric Anthropometry.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan sama sekali",
        "1": "Dilakukan, tetapi tidak lengkap dan teknik tidak tepat",
        "2": "Dilakukan dengan lengkap tetapi tidak tepat",
        "3": "Dilakukan dengan lengkap dan tepat"
      }
    }
  ],
  "references": [
    {
      "title": "Checklist OSCE Fase I – Antropometri Pediatri (2024)",
      "url": "https://drive.google.com/file/d/13x1I0CkXuH_WBsGIkMByBr-JQEJoZ26E/view"
    },
    {
      "title": "Checklist OSCE Fase I – Antropometri Pediatri (2021)",
      "url": "https://drive.google.com/file/d/130Arzr_sZW8GbgfRzzRbFrnF4u59qbaE/view"
    }
  ]
};

export default content;

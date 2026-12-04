// Konten skill akses-intravena. Pretest, materi, dan simulasi dari content-src/konten/akses-intravena.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Tourniquet dipasang … dari lokasi tusukan.",
      "options": [
        "1–2 cm di atas",
        "10–20 cm di atas",
        "5 cm di bawah",
        "Tepat di samping"
      ],
      "answer": 1,
      "explanation": "Checklist meminta 10–20 cm proksimal dari lokasi tusukan."
    },
    {
      "id": "q2",
      "question": "Abocath ditusukkan dengan sudut …",
      "options": [
        "45–60°",
        "15–30°",
        "60–75°",
        "90°"
      ],
      "answer": 1,
      "explanation": "Sudut yang terlalu besar bisa menembus dinding belakang vena."
    },
    {
      "id": "q3",
      "question": "Posisi bevel saat menusuk adalah …",
      "options": [
        "Menghadap ke bawah",
        "Menghadap ke kanan",
        "Menghadap ke kiri",
        "Menghadap ke atas"
      ],
      "answer": 3,
      "explanation": "Ujung tajamnya lebih mudah menembus kulit."
    },
    {
      "id": "q4",
      "question": "Setelah darah pertama terlihat, langkah berikutnya adalah …",
      "options": [
        "Menurunkan sudut dan maju sedikit",
        "Mencabut Abocath",
        "Menaikkan sudut",
        "Mendorong jarum sampai habis"
      ],
      "answer": 0,
      "explanation": "Langkah ini memastikan kanula ikut masuk ke vena."
    },
    {
      "id": "q5",
      "question": "Alkohol di kulit dibiarkan kering sekitar …",
      "options": [
        "3 detik",
        "5 menit",
        "30 detik",
        "10 menit"
      ],
      "answer": 2,
      "explanation": "Jangan ditiup atau dilap."
    },
    {
      "id": "q6",
      "question": "Cairan 500 ml untuk 4 jam dengan infus set 20 tetes/ml. Tetesannya …",
      "options": [
        "21 tetes/menit",
        "60 tetes/menit",
        "84 tetes/menit",
        "42 tetes/menit"
      ],
      "answer": 3,
      "explanation": "500 × 20 ÷ 240 menit = sekitar 42 tetes/menit."
    },
    {
      "id": "q7",
      "question": "Yang dilepas sebelum introducer dicabut adalah …",
      "options": [
        "Tourniquet",
        "Sarung tangan",
        "Plester",
        "Infus set"
      ],
      "answer": 0,
      "explanation": "Bila tourniquet masih terpasang, darah akan mengalir keluar."
    },
    {
      "id": "q8",
      "question": "Lengan bengkak dan dingin di sekitar kanula saat infus menetes. Ini adalah …",
      "options": [
        "Flebitis",
        "Infiltrasi",
        "Reaksi transfusi",
        "Emboli udara"
      ],
      "answer": 1,
      "explanation": "Cairan masuk ke jaringan. Flebitis biasanya merah, hangat, dan nyeri."
    },
    {
      "id": "q9",
      "question": "Sebelum memasang PRC, yang wajib dicocokkan adalah …",
      "options": [
        "Warna tiang infus dan kursi",
        "Berat dan tinggi badan",
        "Identitas pasien dan golongan darah",
        "Umur dan alamat donor"
      ],
      "answer": 2,
      "explanation": "Salah darah bisa menyebabkan reaksi yang mengancam nyawa."
    },
    {
      "id": "q10",
      "question": "Lokasi tusukan yang sebaiknya dipilih lebih dulu adalah …",
      "options": [
        "Vena tepat di siku",
        "Vena di lengan yang bengkak",
        "Vena lurus di lengan bawah",
        "Vena yang baru saja gagal ditusuk"
      ],
      "answer": 2,
      "explanation": "Lengan bawah lebih nyaman dan kanula tidak mudah tertekuk."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "membuka",
        "title": "Membuka dan meminta persetujuan",
        "body": "Pastikan identitas, tanyakan keluhan dan pengalaman diinfus, lalu jelaskan prosedurnya.",
        "keyPoints": [
          "Hindari lengan yang punya akses cuci darah atau pernah operasi kelenjar ketiak."
        ],
        "steps": [
          "Beri salam dan pastikan identitas",
          "Tanyakan keluhan dengan pertanyaan terbuka",
          "Tanyakan alergi dan pengalaman diinfus",
          "Rangkum",
          "Jelaskan prosedur dan minta persetujuan"
        ],
        "redFlag": false
      },
      {
        "id": "menyiapkan-infus",
        "title": "Menyiapkan infus",
        "body": "Siapkan semua alat sebelum menusuk. Baca soal dengan teliti karena langkah di checklist ditulis untuk PRC.",
        "keyPoints": [
          "PRC memakai transfusi set karena ada saringannya."
        ],
        "steps": [
          "Letakkan alat di tempatnya",
          "Handrub dan pakai sarung tangan",
          "Pilih set, Abocath, dan cairan",
          "Kunci regulator",
          "Tusukkan spike ke botol atau kantong",
          "Gantung di tiang",
          "Isi setengah drip chamber",
          "Alirkan cairan sampai tidak ada gelembung"
        ],
        "redFlag": false
      },
      {
        "id": "memilih-vena",
        "title": "Memilih vena",
        "body": "Cari vena yang lurus, kenyal, dan tidak berdenyut. Mulai dari bagian bawah supaya masih ada pilihan di atasnya.",
        "keyPoints": [
          "Jangan menyentuh lagi kulit yang sudah dibersihkan.",
          "Tourniquet jangan terpasang terlalu lama."
        ],
        "steps": [
          "Pasang tourniquet 10–20 cm di atas lokasi",
          "Raba dan pilih vena",
          "Bersihkan kulit memutar dari dalam ke luar",
          "Tunggu kering 30 detik"
        ],
        "redFlag": false
      },
      {
        "id": "menusuk",
        "title": "Menusuk vena",
        "body": "Tahan vena dengan menarik kulit di bawahnya. Beri tahu pasien sebelum menusuk.",
        "keyPoints": [
          "Jangan memasukkan jarum kembali ke kanula karena bisa memotongnya."
        ],
        "steps": [
          "Regangkan kulit",
          "Tusuk 15–30° dengan bevel ke atas",
          "Lihat darah pertama",
          "Turunkan sudut dan maju sedikit",
          "Dorong kanula perlahan",
          "Lihat darah kedua mengisi kanula"
        ],
        "redFlag": false
      },
      {
        "id": "menyambung",
        "title": "Menyambung dan fiksasi",
        "body": "Urutannya mencegah darah berceceran.",
        "steps": [
          "Lepas tourniquet",
          "Tekan vena di atas ujung kanula",
          "Lepas introducer dan buang ke sharps container",
          "Sambungkan infus set",
          "Buka regulator dan cek aliran",
          "Lihat apakah ada bengkak",
          "Fiksasi dengan kassa steril dan plester"
        ],
        "redFlag": false
      },
      {
        "id": "tetesan",
        "title": "Menghitung tetesan",
        "body": "Rumusnya: volume (ml) × faktor tetes ÷ waktu (menit). Lihat faktor tetes di kemasan.",
        "keyPoints": [
          "500 ml untuk 4 jam, 20 tetes/ml: 42 tetes/menit",
          "240 ml untuk 3 jam, 20 tetes/ml: 27 tetes/menit",
          "Transfusi dimulai pelan dan diawasi ketat 15 menit pertama"
        ],
        "steps": [
          "Hitung tetesan",
          "Hitung tetes yang jatuh selama 1 menit",
          "Atur regulator"
        ],
        "redFlag": false
      },
      {
        "id": "selesai",
        "title": "Merapikan dan edukasi",
        "body": "Pisahkan sampah, lepas sarung tangan, dan cuci tangan. Minta pasien melapor bila ada keluhan.",
        "keyPoints": [
          "Laporkan: bengkak, nyeri, merah, sesak, menggigil, atau gatal."
        ],
        "steps": [
          "Buang sampah tajam, infeksius, dan noninfeksius ke tempatnya",
          "Cuci tangan",
          "Jelaskan tanda yang perlu dilaporkan",
          "Catat tanggal, jam, dan ukuran Abocath"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Kesalahan paling sering terjadi setelah darah terlihat.",
        "keyPoints": [
          "Masih ada gelembung di selang.",
          "Menyentuh kulit yang sudah dibersihkan.",
          "Mencabut jarum sebelum tourniquet dilepas.",
          "Tidak menekan vena saat introducer dilepas.",
          "Tidak menghitung tetesan.",
          "Meletakkan jarum di tempat tidur."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Abocath sesuai kebutuhan",
      "Infus set atau transfusi set",
      "Cairan infus atau kantong PRC",
      "Tiang infus",
      "Tourniquet",
      "Alcohol swab, kassa steril, plester",
      "Sarung tangan",
      "Kidney bowl dan sharps container"
    ]
  },
  "simulasi": [
    {
      "id": "diare-habis-jajan",
      "title": "Diare dan lemas setelah jajan",
      "intro": "Seorang laki-laki 22 tahun diare dan muntah sejak kemarin. Pasang infus Ringer Laktat 500 ml untuk 4 jam dengan infus set 20 tetes/ml.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka",
          "narration": "Pasien tampak lemas.",
          "patient": "“Saya belum pernah diinfus.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan kekhawatirannya, menjelaskan prosedur, dan meminta persetujuan.",
              "feedback": "Tepat. Ia takut, tetapi bersedia.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung memasang tourniquet.",
              "feedback": "Persetujuannya belum ada.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Meminta persetujuan tanpa menjelaskan.",
              "feedback": "Izinnya diminta, tetapi pasien belum paham.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Menyiapkan selang",
          "narration": "Selang sudah terisi dan ada gelembung.",
          "choices": [
            {
              "id": "b",
              "text": "Membiarkannya karena gelembungnya kecil.",
              "feedback": "Gelembung harus dikeluarkan.",
              "scores": {
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Mengetuk selang, lalu langsung mengunci.",
              "feedback": "Gelembung bisa naik, tetapi belum tentu keluar.",
              "scores": {
                "teknik": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Mengalirkan cairan sampai gelembung hilang, lalu mengunci regulator.",
              "feedback": "Tepat. Selang siap dipakai.",
              "scores": {
                "teknik": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Memilih lokasi",
          "narration": "Vena terlihat di siku dan lengan bawah.",
          "choices": [
            {
              "id": "b",
              "text": "Memilih vena yang berdenyut.",
              "feedback": "Itu arteri, bukan vena.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Memilih vena lurus di lengan bawah.",
              "feedback": "Tepat. Pasien tetap bisa menekuk siku.",
              "scores": {
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Memilih vena siku karena besar.",
              "feedback": "Bisa dipakai, tetapi mudah tertekuk.",
              "scores": {
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Menusuk",
          "narration": "Darah pertama sudah terlihat.",
          "patient": "“Sudah, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Sebentar lagi, ya.” lalu menurunkan sudut, maju sedikit, dan mendorong kanula.",
              "feedback": "Tepat. Darah kedua terlihat.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Mendorong jarum lebih dalam dengan sudut yang sama.",
              "feedback": "Dinding belakang vena bisa tertembus.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Langsung mendorong kanula.",
              "feedback": "Kadang berhasil, tetapi kanula bisa belum masuk vena.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menyambung",
          "narration": "Kanula sudah masuk.",
          "choices": [
            {
              "id": "b",
              "text": "Melepas introducer saat tourniquet masih terpasang.",
              "feedback": "Darah akan mengalir keluar.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Melepas tourniquet dan introducer tanpa menekan vena.",
              "feedback": "Urutannya benar, tetapi darah masih bisa keluar.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Melepas tourniquet, menekan vena, melepas introducer, lalu menyambungkan selang.",
              "feedback": "Tepat. Tidak ada darah tercecer.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            }
          ]
        },
        {
          "id": "s6",
          "title": "Mengatur tetesan",
          "narration": "Aliran lancar.",
          "choices": [
            {
              "id": "a",
              "text": "42 tetes/menit",
              "feedback": "Tepat. 500 × 20 ÷ 240 menit.",
              "scores": {
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "125 tetes/menit",
              "feedback": "Keliru. 125 adalah jumlah ml per jam.",
              "scores": {
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "40 tetes/menit",
              "feedback": "Dekat, tetapi hasil hitungnya 42.",
              "scores": {
                "interpretasi": 1
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "transfusi-prc",
      "title": "Perlu transfusi darah",
      "intro": "Seorang perempuan 35 tahun lemas dan pucat, Hb 6,2 g/dl. Pasang jalur intravena untuk PRC 240 ml selama 3 jam dengan transfusi set 20 tetes/ml.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Mencocokkan darah",
          "narration": "Kantong PRC sudah datang.",
          "patient": "“Saya mau ditambah darah, ya?”",
          "choices": [
            {
              "id": "b",
              "text": "Mencocokkan nomor tempat tidur.",
              "feedback": "Pasien bisa pindah tempat tidur.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Mencocokkan nama di kantong sendirian.",
              "feedback": "Sudah dicek, tetapi belum lengkap.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menjelaskan tujuan transfusi, meminta pasien menyebut nama dan tanggal lahir, lalu mencocokkan semuanya dengan petugas lain.",
              "feedback": "Tepat. Identitas, golongan darah, nomor kantong, dan tanggalnya cocok.",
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
          "title": "Menyiapkan set",
          "narration": "Ada infus set dan transfusi set.",
          "choices": [
            {
              "id": "a",
              "text": "Memakai transfusi set dan mengalirkannya sampai tidak ada gelembung.",
              "feedback": "Tepat. Set ini punya saringan.",
              "scores": {
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Memakai infus set biasa.",
              "feedback": "Gumpalan darah tidak tersaring.",
              "scores": {
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Memakai transfusi set tanpa mengecek gelembung.",
              "feedback": "Alatnya benar, tetapi gelembung harus dikeluarkan.",
              "scores": {
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Setelah menyambung",
          "narration": "Aliran lambat. Lengan bengkak dan dingin.",
          "patient": "“Kok nyeri, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Membuka regulator lebih lebar.",
              "feedback": "Bengkaknya bertambah.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Menghentikan aliran, menjelaskan, melepas kanula, dan memasang yang baru di tempat lain.",
              "feedback": "Tepat. Cairan masuk ke jaringan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Mengompres dan menunggu.",
              "feedback": "Meredakan nyeri, tetapi aliran harus dihentikan dulu.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Menghitung tetesan",
          "narration": "Kanula baru lancar.",
          "choices": [
            {
              "id": "b",
              "text": "80 tetes/menit",
              "feedback": "Keliru. 80 adalah jumlah ml per jam.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "27 tetes/menit",
              "feedback": "Tepat. 240 × 20 ÷ 180 menit.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "20 tetes/menit",
              "feedback": "Masih terlalu lambat untuk 3 jam.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Memantau",
          "narration": "Transfusi berjalan 10 menit.",
          "patient": "“Saya menggigil dan sesak.”",
          "choices": [
            {
              "id": "b",
              "text": "Memberi selimut dan melanjutkan.",
              "feedback": "Berbahaya bila ini reaksi transfusi.",
              "scores": {
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Memperlambat tetesan dan memanggil dokter.",
              "feedback": "Bantuan dipanggil, tetapi transfusi harus dihentikan.",
              "scores": {
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Menghentikan transfusi, memanggil bantuan, menilai tanda vital, dan menjaga akses dengan set serta cairan baru.",
              "feedback": "Tepat. Ini bisa reaksi transfusi.",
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
          "title": "Melaporkan",
          "narration": "Kondisi pasien stabil.",
          "choices": [
            {
              "id": "a",
              "text": "Melapor, mengecek ulang identitas, menyimpan kantong darah, dan menjelaskan kondisi ke pasien.",
              "feedback": "Tepat. Kantongnya diperlukan untuk mencari penyebab.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "Membuang kantong darah.",
              "feedback": "Bukti untuk pemeriksaan hilang.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Melapor ke dokter.",
              "feedback": "Benar, tetapi kantong darah dan pasien juga perlu diperhatikan.",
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
      "id": "osce-fase-1-akses-intravena",
      "title": "OSCE FASE 1 Pemasangan Jalur Intravena",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menjelaskan prosedur yang akan dilakukan serta memperoleh persetujuan dari pasien",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i3",
          "name": "Persiapkan alat yang sesuai pada tempatnya",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i4",
          "name": "Melakukan Hand rub dengan alcohol 70%",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i5",
          "name": "Memakai handschoen",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i6",
          "name": "M Mempersiapkan infus set dan cairan yang akan digunakan.",
          "competency": "KETERAMPILAN PROSEDURAL",
          "points": [
            "Memilih infus set, Abocath dan cairan infus.",
            "Mempersiapkan alcohol swab, kassa steril, plester, kidney bowl, tiang infus, Tourniquet, sharps container.",
            "Membuka ouflow kantong PRC (jika baru)",
            "Mengunci regulator transfuse set",
            "Membuka tutup spike transfusi set",
            "Pegang botol/kantong PRC menggunakan tangan kiri dan gunakan tangan kanan untuk menusukkan spike ke outflow botol infus.",
            "Menggantung kantong PRC ke tiang infus",
            "Isi setengah drip chamber dengan cairan PRC",
            "Buka regulator sehingga cairan infus mengalir mengisi infus set",
            "Memastikan tidak ada gelembung udara,dan menggantung di tiang infus"
          ]
        },
        {
          "id": "i7",
          "name": "Melakukan identifikasi vena dan menggunakan tourniquet 10-20cm proximal area puncture",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i8",
          "name": "Melakukan prosedur aseptik pada area vena yang dipilih secara sirkuler dan tunggu kering hingga 30 detik",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i9",
          "name": "Melakukan traksi vena dan melakukan puncture Abocath dengan sudut 15-300 dengan bevel menghadap ke atas hingga First flashback blood terlihat dengan memperhatikan prinsip sterilitas",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i10",
          "name": "Menurunkan kemiringan sudut, kemudian mendorong Abocath secara perlahan untuk memastikan jarum masih di dalam lumen vena. Kemudian mendorong kanula (nylon part) secara perlahan dan akan terlihat second flash back blood mengisii kanula",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i11",
          "name": "Melepaskan tourniquet, melakukan penekanan pada proximal kanul, kemudian melepas introducer dan menghubungkan kanul ke infus set.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i12",
          "name": "B Membuka regulator memastikan aliran lancar",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i13",
          "name": "Melakukan fiksasi menggunakan plester dan kassa steril",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i14",
          "name": "M Mengatur kecepatan tetesan sesuai perhitungan?",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i15",
          "name": "Membuang alat dan bahan habis pakai sesuai dengan tempatnya (sampah infeksius, Non infeksis dan Tajam)",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i16",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 13 (IV LNE) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Pemasangan Jalur Intravena (2024)",
      "url": "https://drive.google.com/file/d/1B9W6ytYeSNsxvBK1E4ltW6Bha4SNKoyx/view"
    },
    {
      "title": "Checklist OSCE Fase I – Pemasangan Jalur Intravena (2021)",
      "url": "https://drive.google.com/file/d/17XxLlZE1RZ_VykaUvfF8Xc0RZRg5DcVz/view"
    }
  ]
};

export default content;

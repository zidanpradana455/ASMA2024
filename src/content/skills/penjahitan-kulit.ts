// Konten skill penjahitan-kulit. Pretest, materi, dan simulasi dari content-src/konten/penjahitan-kulit.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Antiseptik dioleskan …",
      "options": [
        "Dari luar ke tengah",
        "Dari tengah ke luar",
        "Bolak-balik di atas luka",
        "Dari bawah ke atas"
      ],
      "answer": 1,
      "explanation": "Arah ini mencegah kuman dari kulit sekitar terbawa ke luka."
    },
    {
      "id": "q2",
      "question": "Sarung tangan steril menyentuh kacamata. Tindakannya …",
      "options": [
        "Mengelapnya dengan alkohol",
        "Melanjutkan dengan tangan yang lain",
        "Mengusapnya di linen steril",
        "Mengganti sarung tangan"
      ],
      "answer": 3,
      "explanation": "Pada checklist ini pelanggaran steril bisa membuat peserta gagal."
    },
    {
      "id": "q3",
      "question": "Bagian luar sarung tangan steril kedua dipegang dengan …",
      "options": [
        "Jari bersarung yang masuk ke lipatan luarnya",
        "Jari tanpa sarung di bagian luarnya",
        "Pinset yang sudah dipakai",
        "Kedua tangan tanpa sarung"
      ],
      "answer": 0,
      "explanation": "Permukaan steril hanya boleh menyentuh permukaan steril."
    },
    {
      "id": "q4",
      "question": "Sebelum menyuntikkan lidokain, pemeriksa perlu …",
      "options": [
        "Mengocok spuit sampai muncul gelembung halus",
        "Menekan luka dengan kuat",
        "Menarik plunger untuk memastikan tidak masuk pembuluh",
        "Memanaskan lidokain"
      ],
      "answer": 2,
      "explanation": "Lidokain yang masuk pembuluh darah bisa menimbulkan efek berbahaya."
    },
    {
      "id": "q5",
      "question": "Needle holder menjepit jarum di …",
      "options": [
        "Ujung yang tajam",
        "Tepat di sambungan benang",
        "Dua pertiga dari pangkal benang",
        "Sepertiga dari pangkal benang"
      ],
      "answer": 3,
      "explanation": "Ujung jarum tetap terlindungi dan mudah diarahkan."
    },
    {
      "id": "q6",
      "question": "Jarum menembus kulit dengan sudut …",
      "options": [
        "90°",
        "15°",
        "30°",
        "45°"
      ],
      "answer": 0,
      "explanation": "Sudut tegak membuat tepi luka bertemu dengan baik."
    },
    {
      "id": "q7",
      "question": "Simpul jahitan diletakkan di …",
      "options": [
        "Tepat di atas luka",
        "Tepi luka",
        "Di dalam luka",
        "Di bawah kulit"
      ],
      "answer": 1,
      "explanation": "Simpul di atas luka menekan dan mengganggu penyembuhan."
    },
    {
      "id": "q8",
      "question": "Susunan simpul menurut glosarium checklist adalah …",
      "options": [
        "1-1",
        "3-3",
        "2-1-1",
        "1-2-3"
      ],
      "answer": 2,
      "explanation": "Lilitan pertama ganda menahan tepi luka, lalu dua lilitan tunggal mengunci."
    },
    {
      "id": "q9",
      "question": "Saat melepas jahitan, benang digunting …",
      "options": [
        "Di atas simpul",
        "Di kedua sisi sekaligus",
        "Di bawah simpul, dekat kulit",
        "Tepat di tengah simpul"
      ],
      "answer": 2,
      "explanation": "Bagian benang yang berada di luar tidak boleh tertarik melewati jaringan."
    },
    {
      "id": "q10",
      "question": "Sebelum menyuntik lidokain, pasien harus ditanya tentang …",
      "options": [
        "Alergi obat bius",
        "Golongan darah",
        "Makanan favorit",
        "Tinggi badan"
      ],
      "answer": 0,
      "explanation": "Alergi dan riwayat tetanus penting sebelum menjahit luka."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persetujuan",
        "title": "Penjelasan dan persetujuan",
        "body": "Waktunya sekitar 1 menit. Sebutkan alasan, langkah, dan risiko secara singkat.\n\nContoh: “Lukanya perlu dijahit supaya menutup baik. Saya bersihkan, beri bius, lalu jahit. Risikonya berdarah, infeksi, dan bekas luka. Apakah bersedia?”",
        "steps": [
          "Jelaskan alasan menjahit",
          "Jelaskan langkahnya",
          "Jelaskan risikonya",
          "Tanyakan alergi dan vaksin tetanus",
          "Minta persetujuan"
        ],
        "redFlag": false
      },
      {
        "id": "menilai-luka",
        "title": "Menilai luka dan menyiapkan alat",
        "body": "Pastikan luka memang aman dijahit. Cek kedalaman, kotoran, perdarahan, serta gerak, rasa, dan aliran darah di bawah luka.",
        "keyPoints": [
          "Rujuk bila tendon, saraf, atau tulang terkena.",
          "Luka gigitan atau sangat kotor tidak langsung dijahit rapat."
        ],
        "steps": [
          "Cek kelengkapan alat",
          "Atur posisi pasien dan luka",
          "Cek gerak, rasa raba, dan aliran darah",
          "Bersihkan luka bila kotor"
        ],
        "redFlag": false
      },
      {
        "id": "steril",
        "title": "Sarung tangan steril terbuka",
        "body": "Narasikan cuci tangan bedah, lalu buka kemasan tanpa menyentuh bagian dalam.",
        "steps": [
          "Buka kemasan di permukaan bersih",
          "Ambil sarung pertama di lipatan dalam",
          "Pakai tanpa menyentuh bagian luarnya",
          "Masukkan jari bersarung ke lipatan sarung kedua",
          "Pakai, lalu rapikan lipatannya",
          "Jaga tangan di depan dada"
        ],
        "redFlag": false
      },
      {
        "id": "area-bius",
        "title": "Area steril dan bius",
        "body": "Oles antiseptik, pasang linen, lalu suntikkan lidokain di tepi luka. Tarik plunger setiap kali sebelum menyuntik.",
        "keyPoints": [
          "Lidokain tanpa epinefrin: paling banyak 4,5 mg/kg.",
          "Lidokain 2% berisi 20 mg per ml."
        ],
        "steps": [
          "Oles antiseptik dari tengah ke luar",
          "Pasang linen berlubang",
          "Persempit dengan linen forceps",
          "Suntik lidokain 2% di kedua tepi luka",
          "Tunggu beberapa menit dan tes nyeri"
        ],
        "redFlag": false
      },
      {
        "id": "menjahit",
        "title": "Membuat dua jahitan",
        "body": "Pegang needle holder dengan ibu jari dan jari manis. Pegang kulit dengan pinset, jangan dengan jari.",
        "keyPoints": [
          "Jarak antarjahitan sekitar dua kali jarak tusukan ke tepi luka.",
          "Tepi luka cukup bertemu, jangan terlalu kencang."
        ],
        "steps": [
          "Buka kemasan benang secara steril",
          "Jepit jarum di sepertiga dari pangkal benang",
          "Tusuk kulit 90°",
          "Ikuti lengkung jarum dan keluar di sisi seberang dengan jarak sama",
          "Buat simpul 2-1-1 di tepi luka",
          "Gunting benang",
          "Ulangi untuk jahitan kedua"
        ],
        "redFlag": false
      },
      {
        "id": "menutup-melepas",
        "title": "Menutup luka dan melepas jahitan",
        "body": "Bersihkan dan keringkan kulit, lalu tutup luka. Checklist juga meminta Anda memperagakan pelepasan jahitan.",
        "steps": [
          "Bersihkan dan keringkan area jahitan",
          "Tutup satu luka dengan kassa steril dan plester",
          "Untuk melepas: bersihkan jahitan",
          "Angkat simpul dengan pinset",
          "Gunting di bawah simpul, dekat kulit",
          "Tarik benang ke arah luka"
        ],
        "redFlag": false
      },
      {
        "id": "edukasi",
        "title": "Edukasi",
        "body": "Beri pesan singkat tentang perawatan, kontrol, dan tanda infeksi.",
        "keyPoints": [
          "Jaga luka tetap kering 1–2 hari pertama",
          "Lepas jahitan wajah: 3–5 hari",
          "Lepas jahitan lengan atau badan: 7–10 hari",
          "Lepas jahitan tungkai atau sendi: 10–14 hari",
          "Kembali bila merah meluas, bengkak, bernanah, atau demam"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang bisa membuat gagal",
        "body": "Item steril adalah item kritis. Bila ada pelanggaran, peserta dianggap gagal walaupun jahitannya rapi.",
        "keyPoints": [
          "Sarung tangan steril dipakai dengan cara salah.",
          "Tangan menyentuh kursi, baju, atau kacamata.",
          "Kemasan benang dibuka dengan cara salah.",
          "Memakai alat yang pernah menyentuh area tidak steril.",
          "Tangan turun di bawah pinggang."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Needle holder, pinset, gunting benang",
      "Benang dengan jarum cutting",
      "Lidokain 2% dan spuit",
      "Antiseptik dan kassa steril",
      "Linen steril berlubang dan linen forceps",
      "Sarung tangan steril",
      "Plester",
      "Safety box"
    ]
  },
  "simulasi": [
    {
      "id": "teriris-pisau",
      "title": "Lengan teriris pisau dapur",
      "intro": "Seorang juru masak 28 tahun teriris pisau di lengan bawah kiri satu jam lalu. Lukanya pendek, bersih, dan tepinya rata.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Penjelasan",
          "narration": "Perdarahan sudah berhenti.",
          "patient": "“Dijahitnya sakit tidak, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Tidak sakit, tenang saja.”",
              "feedback": "Tidak jujur dan persetujuannya belum diminta.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menjelaskan langkah dan meminta persetujuan.",
              "feedback": "Baik, tetapi risiko dan alergi terlewat.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menjelaskan alasan, langkah, risiko, dan rasa perih saat dibius, lalu menanyakan alergi dan tetanus.",
              "feedback": "Tepat. Tidak ada alergi dan vaksin tetanusnya lengkap.",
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
          "title": "Menilai tangan",
          "narration": "Lukanya di dekat pergelangan.",
          "choices": [
            {
              "id": "b",
              "text": "Membius dulu supaya pasien nyaman.",
              "feedback": "Rasa raba jadi tidak bisa dinilai.",
              "scores": {
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Mengecek gerak jari, rasa raba, dan aliran darah sebelum membius.",
              "feedback": "Tepat. Semuanya normal.",
              "scores": {
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Mengecek gerak jari saja.",
              "feedback": "Penting, tetapi saraf dan aliran darah juga perlu dicek.",
              "scores": {
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menjaga steril",
          "narration": "Sarung tangan steril sudah dipakai. Kursi Anda terlalu jauh.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta asisten menggeser kursi.",
              "feedback": "Tepat. Tangan tetap steril.",
              "scores": {
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menggeser kursi dengan tangan.",
              "feedback": "Sarung tangan tidak steril lagi dan Anda dianggap gagal.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menggeser kursi dengan siku.",
              "feedback": "Tangan tidak menyentuh, tetapi risikonya masih ada.",
              "scores": {
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Membius",
          "narration": "Area sudah dibersihkan dan ditutup linen.",
          "choices": [
            {
              "id": "b",
              "text": "Menyuntik cepat dan langsung menjahit.",
              "feedback": "Bius belum bekerja dan bisa masuk pembuluh.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menarik plunger, menyuntik, lalu langsung menjahit.",
              "feedback": "Penyuntikannya aman, tetapi bius perlu waktu.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Menyuntik tepi luka perlahan, menarik plunger dulu, lalu menunggu dan mengetes nyeri.",
              "feedback": "Tepat. Pasien tidak merasakan nyeri.",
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
          "title": "Menjahit",
          "narration": "Jarum sudah dijepit.",
          "choices": [
            {
              "id": "a",
              "text": "Menusuk 90° dengan jarak sama di kedua sisi, membuat simpul 2-1-1 di tepi luka, lalu mengulang.",
              "feedback": "Tepat. Tepi luka bertemu rata.",
              "scores": {
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menarik simpul sekencang mungkin.",
              "feedback": "Aliran darah tepi luka bisa terganggu.",
              "scores": {
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menusuk 90° dan meletakkan simpul di atas luka.",
              "feedback": "Tusukannya benar, tetapi simpul sebaiknya di tepi.",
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
          "narration": "Luka sudah ditutup.",
          "patient": "“Kapan dilepas jahitannya?”",
          "choices": [
            {
              "id": "b",
              "text": "“Dilepas sendiri saja kalau sudah kering.”",
              "feedback": "Luka bisa terbuka atau terinfeksi.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Menjelaskan 7–10 hari lagi, menjaga luka kering, dan tanda infeksi.",
              "feedback": "Tepat. Pasien tahu cara merawat luka.",
              "scores": {
                "komunikasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "“Sekitar 7–10 hari lagi.”",
              "feedback": "Benar, tetapi perawatannya belum dijelaskan.",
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
      "id": "kena-pagar-besi",
      "title": "Betis tergores pagar besi",
      "intro": "Seorang laki-laki 35 tahun tergores pagar besi di betis dua jam lalu. Lukanya 3 cm dan terlihat pasir di dalamnya.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Riwayat",
          "narration": "Pasien ingin cepat pulang.",
          "patient": "“Langsung jahit saja, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan luka perlu dibersihkan, lalu menanyakan alergi, penyakit, dan vaksin tetanus terakhir.",
              "feedback": "Tepat. Vaksin terakhirnya 8 tahun lalu.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Menuruti permintaan pasien.",
              "feedback": "Menjahit luka kotor bisa menyebabkan infeksi.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan alergi.",
              "feedback": "Penting, tetapi status tetanusnya juga harus diketahui.",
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
          "title": "Membersihkan",
          "narration": "Gerak dan rasa kakinya normal.",
          "choices": [
            {
              "id": "b",
              "text": "Menutup luka dengan kassa saja.",
              "feedback": "Kotoran tertinggal di dalam.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Membius, membilas dengan banyak cairan steril, dan mengeluarkan pasir.",
              "feedback": "Tepat. Luka bersih dan dasarnya terlihat.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Mengoles antiseptik di kulit sekitar.",
              "feedback": "Perlu, tetapi bagian dalam luka belum dibersihkan.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menangani pelanggaran steril",
          "narration": "Pinset menyentuh celana pasien.",
          "choices": [
            {
              "id": "b",
              "text": "Memakainya karena hanya tersentuh sebentar.",
              "feedback": "Sentuhan singkat tetap membuatnya tidak steril.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Mengatakan pinset tidak steril lagi dan meminta yang baru.",
              "feedback": "Tepat. Mengenali dan memperbaikinya penting bagi keselamatan pasien.",
              "scores": {
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Mengelap pinset dengan alkohol.",
              "feedback": "Niatnya baik, tetapi tidak membuat pinset steril.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Menjahit",
          "narration": "Luka bersih dan tidak berdarah.",
          "choices": [
            {
              "id": "b",
              "text": "Membuat satu jahitan besar di tengah.",
              "feedback": "Luka masih terbuka di kedua ujung.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Membuat jahitan rapat sekali.",
              "feedback": "Luka tertutup, tetapi jaringan lebih banyak terluka.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Membuat jahitan dengan jarak merata dan tidak terlalu kencang.",
              "feedback": "Tepat. Tepi luka bertemu tanpa tegang.",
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
          "title": "Tetanus",
          "narration": "Luka sudah ditutup.",
          "choices": [
            {
              "id": "a",
              "text": "Memberi atau merujuk untuk penguat tetanus karena luka kotor dan vaksin terakhir lebih dari 5 tahun.",
              "feedback": "Tepat.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Tidak perlu karena pernah divaksin.",
              "feedback": "Untuk luka kotor, batasnya 5 tahun.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menyarankan vaksin dua tahun lagi.",
              "feedback": "Penguat memang perlu, tetapi sekarang.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Edukasi",
          "narration": "Pasien bersiap pulang.",
          "patient": "“Saya besok boleh lari?”",
          "choices": [
            {
              "id": "b",
              "text": "“Boleh.”",
              "feedback": "Jahitan bisa terbuka.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Jangan dulu.”",
              "feedback": "Benar, tetapi perawatan dan kontrolnya belum dijelaskan.",
              "scores": {
                "komunikasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Menyarankan menunda lari, menjaga luka kering, memantau infeksi, dan melepas jahitan 10–14 hari lagi.",
              "feedback": "Tepat. Sarannya sesuai lokasi luka.",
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
      "id": "osce-fase-1-penjahitan-kulit",
      "title": "OSCE FASE 1 Skin Suturing",
      "items": [
        {
          "id": "i1",
          "name": "Menegaskan indikasi, langkah prosedur, dan komplikasi persetujuan tindakan secara singkat (1 menit)"
        },
        {
          "id": "i2",
          "name": "Melakukan pengecekan persiapan alat, dan menginstruksikan posisi pasien",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i3",
          "name": "Menarasikan tindakan aseptik dan menggunakan sarung tangan steril secara open methode",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i4",
          "name": "Melakukan desinfeksi medan tindakan dengan agen antimicrobial dari sentral ke perifer",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i5",
          "name": "Memasang linen steril berlubang, dan dipersempit dengan linen forceps",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i6",
          "name": "Melakukan anastesi local dengan lidokain 2% dengan teknik infiltratif",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i7",
          "name": "Membuka sachet benang, memasang jarum-benang atraumatik cutting pada needle holder secara benar",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i8",
          "name": "Membuat 2 jahitan kutis dengan teknik yang tepat dan jarak yang sesuai",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i9",
          "name": "Membersihkan dan mengeringkan area di sekitar jahitan",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i10",
          "name": "Menutup 1 luka dengan kassa steril dan plester",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i11",
          "name": "Melepaskan jahitan sesuai kaidah",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i12",
          "name": "Menerapkan dan menjaga prinsip aseptic dan antiseptic selama prosedur*",
          "competency": "TINDAKAN KLINIS",
          "critical": true,
          "guide": "Bila ditemukan pelanggaran kaidah, maka peserta dianggap FAILED • Memakai sarung tangan open methode tidak sesuai kaidah • Membuka kemasan benang dan memasang tidak sesuai kaidah • Menyentuh area non-steril setelah memakai sarung tangan steril (memegang kursi, membenarkan kacamata dll) • Menggunakan peralatan tidak sesuai kaidah sterilitas , memakai alat sebelumnya sudah diletakkan di area non-steril (pinset, jarum, gunting, dll) • Dan beberapa hal lain yang melanggar kaidah aseptik"
        },
        {
          "id": "i13",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i14",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Menunjukkan rasa hormat kepada pasien"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 12 (Skin Suturing) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Skin Suturing (2024)",
      "url": "https://drive.google.com/file/d/1b2KxdroXPtQ6BO5Vvkmj9thYzj5a8F6m/view"
    },
    {
      "title": "Checklist OSCE Fase I – Skin Suturing (2021)",
      "url": "https://drive.google.com/file/d/1ptr5hmXvmYTx2OELXMnVuU-XdxrKrtbT/view"
    }
  ]
};

export default content;

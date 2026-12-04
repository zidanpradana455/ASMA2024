// Konten skill vaksinasi-anak. Pretest, materi, dan simulasi dari content-src/konten/vaksinasi-anak.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Pentabio melindungi dari difteri, pertusis, tetanus, hepatitis B, dan …",
      "options": [
        "Campak",
        "Polio",
        "Tuberkulosis",
        "Haemophilus influenzae tipe b"
      ],
      "answer": 3,
      "explanation": "Campak, polio, dan tuberkulosis dicegah dengan vaksin lain."
    },
    {
      "id": "q2",
      "question": "Dosis Pentabio sekali suntik adalah …",
      "options": [
        "0,05 ml",
        "0,5 ml",
        "0,1 ml",
        "1 ml"
      ],
      "answer": 1,
      "explanation": "Dosis 0,05 ml dipakai untuk BCG pada bayi."
    },
    {
      "id": "q3",
      "question": "VVM yang masih boleh dipakai adalah …",
      "options": [
        "Kotak di dalam sama gelapnya dengan lingkaran luar",
        "Kotak di dalam lebih terang dari lingkaran luar",
        "Kotak di dalam lebih gelap dari lingkaran luar",
        "Kotak dan lingkaran sama-sama hitam"
      ],
      "answer": 1,
      "explanation": "Kondisi A dan B boleh dipakai. Kondisi C dan D tidak."
    },
    {
      "id": "q4",
      "question": "Vial Pentabio yang sudah dibuka dan disimpan dengan benar bisa dipakai paling lama …",
      "options": [
        "6 jam",
        "3 hari",
        "3 bulan",
        "4 minggu"
      ],
      "answer": 3,
      "explanation": "Tanggal buka harus ditulis di vial."
    },
    {
      "id": "q5",
      "question": "Pada checklist ini Pentabio lanjutan disuntikkan di …",
      "options": [
        "Lengan kiri atas",
        "Lengan kanan bawah",
        "Perut",
        "Bokong"
      ],
      "answer": 0,
      "explanation": "Checklist meminta sepertiga atas lengan kiri secara intramuskular."
    },
    {
      "id": "q6",
      "question": "Anak batuk pilek ringan, aktif, dan tidak demam. Imunisasinya …",
      "options": [
        "Ditunda 1 bulan",
        "Diberikan setengah dosis",
        "Tetap diberikan",
        "Dibatalkan"
      ],
      "answer": 2,
      "explanation": "Sakit ringan bukan alasan menunda."
    },
    {
      "id": "q7",
      "question": "Setelah suntikan, anak dipantau selama …",
      "options": [
        "5 menit",
        "2 jam",
        "24 jam di klinik",
        "30 menit"
      ],
      "answer": 3,
      "explanation": "Reaksi alergi berat biasanya muncul cepat."
    },
    {
      "id": "q8",
      "question": "Demam setelah Pentabio paling sering muncul dalam …",
      "options": [
        "2 hari pertama",
        "1 minggu",
        "2 minggu",
        "1 bulan"
      ],
      "answer": 0,
      "explanation": "Demam setelah itu perlu dicari penyebab lainnya."
    },
    {
      "id": "q9",
      "question": "Yang dicatat di buku KIA selain nama vaksin dan tanggal adalah …",
      "options": [
        "Harga vaksin dan nama apotek",
        "Nomor batch dan nama vaksinator",
        "Berat lahir dan nama bidan",
        "Merek spuit dan warna vial"
      ],
      "answer": 1,
      "explanation": "Nomor batch diperlukan bila terjadi reaksi setelah imunisasi."
    },
    {
      "id": "q10",
      "question": "Setelah imunisasi 18 bulan lengkap, jadwal berikutnya menurut checklist adalah …",
      "options": [
        "Usia 2 tahun",
        "Usia 3 tahun",
        "BIAS kelas 1 SD",
        "Kelas 6 SD"
      ],
      "answer": 2,
      "explanation": "Di kelas 1 SD anak mendapat MR dan DT."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "membuka",
        "title": "Identitas dan buku KIA",
        "body": "Sapa anak dan orang tuanya. Pastikan nama, umur, dan jenis kelamin anak, lalu nama dan alamat ibu. Lihat buku KIA untuk memastikan imunisasi yang sudah dan perlu diberikan.",
        "steps": [
          "Beri salam",
          "Pastikan identitas anak dan ibu",
          "Minta buku KIA",
          "Cocokkan vaksin dengan umur dan riwayatnya"
        ],
        "redFlag": false
      },
      {
        "id": "skrining-izin",
        "title": "Skrining dan persetujuan",
        "body": "Tanyakan kondisi anak hari ini, alergi, dan reaksi imunisasi sebelumnya. Jelaskan vaksin, cara pemberian, dan kemungkinan anak menangis, lalu minta persetujuan.",
        "keyPoints": [
          "Jangan berikan: pernah reaksi alergi berat terhadap vaksin ini atau gangguan otak dalam 7 hari setelah vaksin pertusis.",
          "Tunda: demam tinggi atau sakit berat."
        ],
        "steps": [
          "Tanyakan kondisi anak hari ini",
          "Tanyakan alergi dan reaksi imunisasi sebelumnya",
          "Jelaskan prosedurnya",
          "Minta persetujuan orang tua"
        ],
        "redFlag": false
      },
      {
        "id": "cek-vaksin",
        "title": "Mengecek vaksin",
        "body": "Baca label sebelum mengambil dosis. Simpan Pentabio pada 2–8 °C dan jangan dibekukan.",
        "keyPoints": [
          "VVM A: kotak masih putih",
          "VVM B: kotak mulai gelap, tetapi lebih terang dari lingkaran",
          "VVM C dan D: kotak sama gelap atau lebih gelap, jangan dipakai"
        ],
        "steps": [
          "Cek nama vaksin",
          "Cek tanggal kedaluwarsa",
          "Cek tanggal buka, harus kurang dari 4 minggu",
          "Cek VVM, harus A atau B"
        ],
        "redFlag": false
      },
      {
        "id": "mengambil-dosis",
        "title": "Mengambil dosis",
        "body": "Kocok vial perlahan sampai warnanya merata. Oles karet penutup dan tunggu kering, lalu ambil 0,5 ml dengan spuit 3 ml atau ADS.",
        "steps": [
          "Kocok vial perlahan",
          "Oles karet penutup dengan alkohol, tunggu kering",
          "Ambil 0,5 ml",
          "Keluarkan gelembung udara"
        ],
        "redFlag": false
      },
      {
        "id": "menyuntik",
        "title": "Menyuntik",
        "body": "Minta ibu memangku anak menyamping dan memeluknya. Satu tangan ibu menahan lengan anak supaya tidak bergerak tiba-tiba.",
        "steps": [
          "Cuci tangan dengan langkah yang benar, sarung tangan boleh dipakai",
          "Bersihkan lengan kiri atas memutar dari dalam ke luar, tunggu kering",
          "Suntik intramuskular 90°",
          "Tutup dengan plester",
          "Buang spuit ke safety box tanpa menutup jarum",
          "Lepas sarung tangan dan cuci tangan"
        ],
        "redFlag": false
      },
      {
        "id": "catat-pantau",
        "title": "Mencatat dan memantau",
        "body": "Minta anak tetap di tempat selama 30 menit. Sambil menunggu, isi buku KIA.",
        "steps": [
          "Jelaskan pemantauan 30 menit",
          "Tulis nama vaksin, tanggal, dan lokasi suntikan",
          "Tulis nomor batch",
          "Beri tanda tangan dan nama terang"
        ],
        "redFlag": false
      },
      {
        "id": "edukasi",
        "title": "Edukasi orang tua",
        "body": "Jelaskan manfaat, efek samping, cara merawat di rumah, dan jadwal berikutnya. Bila anak demam, beri minum lebih sering, pakaikan baju tipis, dan beri penurun panas sesuai berat badan.",
        "keyPoints": [
          "Umum: demam dalam 48 jam pertama, bengkak, dan nyeri di lengan.",
          "Segera ke IGD: kejang, penurunan kesadaran, sesak, atau bengkak di wajah.",
          "Berikutnya: BIAS kelas 1 SD, MR dan DT."
        ],
        "steps": [
          "Jelaskan manfaat vaksin",
          "Jelaskan efek samping",
          "Jelaskan perawatan di rumah",
          "Sebutkan jadwal berikutnya"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Banyak poin di stase ini berupa pengecekan kecil. Ucapkan setiap pengecekan supaya penguji tahu.",
        "keyPoints": [
          "Mengecek kedaluwarsa, tetapi lupa VVM dan tanggal buka.",
          "Tidak menunggu alkohol kering.",
          "Menutup kembali jarum.",
          "Tidak menulis nomor batch.",
          "Lupa pemantauan 30 menit.",
          "Tidak menyebut jadwal berikutnya."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Vial Pentabio",
      "Spuit 3 ml atau ADS 0,5 ml",
      "Alcohol swab atau kapas air hangat",
      "Plester",
      "Sarung tangan bila dipakai",
      "Safety box dan tempat sampah medis",
      "Buku KIA dan alat tulis"
    ]
  },
  "simulasi": [
    {
      "id": "pentabio-18-bulan",
      "title": "Imunisasi anak 18 bulan",
      "intro": "Anak Naya, 18 bulan, dibawa ibunya untuk imunisasi Pentabio lanjutan. Lakukan vaksinasi dan edukasi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Memulai",
          "narration": "Naya memeluk ibunya.",
          "patient": "“Saya mau imunisasi anak saya, Dok.” (diucapkan ibu)",
          "choices": [
            {
              "id": "b",
              "text": "Langsung menyiapkan Pentabio.",
              "feedback": "Identitas dan riwayatnya belum dipastikan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memastikan nama Naya saja.",
              "feedback": "Baik, tetapi buku KIA belum dilihat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menyapa Naya dan ibunya, memastikan identitas, lalu melihat buku KIA.",
              "feedback": "Tepat. Naya memang dijadwalkan Pentabio lanjutan.",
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
          "title": "Skrining dan izin",
          "narration": "Naya tampak sehat.",
          "patient": "“Dulu cuma demam sedikit.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan kondisi hari ini, alergi, dan reaksi berat, menjelaskan prosedur, lalu meminta persetujuan.",
              "feedback": "Tepat. Tidak ada alasan menunda.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Menganggap ibu setuju karena sudah datang.",
              "feedback": "Persetujuan tetap perlu diminta.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menjelaskan prosedur dan meminta persetujuan.",
              "feedback": "Baik, tetapi skriningnya terlewat.",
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
          "title": "Mengecek vaksin",
          "narration": "Vial sudah dibuka.",
          "choices": [
            {
              "id": "b",
              "text": "Mengecek warna vial saja.",
              "feedback": "Kelayakan vaksin tidak bisa dinilai dari situ.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Mengecek nama dan kedaluwarsa.",
              "feedback": "Penting, tetapi tanggal buka dan VVM belum dicek.",
              "scores": {
                "teknik": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Mengecek nama, kedaluwarsa, tanggal buka, dan VVM.",
              "feedback": "Tepat. Dibuka 10 hari lalu dan VVM kondisi A.",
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
          "title": "Mengambil dosis",
          "narration": "Vaksin tampak mengendap.",
          "choices": [
            {
              "id": "b",
              "text": "Mengambil 1 ml supaya lebih kuat.",
              "feedback": "Dosis yang benar 0,5 ml.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Mengocok perlahan, mengoles karet penutup, menunggu kering, lalu mengambil 0,5 ml.",
              "feedback": "Tepat. Dosisnya merata.",
              "scores": {
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Mengambil 0,5 ml tanpa mengocok.",
              "feedback": "Volumenya benar, tetapi kandungannya bisa tidak merata.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menyuntik",
          "narration": "Naya bergerak-gerak.",
          "patient": "“Saya pegang bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta ibu memangku menyamping dan menahan lengan, lalu menyuntik lengan kiri atas 90° setelah alkohol kering.",
              "feedback": "Tepat. Naya aman dan suntikannya cepat.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyuntik sambil Naya berdiri sendiri.",
              "feedback": "Naya bisa bergerak tiba-tiba.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Meminta ibu memeluk Naya, lalu menyuntik saat kulit masih basah.",
              "feedback": "Posisinya baik, tetapi alkohol harus kering.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menutup",
          "narration": "Naya sudah tenang.",
          "patient": "“Nanti demam tidak?”",
          "choices": [
            {
              "id": "b",
              "text": "“Tidak akan demam.”",
              "feedback": "Keliru. Demam cukup sering muncul.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Bisa demam, beri penurun panas.”",
              "feedback": "Benar, tetapi pemantauan dan jadwalnya belum disebut.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Menjelaskan demam bisa muncul dalam 48 jam dan cara merawatnya, tanda bahaya, pemantauan 30 menit, dan jadwal BIAS, lalu mengisi buku KIA.",
              "feedback": "Tepat. Semua edukasi penting tersampaikan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            }
          ]
        }
      ]
    },
    {
      "id": "batuk-pilek-ringan",
      "title": "Imunisasi saat batuk pilek",
      "intro": "Anak Bima, 18 bulan, dijadwalkan Pentabio lanjutan. Ibunya ragu karena Bima batuk pilek sejak kemarin.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menanggapi keraguan",
          "narration": "Bima bermain di lantai.",
          "patient": "“Anak saya pilek, ditunda saja ya?” (diucapkan ibu)",
          "choices": [
            {
              "id": "a",
              "text": "“Kita periksa dulu, ya. Apa Bima demam, sesak, atau susah minum?”",
              "feedback": "Tepat. Bima aktif, suhunya 36,9 °C, dan minumnya baik.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "“Ya, tunda saja.”",
              "feedback": "Terlalu cepat. Sakit ringan bukan alasan menunda.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "“Tidak apa-apa, disuntik saja.”",
              "feedback": "Bisa jadi benar, tetapi Bima belum diperiksa.",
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
          "title": "Mengambil keputusan",
          "narration": "Hanya ada ingus bening.",
          "choices": [
            {
              "id": "b",
              "text": "Memberi setengah dosis.",
              "feedback": "Dosis tidak boleh dikurangi.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Memberi pilihan tanpa saran.",
              "feedback": "Menghargai ibu, tetapi ia butuh penjelasan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menjelaskan imunisasi tetap aman dan meminta persetujuan ibu.",
              "feedback": "Tepat. Menunda membuat Bima terlambat terlindungi.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Mengecek vial pertama",
          "narration": "Kotak VVM sama gelapnya dengan lingkaran.",
          "choices": [
            {
              "id": "a",
              "text": "Tidak memakai vial itu dan mengambil vial lain.",
              "feedback": "Tepat. VVM C berarti vaksin terlalu lama terkena panas.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Tetap memakainya karena belum kedaluwarsa.",
              "feedback": "VVM tetap menentukan walaupun tanggalnya masih lama.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Mendinginkan vial, lalu memakainya.",
              "feedback": "Kerusakan karena panas tidak bisa dikembalikan.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Mengecek vial kedua",
          "narration": "VVM kondisi A, dibuka 5 minggu lalu.",
          "choices": [
            {
              "id": "b",
              "text": "Memakainya karena VVM baik.",
              "feedback": "VVM baik saja tidak cukup.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Tidak memakainya dan membuka vial baru.",
              "feedback": "Tepat. Vial terbuka hanya dipakai sampai 4 minggu.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Menanyakan kepada petugas lain dulu.",
              "feedback": "Berhati-hati itu baik, tetapi aturannya sudah jelas.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menyuntik dan mencatat",
          "narration": "Pentabio sudah disuntikkan di lengan kiri atas.",
          "choices": [
            {
              "id": "b",
              "text": "Menutup jarum lalu membuangnya ke tempat sampah.",
              "feedback": "Berisiko tertusuk dan tempatnya salah.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Membuang spuit ke safety box, cuci tangan, lalu mencatat nama, tanggal, lokasi, nomor batch, dan nama vaksinator.",
              "feedback": "Tepat. Catatannya lengkap.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "Membuang spuit ke safety box dan mencatat tanggal saja.",
              "feedback": "Pembuangannya benar, tetapi catatannya belum lengkap.",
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
          "title": "Edukasi",
          "narration": "Ibu masih khawatir.",
          "patient": "“Kalau malam nanti panas?”",
          "choices": [
            {
              "id": "b",
              "text": "“Berarti pileknya tambah parah.”",
              "feedback": "Demam juga bisa karena vaksin.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Beri penurun panas.”",
              "feedback": "Membantu, tetapi tanda bahayanya belum disebut.",
              "scores": {
                "komunikasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Menjelaskan perawatan demam di rumah dan meminta ke IGD bila kejang, sesak, atau sulit dibangunkan.",
              "feedback": "Tepat. Ibu tahu kapan cukup dirawat di rumah.",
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
      "id": "osce-fase-1-vaksinasi-anak",
      "title": "OSCE FASE 1 Station 8 Vaksinasi Anak (disesuaikan dengan kasus)",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas anak (Nama, usia, jenis kelamin) dan ibu (Nama, alamat), serta memastikan adanya buku KIA",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menjelaskan prosedur imunisasi kepada ortu pasien",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i3",
          "name": "Meminta persetujuan tindakan (inform consent) kepada orang tua",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i4",
          "name": "Mempersiapkan vaksin dan peralatan yang dibutuhkan",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i5",
          "name": "Mempersiapkan vaksin yang baik dengan melihat: nama vaksin, tanggal kadaluarsa, tanggal belum terlampaui, tanggal buka (<4 minggu), indicator VVM (kategori A atau B)",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i6",
          "name": "Mengambil vaksin dengan mengusap karet penutup vial vaksin terlebih dahulu dengan swab alkohol dan tunggu sampai kering, mengambil vaksin pentabio sejumlah 0,5 ml dengan menggunakan syringe 3 ml, atau ADS 0,5 ml",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i7",
          "name": "Melakukan cuci tangan sebelum tindakan dengan langkah yang benar, dapat dengan sarung tangan sekali pakai ATAU tanpa menggunakan sarung tangan sekali pakai, melakukan desinfeksi pada tempat suntikan dengan kapas air hangat/swab alkohol secara sirkuler dan pastikan benar-benar kering.",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i8",
          "name": "Memberi injeksi di lengan kiri sepertiga proximal secara intramuskular (sudut jarum 90o terhadap kulit),tutup dengan plester, tidak melakukan recapping dan membuang syringe pada safety box.",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i9",
          "name": "Membuka sarung tangan dan membuang di tempat sampah medis, melakukan cuci tangan setelah tindakan dengan langkah yang benar",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i10",
          "name": "Menyampaikan perlu dilakukan pemantauan 30 menit pasca imunisasi untuk melihat kemungkinan kejadian ikutan pasca imunisasi (KIPI)",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i11",
          "name": "Melakukan pencatatan imunisasi pentabio yang telah dilakukan di BUKU KIA (Peserta ujian menuliskan nama vaksin, tanggal dilakukan, lokasi penyuntikan, no batch, tanda tangan dan nama terang vaksinator)",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i12",
          "name": "Manfaat vaksin yang diberikan adalah?, yang bertujuan ?suntikan diberikan secara ?",
          "competency": "EDUKASI"
        },
        {
          "id": "i13",
          "name": "Efek samping yang mungkin muncul diantaranya demam yang akan muncul pada 48 jam pertama setelah pemberian imunisasi, kejang, penurunan kesadaran, bengkak dan nyeri di area suntikan",
          "competency": "EDUKASI"
        },
        {
          "id": "i14",
          "name": "Jadwal imunisasi yang berikutnya adalah BIAS kelas 1 SD mendapatkan MR dan DT",
          "competency": "EDUKASI"
        },
        {
          "id": "i15",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Memperhatikan kenyamanan pasien",
            "Menunjukkan rasa hormat kepada pasien dan orang tua",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 8 Vaksinasi Anak.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan sama sekali",
        "1": "Dilakukan, tetapi tidak lengkap dan teknik tidak tepat",
        "2": "Dilakukan dengan lengkap tetapi tidak tepat",
        "3": "Dilakukan dengan lengkap dan tepat"
      },
      "notes": [
        "GLOSARIUM Global rating scale adalah kesan penguji setelah melihat kemampuan peserta dalam melakukan pemeriksaan secara keseluruhan dengan mengacu pada tujuan belajar Fase 1. Tujuan belajar Fase 1 adalah melakukan keterampilan klinis dasar pemeriksaan anemia. Kategori penilaian terdiri atas gagal (fail), minimal kemampuan untuk dinyatakan lulus (borderline), lulus (pass), dan sempurna (excellent)."
      ]
    }
  ],
  "references": [
    {
      "title": "Checklist OSCE Fase I – Vaksinasi Anak (2024)",
      "url": "https://drive.google.com/file/d/1P1uXxV0xxVQ6snRQRA5Sw03VVV2lMUes/view"
    },
    {
      "title": "Checklist OSCE Fase I – Vaksinasi Anak (2021)",
      "url": "https://drive.google.com/file/d/1LJ_670V7pMwtp047aSXMiJxGlQwgrRBF/view"
    }
  ]
};

export default content;

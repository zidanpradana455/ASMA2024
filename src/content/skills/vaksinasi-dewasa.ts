// Konten skill vaksinasi-dewasa. Pretest, materi, dan simulasi dari content-src/konten/vaksinasi-dewasa.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Huruf L pada HALO menanyakan …",
      "options": [
        "Lokasi tempat tinggal",
        "Gaya hidup pasien",
        "Lama sakit",
        "Laporan laboratorium"
      ],
      "answer": 1,
      "explanation": "HALO adalah Health, Age, Lifestyle, dan Occupation."
    },
    {
      "id": "q2",
      "question": "Jadwal vaksin hepatitis B dewasa yang umum adalah bulan ke- …",
      "options": [
        "0, 2, dan 3",
        "0, 6, dan 12",
        "1, 2, dan 3",
        "0, 1, dan 6"
      ],
      "answer": 3,
      "explanation": "Tiga dosis pada bulan ke-0, 1, dan 6."
    },
    {
      "id": "q3",
      "question": "Vaksin sebaiknya ditunda bila pasien …",
      "options": [
        "Sedang demam tinggi dan sakit berat",
        "Batuk pilek ringan tanpa demam",
        "Takut jarum suntik",
        "Baru selesai haid"
      ],
      "answer": 0,
      "explanation": "Sakit ringan bukan alasan menunda."
    },
    {
      "id": "q4",
      "question": "Lokasi utama injeksi vaksin intramuskular pada orang dewasa adalah …",
      "options": [
        "Lengan bawah",
        "Perut di samping pusar",
        "Otot deltoid",
        "Otot gluteus maksimus"
      ],
      "answer": 2,
      "explanation": "Deltoid mudah dijangkau. Gluteus tidak dianjurkan untuk vaksin karena respons imun bisa kurang baik."
    },
    {
      "id": "q5",
      "question": "Sudut jarum untuk injeksi intramuskular adalah …",
      "options": [
        "10–15°",
        "30°",
        "45°",
        "90°"
      ],
      "answer": 3,
      "explanation": "10–15° untuk intradermal dan 45° umumnya untuk subkutan."
    },
    {
      "id": "q6",
      "question": "Setelah dioles alkohol, lokasi suntikan …",
      "options": [
        "Dibiarkan sampai kering",
        "Ditiup supaya cepat kering",
        "Dilap dengan tisu",
        "Langsung disuntik"
      ],
      "answer": 0,
      "explanation": "Alkohol bekerja saat mengering. Suntikan di kulit basah juga lebih perih."
    },
    {
      "id": "q7",
      "question": "Vial vaksin belum kedaluwarsa, tetapi pernah membeku padahal tidak boleh beku. Tindakannya …",
      "options": [
        "Dihangatkan lalu dipakai",
        "Tidak dipakai",
        "Dikocok sampai larut",
        "Dipakai dengan dosis ganda"
      ],
      "answer": 1,
      "explanation": "Pembekuan bisa merusak vaksin walaupun tampilannya kembali normal."
    },
    {
      "id": "q8",
      "question": "Pasien sesak, bengkak di wajah, dan pusing 5 menit setelah vaksin. Tindakan pertama adalah …",
      "options": [
        "Memberi air manis",
        "Obat alergi minum saja",
        "Epinefrin intramuskular dan minta bantuan",
        "Menunggu 30 menit"
      ],
      "answer": 2,
      "explanation": "Ini mengarah ke anafilaksis. Epinefrin diberikan di paha luar secepatnya."
    },
    {
      "id": "q9",
      "question": "Vaksin hidup umumnya tidak diberikan kepada …",
      "options": [
        "Tenaga kesehatan",
        "Lansia yang sehat",
        "Ibu hamil",
        "Penderita darah tinggi"
      ],
      "answer": 2,
      "explanation": "Vaksin hidup juga dihindari pada daya tahan tubuh yang sangat rendah."
    },
    {
      "id": "q10",
      "question": "Jarum bekas pakai dibuang …",
      "options": [
        "Langsung ke safety box tanpa ditutup kembali",
        "Ke sampah medis setelah ditutup kembali",
        "Ke sampah biasa dalam plastik",
        "Ke wastafel untuk dicuci"
      ],
      "answer": 0,
      "explanation": "Menutup kembali jarum sering menyebabkan tertusuk."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "membuka",
        "title": "Membuka konsultasi dengan HALO",
        "body": "Beri salam, pastikan identitas, dan tanyakan tujuan kedatangan. Gali pendapat pasien tentang vaksin dengan pertanyaan terbuka. Jangan menghakimi pasien yang ragu.\n\nPakai HALO untuk menentukan vaksin yang dibutuhkan, lalu rangkum.",
        "keyPoints": [
          "Health: penyakit dan kehamilan",
          "Age: umur",
          "Lifestyle: kebiasaan, perjalanan, aktivitas seksual",
          "Occupation: pekerjaan"
        ],
        "steps": [
          "Beri salam dan pastikan identitas",
          "Tanyakan tujuan dan pendapat tentang vaksin",
          "Gali kebutuhan dengan HALO",
          "Rangkum pembicaraan"
        ],
        "redFlag": false
      },
      {
        "id": "skrining",
        "title": "Memastikan aman",
        "body": "Tanyakan kondisi hari ini, penyakit dahulu, obat, alergi, reaksi vaksin sebelumnya, kehamilan, dan kapan vaksin terakhir diberikan.",
        "keyPoints": [
          "Jangan berikan: pernah reaksi alergi berat terhadap vaksin atau kandungannya.",
          "Tunda: sedang sakit sedang atau berat.",
          "Boleh: batuk pilek ringan tanpa demam."
        ],
        "steps": [
          "Tanyakan sakit saat ini",
          "Tanyakan penyakit dahulu dan obat rutin",
          "Tanyakan alergi dan reaksi vaksin sebelumnya",
          "Tanyakan kehamilan bila sesuai",
          "Cek jadwal vaksin"
        ],
        "redFlag": false
      },
      {
        "id": "edukasi",
        "title": "Menjelaskan vaksin",
        "body": "Jelaskan manfaat, cara kerja, pilihan vaksin, jadwal, cara pemberian, dan efek samping. Contoh: “Vaksin melatih tubuh mengenali kuman, jadi tubuh lebih siap bila tertular.”\n\nBeri kesempatan bertanya sampai tercapai kesepakatan.",
        "keyPoints": [
          "Umum: nyeri di lengan, pegal, demam ringan 1–2 hari.",
          "Jarang tetapi berat: anafilaksis."
        ],
        "steps": [
          "Jelaskan manfaat dan cara kerja",
          "Sebutkan vaksin yang dianjurkan",
          "Jelaskan jadwal dan cara pemberian",
          "Jelaskan efek samping",
          "Pastikan pasien setuju"
        ],
        "redFlag": false
      },
      {
        "id": "contoh-vaksin",
        "title": "Contoh vaksin dewasa",
        "body": "Sesuaikan dengan hasil HALO. Jadwal bisa berbeda menurut merek, jadi cek petunjuk vaksin yang tersedia.",
        "keyPoints": [
          "Influenza: 1 dosis setiap tahun",
          "Hepatitis B: 3 dosis, bulan ke-0, 1, dan 6",
          "Tetanus-difteri: penguat tiap 10 tahun",
          "HPV: bisa mencegah kanker serviks",
          "Pneumokokus: terutama untuk lansia dan penyakit kronis"
        ],
        "redFlag": false
      },
      {
        "id": "menyiapkan-vaksin",
        "title": "Menyiapkan vaksin",
        "body": "Cek nama vaksin, tanggal kedaluwarsa, warna, gumpalan, dan suhu penyimpanan. Baru setelah itu ambil dosisnya.",
        "steps": [
          "Minta persetujuan dan cek alat",
          "Cek jenis dan kelayakan vaksin",
          "Cuci tangan dan pakai sarung tangan",
          "Siapkan jarum 23–25 G baru dan keluarkan sisa udaranya",
          "Oles penutup vial dengan alkohol",
          "Ambil vaksin sesuai dosis",
          "Keluarkan udara dari spuit"
        ],
        "redFlag": false
      },
      {
        "id": "menyuntik",
        "title": "Menyuntik intramuskular",
        "body": "Minta pasien duduk dan melemaskan lengan. Titik suntik deltoid berada sekitar 2–3 jari di bawah tulang bahu yang menonjol.",
        "keyPoints": [
          "Terlalu dekat ke bahu bisa melukai sendi.",
          "Terlalu rendah bisa mengenai saraf radialis."
        ],
        "steps": [
          "Tentukan lokasi suntikan",
          "Oles alkohol dari tengah ke luar, tunggu kering",
          "Regangkan kulit dengan ibu jari dan telunjuk",
          "Masukkan jarum 90° dengan cepat, lalu suntikkan vaksin",
          "Tarik jarum dengan cepat dan tekan bekasnya",
          "Lihat apakah ada perdarahan"
        ],
        "redFlag": false
      },
      {
        "id": "setelah-suntik",
        "title": "Setelah menyuntik",
        "body": "Minta pasien duduk dan menunggu 15–30 menit. Catat vaksinnya dan ingatkan jadwal berikutnya.",
        "steps": [
          "Persilakan pasien duduk",
          "Buang jarum ke safety box dan sampah ke tempatnya",
          "Lepas sarung tangan dan cuci tangan",
          "Catat jenis, nomor batch, tanggal, dan lokasi suntikan",
          "Pantau reaksi 15–30 menit",
          "Ingatkan jadwal berikutnya"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Checklist ini menilai konseling dan prosedur. Bagi waktu supaya keduanya selesai.",
        "keyPoints": [
          "Langsung menyuntik tanpa skrining.",
          "Tidak menggali pendapat pasien.",
          "Lupa cek tanggal kedaluwarsa.",
          "Menyuntik saat alkohol masih basah.",
          "Menutup kembali jarum.",
          "Lupa mencatat dan memantau reaksi."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Vial vaksin",
      "Spuit dan jarum 23–25 G",
      "Alcohol swab",
      "Sarung tangan",
      "Safety box dan tempat sampah medis",
      "Lembar skrining dan kartu vaksin",
      "Epinefrin untuk reaksi alergi berat"
    ]
  },
  "simulasi": [
    {
      "id": "hepatitis-b-sebelum-koas",
      "title": "Vaksin hepatitis B sebelum koas",
      "intro": "Seorang mahasiswa kedokteran 21 tahun ingin vaksin hepatitis B sebelum mulai koas. Lakukan konseling dan vaksinasi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menggali kebutuhan",
          "narration": "Pasien tampak gugup.",
          "patient": "“Saya mau vaksin hepatitis B, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Langsung mengambil vaksin.",
              "feedback": "Kebutuhan dan keamanannya belum dinilai.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan alasan ingin divaksin.",
              "feedback": "Awal yang baik, tetapi HALO belum lengkap.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menanyakan alasan dan pendapatnya, lalu menggali kesehatan, umur, gaya hidup, dan pekerjaan.",
              "feedback": "Tepat. Ia akan sering terpapar darah dan agak takut jarum.",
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
          "title": "Skrining",
          "narration": "Pasien belum pernah vaksin hepatitis B. HBsAg dan anti-HBs negatif.",
          "patient": "“Saya sehat, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Melewati skrining karena pasien mahasiswa kedokteran.",
              "feedback": "Semua pasien tetap perlu diskrining.",
              "scores": {
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menanyakan sakit hari ini, obat, alergi, dan reaksi vaksin sebelumnya.",
              "feedback": "Tepat. Tidak ada alasan menunda.",
              "scores": {
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Menanyakan alergi saja.",
              "feedback": "Penting, tetapi belum lengkap.",
              "scores": {
                "urutan": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menjelaskan jadwal",
          "narration": "Pasien setuju divaksin.",
          "patient": "“Sekali suntik cukup?”",
          "choices": [
            {
              "id": "a",
              "text": "“Tiga kali, sekarang, satu bulan lagi, dan enam bulan dari sekarang. Lengan bisa pegal satu atau dua hari.”",
              "feedback": "Tepat. Jadwal dan efek sampingnya jelas.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "“Cukup sekali.”",
              "feedback": "Keliru. Satu dosis belum memberi perlindungan yang baik.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "“Tiga kali.”",
              "feedback": "Benar, tetapi waktunya belum disebut.",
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
          "title": "Menyiapkan vaksin",
          "narration": "Vial sudah diambil dari kulkas.",
          "choices": [
            {
              "id": "b",
              "text": "Mengambil dosis, lalu mengecek tanggal kedaluwarsa.",
              "feedback": "Terbalik. Cek dilakukan sebelum vaksin diambil.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Mengecek tanggal, lalu langsung mengambil dosis.",
              "feedback": "Vaksin sudah dicek, tetapi cuci tangan dan alkohol terlewat.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Mengecek jenis, tanggal, dan kondisi vaksin, cuci tangan, memakai sarung tangan, mengoles vial, lalu mengambil dosis.",
              "feedback": "Tepat. Urutannya aman.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menyuntik",
          "narration": "Pasien menegangkan lengannya.",
          "patient": "“Saya takut, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menenangkan pasien, meminta lengan dilemaskan, menunggu alkohol kering, lalu menyuntik deltoid 90°.",
              "feedback": "Tepat. Otot yang rileks mengurangi nyeri.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyuntik 45° supaya tidak terlalu dalam.",
              "feedback": "Vaksin bisa tidak masuk ke otot.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menyuntik deltoid 90° secepatnya.",
              "feedback": "Lokasi dan sudutnya benar, tetapi pasien belum ditenangkan.",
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
          "narration": "Tidak ada perdarahan.",
          "patient": "“Boleh langsung pulang?”",
          "choices": [
            {
              "id": "b",
              "text": "“Boleh.”",
              "feedback": "Pemantauan dan catatan terlewat.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Meminta menunggu 15–30 menit, mencatat vaksin, dan mengingatkan jadwal bulan depan.",
              "feedback": "Tepat. Reaksi berat biasanya muncul segera setelah suntikan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "Meminta menunggu 15–30 menit.",
              "feedback": "Benar, tetapi catatan dan jadwalnya belum disampaikan.",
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
      "id": "vaksin-saat-demam",
      "title": "Ingin vaksin influenza",
      "intro": "Ny. Mira, 55 tahun, dengan diabetes, datang untuk vaksin influenza. Lakukan konseling dan tentukan apakah vaksin bisa diberikan hari ini.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menggali kebutuhan",
          "narration": "Ny. Mira tampak lemas.",
          "patient": "“Anak saya menyuruh vaksin flu.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan pendapatnya sendiri dan menggali HALO.",
              "feedback": "Tepat. Diabetes dan umurnya membuat vaksin influenza dianjurkan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "“Bagus, anaknya peduli.” lalu menyiapkan vaksin.",
              "feedback": "Kebutuhan dan keamanannya belum dinilai.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan penyakit yang dimiliki.",
              "feedback": "Penting, tetapi pendapat pasien belum digali.",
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
          "title": "Skrining",
          "narration": "Ny. Mira batuk beberapa kali.",
          "patient": "“Dari kemarin badan saya panas.”",
          "choices": [
            {
              "id": "b",
              "text": "Menganggap panasnya biasa.",
              "feedback": "Demam perlu dinilai sebelum vaksinasi.",
              "scores": {
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menanyakan sesak dan keluhan lain, lalu mengukur tanda vital.",
              "feedback": "Tepat. Suhu 38,9 °C, napas 26 kali per menit, dan ia sesak.",
              "scores": {
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Mengukur suhu saja.",
              "feedback": "Demamnya diketahui, tetapi beratnya penyakit belum dinilai.",
              "scores": {
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Mengambil keputusan",
          "narration": "Vaksin sudah tersedia.",
          "choices": [
            {
              "id": "b",
              "text": "Tetap menyuntik karena ia berisiko tinggi.",
              "feedback": "Penyakitnya harus ditangani dulu.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Menunda vaksin dan memeriksa penyebab demam serta sesaknya.",
              "feedback": "Tepat. Pasien sedang sakit cukup berat.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Menunda vaksin dan meminta pasien pulang.",
              "feedback": "Penundaannya tepat, tetapi sesaknya perlu diperiksa.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Menjelaskan",
          "narration": "Ny. Mira kecewa.",
          "patient": "“Saya sudah antre lama, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "“Aturannya begitu, Bu.”",
              "feedback": "Pasien tidak tahu alasannya.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menjelaskan alasan menunda.",
              "feedback": "Baik, tetapi kekecewaannya belum ditanggapi.",
              "scores": {
                "komunikasi": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Meminta maaf atas waktunya, menjelaskan alasan menunda, dan menegaskan vaksin diberikan setelah ia pulih.",
              "feedback": "Tepat. Pasien merasa dihargai dan paham alasannya.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menjawab pertanyaan",
          "narration": "Ny. Mira mulai mengerti.",
          "patient": "“Vaksin flu bisa bikin saya kena flu?”",
          "choices": [
            {
              "id": "a",
              "text": "“Vaksin flu suntik tidak menyebabkan flu, Bu. Kadang muncul pegal atau demam ringan karena tubuh sedang membentuk perlindungan.”",
              "feedback": "Tepat. Jawabannya jelas dan mudah dipahami.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "“Bisa, tapi ringan.”",
              "feedback": "Keliru. Vaksin flu suntik tidak berisi virus hidup.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "“Tidak bisa.”",
              "feedback": "Benar, tetapi belum menjelaskan efek sampingnya.",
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
          "title": "Menutup",
          "narration": "Ny. Mira siap diperiksa.",
          "choices": [
            {
              "id": "b",
              "text": "Mencatat vaksin sudah diberikan.",
              "feedback": "Tidak benar dan berbahaya.",
              "scores": {
                "urutan": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Meminta Ny. Mira datang lagi kapan-kapan.",
              "feedback": "Perlu waktu yang jelas.",
              "scores": {
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Mengantar ke pemeriksaan dokter, menuliskan alasan penundaan, dan menjadwalkan ulang vaksin.",
              "feedback": "Tepat. Penyakit dan vaksinnya sama-sama ditindaklanjuti.",
              "scores": {
                "urutan": 2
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
      "id": "osce-fase-1-vaksinasi-dewasa",
      "title": "OSCE Vaksinasi Dewasa *disesuaikan dengan kasus",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan tujuan kedatangan, kebutuhan akan vaksinasi, persepsi - pendapat mengenai vaksinasi dengan menggunakan pertanyaan terbuka serta meresume pembicaraan. Prinsip yang digunakan: HALO (Health-Age-Lifestyle-Occupation)",
          "competency": "KOMUNIKASI INTERPERSONAL",
          "descriptors": {
            "0": "tidak menggunakan prinsip HALO",
            "1": "menggunakan 1-2 prinsip HALO",
            "2": "menggunakan 3 prinsip HALO",
            "3": "menggunakan 4 prinsip HALO"
          }
        },
        {
          "id": "i3",
          "name": "Memastikan keamanan vaksinasi dengan ketepatan waktu, menanyakan riwayat penyakit sekarang, riwayat penyakit dahulu, riwayat pengobatan dan alergi. (Lembar skrining vaksinasi)",
          "competency": "MENGUMPULKAN INFORMASI: PENGGALIAN PERMASALAHAN"
        },
        {
          "id": "i4",
          "name": "Menginformasikan efektivitas tindakan vaksinasi, mekanisme kerja vaksinasi, vaksin yang tersedia, efek samping vaksinasi sampai mencapai kesepakatan tindakan vaksinasi yang akan dilakukan.",
          "competency": "ACTION: EDUCATE",
          "descriptors": {
            "0": "tidak dapat menyebutkan satu jenis vaksin yang akan diberikan (tepat jenis, rute dan jadwal)",
            "1": "menyebutkan 1 jenis vaksin yang akan diberikan (tepat jenis, rute dan jadwal)",
            "2": "menyebutkan 2 jenis vaksin yang akan diberikan (tepat jenis, rute dan jadwal)",
            "3": "menyebutkan 3 jenis vaksin yang akan diberikan (tepat jenis, rute dan jadwal)"
          },
          "points": [
            "a) Vaksinasi yang dianjurkan pada pasien",
            "b) Jadwal pemberian vaksin dan rute yang direncanakan"
          ]
        },
        {
          "id": "i5",
          "name": "Menilai kesiapan pasien untuk melakukan vaksinasi dan menginformasikan tahapan dari tindakan vaksinasi yg akan dikerjakan",
          "competency": "ACTION: EDUCATE",
          "points": [
            "Mengecek persiapan vaksin ( alat dan vaksin), termasuk kelayakan vaksin untuk diberikan",
            "Melakukan tindakan vaksinasi dengan benar",
            "Melakukan pencatatan post vaksinasi pemantauan risiko KIPI yang mungkin terjadi"
          ]
        },
        {
          "id": "i6",
          "name": "Meminta persetujuan tindakan yang akan dilakukan dan memeriksa ketersediaan alat",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i7",
          "name": "Mengecek vial vaksin yang diberikan apakah sudah sesuai jenis dan tanggal kadaluarsa vaksin",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i8",
          "name": "Mencuci tangan dan menggunakan sarung tangan",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i9",
          "name": "Mengambil jarum suntik ukuran 23 sampai 25 G yang baru dan membuang sisa udara di dalam jarum dengan mendorong plunger",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i10",
          "name": "Mengambil vial vaksin dan mengoleskan alkohol swab di permukaan vial",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i11",
          "name": "Melakukan aspirasi vaksin sesuai dosis/volume yang diperlukan dan Membuang udara dari dalam spuit",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i12",
          "name": "Menentukan tempat yang akan dilakukan injeksi : deltoid/ vastus lateralis atau kuadran atas kanan otot gluteus",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i13",
          "name": "Membersihkan daerah suntikan dengan alkohol swab. Mulai dari tengah ke perifer. Menunggu sampai alcohol kering",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i14",
          "name": "Ibu jari dan telunjuk tangan yang bebas meregangkan kulit pada daerah suntikan",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i15",
          "name": "Memasukkan jarum dengan posisi sudut 900 secara cepat dan lurus hingga ke otot dan menyuntikkan vaksin",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i16",
          "name": "Menarik jarum dengan cepat lalu menekan daerah bekas suntikan dengan alkohol swab",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i17",
          "name": "Melepaskan alcohol swab dan lihat apakah ada perdarahan ditempat suntik",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i18",
          "name": "Mempersilahkan pasien kembali ke tempat duduk",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i19",
          "name": "Merapikan alat dan membuang bahan medis habis pakai ke tempat sampah medis",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i20",
          "name": "Membuka sarung tangan, lalu mencuci tangan",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i21",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri.",
            "Memperhatikan kenyamanan pasien,",
            "Melakukan tindakan sesuai prioritas.",
            "Menunjukkan rasa hormat kepada pasien.",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan."
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — CEKLIS Station 8 - Vaksinasi Dewasa.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      },
      "notes": [
        "GLOSARIUM Global rating scale adalah kesan penguji setelah melihat kemampuan peserta dalam melakukan pemeriksaan secara keseluruhan dengan mengacu pada tujuan belajar Fase 1. Tujuan belajar Fase 1 adalah melakukan keterampilan klinis dasar pemeriksaan anemia. Kategori penilaian terdiri atas gagal (fail), minimal kemampuan untuk dinyatakan lulus (borderline), lulus (pass), dan sempurna (excellent)."
      ]
    }
  ],
  "references": [
    {
      "title": "Checklist OSCE Fase I – Vaksinasi Dewasa (2024)",
      "url": "https://drive.google.com/file/d/1nnljr2LtlG-8yFvP1IYKfm8Hi2YZ5KB6/view"
    },
    {
      "title": "Checklist OSCE Fase I – Vaksinasi Dewasa (2021)",
      "url": "https://drive.google.com/file/d/1rdzJ4bvPbA3VuOnVAFRXCMyi6Wup2rkH/view"
    }
  ]
};

export default content;

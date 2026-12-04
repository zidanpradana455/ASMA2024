// Konten skill fisik-anak. Pretest, materi, dan simulasi dari content-src/konten/fisik-anak.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Laju napas bayi dihitung selama …",
      "options": [
        "15 detik, lalu dikali 4",
        "60 detik",
        "30 detik, lalu dikali 2",
        "10 detik, lalu dikali 6"
      ],
      "answer": 1,
      "explanation": "Napas bayi bisa tidak teratur, jadi hitungan singkat mudah meleset."
    },
    {
      "id": "q2",
      "question": "Bayi 4 bulan bernapas 56 kali per menit saat tenang. Artinya …",
      "options": [
        "Normal untuk usianya",
        "Napas lambat",
        "Napas cepat",
        "Belum bisa dinilai tanpa saturasi"
      ],
      "answer": 2,
      "explanation": "Pada usia 2–11 bulan, 50 kali per menit atau lebih termasuk napas cepat."
    },
    {
      "id": "q3",
      "question": "Pemeriksaan mulut dan telinga bayi dilakukan di akhir karena …",
      "options": [
        "Tidak terlalu penting dibanding pemeriksaan yang lain",
        "Harus menunggu bayi tidur",
        "Sering membuat bayi menangis",
        "Perlu hasil tekanan darah dulu"
      ],
      "answer": 2,
      "explanation": "Bayi yang menangis sulit diperiksa jantung, paru, dan napasnya."
    },
    {
      "id": "q4",
      "question": "Manset yang terlalu kecil membuat hasil tekanan darah …",
      "options": [
        "Lebih tinggi dari sebenarnya",
        "Lebih rendah dari sebenarnya",
        "Tetap akurat",
        "Tidak terbaca sama sekali"
      ],
      "answer": 0,
      "explanation": "Manset yang sempit perlu tekanan lebih besar untuk menutup arteri."
    },
    {
      "id": "q5",
      "question": "Refleks Moro yang normal pada bayi 2 bulan adalah …",
      "options": [
        "Satu lengan lurus, satu lengan menekuk",
        "Kedua kaki menendang bergantian",
        "Kepala menoleh ke arah sentuhan",
        "Kedua lengan membuka, lalu memeluk"
      ],
      "answer": 3,
      "explanation": "Yang dinilai bukan hanya ada tidaknya gerakan, tetapi juga apakah kanan dan kiri sama."
    },
    {
      "id": "q6",
      "question": "Pipi bayi disentuh dekat mulut, lalu ia menoleh dan membuka mulut. Ini refleks …",
      "options": [
        "Moro",
        "Rooting",
        "Tonic neck",
        "Palmar grasp"
      ],
      "answer": 1,
      "explanation": "Rooting membantu bayi mencari puting."
    },
    {
      "id": "q7",
      "question": "Refleks Moro hanya muncul di lengan kanan. Yang perlu dipikirkan adalah …",
      "options": [
        "Variasi normal pada bayi yang mengantuk",
        "Gangguan saraf atau tulang di sisi kiri",
        "Bayi lebih dominan tangan kanan",
        "Gangguan pendengaran"
      ],
      "answer": 1,
      "explanation": "Moro yang tidak simetris bisa karena cedera pleksus brakialis atau patah tulang selangka."
    },
    {
      "id": "q8",
      "question": "Head lag diperiksa dengan cara …",
      "options": [
        "Memutar kepala bayi ke satu sisi",
        "Mengangkat bayi dalam posisi tengkurap",
        "Menyentuh telapak kaki bayi",
        "Menarik kedua tangan bayi dari telentang ke duduk"
      ],
      "answer": 3,
      "explanation": "Yang diamati adalah seberapa jauh kepala tertinggal dari badan."
    },
    {
      "id": "q9",
      "question": "Tanda anemia pada checklist ini dilihat di …",
      "options": [
        "Telapak tangan",
        "Punggung kaki",
        "Ujung hidung",
        "Perut"
      ],
      "answer": 0,
      "explanation": "Checklist secara khusus meminta melihat pucat di telapak tangan."
    },
    {
      "id": "q10",
      "question": "Nadi bayi paling mudah diraba di …",
      "options": [
        "Arteri dorsalis pedis",
        "Arteri temporalis",
        "Arteri brakialis",
        "Arteri poplitea"
      ],
      "answer": 2,
      "explanation": "Arteri brakialis di sisi dalam lengan atas cukup besar dan mudah dijangkau."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan",
        "title": "Persiapan dan urutan",
        "body": "Minta persetujuan dengan menjelaskan apa yang akan diperiksa, tujuannya, dan kemungkinan bayi menangis. Di stase ini persetujuan disampaikan kepada penguji.\n\nHangatkan tangan dan stetoskop. Mulai dari pemeriksaan yang butuh bayi tenang, dan simpan mulut serta telinga untuk akhir.",
        "keyPoints": [
          "Urutan checklist: tanda vital → leher → jantung → paru → perut → ekstremitas → kepala → refleks primitif."
        ],
        "steps": [
          "Minta persetujuan",
          "Cuci tangan",
          "Hangatkan tangan dan stetoskop"
        ],
        "redFlag": false
      },
      {
        "id": "keadaan-umum",
        "title": "Keadaan umum dan kesadaran",
        "body": "Amati sebelum menyentuh. Lihat apakah bayi aktif, warna kulitnya, kuat tidaknya tangisan, dan adakah usaha napas yang berlebihan.",
        "keyPoints": [
          "Tanda bahaya: lemas, sulit dibangunkan, biru, merintih, atau tidak mau menyusu."
        ],
        "steps": [
          "Nilai keaktifan dan kontak mata",
          "Nilai tangisan dan warna kulit",
          "Cari tarikan dinding dada atau napas cuping hidung"
        ],
        "redFlag": false
      },
      {
        "id": "tanda-vital",
        "title": "Tanda vital",
        "body": "Hitung napas dan nadi masing-masing 1 menit penuh saat bayi tenang. Buka baju supaya gerakan dada dan perut terlihat.\n\nPilih manset yang menutup sekitar dua pertiga lengan atas. Setelah selesai, sampaikan interpretasinya kepada penguji, bukan hanya angkanya.",
        "keyPoints": [
          "Napas cepat: 60 atau lebih (di bawah 2 bulan), 50 atau lebih (2–11 bulan), 40 atau lebih (1–5 tahun)",
          "Nadi bayi saat tenang: sekitar 100–160 per menit",
          "Suhu ketiak: 36,5–37,5 °C",
          "Saturasi: 95% atau lebih"
        ],
        "steps": [
          "Hitung napas 1 menit penuh",
          "Raba nadi brakialis 1 menit: frekuensi, keteraturan, kekuatan",
          "Ukur suhu di ketiak dan saturasi oksigen",
          "Ukur tekanan darah dengan manset yang sesuai",
          "Sampaikan interpretasi"
        ],
        "redFlag": false
      },
      {
        "id": "leher-dada",
        "title": "Leher, jantung, dan paru",
        "body": "Raba kelenjar limfe di leher dengan ujung jari. Untuk jantung dan paru, lakukan inspeksi, palpasi, perkusi, lalu auskultasi. Bila bayi mulai gelisah, dahulukan auskultasi.",
        "keyPoints": [
          "Normal: S1–S2 teratur tanpa murmur, suara napas sama di kedua sisi."
        ],
        "steps": [
          "Raba kelenjar limfe leher kanan dan kiri",
          "Jantung: lihat dan raba iktus, dengar di keempat area katup",
          "Paru: lihat kesimetrisan, raba, perkusi, dengar kanan dan kiri"
        ],
        "redFlag": false
      },
      {
        "id": "perut-ekstremitas",
        "title": "Perut dan ekstremitas",
        "body": "Perut bayi normalnya tampak agak buncit. Dengarkan bising usus sebelum meraba, lalu raba perlahan dengan tangan hangat. Tepi hati bisa teraba 1–2 cm di bawah iga kanan.\n\nUntuk ekstremitas, pastikan keempatnya bergerak bebas dan lihat pucat di telapak tangan.",
        "steps": [
          "Perut: lihat, dengar, perkusi, raba",
          "Amati gerak keempat ekstremitas",
          "Lihat warna telapak tangan"
        ],
        "redFlag": false
      },
      {
        "id": "kepala",
        "title": "Kepala",
        "body": "Pemeriksaan ini paling sering membuat bayi menangis, jadi dikerjakan setelah dada dan perut.",
        "keyPoints": [
          "Ubun-ubun normal rata. Cekung mengarah ke dehidrasi, menonjol saat tenang mengarah ke tekanan di kepala yang meningkat."
        ],
        "steps": [
          "Raba ubun-ubun",
          "Periksa mata: konjungtiva, sklera, pupil",
          "Periksa hidung dan telinga",
          "Periksa rongga mulut dan langit-langit",
          "Sampaikan interpretasi pemeriksaan fisik"
        ],
        "redFlag": false
      },
      {
        "id": "refleks-kepala-badan",
        "title": "Refleks primitif: kepala dan badan",
        "body": "Lakukan di permukaan yang aman dan selalu topang kepala bayi. Checklist menulis suspensi ventral dan suspensi horizontal. Banyak buku memakai kedua istilah itu untuk posisi yang sama, yaitu bayi ditahan tengkurap di atas tangan.",
        "keyPoints": [
          "Head lag: berkurang dan biasanya hilang sekitar 4 bulan",
          "Moro: hilang sekitar 4–6 bulan",
          "Tonic neck: hilang sekitar 4–6 bulan"
        ],
        "steps": [
          "Head lag: tarik kedua tangan dari telentang ke duduk, lihat kepala",
          "Suspensi: tahan bayi tengkurap di atas tangan, lihat posisi kepala dan badan",
          "Moro: topang kepala, biarkan turun sedikit dengan cepat, lihat kedua lengan",
          "Tonic neck: putar kepala ke satu sisi, lihat lengan sisi itu lurus dan sisi lain menekuk"
        ],
        "redFlag": false
      },
      {
        "id": "refleks-sentuhan",
        "title": "Refleks primitif: sentuhan",
        "body": "Lakukan di kedua sisi. Refleks yang tidak ada, tidak simetris, atau menetap terlalu lama perlu diperiksa lebih lanjut.",
        "keyPoints": [
          "Palmar grasp: hilang sekitar 4–6 bulan",
          "Plantar grasp: hilang sekitar 9–12 bulan",
          "Rooting: hilang sekitar 4 bulan"
        ],
        "steps": [
          "Palmar grasp: tekan telapak tangan, jari menggenggam",
          "Plantar grasp: tekan telapak kaki di bawah jari, jari kaki menekuk",
          "Rooting: sentuh pipi dekat mulut, kepala menoleh",
          "Sampaikan interpretasi refleks",
          "Cuci tangan"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Waktunya pendek untuk 18 item, jadi jangan berhenti terlalu lama di satu bagian.",
        "keyPoints": [
          "Menghitung napas atau nadi kurang dari 1 menit.",
          "Menghitung napas saat bayi menangis.",
          "Memeriksa mulut lebih dulu.",
          "Lupa menopang kepala saat refleks Moro.",
          "Memeriksa refleks satu sisi saja.",
          "Menyebut angka tanpa interpretasi."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Manekin bayi",
      "Stetoskop anak",
      "Termometer digital",
      "Pulse oximeter",
      "Tensimeter dengan manset anak",
      "Senter dan spatula lidah",
      "Jam dengan jarum detik",
      "Handrub"
    ]
  },
  "simulasi": [
    {
      "id": "kontrol-bayi-2-bulan",
      "title": "Kontrol bayi 2 bulan",
      "intro": "Bayi Arka, 2 bulan, dibawa ibunya untuk kontrol rutin. Ia menyusu kuat dan tidak ada keluhan. Lakukan pemeriksaan fisik lengkap.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Memulai",
          "narration": "Arka tenang di pangkuan ibunya.",
          "patient": "“Nanti dia nangis tidak, Dok?” (diucapkan ibu)",
          "choices": [
            {
              "id": "b",
              "text": "Langsung mengambil Arka dari ibunya.",
              "feedback": "Persetujuan belum diminta dan Arka bisa menangis.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Meminta persetujuan lalu langsung memeriksa.",
              "feedback": "Sudah izin, tetapi cuci tangan terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menjelaskan pemeriksaan dan kemungkinan Arka menangis, meminta persetujuan, lalu cuci tangan dan menghangatkan stetoskop.",
              "feedback": "Tepat. Ibu tenang dan Arka tidak kaget.",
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
          "title": "Menghitung napas",
          "narration": "Arka berbaring tenang.",
          "choices": [
            {
              "id": "a",
              "text": "Membuka baju dan menghitung gerakan dada dan perut 1 menit penuh.",
              "feedback": "Tepat. Napasnya 40 kali per menit, normal.",
              "scores": {
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Menghitung 15 detik lalu dikali empat.",
              "feedback": "Napas bayi tidak selalu teratur, jadi hasilnya bisa meleset.",
              "scores": {
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menghitung 1 menit dari luar baju.",
              "feedback": "Waktunya tepat, tetapi gerakan dada sulit terlihat.",
              "scores": {
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menyampaikan tanda vital",
          "narration": "Nadi 136 per menit, suhu 36,8 °C, saturasi 98%.",
          "choices": [
            {
              "id": "b",
              "text": "“Nadinya terlalu cepat.”",
              "feedback": "Keliru. 136 per menit normal untuk bayi.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "“Semua tanda vital normal untuk bayi 2 bulan.”",
              "feedback": "Tepat. Penguji meminta interpretasi, bukan hanya angka.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Menyebut semua angka tanpa penjelasan.",
              "feedback": "Datanya lengkap, tetapi interpretasinya belum ada.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Memilih urutan",
          "narration": "Arka masih tenang.",
          "choices": [
            {
              "id": "b",
              "text": "Mulut dan telinga, lalu jantung dan paru",
              "feedback": "Arka kemungkinan menangis dan suara jantung sulit didengar.",
              "scores": {
                "urutan": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Leher, jantung, paru, perut, ekstremitas, lalu kepala",
              "feedback": "Tepat. Pemeriksaan yang butuh ketenangan selesai lebih dulu.",
              "scores": {
                "urutan": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Perut, jantung, paru, leher, lalu kepala",
              "feedback": "Kepala sudah di akhir, tetapi urutan checklist belum diikuti.",
              "scores": {
                "urutan": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Refleks Moro",
          "narration": "Arka telentang di atas matras.",
          "choices": [
            {
              "id": "b",
              "text": "Menepuk tangan keras di dekat telinga Arka.",
              "feedback": "Bukan cara yang diminta dan membuat Arka takut.",
              "scores": {
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menurunkan kepala Arka perlahan sampai matras.",
              "feedback": "Aman, tetapi terlalu lambat untuk memicu refleks.",
              "scores": {
                "teknik": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Menopang kepala dan punggung, membiarkan kepala turun sedikit dengan cepat, lalu melihat kedua lengan.",
              "feedback": "Tepat. Kedua lengan membuka lalu memeluk.",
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
          "title": "Menyampaikan hasil",
          "narration": "Semua refleks muncul dan sama di kedua sisi.",
          "choices": [
            {
              "id": "a",
              "text": "“Pemeriksaan fisik normal. Refleks primitif lengkap, simetris, dan sesuai usia 2 bulan.”",
              "feedback": "Tepat. Singkat dan lengkap.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Refleksnya harus hilang di usia ini.”",
              "feedback": "Keliru. Refleks primitif masih normal pada 2 bulan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Semuanya baik.”",
              "feedback": "Benar, tetapi refleks primitif perlu disebut.",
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
      "id": "lengan-kurang-gerak",
      "title": "Lengan kiri jarang digerakkan",
      "intro": "Bayi Sena, 3 minggu, dibawa ibunya karena lengan kirinya jarang bergerak sejak lahir. Beratnya 4.200 gram saat lahir dan bahunya sempat sulit keluar.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Mengamati",
          "narration": "Sena aktif. Lengan kirinya lurus di samping badan.",
          "patient": "“Yang kanan gerak terus, Dok, yang kiri tidak.” (diucapkan ibu)",
          "choices": [
            {
              "id": "b",
              "text": "Langsung menarik lengan kiri untuk menguji.",
              "feedback": "Bisa menyakiti bila ada patah tulang.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Mengamati lengan kiri saja.",
              "feedback": "Baik, tetapi perlu dibandingkan dengan ekstremitas lain.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menanggapi cerita ibu, menjelaskan pemeriksaan, lalu mengamati gerak keempat ekstremitas sebelum menyentuh.",
              "feedback": "Tepat. Lengan kiri lebih sedikit bergerak, ekstremitas lain normal.",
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
          "title": "Tanda vital",
          "narration": "Sena tenang.",
          "choices": [
            {
              "id": "a",
              "text": "Tetap memeriksa tanda vital lengkap. Napas 45 per menit dan suhu 36,9 °C dinilai normal.",
              "feedback": "Tepat. Keluhan setempat tidak menggantikan pemeriksaan dasar.",
              "scores": {
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Melewati tanda vital karena keluhannya di lengan.",
              "feedback": "Kurang aman. Infeksi juga bisa membuat bayi jarang bergerak.",
              "scores": {
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Mengukur suhu saja.",
              "feedback": "Membantu, tetapi belum lengkap.",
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
          "title": "Memeriksa lengan",
          "narration": "Tidak ada bengkak atau kemerahan.",
          "choices": [
            {
              "id": "b",
              "text": "Memutar bahu sejauh mungkin.",
              "feedback": "Bisa memperparah cedera.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Meraba lengan saja.",
              "feedback": "Tulang selangka juga sering cedera saat lahir.",
              "scores": {
                "teknik": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Meraba tulang selangka dan lengan dengan lembut, sambil melihat apakah Sena kesakitan.",
              "feedback": "Tepat. Tidak ada tonjolan atau nyeri.",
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
          "title": "Refleks Moro",
          "narration": "Lengan kanan membuka lalu memeluk. Lengan kiri hampir diam.",
          "choices": [
            {
              "id": "b",
              "text": "Moro normal karena satu lengan bergerak.",
              "feedback": "Keliru. Kedua lengan harus bergerak sama.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Moro tidak simetris, mengarah ke cedera di sisi kiri.",
              "feedback": "Tepat. Riwayat bahu sulit keluar mendukung cedera pleksus brakialis.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Moro tidak ada.",
              "feedback": "Kurang tepat. Refleksnya ada di kanan.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Refleks palmar grasp",
          "narration": "Jari kiri Sena masih menggenggam jari Anda.",
          "choices": [
            {
              "id": "a",
              "text": "Menyimpulkan fungsi tangan masih ada dan gangguannya lebih ke bahu dan lengan atas.",
              "feedback": "Tepat. Pola ini sesuai cedera pleksus brakialis bagian atas.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan lengan kiri normal.",
              "feedback": "Keliru. Gerak bahu dan Moro tetap terganggu.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mencatat palmar grasp positif.",
              "feedback": "Benar, tetapi belum dihubungkan dengan temuan lain.",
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
          "narration": "Ibu tampak khawatir.",
          "patient": "“Anak saya lumpuh, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Tidak apa-apa, nanti sembuh sendiri.”",
              "feedback": "Sena tetap perlu diperiksa lebih lanjut.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Sena perlu dirujuk ke dokter anak.”",
              "feedback": "Rencananya benar, tetapi ibu belum tahu alasannya.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“Saraf di bahu kirinya kemungkinan cedera saat lahir. Banyak bayi membaik, tetapi Sena perlu diperiksa dokter anak.”",
              "feedback": "Tepat. Jujur, jelas, dan ada langkah berikutnya.",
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
    }
  ],
  "rubrics": [
    {
      "id": "osce-fase-1-fisik-anak",
      "title": "OSCE Pemeriksaan Fisik Pediatri",
      "items": [
        {
          "id": "i1",
          "name": "Melakukan informed consent pemeriksaan (kepada penguji).",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i3",
          "name": "Melakukan pemeriksaan keadaan umum pasien dan kesadaran",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i4",
          "name": "Melakukan pemeriksaan laju napas dengan mengamati pergerakan dinding dada dan perut pada posisi terlentang tidak tertutup pakaian selama 1 menit penuh",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Melakukan pemeriksaan frekuensi, regularitas dan kualitas denyut nadi pada nadi perifer selama 1 menit penuh",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Melakukan pemeriksaan suhu tubuh dengan menggunakan termometer digital axilla dan saturasi oksigen",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Melakukan pemeriksaan tekanan darah dengan manset yang sesuai dan cara yang tepat",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Menyampaikan interpretasi hasil pemeriksaan tanda vital kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Melakukan pemeriksaan leher untuk menilai ada tidaknya pembesaran limfonodi.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Melakukan pemeriksaan jantung secara sistematis.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Melakukan pemeriksaan paru secara sistematis.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Melakukan pemeriksaan abdomen secara sistematis.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Melakukan pemeriksaan ekstremitas secara sistematis secara spesifik gerak ekstremitas bebas, tanda anemis di telapak tangan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i14",
          "name": "Melakukan pemeriksaan kepala secara sistematis secara spesifik menilai ada tidaknya kelainan mata, hidung, telinga dan rongga mulut.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i15",
          "name": "Menyampaikan interpretasi hasil pemeriksaan fisik umum kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i16",
          "name": "Melakukan pemeriksaan refleks primitif berupa head lag, suspensi ventral, suspensi horizonal, refleks Moro, refleks palmar grasp, refleks plantar grasp, refleks rooting, dan refleks tonic neck",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i17",
          "name": "Menyampaikan interpretasi hasil pemeriksaan refleks primitif kepada penguji,",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i18",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — CEKLIS Station 7 - Pediatric Exam.pdf",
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
      "title": "Checklist OSCE Fase I – Pemeriksaan Fisik Pediatri (2024)",
      "url": "https://drive.google.com/file/d/1D9hqdiwjz5rbpg6sKNAm10FCM36cGndX/view"
    },
    {
      "title": "Checklist OSCE Fase I – Pemeriksaan Fisik Anak (2021)",
      "url": "https://drive.google.com/file/d/1aMYhaXUn6G0EwnUZi-teopEW27Nt-VEy/view"
    }
  ]
};

export default content;

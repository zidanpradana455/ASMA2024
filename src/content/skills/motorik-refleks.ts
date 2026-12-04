// Konten skill motorik-refleks. Pretest, materi, dan simulasi dari content-src/konten/motorik-refleks.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Pasien bisa mengangkat lengan melawan gravitasi, tetapi langsung jatuh saat diberi tahanan ringan. Berapa kekuatan ototnya?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 1,
      "explanation": "Skor 3 berarti bisa melawan gravitasi tanpa tahanan. Skor 4 masih bisa menahan sebagian tahanan."
    },
    {
      "id": "q2",
      "question": "Cara menguji otot deltoid adalah …",
      "options": [
        "Pasien menekuk siku, pemeriksa menarik lengan bawah menjauhi bahu",
        "Pasien mengangkat lengan ke samping, pemeriksa menekan lengan atas ke bawah",
        "Pasien meluruskan siku, pemeriksa mendorong lengan bawah ke arah bahu",
        "Pasien mengepalkan tangan, pemeriksa mencoba membuka jarinya satu per satu"
      ],
      "answer": 1,
      "explanation": "Deltoid mengangkat lengan ke samping. Pilihan lain menguji biceps, triceps, dan otot jari."
    },
    {
      "id": "q3",
      "question": "Kekuatan otot sebaiknya dinilai dengan cara …",
      "options": [
        "Menilai sisi yang lemah saja supaya cepat",
        "Menilai semua otot kanan tanpa memeriksa sisi kiri",
        "Membandingkan dengan kekuatan otot pemeriksa saja",
        "Membandingkan kanan dan kiri pada otot yang sama"
      ],
      "answer": 3,
      "explanation": "Perbedaan ringan sering baru terlihat setelah kedua sisi dibandingkan."
    },
    {
      "id": "q4",
      "question": "Refleks biceps diperiksa dengan mengetuk …",
      "options": [
        "Ibu jari pemeriksa yang diletakkan di tendon biceps",
        "Tendon di atas olekranon",
        "Tulang radius dekat pergelangan tangan",
        "Bagian tengah otot biceps secara langsung tanpa alas jari"
      ],
      "answer": 0,
      "explanation": "Ketukan pada ibu jari diteruskan ke tendon biceps di lipat siku."
    },
    {
      "id": "q5",
      "question": "Refleks patella terutama menguji akar saraf …",
      "options": [
        "C5–C6",
        "C7–C8",
        "L2–L4",
        "S1–S2"
      ],
      "answer": 2,
      "explanation": "C5–C6 untuk biceps, C7 untuk triceps, dan S1 untuk Achilles."
    },
    {
      "id": "q6",
      "question": "Refleks yang tidak muncul sama sekali dicatat sebagai …",
      "options": [
        "1+",
        "2+",
        "4+",
        "0"
      ],
      "answer": 3,
      "explanation": "0 tidak ada, 1+ menurun, 2+ normal, 3+ meningkat, dan 4+ sangat meningkat disertai klonus."
    },
    {
      "id": "q7",
      "question": "Refleks patella sulit muncul karena pasien tegang. Langkah yang tepat adalah …",
      "options": [
        "Meminta pasien mengaitkan jari kedua tangan lalu menariknya",
        "Mengetuk tendon lebih keras dan lebih sering sampai refleksnya muncul",
        "Langsung mencatat refleks tidak ada",
        "Meminta pasien menahan lutut tetap lurus"
      ],
      "answer": 0,
      "explanation": "Manuver Jendrassik mengalihkan perhatian pasien sehingga refleks lebih mudah muncul."
    },
    {
      "id": "q8",
      "question": "Lengan dan tungkai kanan lemah, refleksnya meningkat. Ini mengarah ke gangguan …",
      "options": [
        "Lower motor neuron",
        "Upper motor neuron",
        "Otot setempat",
        "Sendi lutut dan siku"
      ],
      "answer": 1,
      "explanation": "Kelemahan dengan refleks meningkat khas untuk upper motor neuron, misalnya stroke setelah fase awal."
    },
    {
      "id": "q9",
      "question": "Untuk menguji dorsofleksi kaki, pasien diminta …",
      "options": [
        "Menekan telapak kaki seperti menginjak gas",
        "Menekuk lutut sampai tumit mendekati bokong",
        "Menarik punggung kaki ke arah tulang kering",
        "Mengangkat tungkai lurus dari tempat tidur"
      ],
      "answer": 2,
      "explanation": "Dorsofleksi adalah gerakan mengangkat punggung kaki. Menginjak gas adalah plantarfleksi."
    },
    {
      "id": "q10",
      "question": "Pada pemeriksaan ekstremitas bawah, checklist meminta minimal …",
      "options": [
        "3 pemeriksaan di regio mana pun",
        "4 pemeriksaan di panggul saja",
        "6 pemeriksaan, 2 di tiap regio",
        "8 pemeriksaan di satu sisi saja"
      ],
      "answer": 2,
      "explanation": "Regionya panggul, lutut, dan pergelangan kaki. Masing-masing diperiksa dua gerakan."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan",
        "title": "Anamnesis dan persiapan",
        "body": "Gali kapan kelemahan muncul, bagian tubuh mana yang terkena, dan apakah memburuk atau membaik. Tanyakan gejala lain seperti bicara pelo, wajah perot, baal, atau nyeri, lalu obat yang sudah dipakai.\n\nLanjutkan dengan faktor risiko: darah tinggi, kencing manis, kolesterol, merokok, dan riwayat stroke di keluarga. Tutup dengan rangkuman singkat supaya pasien bisa mengoreksi.",
        "steps": [
          "Beri salam dan tanyakan identitas",
          "Gali keluhan dengan pertanyaan terbuka",
          "Tanyakan awal muncul, lokasi, perkembangan, dan gejala lain",
          "Tanyakan riwayat penyakit, keluarga, dan kebiasaan",
          "Rangkum cerita pasien",
          "Cuci tangan"
        ],
        "redFlag": false
      },
      {
        "id": "skor-kekuatan",
        "title": "Skor kekuatan otot",
        "body": "Minta pasien melakukan gerakan, lalu beri tahanan secara bertahap. Tahan bagian tubuh di atasnya supaya otot lain tidak membantu. Selalu bandingkan kanan dan kiri.",
        "keyPoints": [
          "5: kuat melawan tahanan penuh",
          "4: bisa melawan tahanan sebagian",
          "3: melawan gravitasi, tanpa tahanan",
          "2: bergerak bila gravitasi dihilangkan",
          "1: otot berkedut, tanpa gerakan",
          "0: tidak ada kontraksi"
        ],
        "redFlag": false
      },
      {
        "id": "ekstremitas-atas",
        "title": "Kekuatan ekstremitas atas",
        "body": "Periksa minimal 4 dari 5 kelompok otot. Urutkan dari bahu ke jari supaya tidak ada yang terlewat. Pasien boleh duduk.",
        "keyPoints": [
          "Deltoid: C5",
          "Biceps: C5–C6",
          "Triceps: C7",
          "Jari: C8–T1"
        ],
        "steps": [
          "Deltoid: pasien mengangkat lengan ke samping, tekan ke bawah",
          "Biceps: pasien menekuk siku, tarik untuk meluruskannya",
          "Triceps: pasien meluruskan siku, dorong untuk menekuknya",
          "Pergelangan tangan: pasien menahan posisi menekuk ke atas, lalu ke bawah",
          "Jari: pasien merenggangkan atau menggenggam, beri tahanan",
          "Bandingkan kanan dan kiri"
        ],
        "redFlag": false
      },
      {
        "id": "ekstremitas-bawah",
        "title": "Kekuatan ekstremitas bawah",
        "body": "Minta pasien berbaring. Periksa minimal 6 gerakan: dua di panggul, dua di lutut, dan dua di pergelangan kaki.",
        "keyPoints": [
          "Fleksi panggul: L2–L3",
          "Ekstensi lutut: L3–L4",
          "Dorsofleksi: L4–L5",
          "Plantarfleksi: S1"
        ],
        "steps": [
          "Fleksi panggul: pasien mengangkat paha, tekan ke bawah",
          "Ekstensi panggul: pasien menekan paha ke tempat tidur, tahan dari bawah",
          "Adduksi dan abduksi panggul: pasien merapatkan, lalu membuka paha melawan tahanan",
          "Ekstensi lutut: pasien meluruskan lutut, dorong untuk menekuknya",
          "Fleksi lutut: pasien menahan lutut tetap menekuk, tarik untuk meluruskannya",
          "Dorsofleksi: pasien menarik punggung kaki ke atas, dorong ke bawah",
          "Plantarfleksi: pasien menekan telapak kaki ke tangan Anda"
        ],
        "redFlag": false
      },
      {
        "id": "cara-refleks",
        "title": "Cara mengetuk refleks",
        "body": "Otot harus rileks dan sedikit teregang. Pegang palu longgar, ayunkan dari pergelangan tangan, dan ketuk sekali dengan cepat. Lihat kontraksi ototnya, bukan hanya gerak sendinya.\n\nBila refleks tidak muncul, ajak pasien bicara atau minta ia mengaitkan jari kedua tangan lalu menariknya saat Anda mengetuk.",
        "keyPoints": [
          "0: tidak ada",
          "1+: menurun",
          "2+: normal",
          "3+: meningkat",
          "4+: sangat meningkat, disertai klonus"
        ],
        "redFlag": false
      },
      {
        "id": "refleks-atas",
        "title": "Refleks ekstremitas atas",
        "body": "Periksa minimal 2 dari 3 refleks. Topang lengan pasien supaya rileks.",
        "keyPoints": [
          "Biceps dan brachioradialis: C5–C6",
          "Triceps: C7"
        ],
        "steps": [
          "Biceps: letakkan ibu jari di tendon biceps, ketuk ibu jari Anda, siku menekuk",
          "Triceps: topang lengan dengan siku menekuk, ketuk tendon di atas olekranon, siku lurus",
          "Brachioradialis: ketuk radius sedikit di atas pergelangan tangan, siku menekuk",
          "Bandingkan kanan dan kiri"
        ],
        "redFlag": false
      },
      {
        "id": "refleks-bawah",
        "title": "Refleks ekstremitas bawah",
        "body": "Kedua refleks ini wajib diperiksa. Patella bisa diperiksa saat pasien duduk dengan tungkai menggantung, atau berbaring dengan lutut ditopang.",
        "keyPoints": [
          "Patella: L2–L4",
          "Achilles: S1"
        ],
        "steps": [
          "Patella: ketuk tendon di bawah tempurung lutut, lutut lurus",
          "Achilles: tahan kaki sedikit dorsofleksi, ketuk tendon di atas tumit, kaki menekan ke bawah",
          "Bandingkan kanan dan kiri"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Membaca hasil dan edukasi",
        "body": "Gabungkan kekuatan dan refleks untuk menarik simpulan. Sampaikan hasil dengan bahasa sehari-hari, jelaskan hubungannya dengan faktor risiko, dan sebutkan bila pasien perlu dirujuk.\n\nKelemahan yang muncul mendadak, apalagi dengan bicara pelo atau wajah perot, harus segera dibawa ke IGD.",
        "keyPoints": [
          "Upper motor neuron: lemah, refleks meningkat.",
          "Lower motor neuron: lemah, refleks menurun, otot bisa mengecil.",
          "Pada stroke yang baru terjadi, refleks bisa masih menurun."
        ],
        "steps": [
          "Simpulkan hasil pemeriksaan",
          "Jelaskan kepada pasien",
          "Beri edukasi faktor risiko",
          "Sampaikan rencana rujukan bila perlu",
          "Cuci tangan"
        ],
        "redFlag": false
      },
      {
        "id": "sering-lupa",
        "title": "Yang sering membuat nilai turun",
        "body": "Pemeriksaannya banyak, jadi latih urutannya sampai lancar.",
        "keyPoints": [
          "Tidak membandingkan kanan dan kiri.",
          "Memeriksa kurang dari jumlah minimal.",
          "Memeriksa ekstremitas bawah saat pasien masih duduk.",
          "Mengetuk otot, bukan tendon.",
          "Mengetuk saat otot pasien tegang.",
          "Lupa menyampaikan kemungkinan rujukan."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Palu refleks",
      "Tempat tidur periksa",
      "Handrub"
    ]
  },
  "simulasi": [
    {
      "id": "takut-stroke",
      "title": "Takut kena stroke",
      "intro": "Ny. Wati, 35 tahun, pegal di lengan kanan setelah mengangkat galon dan takut terkena stroke. Lakukan anamnesis dan pemeriksaan yang sesuai.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka percakapan",
          "narration": "Ny. Wati memijat lengan kanannya dan tampak cemas.",
          "patient": "“Lengan saya pegal, Dok. Saya takut stroke.”",
          "choices": [
            {
              "id": "a",
              "text": "“Wajar kalau khawatir, Bu. Bisa diceritakan awalnya bagaimana?”",
              "feedback": "Tepat. Pasien merasa didengar dan bisa bercerita dengan bebas.",
              "scores": {
                "komunikasi": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "“Ibu masih muda, tidak mungkin stroke.”",
              "feedback": "Kurang tepat. Pasien belum diperiksa dan kekhawatirannya diabaikan.",
              "scores": {
                "komunikasi": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "“Sejak kapan pegalnya?”",
              "feedback": "Pertanyaannya relevan, tetapi kekhawatiran pasien belum ditanggapi.",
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
          "narration": "Pegal muncul sehari setelah mengangkat galon.",
          "patient": "“Kalau dipakai masak terasa, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Langsung memeriksa lengan kanan.",
              "feedback": "Terlalu cepat. Gejala penting belum ditanyakan.",
              "scores": {
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan faktor risiko stroke saja.",
              "feedback": "Penting, tetapi gejala penyertanya juga perlu digali.",
              "scores": {
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menanyakan kelemahan, baal, bicara pelo, wajah perot, obat yang dipakai, dan faktor risiko.",
              "feedback": "Tepat. Semua gejala itu disangkal, dan tekanan darahnya biasanya normal.",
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
          "title": "Kekuatan lengan",
          "narration": "Anda sudah mencuci tangan.",
          "choices": [
            {
              "id": "b",
              "text": "Menguji lengan kanan saja karena itu yang sakit.",
              "feedback": "Kurang tepat. Tanpa pembanding, perbedaan ringan bisa terlewat.",
              "scores": {
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Menguji deltoid, biceps, triceps, pergelangan, dan jari di kedua sisi.",
              "feedback": "Tepat. Semuanya 5. Lengan kanan sedikit pegal, tetapi kuat.",
              "scores": {
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Menguji deltoid dan biceps di kedua sisi.",
              "feedback": "Sudah membandingkan, tetapi minimal 4 kelompok otot.",
              "scores": {
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Kekuatan tungkai",
          "narration": "Ny. Wati masih duduk di kursi.",
          "patient": "“Kaki saya juga diperiksa, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan alasannya, meminta pasien berbaring, lalu menguji dua gerakan di panggul, lutut, dan pergelangan kaki.",
              "feedback": "Tepat. Semuanya 5 di kedua sisi.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Melewati tungkai karena tidak ada keluhan.",
              "feedback": "Kurang tepat. Pemeriksaan tungkai membantu menyingkirkan stroke dan diminta checklist.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menguji enam gerakan sambil pasien tetap duduk.",
              "feedback": "Jumlahnya cukup, tetapi pasien seharusnya berbaring.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Refleks",
          "narration": "Pasien tampak tegang dan refleks patella belum muncul.",
          "choices": [
            {
              "id": "b",
              "text": "Mencatat refleks patella tidak ada.",
              "feedback": "Terlalu cepat. Otot yang tegang bisa menyembunyikan refleks.",
              "scores": {
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mengetuk lebih keras.",
              "feedback": "Bisa saja muncul, tetapi pasien kesakitan dan makin tegang.",
              "scores": {
                "teknik": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Meminta pasien mengaitkan jari dan menariknya, lalu mengetuk lagi.",
              "feedback": "Tepat. Refleks muncul normal dan sama di kedua sisi.",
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
          "narration": "Semua refleks normal dan simetris.",
          "patient": "“Jadi bukan stroke, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Kekuatan dan refleks Ibu normal, jadi tidak ada tanda stroke. Pegalnya sesuai dengan otot yang kelelahan. Kalau tiba-tiba lemah atau pelo, segera ke IGD, ya.”",
              "feedback": "Tepat. Jelas, menenangkan, dan ada tanda bahaya.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Normal semua, silakan pulang.”",
              "feedback": "Pasien belum tahu penyebab keluhannya dan kapan harus kembali.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Ini hanya otot lelah, Bu. Istirahatkan dulu.”",
              "feedback": "Cukup baik, tetapi tanda bahaya belum disampaikan.",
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
      "id": "lemah-separuh-badan",
      "title": "Tangan dan kaki kanan lemah",
      "intro": "Tn. Harto, 58 tahun, mengeluh tangan dan kaki kanannya lemah sejak tiga minggu lalu. Lakukan anamnesis dan pemeriksaan, lalu sampaikan hasilnya.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menggali keluhan",
          "narration": "Tn. Harto berjalan pelan dan dibantu istrinya.",
          "patient": "“Pegang gelas saja sering jatuh, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Bertanya kepada istrinya saja supaya cepat.",
              "feedback": "Kurang tepat. Tn. Harto masih bisa bercerita sendiri.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan sejak kapan, lalu langsung memeriksa.",
              "feedback": "Perkembangan dan gejala lainnya belum digali.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Meminta Tn. Harto bercerita dari awal, lalu menanyakan cara muncul, perkembangan, dan gejala lain.",
              "feedback": "Tepat. Kelemahan muncul mendadak saat bangun tidur dan sempat disertai pelo.",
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
          "title": "Menggali faktor risiko",
          "narration": "Tn. Harto punya darah tinggi.",
          "patient": "“Obatnya kalau ingat saja saya minum.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan kebiasaan minum obat, merokok, kencing manis, kolesterol, dan riwayat keluarga tanpa menyalahkan.",
              "feedback": "Tepat. Tn. Harto merokok dan jarang kontrol.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "“Pantas saja jadi begini, obatnya tidak diminum.”",
              "feedback": "Menyalahkan pasien membuatnya enggan terbuka.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Mencatat darah tinggi dan melanjutkan pemeriksaan.",
              "feedback": "Faktor risiko lain masih perlu ditanyakan.",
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
          "title": "Menilai kekuatan",
          "narration": "Lengan kanan bisa melawan tahanan ringan, tetapi kalah saat tahanan ditambah. Lengan kiri kuat.",
          "choices": [
            {
              "id": "b",
              "text": "Kekuatan kanan 2, kiri 5",
              "feedback": "Keliru. Skor 2 tidak bisa melawan gravitasi.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Kekuatan kanan 4, kiri 5",
              "feedback": "Tepat. Tungkainya juga menunjukkan pola yang sama.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Kekuatan kanan 3, kiri 5",
              "feedback": "Hampir. Skor 3 tidak bisa melawan tahanan sama sekali.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Memeriksa refleks",
          "narration": "Refleks biceps kanan lebih cepat dan kuat daripada kiri.",
          "choices": [
            {
              "id": "b",
              "text": "Berhenti karena sudah jelas ada kelainan.",
              "feedback": "Kurang tepat. Refleks tungkai wajib diperiksa.",
              "scores": {
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Melanjutkan triceps, patella, dan Achilles di kedua sisi.",
              "feedback": "Tepat. Semua refleks kanan meningkat dan kiri normal.",
              "scores": {
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Memeriksa patella dan Achilles kanan saja.",
              "feedback": "Refleksnya benar, tetapi perlu dibandingkan dengan kiri.",
              "scores": {
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menarik simpulan",
          "narration": "Sisi kanan lemah dengan refleks meningkat, muncul mendadak.",
          "choices": [
            {
              "id": "b",
              "text": "Mengarah ke gangguan saraf tepi di lengan.",
              "feedback": "Keliru. Tungkai ikut lemah dan refleks justru meningkat.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mengarah ke gangguan saraf, tanpa menyebut letaknya.",
              "feedback": "Benar, tetapi polanya cukup untuk mengarah ke upper motor neuron.",
              "scores": {
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Mengarah ke upper motor neuron, kemungkinan stroke.",
              "feedback": "Tepat. Pola satu sisi tubuh dan awal mendadak mendukung.",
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
          "title": "Menyampaikan hasil",
          "narration": "Tn. Harto diam dan menunduk.",
          "patient": "“Saya bisa sembuh, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menanggapi kekhawatirannya, menjelaskan dugaan stroke, pentingnya obat darah tinggi dan berhenti merokok, lalu rencana rujukan.",
              "feedback": "Tepat. Pasien tahu kondisinya dan langkah berikutnya.",
              "scores": {
                "komunikasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Nanti dijelaskan dokter saraf saja.”",
              "feedback": "Edukasi sederhana tetap tugas Anda.",
              "scores": {
                "komunikasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Menjelaskan dugaan stroke dan memberi surat rujukan.",
              "feedback": "Baik, tetapi perasaan pasien dan faktor risikonya belum ditanggapi.",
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
      "id": "osce-fase-1-motorik-refleks",
      "title": "OSCE FASE 1 Pemeriksaan Kekuatan Otot dan Refleks Fisiologis",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi keluhan utama dan riwayat penyakit sekarang (onset, lokasi, progresi, gejala penyerta, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i3",
          "name": "Eksplorasi riwayat penyakit dahulu (faktor risiko, riwayat penyakit dahulu, riwayat penyakit keluarga, dan riwayat pribadi/gaya hidup yang relevan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i4",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Melakukan minimal 4 dari pemeriksaan kekuatan otot ekstremitas atas berikut(*)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "points": [
            "Pemeriksaan Otot deltoids",
            "Pemeriksaan Otot Biceps",
            "Pemeriksaan Otot Triceps",
            "Pemeriksaan pergelangan tangan",
            "Pemeriksaan jari-jari"
          ]
        },
        {
          "id": "i6",
          "name": "Melakukan minimal 6 pemeriksaan otot berikut (masing-masing regio harus diperiksa 2 pemeriksaan) pemeriksaan kekuatan otot ekstremitas bawah(*) Pasien diminta untuk berbaring",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "points": [
            "Pemeriksaan Fleksi Panggul",
            "Pemeriksaan Adduksi Panggul",
            "Pemeriksaan Abduksi Panggul",
            "Pemeriksaan Ekstensi Panggul",
            "Pemeriksaan Ekstensi Lutut",
            "Pemeriksaan Fleksi Lutut",
            "Pemeriksaan Dorsofleksi Kaki",
            "Pemeriksaan Plantarfleksi Kaki"
          ]
        },
        {
          "id": "i7",
          "name": "Melakukan minimal 2 pemeriksaan refleks fisiologis ekstremitas atas berikut ini(*)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "points": [
            "Refleks Biceps",
            "Refleks Triceps",
            "Refleks Brachioradialis"
          ]
        },
        {
          "id": "i8",
          "name": "Melakukan pemeriksaan refleks fisiologis ekstremitas bawah berikut ini:",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "points": [
            "Refleks Patella",
            "Refleks Achilles"
          ]
        },
        {
          "id": "i9",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Menyampaikan edukasi sederhana kepada pasien (meliputi: hasil pemeriksaan, hubungan penyakit saat ini dengan faktor risiko, dan kemungkinan untuk dirujuk)",
          "competency": "EDUKASI"
        },
        {
          "id": "i11",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak",
            "membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 5 (Kekuatan otot dan Refleks fisiologis) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Kekuatan Otot dan Refleks Fisiologis (2024)",
      "url": "https://drive.google.com/file/d/1pX54EXtnbFciab2SlISBA4FESGKLyUqR/view"
    }
  ]
};

export default content;

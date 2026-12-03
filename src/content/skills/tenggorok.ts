// Konten skill tenggorok. Pretest, materi, dan simulasi dari content-src/konten/tenggorok.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Posisi duduk yang diminta checklist saat pemeriksaan tenggorok adalah …",
      "options": [
        "Pasien berbaring telentang dengan kepala ekstensi, pemeriksa berdiri di belakang kepala pasien",
        "Pasien dan pemeriksa duduk berhadapan dengan posisi oblique, lutut pasien dan pemeriksa bersentuhan",
        "Pasien duduk, pemeriksa berdiri di samping kanan pasien",
        "Pasien dan pemeriksa duduk berhadapan lurus dengan lutut saling berselang-seling di antara lutut lawan"
      ],
      "answer": 1,
      "explanation": "Checklist item 8 meminta pasien dan pemeriksa duduk berhadapan dengan posisi oblique (agak menyerong) sehingga lutut keduanya bersentuhan. Posisi ini membuat jarak dekat dan stabil, dan cahaya lampu kepala mudah diarahkan ke rongga mulut."
    },
    {
      "id": "q2",
      "question": "Cara memakai lampu kepala (headlamp) yang benar untuk pemeriksaan tenggorok adalah …",
      "options": [
        "Lampu dipasang di dahi lalu diarahkan ke langit-langit ruangan agar cahaya memantul merata",
        "Lampu dipegang dengan tangan nondominan dan disorotkan dari samping wajah pasien",
        "Lampu dinyalakan setelah spatula masuk ke mulut supaya pasien tidak silau",
        "Ikat kepala dipasang pas dan nyaman, lalu sorot cahaya diatur agar jatuh fokus tepat di daerah yang diperiksa sejajar dengan arah pandang pemeriksa"
      ],
      "answer": 3,
      "explanation": "Lampu kepala dipakai supaya kedua tangan bebas memegang spatula dan cahaya selalu searah dengan pandangan pemeriksa. Lampu diatur dan difokuskan sebelum memasukkan spatula, bukan sesudahnya."
    },
    {
      "id": "q3",
      "question": "Untuk melihat tonsil dan dinding faring posterior, bagian lidah yang ditekan dengan spatula adalah …",
      "options": [
        "Dua pertiga anterior lidah, ditekan ke bawah dengan lidah tetap di dalam mulut",
        "Sepertiga posterior (pangkal) lidah agar faring terlihat lebih luas",
        "Ujung lidah saja sambil pasien menjulurkan lidah sejauh mungkin",
        "Bagian bawah (ventral) lidah dengan mengangkat lidah ke atas"
      ],
      "answer": 0,
      "explanation": "Menekan dua pertiga anterior lidah cukup untuk membuka pandangan ke orofaring. Menekan pangkal lidah memicu refleks muntah sebelum waktunya dan membuat pasien tidak nyaman."
    },
    {
      "id": "q4",
      "question": "Saat pasien diminta mengucapkan “aaaa”, temuan normal pada palatum mole adalah …",
      "options": [
        "Palatum mole tidak bergerak, uvula tetap menggantung",
        "Hanya sisi kanan palatum mole yang terangkat",
        "Palatum mole terangkat simetris kiri–kanan dan uvula tetap di garis tengah",
        "Uvula tertarik ke salah satu sisi"
      ],
      "answer": 2,
      "explanation": "Pada keadaan normal palatum mole terangkat simetris dan uvula tetap di tengah. Gerakan yang tidak simetris atau uvula yang tertarik ke satu sisi adalah temuan abnormal yang perlu dilaporkan."
    },
    {
      "id": "q5",
      "question": "Refleks muntah (gag reflex) yang dinilai dengan menyentuh dinding faring posterior melibatkan saraf kranial …",
      "options": [
        "N. V (aferen) dan N. VII (eferen)",
        "N. IX (aferen) dan N. X (eferen)",
        "N. XII (aferen dan eferen)",
        "N. VIII (aferen) dan N. XI (eferen)"
      ],
      "answer": 1,
      "explanation": "Rangsang sentuh di dinding faring dibawa oleh N. glossopharyngeus (IX), dan kontraksi otot faring dijalankan oleh N. vagus (X)."
    },
    {
      "id": "q6",
      "question": "Setelah pemeriksaan selesai, spatula lidah stainless steel (non-disposable) yang sudah dipakai sebaiknya …",
      "options": [
        "Diletakkan di nierbeken (bengkok) untuk diproses ulang",
        "Dibuang ke tempat sampah infeksius",
        "Dilap dengan tisu lalu dikembalikan ke wadah alat bersih",
        "Diletakkan di meja di samping pasien sampai ujian selesai"
      ],
      "answer": 0,
      "explanation": "Checklist item 17: spatula disposable dibuang ke tempat sampah infeksius, sedangkan spatula stainless steel diletakkan di nierbeken (bengkok). Alat bekas tidak boleh bercampur dengan alat bersih."
    },
    {
      "id": "q7",
      "question": "Tonsil kanan dan kiri tampak sangat besar hingga hampir bertemu di garis tengah orofaring. Menurut penilaian ukuran tonsil T0–T4, ukuran ini adalah …",
      "options": [
        "T0",
        "T1",
        "T2",
        "T4"
      ],
      "answer": 3,
      "explanation": "T4 adalah ukuran terbesar, yaitu tonsil mencapai atau melewati garis tengah (bisa saling bersentuhan). T0 berarti tonsil sudah tidak ada (pascatonsilektomi), sedangkan T1 adalah tonsil kecil yang masih di dalam atau baru sedikit melewati batas fossa tonsilaris."
    },
    {
      "id": "q8",
      "question": "Pada pasien nyeri menelan, tonsil tampak membesar, merah (hiperemis), kripta melebar, dan berisi detritus putih kekuningan. Sikap yang paling tepat dari pemeriksa adalah …",
      "options": [
        "Menyatakan tenggorokan normal karena pasien masih bisa berbicara",
        "Memastikan diagnosis abses dan meminta pasien segera dioperasi",
        "Mendeskripsikan temuan, menyampaikan bahwa temuan sesuai dengan peradangan amandel, dan menyarankan evaluasi lanjutan oleh dokter",
        "Langsung menuliskan resep antibiotik tanpa menjelaskan hasil pemeriksaan"
      ],
      "answer": 2,
      "explanation": "Tugas di stase ini adalah mengenali dan mendeskripsikan temuan, lalu menjelaskannya dalam bahasa awam. Keputusan diagnosis pasti dan terapi dilakukan dokter setelah evaluasi lengkap."
    },
    {
      "id": "q9",
      "question": "Sebelum menekan dinding faring posterior untuk menilai refleks muntah, hal yang sebaiknya dilakukan adalah …",
      "options": [
        "Tidak memberi tahu pasien agar refleksnya muncul alami",
        "Memberi tahu pasien bahwa ia akan merasa ingin muntah sebentar, lalu melakukannya dengan sentuhan singkat dan lembut",
        "Menekan dinding faring kuat-kuat beberapa kali agar refleks pasti terlihat",
        "Meminta pasien menahan napas selama 30 detik"
      ],
      "answer": 1,
      "explanation": "Pasien perlu tahu apa yang akan dirasakan agar tidak kaget. Sentuhan cukup singkat dan lembut; menekan berulang atau keras hanya menambah rasa tidak nyaman dan bisa melukai mukosa."
    },
    {
      "id": "q10",
      "question": "Saat memeriksa mukosa bukal, muara duktus parotis (duktus Stensen) normalnya tampak sebagai papila kecil yang berhadapan dengan …",
      "options": [
        "Gigi molar kedua atas",
        "Gigi insisivus tengah bawah",
        "Frenulum lidah",
        "Uvula"
      ],
      "answer": 0,
      "explanation": "Duktus parotis bermuara di mukosa bukal setinggi gigi molar kedua atas. Papila ini normal dan tidak boleh dikira sebagai lesi."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "anamnesis",
        "title": "Anamnesis singkat dan menjelaskan tujuan pemeriksaan",
        "body": "Station ini dimulai dengan anamnesis singkat (checklist item 1–5). Sapa pasien, tanyakan identitas, lalu gunakan pertanyaan terbuka seperti “Apa yang Bapak/Ibu rasakan di tenggorokan?” sebelum menggali lebih rinci.\n\nGali keluhan utama: nyeri tenggorok, nyeri menelan, sulit menelan, demam, batuk, pilek, suara serak, mendengkur, lama keluhan, dan apakah sering kambuh. Lalu gali faktor risiko sesuai checklist: riwayat diet/gaya hidup (kebiasaan makan-minum, merokok, kebersihan gigi dan mulut) serta riwayat penyakit serupa pada keluarga atau lingkungan.\n\nTutup anamnesis dengan resume yang sistematis, kemudian jelaskan tujuan pemeriksaan tenggorok dan minta izin. Beri tahu pasien sejak awal bahwa lidah akan ditekan dengan spatula dan mungkin ada rasa ingin muntah sebentar.",
        "keyPoints": [
          "Pertanyaan terbuka dulu, baru pertanyaan tertutup untuk melengkapi.",
          "Faktor risiko yang diminta checklist: riwayat diet/gaya hidup dan riwayat penyakit serupa di keluarga/lingkungan.",
          "Resume anamnesis dibacakan kembali dan dikonfirmasi ke pasien.",
          "Izin (consent) diminta setelah tujuan dan cara pemeriksaan dijelaskan."
        ],
        "steps": [
          "Memberi salam, memperkenalkan diri, dan menanyakan identitas pasien",
          "Menanyakan keluhan dengan pertanyaan terbuka",
          "Menggali keluhan: nyeri/sulit menelan, demam, batuk-pilek, suara serak, mendengkur, lama dan kekambuhan",
          "Menggali faktor risiko: riwayat diet/gaya hidup dan penyakit serupa di keluarga/lingkungan",
          "Membuat resume anamnesis secara sistematis dan mengonfirmasinya kepada pasien",
          "Menjelaskan tujuan dan cara pemeriksaan tenggorok, lalu meminta izin"
        ],
        "redFlag": false
      },
      {
        "id": "persiapan",
        "title": "Persiapan alat, lampu kepala, cuci tangan, dan posisi duduk",
        "body": "Siapkan alat sebelum mulai: lampu kepala, spatula lidah, sarung tangan bersih, nierbeken (bengkok), dan tempat sampah infeksius. Lampu kepala dipakai agar kedua tangan bebas dan cahaya selalu searah dengan pandangan pemeriksa.\n\nPasang ikat kepala lampu dengan pas dan nyaman, nyalakan, lalu atur arah dan fokus cahaya agar jatuh sebagai titik terang tepat di daerah yang akan diperiksa (misalnya diarahkan ke mulut pasien). Lakukan pengaturan ini sebelum spatula masuk ke mulut.\n\nCuci tangan sebelum pemeriksaan (dan nanti setelahnya). Kenakan sarung tangan bersih karena tangan akan menyentuh mukosa mulut. Atur posisi sesuai checklist: pasien dan pemeriksa duduk berhadapan dengan posisi oblique (agak menyerong) sehingga lutut pasien dan pemeriksa bersentuhan, dengan kepala pasien setinggi kepala pemeriksa.",
        "keyPoints": [
          "Checklist menilai “mengenakan headlamp dengan benar”: terpasang stabil, cahaya terfokus di area periksa, searah dengan pandangan.",
          "Cuci tangan dinilai dua kali: sebelum dan setelah pemeriksaan.",
          "Posisi: duduk berhadapan, oblique, lutut pasien dan pemeriksa bersentuhan.",
          "Jangan menyorotkan lampu langsung ke mata pasien saat mengatur fokus."
        ],
        "steps": [
          "Menyiapkan lampu kepala, spatula lidah, sarung tangan, nierbeken, dan tempat sampah infeksius",
          "Memasang lampu kepala dengan benar dan memfokuskan cahaya ke area yang akan diperiksa",
          "Mencuci tangan sebelum pemeriksaan dan memakai sarung tangan bersih",
          "Mengatur posisi duduk berhadapan secara oblique dengan lutut pasien dan pemeriksa bersentuhan"
        ],
        "redFlag": false
      },
      {
        "id": "bibir-bukal",
        "title": "Bibir, membuka mulut, dan mukosa bukal",
        "body": "Mulailah dari luar: periksa bibir dan sekitarnya sebelum pasien membuka mulut. Nilai warna (merah muda, pucat, atau kebiruan/sianosis), kelembapan (bibir kering pecah-pecah), simetri, serta lesi seperti luka di sudut mulut (cheilitis angularis), vesikel, atau sariawan.\n\nMinta pasien membuka mulut dengan lebar dan bernapas tenang lewat mulut. Gunakan spatula lidah untuk menyibakkan pipi ke lateral, lalu periksa mukosa bukal kanan dan kiri secara bergantian. Mukosa normal berwarna merah muda, lembap, dan licin. Muara duktus parotis tampak sebagai papila kecil di hadapan gigi molar kedua atas; ini struktur normal.\n\nDeskripsikan setiap bagian dengan kalimat singkat, misalnya “mukosa bukal kanan dan kiri merah muda, lembap, tidak tampak ulkus atau bercak putih”.",
        "keyPoints": [
          "Normal: bibir merah muda, lembap, simetris, tanpa lesi.",
          "Contoh abnormal dasar: bibir pucat, sianosis, kering pecah-pecah, cheilitis angularis, sariawan (ulkus).",
          "Mukosa bukal normal merah muda dan licin; bandingkan kanan dan kiri.",
          "Papila muara duktus parotis setinggi molar kedua atas adalah normal."
        ],
        "steps": [
          "Memeriksa bibir dan sekitarnya serta mendeskripsikannya",
          "Meminta pasien membuka mulut lebar dan bernapas lewat mulut",
          "Menyibakkan pipi kanan dengan spatula, memeriksa dan mendeskripsikan mukosa bukal dekstra",
          "Menyibakkan pipi kiri dengan spatula, memeriksa dan mendeskripsikan mukosa bukal sinistra"
        ],
        "redFlag": false
      },
      {
        "id": "gigi-lidah-palatum",
        "title": "Gigi geligi, gusi, lidah, palatum durum, dan palatum mole",
        "body": "Periksa gigi geligi: kelengkapan, karies (lubang/warna gelap), gigi goyah, dan kebersihan (plak atau karang gigi). Periksa gusi: warna merah muda dan menempel rapat pada gigi; perhatikan bila gusi bengkak, merah, atau mudah berdarah.\n\nPeriksa lidah: warna, kelembapan, permukaan (papila), dan lesi; lidah normal merah muda, lembap, dengan papila di permukaan dorsal. Lanjutkan ke palatum durum (langit-langit keras) yang normalnya utuh tanpa celah, lalu palatum mole (langit-langit lunak) dan uvula yang normalnya simetris dengan uvula di garis tengah.\n\nKetiga kelompok struktur ini adalah item checklist yang terpisah (item 12 dan 13), jadi sebutkan deskripsinya satu per satu.",
        "keyPoints": [
          "Normal: gigi tanpa karies yang jelas, gusi merah muda tidak bengkak, lidah merah muda lembap, palatum utuh, uvula di tengah.",
          "Contoh abnormal dasar: karies, gusi bengkak/berdarah, lidah kering atau berselaput tebal, celah palatum.",
          "Deskripsikan setiap struktur dengan bahasa deskriptif (warna, permukaan, lesi), bukan langsung diagnosis."
        ],
        "steps": [
          "Memeriksa gigi geligi dan gusi serta mendeskripsikannya",
          "Memeriksa lidah serta mendeskripsikannya",
          "Memeriksa palatum durum serta mendeskripsikannya",
          "Memeriksa palatum mole dan uvula serta mendeskripsikannya"
        ],
        "redFlag": false
      },
      {
        "id": "tonsil-faring",
        "title": "Tonsil dan dinding faring posterior",
        "body": "Minta pasien membuka mulut dan membiarkan lidah tetap di dalam mulut (tidak dijulurkan), bernapas tenang lewat mulut. Letakkan spatula pada dua pertiga anterior lidah lalu tekan ke bawah dengan lembut. Jangan menekan pangkal lidah karena memicu refleks muntah sebelum waktunya.\n\nNilai tonsil kanan dan kiri: ukuran, warna, permukaan, kripta, dan ada tidaknya detritus atau selaput. Tonsil normal berwarna merah muda seperti mukosa sekitarnya, permukaan rata, kripta tidak melebar, dan tidak ada detritus. Kemudian nilai dinding faring posterior: normalnya merah muda, licin, dan lembap.\n\nUkuran tonsil umumnya dinyatakan dengan skala T0–T4, yaitu seberapa jauh tonsil mengisi ruang orofaring antara kedua pilar anterior ke arah garis tengah. T0 berarti tonsil sudah tidak ada (pascatonsilektomi), T1 tonsil kecil yang masih di dalam atau baru sedikit melewati batas fossa tonsilaris, dan T4 tonsil sangat besar yang mencapai atau melewati garis tengah. T2 dan T3 berada di antaranya; batas persisnya mengikuti skala yang diajarkan instruktur, jadi pastikan definisi yang dipakai saat ujian.",
        "keyPoints": [
          "Normal: tonsil sekitar T1, merah muda, permukaan rata, kripta tidak melebar, tanpa detritus; dinding faring posterior merah muda dan licin.",
          "Contoh abnormal dasar: tonsil membesar, hiperemis, kripta melebar, detritus putih kekuningan; dinding faring hiperemis atau bergranula.",
          "T0 = tonsil sudah diangkat; T4 = mencapai/melewati garis tengah.",
          "Bandingkan tonsil kanan dan kiri; asimetri ukuran yang jelas perlu dilaporkan."
        ],
        "steps": [
          "Meminta pasien membuka mulut dengan lidah tetap di dalam mulut",
          "Menekan dua pertiga anterior lidah dengan spatula secara lembut",
          "Menilai dan mendeskripsikan tonsil kanan dan kiri (ukuran T, warna, permukaan, kripta, detritus)",
          "Menilai dan mendeskripsikan dinding faring posterior"
        ],
        "redFlag": false
      },
      {
        "id": "palatum-refleks",
        "title": "Gerakan palatum mole, refleks muntah, dan membuang spatula",
        "body": "Minta pasien mengucapkan “aaaa” sambil Anda mengamati palatum mole. Normalnya palatum mole terangkat simetris kiri–kanan dan uvula tetap di garis tengah. Gerakan yang tertinggal di satu sisi atau uvula yang tertarik ke satu sisi adalah temuan abnormal.\n\nSetelah memberi tahu pasien, sentuh dinding faring posterior dengan spatula secara singkat dan lembut untuk menilai refleks muntah. Refleks ini melibatkan N. IX (aferen) dan N. X (eferen); laporkan apakah refleks ada, dan bila perlu bandingkan kanan–kiri.\n\nAngkat spatula. Spatula disposable dibuang ke tempat sampah infeksius; spatula stainless steel/non-disposable diletakkan di nierbeken (bengkok). Lepas sarung tangan dan cuci tangan setelah pemeriksaan.",
        "keyPoints": [
          "Normal: palatum mole terangkat simetris, uvula di tengah, refleks muntah ada.",
          "Beri tahu pasien sebelum menyentuh dinding faring; sentuhan singkat cukup.",
          "Pembuangan spatula dinilai tersendiri (item 17).",
          "Cuci tangan setelah pemeriksaan melengkapi item 7."
        ],
        "steps": [
          "Meminta pasien mengucapkan “aaaa” dan mendeskripsikan pergerakan palatum mole",
          "Memberi tahu pasien, lalu menyentuh dinding faring posterior dengan spatula untuk menilai refleks muntah",
          "Mengangkat spatula dan membuangnya ke tempat sampah infeksius (disposable) atau meletakkannya di nierbeken (stainless steel)",
          "Melepas sarung tangan dan mencuci tangan setelah pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyimpulkan hasil, edukasi, dan sikap profesional",
        "body": "Simpulkan hasil pemeriksaan secara runtut dari bibir sampai refleks muntah, lalu sampaikan kepada pasien dengan bahasa awam. Contoh hasil normal: “Bibir, rongga mulut, gigi, lidah, langit-langit, amandel, dan dinding tenggorokan Bapak dalam batas normal.”\n\nBila ada temuan abnormal, jelaskan apa yang terlihat tanpa melebih-lebihkan, misalnya “amandel Ibu membesar dan merah, ada bintik putih kekuningan di permukaannya; ini sesuai dengan tanda peradangan amandel dan perlu diperiksa lebih lanjut oleh dokter”. Diagnosis pasti dan pengobatan tidak diputuskan di station ini.\n\nEdukasi sederhana: minum air cukup, menjaga kebersihan gigi dan mulut (menyikat gigi teratur), tidak merokok, dan istirahat cukup. Sampaikan kapan harus segera ke fasilitas kesehatan: sulit bernapas, tidak bisa menelan air liur atau minum, mulut sulit dibuka, atau demam tinggi. Akhiri dengan memberi kesempatan bertanya dan berterima kasih.",
        "keyPoints": [
          "Sampaikan hasil dalam bahasa awam, berurutan, dan jujur.",
          "Temuan abnormal: sebut “sesuai dengan …” dan “perlu pemeriksaan lanjutan”, bukan diagnosis pasti.",
          "Edukasi: hidrasi, kebersihan mulut, tidak merokok, istirahat, dan tanda bahaya untuk kembali.",
          "Profesionalisme: hati-hati, memperhatikan kenyamanan, menghormati pasien, tahu batas kewenangan dan merujuk."
        ],
        "steps": [
          "Menyimpulkan hasil pemeriksaan fisik dan menyampaikannya kepada pasien dengan bahasa awam",
          "Memberikan edukasi sederhana dan tanda bahaya yang perlu diwaspadai",
          "Menyarankan pemeriksaan lanjutan atau rujukan bila ada temuan abnormal",
          "Memberi kesempatan bertanya dan menutup pertemuan dengan sopan"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Banyak nilai hilang bukan karena tidak tahu, tetapi karena langkah kecil terlewat atau teknik spatula yang kasar. Periksa daftar berikut sebelum ujian.\n\nIngat bahwa hampir setiap item pemeriksaan fisik di checklist berbunyi “… serta deskripsikan”. Melihat tanpa menyebutkan deskripsi membuat item tidak dinilai lengkap.",
        "keyPoints": [
          "Lampu kepala tidak dipakai atau cahaya tidak difokuskan ke area periksa.",
          "Lupa cuci tangan sebelum atau setelah pemeriksaan.",
          "Posisi duduk tidak berhadapan/oblique, sehingga pemeriksa membungkuk dan cahaya tidak tepat.",
          "Langsung menekan lidah tanpa memeriksa bibir, mukosa bukal, gigi, dan gusi lebih dulu.",
          "Menekan pangkal lidah atau meminta pasien menjulurkan lidah saat menilai tonsil, sehingga pasien tersedak.",
          "Tidak mendeskripsikan temuan secara lisan.",
          "Menyentuh dinding faring tanpa memberi tahu pasien, atau menekan berulang-ulang.",
          "Spatula bekas diletakkan di meja atau dibuang ke tempat yang salah.",
          "Langsung memberi diagnosis pasti atau resep obat, bukan menjelaskan temuan dan menyarankan evaluasi lanjutan."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Lampu kepala (headlamp)",
      "Spatula lidah (disposable atau stainless steel)",
      "Sarung tangan bersih",
      "Nierbeken (bengkok)",
      "Tempat sampah infeksius",
      "Dua kursi untuk pasien dan pemeriksa",
      "Sabun/antiseptik untuk cuci tangan"
    ]
  },
  "simulasi": [
    {
      "id": "normal",
      "title": "Tenggorokan normal setelah batuk pilek",
      "intro": "Seorang mahasiswa laki-laki 20 tahun datang karena seminggu lalu batuk pilek dan nyeri tenggorok ringan. Keluhan sudah hampir hilang, tetapi ia ingin memastikan tenggorokannya baik-baik saja. Lakukan anamnesis singkat dan pemeriksaan tenggorok sesuai checklist.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan menggali keluhan",
          "narration": "Pasien duduk di kursi pemeriksaan dan tampak tenang.",
          "patient": "“Selamat pagi, Dok. Saya mau periksa tenggorokan.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, menanyakan identitas, lalu bertanya “Apa yang Mas rasakan di tenggorokan?” dan menggali lama keluhan, demam, nyeri menelan, serta kebiasaan merokok dan makan-minum, juga apakah ada keluarga atau teman yang sakit serupa.",
              "feedback": "Tepat. Identitas, pertanyaan terbuka, eksplorasi keluhan, dan faktor risiko (diet/gaya hidup dan penyakit serupa di lingkungan) tercakup sesuai item 1–3.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung bertanya “Nyeri menelan, ya? Sudah minum obat?” lalu meminta pasien membuka mulut.",
              "feedback": "Kurang tepat. Pertanyaan tertutup sejak awal dan tanpa salam/identitas membuat informasi tidak lengkap. Faktor risiko juga belum digali.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memberi salam dan menanyakan identitas, lalu hanya menanyakan keluhan tanpa menggali faktor risiko.",
              "feedback": "Belum lengkap. Checklist item 3 meminta eksplorasi faktor risiko: riwayat diet/gaya hidup dan riwayat penyakit serupa pada keluarga atau lingkungan.",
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
          "title": "Resume dan menjelaskan tujuan",
          "narration": "Pasien bercerita batuk pilek seminggu lalu, kini tinggal rasa sedikit gatal di tenggorokan, tidak demam, tidak merokok.",
          "patient": "“Iya Dok, sekarang sudah jauh lebih enak.”",
          "choices": [
            {
              "id": "a",
              "text": "Membacakan resume anamnesis dan meminta konfirmasi, lalu menjelaskan bahwa akan diperiksa bibir, mulut, dan tenggorokan dengan lampu kepala serta spatula penekan lidah yang mungkin membuat ingin muntah sebentar, kemudian meminta izin.",
              "feedback": "Tepat. Resume sistematis (item 4) dan penjelasan tujuan (item 5) disampaikan, termasuk rasa tidak nyaman yang mungkin timbul, lalu meminta izin.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Tanpa resume, langsung berkata “Buka mulutnya, ya” sambil mengambil spatula.",
              "feedback": "Kurang tepat. Resume anamnesis dan penjelasan tujuan pemeriksaan terlewat, padahal keduanya item yang dinilai.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Membacakan resume, lalu langsung memulai pemeriksaan tanpa menjelaskan tujuan dan cara pemeriksaan.",
              "feedback": "Belum lengkap. Pasien perlu tahu tujuan dan apa yang akan dirasakan sebelum spatula masuk ke mulut, lalu dimintai izin.",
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
          "title": "Persiapan alat dan posisi",
          "narration": "Di meja tersedia lampu kepala, spatula lidah disposable, sarung tangan, nierbeken, dan tempat sampah infeksius. Dua kursi tersedia.",
          "choices": [
            {
              "id": "a",
              "text": "Memasang lampu kepala dan memfokuskan cahayanya, mencuci tangan dan memakai sarung tangan, lalu duduk berhadapan dengan pasien secara oblique sehingga lutut pasien dan pemeriksa bersentuhan.",
              "feedback": "Tepat. Item 6–8 terpenuhi: alat dan lampu kepala siap, cuci tangan, dan posisi duduk sesuai checklist.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Mencuci tangan lalu memeriksa dengan senter ponsel yang dipegang tangan kiri sambil berdiri di samping pasien.",
              "feedback": "Kurang tepat. Checklist menilai pemakaian lampu kepala dan posisi duduk berhadapan secara oblique; memegang senter membuat satu tangan tidak bebas.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Memasang lampu kepala dan duduk berhadapan, tetapi lupa mencuci tangan sebelum memakai sarung tangan.",
              "feedback": "Belum lengkap. Cuci tangan sebelum pemeriksaan adalah bagian dari item 7, walaupun sarung tangan dipakai.",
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
          "title": "Bibir dan mukosa bukal",
          "narration": "Pasien siap diperiksa. Bibirnya merah muda dan lembap.",
          "choices": [
            {
              "id": "a",
              "text": "Memeriksa bibir dan sekitarnya lalu menyebutkan “bibir merah muda, lembap, simetris, tidak ada lesi”, meminta pasien membuka mulut, kemudian menyibakkan pipi kanan dan kiri bergantian dengan spatula sambil mendeskripsikan mukosa bukal.",
              "feedback": "Tepat. Urutan item 9–11 diikuti dan setiap bagian dideskripsikan; kanan dan kiri diperiksa.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien membuka mulut lalu langsung menekan lidah untuk melihat tonsil.",
              "feedback": "Kurang tepat. Bibir, mukosa bukal, gigi, gusi, lidah, dan palatum harus diperiksa lebih dulu sesuai urutan checklist.",
              "scores": {
                "urutan": 0,
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Memeriksa bibir dan mukosa bukal kanan saja tanpa menyebutkan deskripsinya.",
              "feedback": "Belum lengkap. Mukosa bukal dekstra dan sinistra keduanya dinilai, dan checklist meminta setiap temuan dideskripsikan.",
              "scores": {
                "urutan": 1,
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Gigi, gusi, lidah, dan palatum",
          "narration": "Gigi lengkap tanpa lubang yang tampak, gusi merah muda, lidah merah muda lembap, langit-langit utuh, uvula di tengah.",
          "choices": [
            {
              "id": "a",
              "text": "Mendeskripsikan: “Gigi geligi lengkap, tidak tampak karies; gusi merah muda, tidak bengkak; lidah merah muda, lembap; palatum durum utuh; palatum mole simetris dengan uvula di tengah.”",
              "feedback": "Tepat. Item 12–13 dideskripsikan satu per satu dengan istilah deskriptif.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengatakan “Mulut normal” tanpa merinci bagian yang dilihat.",
              "feedback": "Kurang tepat. Penguji perlu mendengar deskripsi gigi, gusi, lidah, palatum durum, dan palatum mole; kesimpulan umum tanpa rincian dianggap tidak lengkap.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mendeskripsikan gigi dan lidah, tetapi melewatkan gusi dan palatum.",
              "feedback": "Belum lengkap. Gusi, palatum durum, dan palatum mole juga tercantum di checklist.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Tonsil dan dinding faring posterior",
          "narration": "Saatnya menilai tonsil dan dinding faring posterior.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien membuka mulut dengan lidah tetap di dalam, menekan dua pertiga anterior lidah dengan lembut, lalu mendeskripsikan: “Tonsil T1 kanan dan kiri, merah muda, permukaan rata, kripta tidak melebar, tidak ada detritus; dinding faring posterior merah muda dan licin.”",
              "feedback": "Tepat. Teknik spatula benar dan deskripsi tonsil (ukuran, warna, kripta, detritus) serta dinding faring lengkap.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien menjulurkan lidah sejauh mungkin lalu menekan pangkal lidah dengan spatula.",
              "feedback": "Kurang tepat. Lidah yang dijulurkan dan tekanan pada pangkal lidah memicu refleks muntah dan membuat pasien tidak nyaman. Tekan dua pertiga anterior dengan lidah tetap di dalam mulut.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Menekan lidah dengan benar, tetapi hanya menyebut “Amandelnya bagus” tanpa menilai dinding faring posterior.",
              "feedback": "Belum lengkap. Sebutkan ukuran (T), warna, permukaan, kripta, dan detritus tonsil, lalu deskripsikan dinding faring posterior.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Palatum mole, refleks muntah, dan spatula",
          "narration": "Spatula masih di dalam mulut pasien.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien mengucapkan “aaaa” dan menyebutkan palatum mole terangkat simetris dengan uvula di tengah, lalu memberi tahu pasien dan menyentuh dinding faring posterior sebentar (refleks muntah ada), kemudian membuang spatula disposable ke tempat sampah infeksius, melepas sarung tangan, dan mencuci tangan.",
              "feedback": "Tepat. Item 15–17 dilakukan berurutan dan cuci tangan setelah pemeriksaan melengkapi item 7.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Menekan dinding faring posterior beberapa kali tanpa memberi tahu pasien, lalu meletakkan spatula bekas di meja.",
              "feedback": "Kurang tepat. Pasien harus diberi tahu dan sentuhan cukup singkat. Gerakan palatum mole juga belum dinilai, dan spatula disposable harus dibuang ke tempat sampah infeksius.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Menilai refleks muntah dengan benar dan membuang spatula, tetapi lupa meminta pasien mengucapkan “aaaa”.",
              "feedback": "Belum lengkap. Gerakan palatum mole saat pasien mengucapkan “aaaa” adalah item tersendiri (item 15) dan dinilai sebelum refleks muntah.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pemeriksaan selesai dan semua temuan dalam batas normal.",
          "patient": "“Jadi tenggorokan saya bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Bibir, mulut, gigi, lidah, langit-langit, amandel, dan dinding tenggorokan Mas dalam batas normal. Rasa gatal yang tersisa biasanya membaik sendiri. Minum air yang cukup, jaga kebersihan gigi dan mulut, dan istirahat cukup. Kalau muncul demam tinggi, sulit menelan, atau sesak, segera periksa lagi. Ada yang ingin ditanyakan?”",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam, edukasi sederhana dan tanda bahaya diberikan, dan pasien diberi kesempatan bertanya (item 18–19).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Tonsil T1, faring tidak hiperemis, refleks muntah positif.” lalu mempersilakan pasien pulang.",
              "feedback": "Kurang tepat. Istilah medis tanpa penjelasan sulit dipahami pasien, dan edukasi tidak diberikan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Semuanya normal, tapi sebaiknya Mas minum antibiotik supaya tidak kambuh.”",
              "feedback": "Kurang tepat. Temuan normal tidak memerlukan obat, dan keputusan terapi bukan bagian station ini. Edukasi cukup berupa hidrasi, kebersihan mulut, istirahat, dan tanda bahaya.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "tonsil-membesar",
      "title": "Nyeri menelan dengan tonsil membesar",
      "intro": "Seorang perempuan 19 tahun datang dengan nyeri tenggorok dan nyeri menelan sejak 3 hari, disertai demam. Lakukan anamnesis singkat dan pemeriksaan tenggorok, kenali temuan abnormal, dan sampaikan hasilnya.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menggali keluhan dan faktor risiko",
          "narration": "Pasien berbicara dengan suara sedikit tertahan dan sesekali memegang lehernya.",
          "patient": "“Dok, tenggorokan saya sakit sekali kalau menelan, sudah tiga hari.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam dan menanyakan identitas, lalu menggali dengan pertanyaan terbuka: demam, batuk-pilek, bisa makan-minum atau tidak, kesulitan membuka mulut atau bernapas, seberapa sering keluhan serupa kambuh, kebiasaan makan-minum dan kebersihan mulut, serta apakah ada orang serumah yang sakit serupa.",
              "feedback": "Tepat. Keluhan dieksplorasi, termasuk tanda bahaya (sulit bernapas, sulit membuka mulut, tidak bisa minum), dan faktor risiko sesuai checklist digali.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Hanya bertanya “Sudah minum obat apa?” lalu segera menyiapkan spatula.",
              "feedback": "Kurang tepat. Eksplorasi keluhan dan faktor risiko adalah item checklist; menanyakan obat saja tidak cukup.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan keluhan dan demam, tetapi tidak menanyakan faktor risiko maupun riwayat penyakit serupa di sekitar pasien.",
              "feedback": "Belum lengkap. Item 3 meminta riwayat diet/gaya hidup dan penyakit serupa di keluarga/lingkungan.",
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
          "title": "Resume, penjelasan, dan persiapan",
          "narration": "Pasien demam sejak 2 hari, masih bisa minum walau sakit, tidak sesak, mulut bisa dibuka. Keluhan serupa pernah beberapa kali dalam setahun terakhir; adiknya baru sembuh dari radang tenggorokan.",
          "patient": "“Nanti diperiksanya sakit, nggak, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Membacakan resume, menjelaskan bahwa lidah akan ditekan sebentar dan mungkin terasa ingin muntah tetapi pemeriksaan dilakukan pelan-pelan, meminta izin, lalu memasang dan memfokuskan lampu kepala, mencuci tangan, memakai sarung tangan, dan duduk berhadapan secara oblique dengan lutut bersentuhan.",
              "feedback": "Tepat. Pertanyaan pasien dijawab jujur, resume dan penjelasan tujuan diberikan, dan persiapan item 6–8 dilakukan dengan benar.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "“Tidak sakit sama sekali,” lalu langsung memeriksa sambil berdiri dengan senter tangan.",
              "feedback": "Kurang tepat. Jangan menjanjikan tidak ada rasa tidak nyaman. Resume terlewat, dan lampu kepala serta posisi duduk oblique tidak dipakai.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menjelaskan pemeriksaan dan memasang lampu kepala dengan benar, tetapi lupa mencuci tangan dan membacakan resume.",
              "feedback": "Belum lengkap. Resume anamnesis (item 4) dan cuci tangan sebelum pemeriksaan (item 7) tetap dinilai.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Bibir, mukosa bukal, gigi, dan gusi",
          "narration": "Bibir tampak agak kering. Mukosa bukal merah muda tanpa lesi. Gigi lengkap, gusi merah muda.",
          "choices": [
            {
              "id": "a",
              "text": "Mendeskripsikan bibir (merah muda, agak kering, tanpa lesi), meminta pasien membuka mulut, menyibakkan pipi kanan lalu kiri dengan spatula dan mendeskripsikan mukosa bukal, lalu mendeskripsikan gigi geligi dan gusi.",
              "feedback": "Tepat. Walaupun keluhan di tenggorokan, urutan checklist tetap diikuti dari bibir ke dalam, dan bibir kering dicatat sebagai temuan (sejalan dengan demam dan kurang minum).",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Melewati bibir, mukosa bukal, dan gigi karena keluhan pasien hanya di tenggorokan.",
              "feedback": "Kurang tepat. Semua bagian rongga mulut adalah item checklist dan bisa memberi petunjuk tambahan; jangan dilewati.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Memeriksa semuanya tetapi hanya mukosa bukal kanan, dan tidak menyebutkan deskripsi bibir.",
              "feedback": "Belum lengkap. Mukosa bukal kanan dan kiri dibandingkan, dan bibir juga perlu dideskripsikan.",
              "scores": {
                "urutan": 1,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Lidah dan palatum",
          "narration": "Lidah merah muda dengan sedikit selaput putih tipis. Palatum durum utuh. Palatum mole tampak agak merah di sekitar pilar tonsil; uvula di tengah.",
          "choices": [
            {
              "id": "a",
              "text": "Mendeskripsikan: “Lidah merah muda, lembap, sedikit berselaput putih tipis; palatum durum utuh; palatum mole simetris, tampak kemerahan di sekitar pilar tonsil, uvula di tengah.”",
              "feedback": "Tepat. Deskripsi lengkap dan apa adanya, termasuk kemerahan yang terlihat, tanpa langsung menyimpulkan diagnosis.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyebut “Lidah kotor, pasti karena infeksi jamur.”",
              "feedback": "Kurang tepat. Selaput tipis pada lidah tidak cukup untuk menyimpulkan penyebab. Deskripsikan temuan, bukan menebak diagnosis.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Mendeskripsikan lidah saja dan langsung beralih ke tonsil.",
              "feedback": "Belum lengkap. Palatum durum dan palatum mole juga dideskripsikan (item 13).",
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
          "title": "Teknik menilai tonsil pada pasien yang mudah tersedak",
          "narration": "Saat spatula didekatkan, pasien tampak tegang dan sempat hampir tersedak.",
          "patient": "“Maaf Dok, saya gampang mual.”",
          "choices": [
            {
              "id": "a",
              "text": "Menenangkan pasien, memintanya bernapas pelan lewat mulut dengan lidah tetap di dalam, lalu menekan dua pertiga anterior lidah dengan lembut dan singkat sambil mengamati tonsil dan dinding faring posterior.",
              "feedback": "Tepat. Teknik yang benar (bagian anterior lidah, lidah di dalam mulut, napas lewat mulut) mengurangi refleks muntah dan menjaga kenyamanan pasien.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menekan pangkal lidah lebih kuat dan lebih lama agar tonsil terlihat jelas dalam satu kali coba.",
              "feedback": "Kurang tepat. Menekan pangkal lidah justru memicu refleks muntah dan menyakiti pasien. Tekan bagian anterior dengan lembut dan singkat; ulangi bila perlu.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Membatalkan pemeriksaan tonsil karena pasien mudah mual.",
              "feedback": "Kurang tepat. Tonsil adalah bagian utama pemeriksaan pada keluhan ini. Tenangkan pasien dan perbaiki teknik, bukan melewatkan pemeriksaan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Mendeskripsikan temuan tonsil dan faring",
          "narration": "Tonsil kanan dan kiri membesar, melewati pilar anterior hingga lebih dari separuh jarak ke garis tengah tetapi belum mencapainya. Keduanya merah (hiperemis), kripta melebar, berisi detritus putih kekuningan. Dinding faring posterior tampak kemerahan.",
          "choices": [
            {
              "id": "a",
              "text": "“Tonsil kanan dan kiri membesar sekitar T3, hiperemis, kripta melebar, tampak detritus putih kekuningan; dinding faring posterior hiperemis. Temuan ini sesuai dengan peradangan tonsil dan perlu evaluasi lanjutan oleh dokter.”",
              "feedback": "Tepat. Ukuran, warna, kripta, detritus, dan dinding faring dideskripsikan, lalu disimpulkan dengan hati-hati (“sesuai dengan …”, perlu evaluasi lanjutan).",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "“Tonsil T4, pasti abses, harus segera dioperasi.”",
              "feedback": "Kurang tepat. Tonsil belum mencapai garis tengah sehingga bukan T4, dan diagnosis abses atau keputusan operasi tidak bisa diambil dari pemeriksaan ini. Deskripsikan temuan dan sarankan evaluasi lanjutan.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "“Tonsil agak merah, selebihnya normal.”",
              "feedback": "Kurang tepat. Pembesaran tonsil, kripta yang melebar, detritus, dan faring yang hiperemis terlewat. Temuan abnormal harus dideskripsikan lengkap.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Palatum mole, refleks muntah, dan menutup pemeriksaan",
          "narration": "Masih ada dua item pemeriksaan sebelum spatula diangkat. Spatula yang dipakai berbahan stainless steel.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien mengucapkan “aaaa” dan menyebutkan palatum mole terangkat simetris dengan uvula di tengah, memberi tahu pasien lalu menyentuh dinding faring posterior sebentar (refleks muntah ada), meletakkan spatula di nierbeken, melepas sarung tangan, dan mencuci tangan.",
              "feedback": "Tepat. Item 15–17 lengkap, sentuhan singkat menghargai pasien yang mudah mual, dan spatula stainless steel ditaruh di nierbeken.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Melewatkan refleks muntah karena pasien mudah mual tanpa menjelaskan, lalu membuang spatula stainless steel ke tempat sampah infeksius.",
              "feedback": "Kurang tepat. Refleks muntah tetap dinilai dengan sentuhan singkat setelah memberi tahu pasien. Spatula stainless steel tidak dibuang, melainkan ditaruh di nierbeken.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Menilai refleks muntah dan meletakkan spatula di nierbeken, tetapi tidak menilai gerakan palatum mole.",
              "feedback": "Belum lengkap. Minta pasien mengucapkan “aaaa” dan deskripsikan pergerakan palatum mole sebelum menilai refleks muntah.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pasien menunggu penjelasan dengan cemas.",
          "patient": "“Amandel saya kenapa, Dok? Harus dioperasi?”",
          "choices": [
            {
              "id": "a",
              "text": "“Amandel Mbak di kedua sisi membesar dan merah, dan ada bintik putih kekuningan di lubang-lubang kecil permukaannya. Ini sesuai dengan tanda peradangan amandel. Perlu diperiksa lebih lanjut oleh dokter untuk menentukan penyebab dan penanganannya, jadi saya belum bisa memutuskan soal operasi. Sementara itu minum air yang cukup, jaga kebersihan mulut, dan istirahat. Kalau sampai sulit bernapas, tidak bisa menelan air liur atau minum, atau mulut sulit dibuka, segera ke IGD. Ada yang ingin ditanyakan?”",
              "feedback": "Tepat. Temuan dijelaskan dalam bahasa awam tanpa melebih-lebihkan, pertanyaan soal operasi dijawab jujur sesuai batas kewenangan, edukasi dan tanda bahaya diberikan, dan pasien disarankan evaluasi lanjutan (item 18–20).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Tidak apa-apa, cuma radang biasa. Nanti saya beri antibiotik, minum sampai habis.”",
              "feedback": "Kurang tepat. Temuan abnormal tidak boleh dianggap remeh, dan keputusan pemberian antibiotik bukan bagian station ini. Jelaskan temuan, sarankan evaluasi lanjutan, dan berikan edukasi serta tanda bahaya.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tonsilitis kronis eksaserbasi akut, indikasi tonsilektomi.”",
              "feedback": "Kurang tepat. Istilah medis tidak dipahami pasien, dan menyatakan diagnosis pasti serta indikasi operasi melampaui apa yang bisa disimpulkan dari pemeriksaan ini.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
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
      "id": "osce-fase-1-tenggorok",
      "title": "OSCE FASE 1 Pemeriksaan Tenggorokan",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi masalah pasien",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i3",
          "name": "Eksplorasi faktor risiko (riwayat diet/ gaya hidup, riwayat penyakit serupa pada keluarga/ lingkungan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i4",
          "name": "Melakukan resume anamnesis dengan sistematis",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i5",
          "name": "Menjelaskan tujuan dilakukan pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i6",
          "name": "Mempersiapkan alat dan mengenakan headlamp dengan benar",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Posisi duduk sesuai (pasien dan pemeriksa duduk berhadapan dengan posisi oblique dimana lutut pasien dengan pemeriksa bersentuhan)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Periksa bibir dan sekitar serta deskripsikan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Meminta pasien membuka mulut",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Periksa buccal dekstra dan sinistra menggunakan spatula lidah serta deskripsikan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Periksa gigi geligi dan gusi serta deskripsikan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Periksa lidah, palatum durum, dan palatum mole serta deskripsikan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i14",
          "name": "Periksa tonsil dan dinding faring posterior dengan menekan lidah menggunakan spatula lidah serta deskripsikan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i15",
          "name": "Meminta pasien untuk mengucapkan, “aaaa” dan deskripsikan pergerakan palatum mole",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i16",
          "name": "Tekan dinding faring posterior menggunakan spatula lidah, evaluasi adakah refleks muntah pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i17",
          "name": "Angkat spatula lidah, buang pada tempat sampah infeksius bila menggunakan spatula disposable atau taruh pada Nierbeken (bengkok) bila menggunakan spatula berbahan stainless steel/ non-disposable",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i18",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i19",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i20",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 3 (Pemeriksaan Tenggorok) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Pemeriksaan Tenggorok (2024)",
      "url": "https://drive.google.com/file/d/1FdaO0_Vw1rajWkCuc5COZ9Fio4elAHEb/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 3 – IPM 3 – Pemeriksaan Tenggorokan (2021)",
      "url": "https://drive.google.com/file/d/1avBlXpCPiJXPr-vwQhBW3-3JgdA0C7Oj/view"
    },
    {
      "title": "Pemeriksaan THT – Checklist Tenggorokan (2022)",
      "url": "https://drive.google.com/file/d/1tCCINKZWsqWzVvqWcV7N9ZeeHf7cJItf/view"
    }
  ]
};

export default content;

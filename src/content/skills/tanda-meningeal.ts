// Konten skill tanda-meningeal. Pretest, materi, dan simulasi dari content-src/konten/tanda-meningeal.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Posisi pasien dan tangan pemeriksa yang tepat saat memeriksa kaku kuduk adalah …",
      "options": [
        "Pasien duduk di tepi tempat tidur, pemeriksa menekan kepala pasien ke depan dari belakang",
        "Pasien telentang dengan bantal tinggi, pemeriksa memutar kepala pasien sekuat mungkin ke kiri dan kanan",
        "Pasien telentang tanpa bantal, satu tangan pemeriksa di bawah kepala (oksiput) dan tangan lain di dada pasien, lalu kepala difleksikan pasif ke arah dada",
        "Pasien tengkurap, pemeriksa mengangkat kepala pasien ke belakang (ekstensi)"
      ],
      "answer": 2,
      "explanation": "Kaku kuduk diperiksa dengan pasien telentang tanpa bantal dan leher rileks. Tangan di dada mencegah badan ikut terangkat sehingga tahanan pada leher dapat dinilai."
    },
    {
      "id": "q2",
      "question": "Kaku kuduk dinyatakan positif bila …",
      "options": [
        "Saat leher difleksikan pasif terdapat tahanan sehingga dagu tidak dapat menyentuh dada",
        "Pasien dapat menempelkan dagu ke dada tanpa tahanan",
        "Pasien mengeluh pegal ringan di tengkuk setelah pemeriksaan selesai",
        "Kepala tidak dapat ditengokkan ke kiri karena pasien takut digerakkan"
      ],
      "answer": 0,
      "explanation": "Pada kaku kuduk terdapat tahanan saat fleksi pasif sehingga dagu tidak mencapai dada; jaraknya dapat dicatat (mis. dalam lebar jari). Pada orang dewasa normal dagu dapat menyentuh dada tanpa tahanan."
    },
    {
      "id": "q3",
      "question": "Pada pemeriksaan Brudzinski neck sign, hasil positif ditandai dengan …",
      "options": [
        "Nyeri menjalar dari pinggang ke tungkai saat tungkai diangkat lurus",
        "Kedua tungkai fleksi pada sendi panggul dan lutut secara refleks saat leher difleksikan pasif",
        "Tungkai sisi lain ikut fleksi saat satu tungkai difleksikan",
        "Lutut tidak dapat diluruskan ketika panggul difleksikan 90°"
      ],
      "answer": 1,
      "explanation": "Brudzinski neck sign (Brudzinski I) dinilai dari gerakan tungkai saat leher difleksikan: fleksi panggul dan lutut yang tidak disengaja berarti positif. Pilihan lain menggambarkan Lasègue, Brudzinski kontralateral leg sign, dan Kernig."
    },
    {
      "id": "q4",
      "question": "Cara melakukan Brudzinski kontralateral leg sign yang benar adalah …",
      "options": [
        "Memfleksikan leher pasien dan mengamati gerakan lengan",
        "Mengetuk tendon patela dan membandingkan refleks kiri dan kanan",
        "Meminta pasien mengangkat sendiri kedua tungkai lurus bersamaan",
        "Memfleksikan pasif satu tungkai pada sendi panggul (lutut lurus) lalu mengamati apakah tungkai sisi lain ikut fleksi; diulang pada sisi lain"
      ],
      "answer": 3,
      "explanation": "Yang dinilai pada tanda ini adalah tungkai kontralateral: positif bila tungkai sisi lain ikut fleksi pada panggul dan lutut tanpa disengaja. Pemeriksaan dilakukan pada kedua sisi."
    },
    {
      "id": "q5",
      "question": "Pada pemeriksaan Kernig sign, posisi awal tungkai dan kriteria positif yang umum diajarkan adalah …",
      "options": [
        "Tungkai lurus di tempat tidur; positif bila pasien tidak dapat menggerakkan jari kaki",
        "Panggul dan lutut difleksikan 90°, lalu lutut diekstensikan pasif; positif bila ada tahanan atau nyeri sehingga sudut lutut tidak mencapai 135°",
        "Panggul ekstensi penuh dalam posisi tengkurap; positif bila paha depan terasa nyeri",
        "Lutut difleksikan maksimal; positif bila tumit dapat menyentuh bokong"
      ],
      "answer": 1,
      "explanation": "Kernig dimulai dari panggul dan lutut fleksi 90°, kemudian lutut diluruskan pasif. Tahanan atau nyeri sebelum sudut lutut mencapai sekitar 135° dianggap positif; dibandingkan kiri dan kanan."
    },
    {
      "id": "q6",
      "question": "Pasien dibawa setelah jatuh dari motor dan mengeluh nyeri leher. Sikap yang tepat terkait pemeriksaan kaku kuduk adalah …",
      "options": [
        "Tetap memfleksikan leher dengan kuat agar hasil pemeriksaan jelas",
        "Meminta pasien menunduk sendiri sejauh mungkin",
        "Memeriksa kaku kuduk dalam posisi duduk agar lebih aman",
        "Tidak memfleksikan leher karena dicurigai cedera servikal; laporkan dan konsultasikan kepada dokter/penguji"
      ],
      "answer": 3,
      "explanation": "Fleksi leher dapat memperberat cedera tulang belakang leher. Bila ada kecurigaan cedera servikal, pemeriksaan kaku kuduk dan Brudzinski neck sign tidak dilakukan; ini sesuai butir profesionalisme “tidak membahayakan pasien” dan “mengetahui keterbatasan”."
    },
    {
      "id": "q7",
      "question": "Seorang mahasiswa mengangkat tungkai pasien dalam keadaan lurus dan menanyakan nyeri yang menjalar dari pinggang ke tungkai. Pemeriksaan ini adalah …",
      "options": [
        "Tes Lasègue, yang terutama menilai iritasi akar saraf lumbosakral dan tidak termasuk item checklist station ini",
        "Kernig sign, item ke-9 checklist",
        "Brudzinski neck sign",
        "Pemeriksaan kaku kuduk cara lain"
      ],
      "answer": 0,
      "explanation": "Mengangkat tungkai lurus sambil menilai nyeri menjalar adalah tes Lasègue, tanda iritasi radiks saraf. Checklist 2024 hanya menilai kaku kuduk, Brudzinski neck sign, Brudzinski kontralateral leg sign, dan Kernig sign."
    },
    {
      "id": "q8",
      "question": "Sesuai checklist item 3, pertanyaan tentang tanda dan gejala penyerta yang perlu dieksplorasi pada pasien nyeri kepala dan demam adalah …",
      "options": [
        "Riwayat imunisasi masa kecil dan pola makan harian",
        "Hanya lokasi nyeri kepala",
        "Mual, muntah, pandangan dobel/kabur, wajah perot, kelemahan satu sisi tubuh, kejang, atau pusing berputar",
        "Pekerjaan anggota keluarga dan jumlah saudara kandung"
      ],
      "answer": 2,
      "explanation": "Checklist menyebut gejala penyerta ini secara eksplisit. Gejala tersebut membantu menilai apakah ada tanda peningkatan tekanan dalam kepala atau keterlibatan saraf yang membutuhkan evaluasi segera."
    },
    {
      "id": "q9",
      "question": "Pasien demam dan nyeri kepala hebat, tetapi Brudzinski neck sign dan Brudzinski kontralateral leg sign negatif. Pernyataan yang paling tepat adalah …",
      "options": [
        "Radang selaput otak pasti dapat disingkirkan",
        "Tanda meningeal negatif tidak menyingkirkan kelainan selaput otak; seluruh temuan dan keluhan tetap dipertimbangkan dan dilaporkan",
        "Pemeriksaan Kernig tidak perlu lagi dilakukan",
        "Pasien boleh langsung dipulangkan tanpa penjelasan"
      ],
      "answer": 1,
      "explanation": "Sensitivitas tanda meningeal rendah, sehingga hasil negatif tidak menyingkirkan kelainan. Semua item tetap diperiksa dan disimpulkan bersama anamnesis."
    },
    {
      "id": "q10",
      "question": "Pasien demam dengan kaku kuduk dan Kernig sign positif. Cara menyampaikan hasil yang paling sesuai dengan checklist adalah …",
      "options": [
        "“Kaku kuduk positif, Kernig positif, Brudzinski negatif.” lalu pemeriksa diam",
        "“Bapak pasti terkena radang otak, harus langsung disuntik antibiotik.”",
        "“Tidak ada apa-apa, Pak, nanti juga sembuh sendiri.”",
        "“Pak, leher dan tungkai Bapak terasa kaku dan nyeri saat saya gerakkan. Ini bisa menandakan ada iritasi pada selaput pelindung otak, jadi Bapak perlu diperiksa lebih lanjut oleh dokter sesegera mungkin. Ada yang ingin ditanyakan?”"
      ],
      "answer": 3,
      "explanation": "Hasil disampaikan dengan bahasa awam, jujur tentang perlunya pemeriksaan lanjutan segera, tanpa menetapkan diagnosis pasti atau terapi, lalu memberi kesempatan bertanya."
    }
  ],
  "materi": {
    "alat": [
      "Tempat tidur periksa yang datar (bantal dapat dilepas)",
      "Cairan cuci tangan (handrub) atau wastafel dan sabun",
      "Kain/selimut penutup untuk menjaga privasi dan kenyamanan pasien"
    ],
    "topics": [
      {
        "id": "persiapan",
        "title": "Tujuan, persiapan, dan gambaran station",
        "body": "Station ini menilai kemampuan menggali keluhan pasien dengan nyeri kepala/demam lalu memeriksa tanda rangsang meningeal. Tanda meningeal muncul karena selaput otak (meningen) yang teriritasi — misalnya oleh infeksi atau darah — terasa nyeri bila diregangkan, sehingga tubuh menahan gerakan yang meregangkannya. Checklist 2024 menilai empat pemeriksaan berurutan: kaku kuduk, Brudzinski neck sign, Brudzinski kontralateral leg sign, dan Kernig sign.\n\nStation terdiri dari anamnesis terarah (item 1–4), pemeriksaan fisik (item 5–10), edukasi (item 11), dan perilaku profesional (item 12). Setiap item dinilai 0–3. Perhatikan bahwa penyebut nilai yang tercetak pada lembar 2024 adalah 35, padahal 12 item × 3 = 36 (lembar 2021 mencetak 36).\n\nSemua pemeriksaan dilakukan dengan pasien berbaring telentang di tempat tidur datar, sebaiknya tanpa bantal agar leher dapat difleksikan. Jelaskan dan minta izin sebelum menggerakkan leher dan tungkai, karena pemeriksaan ini bisa menimbulkan rasa tidak nyaman.",
        "keyPoints": [
          "Urutan pemeriksaan sesuai checklist: kaku kuduk → Brudzinski neck sign → Brudzinski kontralateral leg sign → Kernig sign.",
          "Cuci tangan sebelum dan setelah pemeriksaan dinilai dalam satu item (item 5).",
          "Sebelum memfleksikan leher, pastikan tidak ada riwayat trauma atau kecurigaan cedera leher."
        ],
        "steps": [
          "Mencuci tangan sebelum pemeriksaan",
          "Menjelaskan tujuan dan cara pemeriksaan, lalu meminta izin pasien",
          "Menanyakan riwayat trauma kepala/leher sebelum memeriksa leher",
          "Meminta pasien berbaring telentang dan melepas bantal",
          "Menjaga privasi dan kenyamanan pasien (selimut, posisi rileks)"
        ],
        "redFlag": false
      },
      {
        "id": "anamnesis",
        "title": "Anamnesis terarah (item 1–4)",
        "body": "Buka dengan salam, perkenalan diri, dan konfirmasi identitas. Gunakan pertanyaan terbuka (“Apa yang bisa saya bantu?”, “Bisa diceritakan keluhannya?”) sebelum pertanyaan tertutup, lalu buat resume singkat di akhir anamnesis agar pasien dapat mengoreksi bila ada yang keliru.\n\nEksplorasi keluhan utama dan riwayat penyakit sekarang: onset (mendadak atau bertahap), durasi, karakteristik keluhan (lokasi, sifat, berat-ringan nyeri kepala, pola demam), gejala penyerta, dan riwayat pengobatan yang sudah dicoba.\n\nChecklist secara khusus meminta eksplorasi gejala penyerta: mual, muntah, pandangan dobel/kabur, wajah perot, kelemahan sesisi tubuh, kejang, atau pusing berputar. Lanjutkan dengan riwayat penyakit dahulu, terutama faktor risiko infeksi dan penyakit yang relevan: infeksi telinga, sinus, atau gigi yang baru dialami, riwayat atau kontak tuberkulosis, kondisi yang menurunkan daya tahan tubuh, serta riwayat trauma kepala.",
        "keyPoints": [
          "Pertanyaan terbuka dulu, lalu tertutup; tutup dengan resume.",
          "Gejala penyerta yang diminta checklist: mual, muntah, pandangan dobel/kabur, perot, kelemahan sesisi, kejang, pusing berputar.",
          "Riwayat penyakit dahulu diarahkan ke faktor risiko infeksi dan penyakit yang relevan."
        ],
        "steps": [
          "Memberi salam, memperkenalkan diri, dan menanyakan identitas pasien",
          "Menggali keluhan utama dengan pertanyaan terbuka",
          "Menanyakan onset, durasi, dan karakteristik keluhan utama",
          "Menanyakan gejala penyerta dan riwayat pengobatan",
          "Menanyakan mual, muntah, pandangan dobel/kabur, perot, kelemahan sesisi, kejang, dan pusing berputar",
          "Menanyakan riwayat penyakit dahulu dan faktor risiko infeksi",
          "Membuat resume anamnesis dan mengonfirmasinya kepada pasien"
        ],
        "redFlag": false
      },
      {
        "id": "kaku-kuduk",
        "title": "Pemeriksaan kaku kuduk (item 6)",
        "body": "Pasien berbaring telentang tanpa bantal dengan leher rileks. Letakkan satu tangan di bawah kepala bagian belakang (oksiput) dan tangan lain di dada pasien agar badan tidak ikut terangkat. Untuk memastikan leher rileks, kepala dapat lebih dulu digerakkan perlahan ke kiri dan kanan. Kemudian fleksikan kepala secara pasif ke arah dada.\n\nNormal (negatif): pada orang dewasa dagu dapat menyentuh dada tanpa tahanan. Positif: terdapat tahanan sehingga dagu tidak dapat mencapai dada; jarak dagu–dada dapat dicatat, misalnya dalam lebar jari. Pada iritasi meningen tahanan terutama muncul saat fleksi, sedangkan rotasi kepala relatif masih bebas; tahanan ke segala arah lebih mengarah ke kelainan leher atau otot.\n\nKontraindikasi: jangan memfleksikan leher bila ada kecurigaan cedera servikal (misalnya setelah jatuh atau kecelakaan dengan nyeri leher). Dalam keadaan itu, laporkan dan konsultasikan.",
        "keyPoints": [
          "Normal: dagu menyentuh dada tanpa tahanan.",
          "Positif: tahanan saat fleksi pasif, dagu tidak mencapai dada.",
          "Jangan fleksi leher bila dicurigai cedera servikal."
        ],
        "steps": [
          "Memastikan pasien telentang tanpa bantal dan leher rileks",
          "Meletakkan satu tangan di bawah oksiput dan tangan lain di dada pasien",
          "Menggerakkan kepala perlahan ke kiri dan kanan untuk memastikan leher rileks",
          "Memfleksikan kepala secara pasif ke arah dada",
          "Menilai ada tidaknya tahanan dan apakah dagu mencapai dada"
        ],
        "redFlag": false
      },
      {
        "id": "brudzinski-leher",
        "title": "Brudzinski neck sign (item 7)",
        "body": "Brudzinski neck sign (sering disebut Brudzinski I) dilakukan dengan posisi yang sama seperti kaku kuduk: pasien telentang, satu tangan pemeriksa di bawah kepala dan tangan lain di dada. Leher difleksikan pasif ke arah dada, sementara pemeriksa mengamati kedua tungkai.\n\nPositif bila kedua tungkai ikut fleksi pada sendi panggul dan lutut secara refleks (tidak disengaja) saat leher difleksikan. Negatif bila tungkai tetap lurus.\n\nKarena posisinya sama, pemeriksaan ini sering dilakukan berurutan langsung setelah kaku kuduk. Pastikan pandangan Anda mencakup tungkai pasien — yang dinilai adalah gerakan tungkai, bukan hanya leher. Kontraindikasi sama dengan kaku kuduk: jangan dilakukan bila dicurigai cedera servikal.",
        "keyPoints": [
          "Manuver: fleksi pasif leher.",
          "Yang diamati: kedua tungkai.",
          "Positif: fleksi panggul dan lutut tidak disengaja."
        ],
        "steps": [
          "Menempatkan tangan di bawah kepala dan di dada pasien",
          "Memfleksikan leher secara pasif ke arah dada",
          "Mengamati kedua tungkai selama leher difleksikan",
          "Menilai ada tidaknya fleksi panggul dan lutut yang tidak disengaja"
        ],
        "redFlag": false
      },
      {
        "id": "brudzinski-tungkai",
        "title": "Brudzinski kontralateral leg sign (item 8)",
        "body": "Brudzinski kontralateral leg sign (sering disebut Brudzinski II) dilakukan dengan pasien telentang dan kedua tungkai lurus. Satu tungkai difleksikan pasif pada sendi panggul dengan lutut tetap lurus, sementara pemeriksa mengamati tungkai sisi lain. Sebagian buku melakukannya dengan memfleksikan panggul dan lutut sekaligus; yang dinilai tetap tungkai sisi lain.\n\nPositif bila tungkai kontralateral (sisi yang tidak digerakkan) ikut fleksi pada sendi panggul dan lutut secara tidak disengaja. Ulangi pada tungkai sisi lain.\n\nManuver mengangkat tungkai lurus mirip dengan tes Lasègue, tetapi yang dinilai berbeda: pada Brudzinski kontralateral leg sign yang diamati adalah gerakan tungkai sisi lain, sedangkan pada Lasègue yang ditanyakan adalah nyeri menjalar di tungkai yang diangkat.",
        "keyPoints": [
          "Manuver: fleksi pasif satu tungkai pada sendi panggul.",
          "Yang diamati: tungkai sisi lain.",
          "Dilakukan pada kedua sisi."
        ],
        "steps": [
          "Memastikan pasien telentang dengan kedua tungkai lurus",
          "Memfleksikan pasif satu tungkai pada sendi panggul",
          "Mengamati apakah tungkai sisi lain ikut fleksi pada panggul dan lutut",
          "Mengulangi pemeriksaan pada tungkai sisi lain"
        ],
        "redFlag": false
      },
      {
        "id": "kernig",
        "title": "Kernig sign (item 9)",
        "body": "Pasien telentang. Fleksikan satu tungkai pada sendi panggul 90° dan lutut 90°, dengan satu tangan menahan lutut dan tangan lain memegang tumit/pergelangan kaki. Kemudian luruskan (ekstensikan) lutut secara pasif perlahan sambil memperhatikan tahanan dan ekspresi nyeri pasien.\n\nNormal: lutut dapat diluruskan sampai sudut lutut mencapai sekitar 135° atau lebih tanpa tahanan berarti. Positif (menurut kriteria yang umum diajarkan): ada tahanan dan/atau nyeri sehingga lutut tidak dapat diekstensikan hingga 135°. Ulangi pada tungkai sisi lain dan bandingkan.\n\nJangan tertukar dengan tes Lasègue (mengangkat tungkai lurus dan menilai nyeri menjalar sebelum sekitar 60–70°). Lasègue terutama merupakan tanda iritasi akar saraf lumbosakral dan tidak termasuk item checklist station ini.",
        "keyPoints": [
          "Posisi awal: panggul 90°, lutut 90°.",
          "Manuver: ekstensi pasif lutut.",
          "Positif: tahanan/nyeri sebelum sudut lutut mencapai 135°; periksa kedua sisi."
        ],
        "steps": [
          "Memfleksikan satu tungkai pada sendi panggul 90° dan lutut 90°",
          "Memegang lutut dan tumit/pergelangan kaki dengan benar",
          "Mengekstensikan lutut secara pasif perlahan",
          "Menilai tahanan dan nyeri serta sudut yang dicapai (patokan 135°)",
          "Mengulangi pemeriksaan pada tungkai sisi lain"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyimpulkan hasil, edukasi, dan profesionalisme (item 10–12)",
        "body": "Setelah keempat pemeriksaan selesai, rapikan pasien, cuci tangan kembali, lalu simpulkan hasil kepada pasien dengan bahasa awam. Contoh hasil normal: “Leher dan kaki Ibu bisa saya gerakkan dengan bebas tanpa tahanan, jadi dari pemeriksaan tadi tidak ditemukan tanda iritasi selaput otak.”\n\nBila ada temuan positif, sampaikan temuannya dengan jujur dan tenang tanpa menetapkan diagnosis pasti: “Leher Bapak terasa kaku saat saya tekuk dan lutut Bapak sulit diluruskan karena nyeri. Ini bisa menandakan ada iritasi pada selaput pelindung otak, sehingga perlu pemeriksaan lanjutan oleh dokter sesegera mungkin.” Keputusan terapi tidak termasuk checklist station ini.\n\nEdukasi sederhana: jelaskan tanda bahaya yang perlu segera dibawa ke fasilitas kesehatan (demam tinggi, nyeri kepala makin hebat, muntah berulang, leher kaku, kejang, kelemahan sesisi, penurunan kesadaran), cukup istirahat dan minum, serta berikan kesempatan bertanya. Profesionalisme: bekerja hati-hati, memperhatikan kenyamanan, menghormati pasien, dan merujuk/konsultasi bila ada keterbatasan.",
        "keyPoints": [
          "Hasil disampaikan dengan bahasa pasien, bukan istilah medis saja.",
          "Temuan positif: “perlu pemeriksaan lanjutan segera”, bukan diagnosis pasti atau terapi.",
          "Tanda meningeal negatif tidak sepenuhnya menyingkirkan kelainan selaput otak; keluhan tetap diperhatikan."
        ],
        "steps": [
          "Merapikan pasien dan mengembalikan posisi yang nyaman",
          "Mencuci tangan setelah pemeriksaan",
          "Menyampaikan hasil pemeriksaan dengan bahasa awam",
          "Menyampaikan perlunya pemeriksaan lanjutan bila ada temuan positif",
          "Memberi edukasi tanda bahaya yang perlu segera diperiksakan",
          "Memberi kesempatan pasien bertanya"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Kesalahan berikut sering membuat skor turun di station tanda meningeal. Banyak di antaranya terkait keselamatan pasien atau tertukarnya eponim.",
        "keyPoints": [
          "Memfleksikan leher tanpa menanyakan riwayat trauma, atau tetap memfleksikan leher saat dicurigai cedera servikal.",
          "Memeriksa dengan bantal masih terpasang, sehingga fleksi leher tidak bisa dinilai.",
          "Tidak menahan dada pasien sehingga badan ikut terangkat saat leher difleksikan.",
          "Pada Brudzinski neck sign hanya melihat leher, tidak mengamati tungkai.",
          "Pada Brudzinski kontralateral leg sign mengamati tungkai yang diangkat, bukan tungkai sisi lain.",
          "Memulai Kernig dari tungkai lurus (itu manuver Lasègue) atau hanya memeriksa satu sisi.",
          "Menggerakkan leher atau tungkai dengan kasar dan cepat sehingga pasien kesakitan.",
          "Melewatkan gejala penyerta yang diminta checklist (mual, muntah, pandangan dobel/kabur, perot, kelemahan sesisi, kejang, pusing berputar) atau lupa membuat resume.",
          "Menyampaikan hasil hanya dengan istilah medis, atau langsung menyebut diagnosis pasti dan terapi.",
          "Lupa mencuci tangan setelah pemeriksaan."
        ],
        "redFlag": true
      }
    ]
  },
  "simulasi": [
    {
      "id": "sim-normal",
      "title": "Nyeri kepala tanpa tanda meningeal",
      "intro": "Seorang perempuan 24 tahun datang dengan keluhan nyeri kepala. Penguji meminta Anda melakukan anamnesis terarah, memeriksa tanda rangsang meningeal, lalu menyampaikan hasil dan edukasi sederhana kepada pasien.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Pasien duduk di kursi, tampak sadar penuh dan tidak gelisah.",
          "patient": "“Selamat pagi, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, mengonfirmasi nama dan usia pasien, lalu bertanya, “Apa yang bisa saya bantu hari ini, Bu?”",
              "feedback": "Tepat. Salam, identitas, dan pertanyaan terbuka sesuai item 1. Pertanyaan terbuka memberi pasien ruang menceritakan keluhannya.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung bertanya, “Ibu demam? Lehernya kaku?”",
              "feedback": "Kurang tepat. Belum ada salam dan konfirmasi identitas, dan pertanyaan tertutup di awal mengarahkan jawaban. Mulailah dengan pertanyaan terbuka.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Meminta pasien langsung berbaring untuk diperiksa lehernya.",
              "feedback": "Kurang tepat. Checklist dimulai dengan komunikasi dan anamnesis; pemeriksaan fisik dilakukan setelahnya.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Keluhan utama dan riwayat penyakit sekarang",
          "narration": "Pasien menceritakan nyeri kepala yang muncul sejak dua hari lalu.",
          "patient": "“Kepala saya pusing seperti diikat, Dok, sudah dua hari ini, apalagi kalau kurang tidur.”",
          "choices": [
            {
              "id": "a",
              "text": "Menggali onset (mendadak atau perlahan), durasi, lokasi dan sifat nyeri, berat ringannya, faktor yang memperberat/memperingan, gejala penyerta, dan obat yang sudah diminum.",
              "feedback": "Tepat. Ini mencakup unsur item 2: onset, durasi, karakteristik, gejala penyerta, dan riwayat pengobatan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Hanya menanyakan apakah nyerinya di depan atau di belakang kepala.",
              "feedback": "Kurang lengkap. Lokasi hanya satu bagian karakteristik; onset, durasi, gejala penyerta, dan riwayat pengobatan juga dinilai.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menyimpulkan nyeri kepala karena kurang tidur dan tidak bertanya lebih lanjut.",
              "feedback": "Kurang tepat. Kesimpulan diambil terlalu cepat sebelum anamnesis lengkap.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Gejala penyerta, riwayat dahulu, dan resume",
          "narration": "Pasien menyangkal demam. Nyeri kepala membaik setelah minum obat pereda nyeri dan istirahat.",
          "patient": "“Selain pusing, saya tidak merasa apa-apa lagi, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan mual, muntah, pandangan dobel/kabur, wajah perot, kelemahan sesisi, kejang, dan pusing berputar; lalu riwayat infeksi telinga/sinus/gigi, kontak tuberkulosis, trauma kepala, dan penyakit lain; kemudian membuat resume singkat.",
              "feedback": "Tepat. Gejala penyerta yang diminta item 3, riwayat penyakit dahulu (item 4), dan resume (item 1) tercakup. Semua dijawab tidak ada.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menerima jawaban pasien dan langsung pindah ke pemeriksaan fisik.",
              "feedback": "Kurang tepat. “Tidak ada apa-apa lagi” belum menggantikan pertanyaan spesifik yang diminta checklist, dan resume belum dibuat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menanyakan riwayat penyakit keluarga dan pekerjaan saja.",
              "feedback": "Kurang tepat sasaran. Item 3 dan 4 meminta gejala penyerta neurologis serta faktor risiko infeksi.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Persiapan pemeriksaan fisik",
          "narration": "Tempat tidur periksa tersedia dengan bantal terpasang.",
          "patient": "“Saya harus berbaring, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Mencuci tangan, menjelaskan bahwa Anda akan menggerakkan leher dan tungkai, meminta izin, memastikan tidak ada riwayat cedera leher, lalu meminta pasien berbaring telentang dan melepas bantal.",
              "feedback": "Tepat. Cuci tangan (item 5), izin, keamanan leher, dan posisi telentang tanpa bantal disiapkan sebelum pemeriksaan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien berbaring dengan bantal tetap terpasang agar nyaman, lalu langsung mulai memeriksa.",
              "feedback": "Kurang tepat. Bantal membuat leher sudah tertekuk sehingga kaku kuduk sulit dinilai; cuci tangan dan izin juga terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Memeriksa pasien dalam posisi duduk agar lebih cepat.",
              "feedback": "Kurang tepat. Keempat pemeriksaan dilakukan dengan pasien telentang.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Kaku kuduk dan Brudzinski neck sign",
          "narration": "Satu tangan Anda di bawah oksiput, tangan lain di dada pasien. Leher bergerak bebas saat ditengokkan.",
          "patient": "“Silakan, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Memfleksikan kepala pasif ke arah dada sambil mengamati kedua tungkai: dagu menyentuh dada tanpa tahanan dan tungkai tetap lurus. Mencatat kaku kuduk negatif dan Brudzinski neck sign negatif.",
              "feedback": "Tepat. Kaku kuduk dinilai dari tahanan leher, Brudzinski neck sign dari gerakan tungkai saat leher difleksikan. Keduanya normal.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Memfleksikan leher dan hanya memperhatikan leher, lalu mencatat Brudzinski neck sign negatif.",
              "feedback": "Kurang tepat. Brudzinski neck sign dinilai dari tungkai; tanpa mengamati tungkai, hasilnya tidak dapat dinilai.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menekuk leher dengan cepat dan kuat tanpa menahan dada.",
              "feedback": "Kurang tepat. Gerakan harus pasif dan perlahan, dengan dada ditahan agar badan tidak ikut terangkat dan pasien tidak kesakitan.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Brudzinski kontralateral leg sign",
          "narration": "Kedua tungkai pasien lurus di tempat tidur.",
          "patient": "“Kakinya mau diangkat, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjawab ya, lalu memfleksikan tungkai kanan pada sendi panggul dengan lutut lurus sambil mengamati tungkai kiri, kemudian mengulang dari sisi kiri. Tungkai sisi lain tetap diam: negatif kanan dan kiri.",
              "feedback": "Tepat. Yang diamati adalah tungkai kontralateral, dan pemeriksaan dilakukan pada kedua sisi.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengangkat tungkai kanan lurus dan menanyakan apakah ada nyeri menjalar dari pinggang ke kaki.",
              "feedback": "Kurang tepat. Itu tes Lasègue, bukan item checklist ini. Pada Brudzinski kontralateral leg sign yang diamati adalah gerakan tungkai sisi lain.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Memeriksa tungkai kanan saja lalu mencatat negatif.",
              "feedback": "Kurang lengkap. Pemeriksaan dilakukan pada kedua sisi.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Kernig sign",
          "narration": "Anda siap memeriksa Kernig sign.",
          "patient": "“Tidak sakit, kan, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan bahwa Anda akan bergerak perlahan, memfleksikan panggul dan lutut kanan 90°, lalu meluruskan lutut pasif; diulang di kiri. Lutut lurus melewati 135° tanpa tahanan atau nyeri: Kernig negatif kanan dan kiri.",
              "feedback": "Tepat. Posisi awal panggul dan lutut 90°, ekstensi lutut pasif, patokan 135°, dan dibandingkan kedua sisi.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Memulai dari tungkai lurus di tempat tidur dan mengangkatnya setinggi mungkin.",
              "feedback": "Kurang tepat. Itu bukan Kernig. Kernig dimulai dari panggul dan lutut fleksi 90°, kemudian lutut diluruskan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Memfleksikan panggul 90° lalu mendorong lutut lurus dengan cepat.",
              "feedback": "Kurang tepat. Ekstensi lutut dilakukan perlahan sambil menilai tahanan dan nyeri; gerakan cepat dapat menyakiti pasien dan membuat hasil sulit dinilai.",
              "scores": {
                "komunikasi": 0,
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Semua pemeriksaan tanda meningeal negatif. Pasien sudah dirapikan.",
          "patient": "“Jadi bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Mencuci tangan, lalu menjelaskan, “Leher dan kaki Ibu bisa saya gerakkan dengan bebas tanpa tahanan, jadi tidak ditemukan tanda iritasi selaput otak.” Menyarankan cukup istirahat dan tidur, menjelaskan tanda bahaya (demam tinggi, nyeri kepala makin hebat, muntah berulang, leher kaku, kejang, kelemahan sesisi) yang perlu segera diperiksakan, dan memberi kesempatan bertanya.",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam (item 10), edukasi sederhana dan tanda bahaya diberikan (item 11), dan cuci tangan setelah pemeriksaan (item 5).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Kaku kuduk negatif, Brudzinski I dan II negatif, Kernig negatif.”",
              "feedback": "Kurang tepat. Istilah medis tanpa penjelasan sulit dipahami pasien, dan edukasi belum diberikan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Ibu tidak punya penyakit apa-apa, tidak usah khawatir sama sekali.”",
              "feedback": "Kurang tepat. Hasil pemeriksaan normal, tetapi tidak menyingkirkan semua penyakit. Sampaikan temuan secara jujur dan berikan edukasi tanda bahaya.",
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
      "id": "sim-abnormal",
      "title": "Demam dan nyeri kepala dengan kaku kuduk",
      "intro": "Seorang laki-laki 22 tahun datang diantar keluarganya dengan demam dan nyeri kepala. Perawat mencatat suhu 38,9 °C. Penguji meminta Anda melakukan anamnesis terarah, memeriksa tanda rangsang meningeal, dan menyampaikan hasil. Fokus Anda: mengenali temuan dan menyampaikannya dengan tepat, bukan menentukan diagnosis atau terapi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Pasien berbaring, tampak lemas dan menyipitkan mata karena silau lampu, tetapi menjawab sapaan dengan baik.",
          "patient": "“Kepala saya sakit sekali, Dok…”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam dan memperkenalkan diri dengan singkat, mengonfirmasi identitas, menunjukkan empati, lalu bertanya, “Bisa diceritakan sejak kapan sakitnya, Mas?”",
              "feedback": "Tepat. Pasien tidak gawat secara jalan napas atau kesadaran, sehingga salam, identitas, dan pertanyaan terbuka tetap dilakukan dengan ringkas dan empatik.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung memfleksikan leher pasien karena curiga ada iritasi selaput otak.",
              "feedback": "Kurang tepat. Anamnesis dan persiapan (termasuk izin dan memastikan tidak ada cedera leher) dilakukan sebelum pemeriksaan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Bertanya kepada keluarga saja tanpa menyapa pasien yang masih bisa menjawab.",
              "feedback": "Kurang tepat. Pasien sadar dan bisa berkomunikasi; sapa dan libatkan pasien, keluarga dapat melengkapi.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Riwayat penyakit sekarang dan gejala penyerta",
          "narration": "Pasien menceritakan demam sejak tiga hari dan nyeri kepala yang makin berat.",
          "patient": "“Demam tiga hari, Dok. Kepala makin sakit, tadi pagi muntah dua kali, silau kalau lihat lampu.”",
          "choices": [
            {
              "id": "a",
              "text": "Menggali onset, durasi, dan karakter nyeri kepala serta demam, obat yang sudah diminum, lalu menanyakan pandangan dobel/kabur, wajah perot, kelemahan sesisi, kejang, dan pusing berputar.",
              "feedback": "Tepat. Item 2 dan 3 tercakup. Pasien menyangkal pandangan dobel, perot, kelemahan sesisi, kejang, dan pusing berputar; sudah minum obat penurun panas tanpa banyak perbaikan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Hanya mencatat “demam dan muntah” lalu pindah ke pemeriksaan.",
              "feedback": "Kurang lengkap. Onset, karakter, riwayat pengobatan, dan gejala penyerta neurologis yang diminta checklist belum digali.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan riwayat nyeri kepala di keluarga saja.",
              "feedback": "Kurang tepat sasaran. Item 2–3 meminta eksplorasi keluhan sekarang dan gejala penyerta.",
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
          "title": "Riwayat penyakit dahulu dan resume",
          "narration": "Keluarga menambahkan bahwa seminggu lalu telinga kanan pasien sempat sakit dan keluar cairan.",
          "patient": "“Iya, Dok, kemarin telinga saya sempat sakit.”",
          "choices": [
            {
              "id": "a",
              "text": "Menggali riwayat infeksi telinga/sinus/gigi, kontak atau riwayat tuberkulosis, kondisi yang menurunkan daya tahan tubuh, dan trauma kepala atau leher; lalu membuat resume dan meminta pasien mengoreksinya.",
              "feedback": "Tepat. Item 4 meminta faktor risiko infeksi dan penyakit yang relevan. Infeksi telinga yang baru dialami adalah informasi penting untuk dilaporkan. Trauma disangkal.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengabaikan cerita telinga karena dianggap tidak berhubungan dengan nyeri kepala.",
              "feedback": "Kurang tepat. Infeksi di sekitar kepala, seperti telinga, termasuk faktor risiko yang relevan dan perlu digali.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Melewatkan resume karena pasien tampak lemas.",
              "feedback": "Kurang lengkap. Resume singkat tetap dibuat (item 1) dan membantu memastikan informasi benar.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Persiapan pemeriksaan dan keselamatan leher",
          "narration": "Pasien sudah berbaring dengan bantal tinggi.",
          "patient": "“Leher saya juga terasa pegal, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Mencuci tangan, menjelaskan pemeriksaan dan meminta izin, memastikan kembali tidak ada riwayat jatuh atau cedera leher, lalu melepas bantal dengan hati-hati dan memposisikan pasien telentang.",
              "feedback": "Tepat. Sebelum memfleksikan leher, kecurigaan cedera servikal harus disingkirkan. Cuci tangan, izin, dan posisi sudah benar.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung memeriksa dengan bantal tetap terpasang agar pasien tidak bertambah pegal.",
              "feedback": "Kurang tepat. Bantal membuat fleksi leher tidak dapat dinilai, dan cuci tangan serta izin terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meminta pasien menunduk sendiri sejauh mungkin sambil duduk.",
              "feedback": "Kurang tepat. Kaku kuduk dinilai dengan fleksi pasif oleh pemeriksa pada pasien telentang.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Kaku kuduk",
          "narration": "Saat kepala ditengokkan ke kiri dan kanan, gerakannya masih cukup bebas. Saat difleksikan pasif, terasa tahanan dan dagu berhenti sekitar tiga jari dari dada; pasien meringis.",
          "patient": "“Aduh, Dok, tengkuk saya tertarik.”",
          "choices": [
            {
              "id": "a",
              "text": "Menghentikan fleksi, tidak memaksa, dan mencatat kaku kuduk positif (dagu–dada sekitar tiga jari).",
              "feedback": "Tepat. Tahanan saat fleksi pasif dengan rotasi yang relatif bebas sesuai dengan kaku kuduk karena iritasi meningen. Jangan memaksa leher.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menekan kepala lebih kuat sampai dagu menyentuh dada agar yakin.",
              "feedback": "Kurang tepat. Memaksa fleksi menyakiti pasien dan berbahaya. Tahanan itu sendiri sudah merupakan temuan.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menganggap tahanan itu karena pasien tegang dan mencatat kaku kuduk negatif.",
              "feedback": "Kurang tepat. Leher sudah dipastikan rileks saat rotasi; tahanan yang terbatas pada fleksi adalah temuan positif.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Brudzinski neck sign dan kontralateral leg sign",
          "narration": "Saat leher difleksikan, kedua tungkai tetap lurus. Saat masing-masing tungkai difleksikan pada sendi panggul, tungkai sisi lain tidak ikut bergerak.",
          "patient": "“Kaki saya tidak apa-apa, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat Brudzinski neck sign negatif dan Brudzinski kontralateral leg sign negatif kanan dan kiri, lalu tetap melanjutkan ke Kernig sign.",
              "feedback": "Tepat. Tidak semua tanda meningeal harus positif; sensitivitasnya berbeda-beda. Semua item tetap diperiksa dan dicatat apa adanya.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2,
                "urutan": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan bahwa kaku kuduk tadi pasti keliru karena Brudzinski negatif.",
              "feedback": "Kurang tepat. Hasil negatif pada satu tanda tidak membatalkan temuan positif pada tanda lain.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0,
                "urutan": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Menghentikan pemeriksaan karena Brudzinski negatif sehingga Kernig dianggap tidak perlu.",
              "feedback": "Kurang tepat. Kernig sign tetap merupakan item checklist dan harus diperiksa.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0,
                "urutan": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Kernig sign",
          "narration": "Panggul dan lutut kanan difleksikan 90°, lalu lutut diluruskan perlahan. Sebelum mencapai 135° terasa tahanan dan pasien mengeluh nyeri di paha belakang dan punggung bawah. Hal yang sama terjadi di kiri.",
          "patient": "“Sakit, Dok, tidak bisa lurus.”",
          "choices": [
            {
              "id": "a",
              "text": "Menghentikan ekstensi saat ada tahanan, mencatat Kernig sign positif kanan dan kiri, dan merapikan posisi pasien.",
              "feedback": "Tepat. Tahanan dan nyeri sebelum 135° pada kedua sisi adalah Kernig positif. Pemeriksaan dihentikan saat pasien kesakitan.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Mencatat “Lasègue positif” karena pasien nyeri di tungkai.",
              "feedback": "Kurang tepat. Manuver yang dilakukan (panggul dan lutut 90°, lalu ekstensi lutut) adalah Kernig, bukan Lasègue.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Terus memaksa lutut sampai lurus untuk mengukur sudut maksimal.",
              "feedback": "Kurang tepat. Memaksa ekstensi menyakiti pasien; tahanan sebelum 135° sudah cukup untuk menyatakan positif.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Temuan: demam, kaku kuduk positif, Kernig sign positif bilateral, Brudzinski neck sign dan kontralateral leg sign negatif. Anda sudah mencuci tangan.",
          "patient": "“Saya kenapa, Dok? Bisa pulang?”",
          "choices": [
            {
              "id": "a",
              "text": "“Mas, leher Mas terasa kaku saat saya tekuk dan lutut sulit diluruskan karena nyeri. Bersama demam dan muntahnya, ini bisa menandakan ada iritasi pada selaput pelindung otak. Mas perlu diperiksa lebih lanjut oleh dokter sesegera mungkin, jadi sebaiknya tidak pulang dulu. Saya akan melaporkan ke dokter sekarang. Ada yang ingin ditanyakan?”",
              "feedback": "Tepat. Temuan disampaikan dengan bahasa awam, perlunya evaluasi lanjutan segera dijelaskan tanpa diagnosis pasti atau terapi, dan Anda mengetahui keterbatasan dengan melapor/konsultasi (item 10–12).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Mas kena meningitis bakteri, harus disuntik antibiotik sekarang.”",
              "feedback": "Kurang tepat. Pemeriksaan fisik saja tidak cukup untuk diagnosis pasti, dan keputusan terapi tidak termasuk checklist. Sampaikan temuan dan perlunya pemeriksaan lanjutan segera.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Mungkin hanya masuk angin, Mas. Minum obat penurun panas lalu istirahat di rumah.”",
              "feedback": "Kurang tepat. Demam dengan kaku kuduk dan Kernig positif memerlukan evaluasi segera; memulangkan pasien dengan penjelasan ini dapat membahayakan.",
              "scores": {
                "komunikasi": 1,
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
      "id": "osce-fase-1-tanda-meningeal",
      "title": "OSCE FASE 1 Pemeriksaan Neurologi (Tanda Meningeal)",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi keluhan utama dan riwayat penyakit sekarang (onset penyakit, durasi, karakteristik keluhan utama, gejala penyerta, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i3",
          "name": "Eksplorasi tanda dan gejala penyerta seperti mual, muntah, pandangan dobel/kabur, perot, kelemahan sesisi, kejang, atau pusing berputar",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i4",
          "name": "Eksplorasi riwayat penyakit dahulu (faktor risiko infeksi dan penyakit yang relevan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i5",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Melakukan pemeriksaan kaku kuduk",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Melakukan pemeriksaan Brudzinski neck sign",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Melakukan pemeriksaan Brudzinski kontralateral leg sign",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Melakukan pemeriksaan Kernig sign",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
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
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak",
            "membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 5 (Meningeal Sign) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Pemeriksaan Neurologi (Tanda Meningeal) (2024)",
      "url": "https://drive.google.com/file/d/1G3Jd3uGgU1Irpnq-0Jp16Jjv18IQpyC6/view"
    },
    {
      "title": "Checklist OSCE Fase I Station 5 – IPM 5 – Pemeriksaan Neurologi (Tanda Meningeal) (2022)",
      "url": "https://drive.google.com/file/d/1Bncr_6yE3IKitK2bbukwiaUMfRlzKazK/view"
    },
    {
      "title": "Checklist OSCE Fase I Station 5 – IPM 5 – Pemeriksaan Neurologi (Tanda Meningeal) (2021)",
      "url": "https://drive.google.com/file/d/1p39HKwVBV5yFePWFtqfMRt9Td4kwLW3f/view"
    }
  ]
};

export default content;

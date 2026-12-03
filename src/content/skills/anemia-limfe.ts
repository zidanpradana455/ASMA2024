// Konten skill anemia-limfe. Pretest, materi, dan simulasi dari content-src/konten/anemia-limfe.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Cara inspeksi konjungtiva untuk mencari tanda anemia yang paling tepat adalah …",
      "options": [
        "Menyorotkan senter langsung ke mata pasien lalu melihat warna sklera",
        "Meminta pasien menutup mata, lalu menilai warna kelopak mata dari luar",
        "Menarik lembut kelopak mata bawah ke bawah sambil pasien melihat ke atas, menilai warna konjungtiva palpebra kedua mata tanpa senter",
        "Menarik kelopak mata atas ke atas pada satu mata saja karena kedua mata pasti sama"
      ],
      "answer": 2,
      "explanation": "Checklist meminta inspeksi konjungtiva dan sklera tanpa senter. Konjungtiva palpebra bagian bawah dinilai warnanya (normal merah muda, pucat pada anemia), dan kedua mata harus diperiksa."
    },
    {
      "id": "q2",
      "question": "Pada station anemia dan kelenjar limfe, senter menurut checklist digunakan untuk inspeksi …",
      "options": [
        "Mulut dan lidah",
        "Konjungtiva dan sklera",
        "Kuku jari tangan dan kaki",
        "Kulit leher dan aksila"
      ],
      "answer": 0,
      "explanation": "Item 8 checklist: konjungtiva dan sklera diinspeksi tanpa senter, sedangkan mulut dan lidah dengan senter. Rongga mulut gelap sehingga perlu penerangan; warna sklera (misalnya kuning) lebih mudah dinilai dengan cahaya ruangan yang baik."
    },
    {
      "id": "q3",
      "question": "Temuan pada lidah yang dicontohkan di slide sebagai tanda yang dapat dijumpai pada anemia defisiensi besi adalah …",
      "options": [
        "Lidah berselaput putih tebal yang mudah dikerok",
        "Lidah berwarna merah dengan papil yang menonjol seperti stroberi",
        "Lidah tremor saat dijulurkan",
        "Permukaan lidah licin karena papil lidah atrofi"
      ],
      "answer": 3,
      "explanation": "Slide mencontohkan atrofi papil lidah sehingga permukaan lidah tampak licin pada anemia defisiensi besi. Lidah dinilai bagian atas, samping, dan bawahnya dengan bantuan senter."
    },
    {
      "id": "q4",
      "question": "Menurut checklist, kelompok kelenjar limfe aksila yang dipalpasi adalah …",
      "options": [
        "Oksipital, submandibular, submental, dan supraklavikular",
        "Lateral, subskapularis, sentral, dan pektoralis",
        "Horizontal dan vertikal",
        "Preaurikular, tonsilar, dan servikal profunda"
      ],
      "answer": 1,
      "explanation": "Item 11 menyebut empat area aksila: lateral, subskapularis, sentral, dan pektoralis, diperiksa bilateral dengan lengan abduksi. Kelompok horizontal dan vertikal adalah kelenjar inguinal superfisial; pilihan lain adalah kelenjar leher."
    },
    {
      "id": "q5",
      "question": "Teknik palpasi kelenjar limfe leher yang benar adalah …",
      "options": [
        "Pasien berbaring telentang, leher diraba dengan seluruh telapak tangan secara kuat",
        "Pasien duduk dengan kerah tertutup, leher diraba dari luar baju",
        "Pasien duduk, area leher dibebaskan dari pakaian, diraba dengan ujung jari telunjuk dan tengah secara lembut memutar, membandingkan kiri dan kanan",
        "Pasien berdiri, hanya sisi yang dikeluhkan yang diraba"
      ],
      "answer": 2,
      "explanation": "Checklist meminta posisi duduk dan area pemeriksaan bebas dari pakaian. Kelenjar kecil lebih mudah teraba dengan bantalan ujung jari dan tekanan ringan yang memutar; kiri dan kanan dibandingkan."
    },
    {
      "id": "q6",
      "question": "Teraba benjolan kelenjar limfe di leher kiri. Karakteristik yang perlu dinilai dan dilaporkan adalah …",
      "options": [
        "Warna dan bunyi perkusinya saja",
        "Ukuran, konsistensi, mobilitas, nyeri tekan, dan batas (terpisah/diskret atau menyatu/konfluen)",
        "Hanya ada atau tidak ada, karena karakteristik dinilai dengan USG",
        "Suhu tubuh pasien dan frekuensi nadi"
      ],
      "answer": 1,
      "explanation": "Slide meminta interpretasi struktur, batas (diskret atau konfluen), mobilitas, konsistensi, dan nyeri. Ukuran dicatat dalam sentimeter, dan jumlah serta kulit di atasnya (tanda radang) ikut diperhatikan."
    },
    {
      "id": "q7",
      "question": "Perkusi lien dilakukan di titik Castell (sela iga terbawah di linea axillaris anterior kiri; slide: SIC 8 atau 9), lalu diulang saat pasien menarik napas dalam dan menahannya. Hasil normal adalah …",
      "options": [
        "Bunyi tetap timpani saat ekspirasi maupun inspirasi dalam",
        "Bunyi berubah dari timpani menjadi redup saat inspirasi dalam",
        "Bunyi pekak sejak awal",
        "Bunyi hipersonor saat inspirasi"
      ],
      "answer": 0,
      "explanation": "Lien normal tersembunyi di bawah arkus kosta kiri, sehingga bunyi di titik Castell tetap timpani. Bila berubah menjadi redup saat inspirasi dalam, ini mengarah pada pembesaran lien."
    },
    {
      "id": "q8",
      "question": "Sesuai checklist, inspeksi abdomen pada station ini dilakukan dengan cara …",
      "options": [
        "Pemeriksa berdiri di kiri pasien dan melihat dari arah kaki saja",
        "Pasien duduk dan pemeriksa melihat perut dari belakang",
        "Langsung memalpasi perut, karena inspeksi tidak dinilai",
        "Pasien berbaring dengan lutut ditekuk, pemeriksa berdiri di kanan pasien dan mengamati dari samping dan dari atas, terutama mencari benjolan"
      ],
      "answer": 3,
      "explanation": "Item 12–13: pasien berbaring, perut terbuka, lengan di samping badan, lutut ditekuk, dokter di kanan pasien. Inspeksi dari dua arah (samping dan atas) dengan fokus mencari benjolan."
    },
    {
      "id": "q9",
      "question": "Inspeksi ekstremitas superior–inferior bilateral pada checklist ini terutama menilai …",
      "options": [
        "Kekuatan otot dan refleks fisiologis",
        "Tekanan darah di keempat ekstremitas",
        "Warna pucat, hematoma, dan bentuk kuku",
        "Rentang gerak sendi"
      ],
      "answer": 2,
      "explanation": "Item 16 menyebut warna pucat, hematoma, dan bentuk kuku. Telapak tangan, lipatan telapak tangan, dan dasar kuku dinilai warnanya; bentuk kuku diamati pada jari tangan dan kaki kanan dan kiri."
    },
    {
      "id": "q10",
      "question": "Ditemukan konjungtiva dan telapak tangan pucat. Cara menyampaikan hasil yang paling sesuai adalah …",
      "options": [
        "“Ibu kena anemia defisiensi besi, minum tablet besi saja.”",
        "“Bu, bagian dalam kelopak mata dan telapak tangan Ibu tampak pucat. Ini bisa menandakan kadar darah merah Ibu kurang, jadi perlu dipastikan dengan pemeriksaan darah. Ada yang ingin ditanyakan?”",
        "“Konjungtiva anemis, palmar pucat.” lalu menutup sesi",
        "“Tidak apa-apa, Bu, hanya kurang tidur.”"
      ],
      "answer": 1,
      "explanation": "Temuan disampaikan jujur dengan bahasa pasien, menyarankan pemeriksaan lanjutan (darah) tanpa menetapkan diagnosis pasti atau terapi, dan pasien diberi kesempatan bertanya."
    }
  ],
  "materi": {
    "alat": [
      "Senter (penlight)",
      "Spatel lidah (tongue depressor)",
      "Sarung tangan (bila perlu meraba lesi di mulut)",
      "Cairan cuci tangan berbasis alkohol (handrub) atau wastafel dan sabun",
      "Bed periksa dan bantal",
      "Kain/selimut penutup untuk menjaga privasi pasien",
      "Penggaris atau pita ukur (mengukur batas hepar, ukuran benjolan)"
    ],
    "topics": [
      {
        "id": "persiapan",
        "title": "Tujuan, persiapan, dan membuka interaksi",
        "body": "Station ini (sistem hematologi dan imunologi) menilai kemampuan dasar mencari tanda anemia dan memeriksa kelenjar limfe (kelenjar getah bening), dilengkapi pemeriksaan hepar, lien, ginjal, limfonodi abdomen dan inguinal, serta ekstremitas. Checklist dimulai dengan komunikasi dan anamnesis, lalu pemeriksaan fisik dari kepala ke bawah.\n\nBuka pertemuan dengan salam, perkenalkan diri, dan tanyakan identitas pasien: nama, umur, alamat tempat tinggal, dan pekerjaan (item 1). Setelah anamnesis, jelaskan tujuan dan cara pemeriksaan lalu minta persetujuan lisan (item 5).\n\nCuci tangan dilakukan sebelum dan setelah pemeriksaan (item 6). Checklist menulis “dengan alcuta metode WHO”; praktiknya adalah cuci tangan 6 langkah WHO, misalnya dengan cairan berbasis alkohol. Item 7 meminta pasien merespons selama pemeriksaan: minta pasien memberi tahu bila ada yang nyeri atau tidak nyaman, dan tanyakan nyeri saat Anda menilai benjolan atau kelenjar (tekstur permukaan, ukuran, tanda yang mengarah ke tumor) serta saat melihat tanda perdarahan atau infeksi. Jaga privasi dan kenyamanan: buka hanya bagian yang sedang diperiksa dan tutup kembali sesudahnya.",
        "keyPoints": [
          "Identitas yang ditanyakan di checklist: nama, umur, alamat tempat tinggal, pekerjaan.",
          "Persetujuan lisan diminta sebelum pemeriksaan fisik, setelah menjelaskan tujuan dan cara pemeriksaan.",
          "Cuci tangan dinilai sebelum dan setelah pemeriksaan.",
          "Perilaku profesional (item 18): hati-hati dan teliti, memperhatikan kenyamanan, sesuai prioritas, hormat, dan tahu batas kemampuan (merujuk/konsultasi)."
        ],
        "steps": [
          "Memberi salam dan memperkenalkan diri",
          "Menanyakan nama, umur, alamat tempat tinggal, dan pekerjaan pasien"
        ],
        "redFlag": false
      },
      {
        "id": "anamnesis",
        "title": "Anamnesis, resume, lalu persiapan pemeriksaan fisik",
        "body": "Item 2 meminta menggali keluhan utama dan riwayat penyakit sekarang: onset, karakteristik keluhan utama, gejala penyerta, riwayat pengobatan, serta faktor yang memperberat dan memperingan. Slide memakai kerangka OLDCART (onset, location, duration, characteristics, aggravating factors, relieving factors, treatment) sebagai alat bantu.\n\nItem 3 meminta menggali faktor risiko: riwayat diet dan gaya hidup (merokok, alkohol, aktivitas fisik, pola makan), riwayat penyakit serupa di keluarga atau lingkungan, dan riwayat penyakit kronik. Slide juga mencontohkan pertanyaan riwayat dahulu: pernah mengalami hal serupa, riwayat infeksi, riwayat keganasan, dan obat yang diminum jangka panjang.\n\nItem 4 menilai apakah penggalian dilakukan sistematis dengan penalaran klinik, lalu ditutup dengan resume masalah: ringkas kembali keluhan pasien dengan kalimat singkat dan pastikan pasien setuju.\n\nSesuai urutan checklist, persiapan pemeriksaan fisik (item 5–7) baru dilakukan setelah resume: jelaskan tujuan dan cara pemeriksaan, minta persetujuan lisan, cuci tangan, lalu minta pasien memberi tahu bila ada yang nyeri (rinciannya di topik pertama).",
        "keyPoints": [
          "Gejala penyerta yang relevan untuk station ini antara lain: lemas, mudah lelah, pucat, benjolan, demam, keringat malam, penurunan berat badan, perdarahan, atau mudah memar.",
          "Untuk keluhan pucat/lemas, tanyakan juga pola makan dan kemungkinan kehilangan darah (mis. menstruasi yang banyak, BAB hitam).",
          "Untuk benjolan, tanyakan sejak kapan, apakah membesar, nyeri atau tidak, dan adakah infeksi di sekitarnya.",
          "Akhiri dengan resume masalah agar penguji melihat penalaran klinik Anda."
        ],
        "steps": [
          "Menanyakan keluhan utama dengan pertanyaan terbuka",
          "Menggali onset, karakteristik keluhan, dan gejala penyerta",
          "Menanyakan riwayat pengobatan serta faktor yang memperberat dan memperingan",
          "Menggali riwayat diet dan gaya hidup",
          "Menanyakan riwayat penyakit serupa pada keluarga/lingkungan dan riwayat penyakit kronik",
          "Menyampaikan resume masalah kepada pasien",
          "Beralih ke pemeriksaan fisik: menjelaskan tujuan dan cara pemeriksaan",
          "Meminta persetujuan lisan pasien",
          "Mencuci tangan 6 langkah WHO sebelum menyentuh pasien",
          "Meminta pasien memberi tahu bila ada bagian yang nyeri atau tidak nyaman selama pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "mata-mulut",
        "title": "Tanda anemia di mata dan mulut",
        "body": "Item 8: inspeksi konjungtiva dan sklera dilakukan tanpa senter, sedangkan mulut dan lidah dengan senter. Pastikan cahaya ruangan cukup terang.\n\nKonjungtiva: minta pasien melihat ke atas, lalu tarik lembut kelopak mata bawah ke bawah dengan ibu jari. Nilai warna konjungtiva palpebra (normal merah muda; pucat disebut konjungtiva anemis) dan perhatikan tanda radang (pelebaran pembuluh darah), pembengkakan, atau perdarahan. Kedua mata harus diperiksa. Sklera: nilai warnanya; normal putih, warna kekuningan disebut sklera ikterik (slide mencontohkannya pada anemia hemolitik).\n\nMulut dan lidah: dengan senter dan spatel lidah, nilai bibir (warna, kelembapan, pucat, sianosis, luka di sudut bibir atau keilitis angularis), mukosa mulut, gusi dan gigi (pembengkakan, luka, warna), palatum, dan lidah bagian atas, samping, dan bawah. Slide mencontohkan atrofi papil lidah (lidah licin) pada anemia defisiensi besi dan keilitis angularis pada defisiensi gizi; menurut buku ajar, keilitis angularis juga dapat dijumpai pada defisiensi besi. Bila ada nodul atau ulkus yang perlu diraba, pakai sarung tangan.",
        "keyPoints": [
          "Normal: konjungtiva palpebra merah muda, sklera putih, bibir dan mukosa merah muda, lidah berpapil.",
          "Konjungtiva anemis = bagian dalam kelopak mata bawah pucat; tanda yang sering dicari pada anemia.",
          "Sklera ikterik = bagian putih mata tampak kuning.",
          "Lidah licin (atrofi papil) dan luka di sudut bibir (keilitis angularis) dapat dijumpai pada anemia defisiensi besi; temuan ini mendukung, bukan memastikan."
        ],
        "steps": [
          "Meminta pasien melihat ke atas lalu menarik lembut kelopak mata bawah",
          "Menilai warna konjungtiva palpebra kanan dan kiri tanpa senter",
          "Menilai warna sklera kanan dan kiri tanpa senter",
          "Menyalakan senter dan meminta pasien membuka mulut",
          "Menilai bibir, mukosa, gusi dan gigi, serta palatum",
          "Menilai lidah bagian atas, samping, dan bawah"
        ],
        "redFlag": false
      },
      {
        "id": "kgb-leher",
        "title": "Inspeksi leher–aksila dan palpasi kelenjar limfe leher",
        "body": "Item 9: sebelum meraba, inspeksi area leher, supraklavikula, hingga aksila kanan dan kiri. Cari benjolan, perubahan warna kulit, dan tanda radang (kemerahan, bengkak).\n\nItem 10: pasien duduk dan area leher dibebaskan dari pakaian. Raba dengan bantalan ujung jari telunjuk dan jari tengah, tekanan ringan dengan gerakan memutar; kelenjar yang kecil justru terlewat bila ditekan terlalu kuat. Bandingkan sisi kanan dan kiri. Bila pasien menyebut ada bagian yang nyeri, raba bagian itu paling akhir.\n\nIkuti urutan yang tertulis di checklist: occipital, cervicalis posterior, cervicalis superficial, supraclavicular, auricula posterior, cervicalis profundus, tonsilaris, submandibular, submentalis, auricula anterior. Urutan ini tidak berjalan memutar secara anatomis (melompat dari belakang leher ke supraklavikula, lalu ke belakang telinga, dan baru ke depan), jadi hafalkan dengan sengaja; yang terpenting kesepuluh kelompok teraba lengkap di kanan dan kiri. Panduan lokasi: occipital di pangkal tengkorak belakang; cervicalis posterior di sepanjang tepi depan m. trapezius; cervicalis superficial di atas m. sternocleidomastoideus; supraclavicular di cekungan atas klavikula; auricula posterior di belakang telinga di atas prosesus mastoideus; cervicalis profundus di bawah/dalam m. sternocleidomastoideus (jari dikaitkan di sekitar otot); tonsilaris di sudut rahang bawah; submandibular di bawah badan mandibula; submentalis di garis tengah di bawah dagu; auricula anterior di depan telinga.",
        "keyPoints": [
          "Normal: tidak tampak benjolan atau tanda radang, dan kelenjar limfe umumnya tidak teraba; bila teraba kecil (umumnya ≤ 1 cm), lunak, mudah digerakkan, dan tidak nyeri, sering masih normal. Kelenjar leher atau aksila > 1 cm perlu dicatat dan dievaluasi.",
          "Bila teraba, nilai dan laporkan: lokasi, ukuran (cm), konsistensi (lunak/kenyal/keras), mobilitas (mudah digerakkan atau terfiksir), nyeri tekan, batas (diskret/terpisah atau konfluen/menyatu), jumlah, dan kulit di atasnya.",
          "Kelenjar yang nyeri, lunak, dan disertai radang di sekitarnya lebih sering berkaitan dengan infeksi; kelenjar yang keras, terfiksir, atau menyatu perlu pemeriksaan lanjutan.",
          "Bandingkan kanan–kiri di setiap kelompok."
        ],
        "steps": [
          "Menginspeksi leher, supraklavikula, dan aksila kanan–kiri (benjolan, warna kulit, tanda radang)",
          "Memastikan pasien duduk dan leher bebas dari pakaian",
          "Meraba kelenjar occipital, cervicalis posterior, dan cervicalis superficial",
          "Meraba kelenjar supraclavicular dan auricula posterior",
          "Meraba kelenjar cervicalis profundus dan tonsilaris",
          "Meraba kelenjar submandibular, submentalis, dan auricula anterior",
          "Membandingkan sisi kanan dan kiri serta menanyakan nyeri"
        ],
        "redFlag": false
      },
      {
        "id": "kgb-aksila",
        "title": "Palpasi kelenjar limfe aksila",
        "body": "Item 11: pasien tetap duduk dan area aksila dibebaskan dari pakaian (jaga privasi; buka satu sisi bergantian bila memungkinkan). Lengan pasien diabduksikan sehingga fossa axillaris terlihat. Satu tangan pemeriksa menyangga lengan pasien supaya otot rileks, tangan lainnya menelusuri kelenjar limfe di aksila. Lakukan pada aksila kanan dan kiri.\n\nIkuti empat area di checklist: lateral (sisi dalam lengan atas, di sepanjang humerus), subscapularis (dinding belakang aksila, di lipatan aksila posterior), sentral (bagian puncak/dalam aksila, ditekan lembut ke arah dinding dada), dan pectoralis (dinding depan aksila, di balik tepi m. pectoralis major).\n\nTanyakan apakah ada nyeri saat diraba (item 7). Karakteristik kelenjar yang teraba dinilai sama seperti di leher.",
        "keyPoints": [
          "Normal: kelenjar aksila umumnya tidak teraba dan tidak nyeri.",
          "Lengan disangga, bukan dibiarkan terangkat tegang, agar otot aksila lemas dan kelenjar teraba.",
          "Empat area: lateral, subscapularis, sentral, pectoralis; periksa bilateral."
        ],
        "steps": [
          "Meminta pasien duduk dan membebaskan area aksila dari pakaian",
          "Mengabduksikan lengan pasien sambil menyangganya dengan satu tangan",
          "Meraba area lateral, subscapularis, sentral, dan pectoralis aksila kanan",
          "Mengulang keempat area pada aksila kiri",
          "Menanyakan nyeri dan mencatat karakteristik kelenjar bila teraba"
        ],
        "redFlag": false
      },
      {
        "id": "abdomen",
        "title": "Abdomen: hepar, lien, ginjal, limfonodi abdomen, dan inguinal",
        "body": "Item 12: minta pasien berbaring, area abdomen dibebaskan dari pakaian, lengan di samping badan, lutut ditekuk; dokter berdiri di kanan pasien. Item 13: inspeksi dari dua arah, dari samping dan dari atas, terutama mencari benjolan; perhatikan juga warna, kontur, kesimetrisan, tanda radang, dan bekas luka.\n\nItem 14 – perkusi hepar dan lien. Lobus kanan hepar: perkusi di linea midclavicularis kanan dari atas ke bawah, tandai perubahan sonor → redup, lanjutkan sampai redup → timpani, lalu ukur jaraknya (slide: normal 6–12 cm). Lobus kiri: di garis tengah, perkusi dari umbilikus ke atas ke arah processus xiphoideus sampai timpani berubah redup (batas bawah), lalu ukur rentang redup hepar di garis tengah ini (slide: normal 4–8 cm). Lien: perkusi di titik Castell, yaitu sela iga terbawah di linea axillaris anterior kiri (slide: SIC 8 atau 9), lalu ulangi di titik yang sama saat pasien menarik napas dalam dan menahannya; normal tetap timpani.\n\nItem 15 – palpasi. Hepar: tangan kiri di punggung kanan sejajar kosta 11–12 mendorong ke atas, tangan kanan di lateral m. rectus abdominis kanan di bawah batas redup; minta pasien menarik napas. Lien: tangan kiri melintang menyangga punggung kiri bawah, tangan kanan di bawah arkus kosta kiri menekan ke dalam dan ke atas saat pasien menarik napas; dapat diulang dengan pasien miring ke kanan. Ginjal kanan dan kiri: palpasi bimanual, pemeriksa tetap di kanan pasien. Limfonodi abdomen: raba area kiri dan kanan umbilikus. Inguinal kanan dan kiri: raba kelompok horizontal (di bawah ligamentum inguinale) dan vertikal (di sisi atas paha dalam), catat ukuran, konsistensi, dan nyeri tekan.",
        "keyPoints": [
          "Normal: tidak tampak benjolan; hepar, lien, ginjal, dan limfonodi abdomen tidak teraba dan tidak nyeri.",
          "Batas hepar (slide): lobus kanan 6–12 cm, lobus kiri 4–8 cm.",
          "Perkusi lien yang berubah menjadi redup saat inspirasi dalam mengarah pada pembesaran lien.",
          "Kelenjar inguinal yang kecil, lunak, mudah digerakkan, dan tidak nyeri sering teraba pada orang sehat. Slide: normal tidak nyeri tekan dan ukurannya tidak lebih dari 1–2 cm (batas ini lebih longgar daripada kelenjar leher/aksila).",
          "Tangan dihangatkan dulu; tanyakan bagian yang nyeri dan raba paling akhir."
        ],
        "steps": [
          "Meminta pasien berbaring, membuka area perut, lengan di samping badan, lutut ditekuk; berdiri di kanan pasien",
          "Menginspeksi abdomen dari samping dan dari atas, terutama mencari benjolan",
          "Memperkusi batas hepar lobus kanan dan kiri",
          "Memperkusi lien di titik Castell saat ekspirasi lalu saat inspirasi dalam",
          "Mempalpasi hepar dan lien secara bimanual sambil pasien menarik napas",
          "Mempalpasi ginjal kanan dan kiri secara bimanual",
          "Meraba limfonodi abdomen di kiri dan kanan umbilikus",
          "Meraba kelenjar inguinal kanan dan kiri (kelompok horizontal dan vertikal)"
        ],
        "redFlag": false
      },
      {
        "id": "ekstremitas",
        "title": "Inspeksi ekstremitas dan kuku",
        "body": "Item 16: inspeksi ekstremitas superior dan inferior kanan dan kiri, termasuk kuku, terutama untuk warna pucat, hematoma, dan bentuk kuku. Minta pasien menunjukkan kedua tangan dan kedua kaki.\n\nUntuk tanda anemia, nilai warna telapak tangan dan lipatan telapak tangan (bandingkan dengan tangan pemeriksa bila perlu), serta dasar kuku (nail bed) jari tangan dan kaki. Cari memar atau hematoma di lengan dan tungkai. Perhatikan bentuk dan struktur kuku: slide menampilkan contoh kelainan seperti clubbing, paronikia, dan kuku berlubang (pitting). Kuku cekung seperti sendok (koilonikia) dikenal berkaitan dengan defisiensi besi menurut buku ajar pemeriksaan fisik.",
        "keyPoints": [
          "Normal: telapak tangan, lipatan telapak tangan, dan dasar kuku merah muda; tidak ada hematoma; bentuk kuku normal.",
          "Telapak tangan dan lipatan telapak tangan yang pucat, serta dasar kuku pucat, mendukung adanya anemia bersama temuan konjungtiva.",
          "Hematoma atau memar tanpa sebab yang jelas perlu dicatat dan ditanyakan riwayatnya.",
          "Periksa kanan dan kiri, atas dan bawah."
        ],
        "steps": [
          "Meminta pasien menunjukkan kedua tangan dan kedua kaki",
          "Menilai warna telapak tangan dan lipatan telapak tangan",
          "Menilai warna dasar kuku dan bentuk kuku jari tangan dan kaki",
          "Mencari hematoma pada ekstremitas atas dan bawah kanan–kiri"
        ],
        "redFlag": false
      },
      {
        "id": "hasil",
        "title": "Menyimpulkan dan menyampaikan hasil, lalu menutup sesi",
        "body": "Item 17: setelah pemeriksaan, rapikan pakaian pasien, bantu kembali ke posisi nyaman, dan cuci tangan. Simpulkan temuan, lalu sampaikan kepada pasien dengan bahasa sehari-hari: “bagian dalam kelopak mata” untuk konjungtiva, “kelenjar getah bening” untuk kelenjar limfe, “hati dan limpa” untuk hepar dan lien.\n\nBila ada temuan abnormal, sampaikan apa yang ditemukan dan di mana, jelaskan artinya secara umum tanpa menetapkan diagnosis pasti, dan sarankan pemeriksaan lanjutan (misalnya pemeriksaan darah) atau konsultasi ke dokter. Checklist station ini tidak memiliki item edukasi tersendiri dan tidak menilai pemberian terapi, jadi fokus pada penyampaian hasil yang jujur dan menenangkan. Tutup sesi dengan memberi kesempatan bertanya dan berterima kasih.",
        "keyPoints": [
          "Contoh hasil normal: “Bagian dalam kelopak mata, mulut, dan lidah Ibu tampak merah muda, tidak ada tanda pucat. Kelenjar getah bening di leher, ketiak, dan lipat paha tidak membesar, hati dan limpa ukurannya normal.”",
          "Contoh temuan abnormal: “Kelopak mata bagian dalam dan telapak tangan Ibu tampak pucat. Ini bisa menandakan darah merah Ibu kurang, dan perlu dipastikan dengan pemeriksaan darah.”",
          "Contoh benjolan: “Ada satu kelenjar getah bening di leher kiri berukuran sekitar 2 cm, kenyal, bisa digerakkan, dan tidak nyeri. Perlu diperiksa lebih lanjut untuk mengetahui penyebabnya.”",
          "Mengetahui keterbatasan (item 18): sarankan rujukan/konsultasi bila perlu."
        ],
        "steps": [
          "Merapikan pakaian dan membantu pasien ke posisi nyaman",
          "Mencuci tangan setelah pemeriksaan",
          "Menyimpulkan temuan pemeriksaan fisik",
          "Menyampaikan hasil dengan bahasa pasien dan menyarankan pemeriksaan lanjutan bila ada temuan abnormal",
          "Memberi kesempatan bertanya dan menutup sesi"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Station ini panjang: anamnesis, mata dan mulut, kelenjar leher dan aksila, abdomen, lalu ekstremitas. Nilai paling sering hilang karena ada bagian yang terlewat atau urutan yang kacau saat gugup, bukan karena tidak tahu tekniknya. Hafalkan alurnya dari kepala ke kaki dan urutan kelompok kelenjar sesuai checklist.",
        "keyPoints": [
          "Memakai senter untuk melihat konjungtiva dan sklera, atau lupa senter saat memeriksa mulut dan lidah.",
          "Hanya memeriksa satu mata atau satu sisi leher/aksila/inguinal; tidak membandingkan kanan–kiri.",
          "Meraba kelenjar leher dari atas baju, atau menekan terlalu keras dengan seluruh telapak tangan.",
          "Melewatkan kelompok kelenjar tertentu (sering: auricula posterior, supraclavicular, subscapularis).",
          "Tidak menyangga lengan pasien saat meraba aksila sehingga otot tegang.",
          "Menemukan benjolan tetapi tidak melaporkan ukuran, konsistensi, mobilitas, nyeri, dan batasnya.",
          "Berdiri di kiri pasien saat pemeriksaan abdomen, atau lupa meminta pasien menekuk lutut.",
          "Perkusi lien hanya saat ekspirasi, tanpa diulang saat inspirasi dalam.",
          "Lupa memeriksa kuku dan telapak tangan, atau lupa cuci tangan setelah pemeriksaan.",
          "Menyebut diagnosis pasti (mis. “Anda kena kanker kelenjar” atau “anemia defisiensi besi”) atau memakai istilah medis saat menyampaikan hasil."
        ],
        "redFlag": true
      }
    ]
  },
  "simulasi": [
    {
      "id": "sim-normal",
      "title": "Mahasiswi dengan keluhan mudah lelah, pemeriksaan normal",
      "intro": "Seorang perempuan 21 tahun, mahasiswa, datang karena merasa mudah lelah sejak dua minggu terakhir saat musim ujian. Penguji meminta Anda melakukan anamnesis singkat, pemeriksaan anemia dan kelenjar limfe sesuai checklist, lalu menyampaikan hasilnya.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan anamnesis",
          "narration": "Pasien duduk di kursi di samping bed dan tampak segar.",
          "patient": "“Selamat pagi, Dok. Akhir-akhir ini saya gampang capek.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, menanyakan nama, umur, alamat, dan pekerjaan, lalu menggali onset, karakteristik lelah, gejala penyerta (pucat, benjolan, demam, penurunan berat badan, perdarahan), pengobatan, faktor pemberat/peringan, pola makan, gaya hidup, riwayat keluarga dan penyakit kronik, dan menutup dengan resume.",
              "feedback": "Tepat. Item 1–4 tercakup: identitas lengkap, riwayat penyakit sekarang, faktor risiko, dan resume masalah yang sistematis.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Memperkenalkan diri lalu langsung bertanya “Ada benjolan tidak?” dan segera mulai memeriksa.",
              "feedback": "Kurang tepat. Identitas belum lengkap dan anamnesis belum menggali onset, karakteristik, gejala penyerta, faktor risiko, serta resume (item 2–4).",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan banyak hal secara acak tanpa urutan dan tidak merangkum.",
              "feedback": "Kurang tepat. Item 4 menilai penggalian yang sistematis dengan penalaran klinik dan resume masalah. Gunakan kerangka (mis. OLDCART), lalu rangkum.",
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
          "title": "Persiapan pemeriksaan fisik",
          "narration": "Anamnesis selesai. Anda akan memulai pemeriksaan fisik.",
          "patient": "“Saya diperiksa apa saja, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan bahwa akan diperiksa mata, mulut, kelenjar getah bening di leher dan ketiak, perut, serta tangan dan kaki, meminta izin, mencuci tangan 6 langkah WHO, dan meminta pasien memberi tahu bila ada yang nyeri.",
              "feedback": "Tepat. Item 5–7: tujuan dan cara dijelaskan, persetujuan diminta, cuci tangan, dan pasien diminta merespons selama pemeriksaan.",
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
              "text": "“Nanti juga tahu sendiri, Mbak.” lalu langsung menarik kelopak mata pasien.",
              "feedback": "Kurang tepat. Tidak ada penjelasan, persetujuan, maupun cuci tangan sebelum menyentuh pasien.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menjelaskan pemeriksaan dan meminta izin, tetapi lupa cuci tangan.",
              "feedback": "Kurang lengkap. Cuci tangan sebelum dan setelah pemeriksaan dinilai tersendiri (item 6).",
              "scores": {
                "komunikasi": 2,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Inspeksi mata dan mulut",
          "narration": "Pasien duduk menghadap Anda. Ruangan cukup terang.",
          "patient": "“Matanya dilihat ya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Tanpa senter, meminta pasien melihat ke atas, menarik lembut kelopak bawah kedua mata dan menilai konjungtiva serta sklera; lalu dengan senter dan spatel menilai bibir, mukosa, gusi, palatum, serta lidah bagian atas, samping, dan bawah.",
              "feedback": "Tepat. Sesuai item 8. Hasil: konjungtiva merah muda, sklera putih, mulut dan lidah normal.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyorotkan senter ke kedua mata untuk menilai konjungtiva, lalu melihat mulut tanpa senter.",
              "feedback": "Kurang tepat. Checklist meminta kebalikannya: konjungtiva dan sklera tanpa senter, mulut dan lidah dengan senter.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menilai konjungtiva mata kanan saja, lalu meminta pasien menjulurkan lidah sebentar.",
              "feedback": "Kurang lengkap. Kedua mata harus diperiksa, dan sklera, bibir, mukosa, gusi, serta lidah bagian samping dan bawah juga dinilai.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Kelenjar limfe leher",
          "narration": "Anda sudah menginspeksi leher, supraklavikula, dan aksila: tidak tampak benjolan atau tanda radang. Pasien memakai kemeja berkerah.",
          "patient": "“Kerahnya perlu dibuka, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien duduk dan membuka kerah, lalu dengan ujung jari telunjuk dan tengah meraba lembut memutar kanan–kiri: occipital, cervicalis posterior, cervicalis superficial, supraclavicular, auricula posterior, cervicalis profundus, tonsilaris, submandibular, submentalis, auricula anterior.",
              "feedback": "Tepat. Posisi, area terbuka, teknik, dan urutan sesuai item 10. Tidak teraba pembesaran kelenjar.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Meraba leher dari luar kerah dengan seluruh telapak tangan agar cepat.",
              "feedback": "Kurang tepat. Area harus dibebaskan dari pakaian, dan kelenjar kecil hanya teraba dengan ujung jari dan tekanan ringan.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meraba submandibular dan supraclavicular saja karena paling sering membesar.",
              "feedback": "Kurang lengkap. Kesepuluh kelompok di checklist dinilai; melewatkan kelompok membuat temuan bisa terlewat.",
              "scores": {
                "urutan": 0,
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Kelenjar limfe aksila",
          "narration": "Pemeriksaan leher selesai. Anda menyiapkan pemeriksaan aksila dengan menjaga privasi pasien.",
          "patient": "“Ketiaknya juga, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan dan meminta izin, membuka area aksila satu sisi, mengabduksikan lengan sambil menyangganya, meraba area lateral, subscapularis, sentral, dan pectoralis, lalu mengulang di sisi lain.",
              "feedback": "Tepat. Sesuai item 11, privasi dijaga dan lengan disangga agar otot rileks. Tidak teraba kelenjar.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien mengangkat kedua lengan tinggi-tinggi lalu meraba bagian tengah aksila saja.",
              "feedback": "Kurang tepat. Lengan yang terangkat tegang membuat otot kaku; lengan sebaiknya disangga, dan keempat area perlu diraba.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Melewatkan aksila karena pasien tidak mengeluh benjolan di ketiak.",
              "feedback": "Kurang tepat. Aksila bilateral adalah item tersendiri dan tetap diperiksa walaupun tidak dikeluhkan.",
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
          "title": "Pemeriksaan abdomen dan inguinal",
          "narration": "Pasien diminta berbaring di bed.",
          "patient": "“Saya tiduran begini, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien telentang, perut dibuka, lengan di samping badan, lutut ditekuk; berdiri di kanan pasien, inspeksi dari samping dan atas, perkusi batas hepar dan lien (Castell saat ekspirasi dan inspirasi dalam), palpasi bimanual hepar, lien, ginjal, raba limfonodi sekitar umbilikus, lalu inguinal kanan–kiri.",
              "feedback": "Tepat. Item 12–15 lengkap dan berurutan. Hasil: tidak ada benjolan, batas hepar normal, lien tetap timpani, organ dan kelenjar tidak teraba.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Berdiri di kiri pasien dengan tungkai lurus, lalu langsung palpasi tanpa inspeksi dan perkusi.",
              "feedback": "Kurang tepat. Dokter berdiri di kanan pasien, lutut ditekuk, dan inspeksi serta perkusi hepar–lien dilakukan sebelum palpasi.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Melakukan inspeksi, perkusi, dan palpasi hepar–lien dengan benar, tetapi tidak meraba ginjal, limfonodi abdomen, dan inguinal.",
              "feedback": "Kurang lengkap. Item 15 juga mencakup ginjal, limfonodi abdomen, dan inguinal kanan–kiri.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Inspeksi ekstremitas dan kuku",
          "narration": "Pemeriksaan abdomen selesai dan pakaian pasien sudah dirapikan.",
          "patient": "“Tangan dan kaki juga, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien menunjukkan kedua tangan dan kaki, menilai warna telapak dan lipatan telapak tangan, warna dan bentuk kuku jari tangan dan kaki, serta mencari hematoma kanan–kiri.",
              "feedback": "Tepat. Sesuai item 16. Hasil: telapak dan dasar kuku merah muda, bentuk kuku normal, tidak ada hematoma.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Melihat punggung tangan kanan saja.",
              "feedback": "Kurang lengkap. Ekstremitas atas dan bawah bilateral dinilai, termasuk telapak tangan dan kuku.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Melewatkan ekstremitas karena konjungtiva sudah normal.",
              "feedback": "Kurang tepat. Item 16 tetap dinilai; hematoma dan kelainan kuku tidak terlihat dari mata.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil",
          "narration": "Pemeriksaan selesai. Anda mencuci tangan.",
          "patient": "“Jadi saya kenapa, Dok? Kurang darah, ya?”",
          "choices": [
            {
              "id": "a",
              "text": "“Mbak, dari pemeriksaan tadi tidak ditemukan tanda pucat di mata, mulut, maupun telapak tangan. Kelenjar getah bening di leher, ketiak, dan lipat paha tidak membesar, hati dan limpanya juga normal. Rasa capeknya mungkin berkaitan dengan kurang istirahat saat ujian; bila tidak membaik, silakan kontrol kembali. Ada yang ingin ditanyakan?”",
              "feedback": "Tepat. Hasil disimpulkan dengan bahasa pasien, jujur, tidak berlebihan, dan pasien diberi kesempatan bertanya (item 17).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Konjungtiva tidak anemis, limfadenopati negatif, hepatosplenomegali negatif.”",
              "feedback": "Kurang tepat. Isinya benar, tetapi istilah medis tidak dipahami pasien.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 2
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Iya, Mbak kurang darah. Minum suplemen penambah darah saja.”",
              "feedback": "Kurang tepat. Tidak sesuai temuan normal, dan station ini tidak menilai pemberian terapi.",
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
      "title": "Pasien lemas dengan konjungtiva dan telapak tangan pucat",
      "intro": "Seorang perempuan 32 tahun, pedagang, mengeluh lemas dan mudah lelah sejak sekitar dua bulan. Penguji meminta Anda melakukan anamnesis singkat, pemeriksaan anemia dan kelenjar limfe, lalu menyampaikan temuan. Fokus Anda: mengenali temuan, menyampaikannya dengan bahasa pasien, dan menyarankan pemeriksaan lanjutan, bukan menetapkan diagnosis atau terapi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Anamnesis terarah",
          "narration": "Pasien tampak agak lemas tetapi bisa bercakap dengan baik.",
          "patient": "“Dok, saya lemas terus, naik tangga sedikit sudah ngos-ngosan.”",
          "choices": [
            {
              "id": "a",
              "text": "Setelah salam dan identitas, menggali onset dan karakteristik lemas, gejala penyerta (pucat, pusing, benjolan, demam, penurunan berat badan), kemungkinan kehilangan darah (menstruasi, BAB hitam), pola makan, riwayat keluarga dan penyakit kronik, obat yang diminum, lalu merangkum.",
              "feedback": "Tepat. Penggalian sistematis dan terarah (item 2–4). Pasien menyebut menstruasi lebih banyak dan lebih lama beberapa bulan ini serta jarang makan lauk hewani.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung menyimpulkan “Ibu pasti kurang darah” dan segera memeriksa.",
              "feedback": "Kurang tepat. Kesimpulan dibuat sebelum anamnesis dan pemeriksaan; faktor risiko dan gejala penyerta tidak digali.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan keluhan utama dan riwayat pengobatan saja.",
              "feedback": "Kurang lengkap. Gejala penyerta, faktor risiko (diet, kehilangan darah, keluarga), penyakit kronik, dan resume juga dinilai.",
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
          "title": "Persiapan dan inspeksi konjungtiva",
          "narration": "Anda menjelaskan pemeriksaan, meminta izin, dan mencuci tangan. Saat kelopak mata bawah ditarik, konjungtiva palpebra kedua mata tampak pucat; sklera putih.",
          "patient": "“Gimana matanya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat konjungtiva palpebra kanan dan kiri pucat (anemis) dan sklera tidak ikterik, lalu melanjutkan pemeriksaan tanpa menyimpulkan dulu.",
              "feedback": "Tepat. Temuan dicatat dengan benar dan dibandingkan kedua mata; kesimpulan menunggu seluruh pemeriksaan.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyorotkan senter ke mata untuk memastikan, lalu menyebut sklera kuning.",
              "feedback": "Kurang tepat. Konjungtiva dan sklera dinilai tanpa senter, dan sklera di skenario ini putih; jangan menambah temuan yang tidak ada.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Langsung mengatakan kepada pasien bahwa ia pasti anemia berat.",
              "feedback": "Kurang tepat. Satu temuan belum cukup untuk menyimpulkan, dan derajat anemia tidak bisa ditentukan dari mata.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Inspeksi mulut dan lidah",
          "narration": "Anda menyalakan senter dan meminta pasien membuka mulut.",
          "patient": "“Aaa…”",
          "choices": [
            {
              "id": "a",
              "text": "Dengan senter dan spatel menilai bibir, mukosa, gusi, palatum, dan lidah bagian atas, samping, dan bawah; mencatat bibir dan mukosa tampak agak pucat, lidah berpapil normal, tidak ada luka di sudut bibir.",
              "feedback": "Tepat. Pemeriksaan lengkap sesuai item 8, dan temuan dicatat apa adanya tanpa ditambah.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Melihat lidah sekilas tanpa senter dan menyimpulkan lidah licin karena pasien tampak pucat.",
              "feedback": "Kurang tepat. Mulut diperiksa dengan senter, dan temuan tidak boleh diduga dari kesan umum.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Melewatkan mulut karena konjungtiva sudah pucat.",
              "feedback": "Kurang tepat. Mulut dan lidah tetap bagian item 8 dan bisa memberi temuan pendukung.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Kelenjar limfe leher dan aksila",
          "narration": "Inspeksi leher, supraklavikula, dan aksila tidak menunjukkan benjolan atau tanda radang.",
          "patient": "“Leher saya nggak ada benjolan kok, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Tetap meraba kesepuluh kelompok kelenjar leher sesuai urutan checklist dalam posisi duduk dengan area terbuka, lalu aksila bilateral (lateral, subscapularis, sentral, pectoralis) dengan lengan disangga.",
              "feedback": "Tepat. Item 9–11 lengkap. Tidak teraba pembesaran kelenjar; temuan negatif ini juga penting dilaporkan.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Melewatkan palpasi kelenjar karena pasien bilang tidak ada benjolan.",
              "feedback": "Kurang tepat. Kelenjar kecil sering tidak disadari pasien; palpasi tetap wajib.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meraba leher dengan benar, tetapi aksila hanya sisi kanan.",
              "feedback": "Kurang lengkap. Aksila diperiksa bilateral.",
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
          "title": "Abdomen dan inguinal",
          "narration": "Pasien berbaring dengan lutut ditekuk; Anda berdiri di kanan pasien dan sudah menginspeksi perut dari samping dan atas tanpa menemukan benjolan.",
          "patient": "“Perut saya juga diperiksa, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Memperkusi batas hepar dan lien (Castell saat ekspirasi dan inspirasi dalam), memalpasi bimanual hepar, lien, dan ginjal, meraba limfonodi sekitar umbilikus serta inguinal kanan–kiri.",
              "feedback": "Tepat. Item 14–15 lengkap. Hasil: batas hepar normal, lien tetap timpani, organ dan kelenjar tidak teraba. Pada keluhan lemas dan pucat, menilai pembesaran hati–limpa dan kelenjar tetap penting.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Memperkusi lien hanya saat ekspirasi lalu langsung menyimpulkan normal.",
              "feedback": "Kurang tepat. Perkusi lien diulang saat inspirasi dalam; palpasi organ, limfonodi abdomen, dan inguinal juga belum dilakukan.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Langsung menekan kuat perut kiri atas dengan satu tangan saat pasien menahan napas.",
              "feedback": "Kurang tepat. Perkusi dilakukan sebelum palpasi, dan palpasi lien bimanual dengan tekanan lembut saat pasien menarik napas.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Inspeksi ekstremitas dan kuku",
          "narration": "Pasien menunjukkan kedua tangan dan kaki. Telapak tangan dan lipatan telapak tangan kanan–kiri tampak pucat dibanding tangan Anda, dasar kuku pucat; bentuk kuku normal, tidak ada hematoma.",
          "patient": "“Tangan saya memang sering kelihatan putih, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat telapak tangan, lipatan telapak tangan, dan dasar kuku pucat bilateral, bentuk kuku normal, tanpa hematoma, dan mengenali bahwa temuan ini bersama konjungtiva pucat sesuai dengan tanda anemia.",
              "feedback": "Tepat. Item 16 dilakukan lengkap dan temuan dikenali sebagai satu pola: pucat di beberapa tempat sesuai dengan anemia yang perlu dipastikan dengan pemeriksaan darah.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Mencatat kuku cekung seperti sendok karena pasien pucat.",
              "feedback": "Kurang tepat. Bentuk kuku di skenario ini normal; temuan dicatat sesuai yang terlihat, bukan yang diperkirakan.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Melihat tangan sekilas tanpa membandingkan dan tanpa memeriksa kaki.",
              "feedback": "Kurang lengkap. Ekstremitas atas dan bawah bilateral dinilai, termasuk kuku dan hematoma.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyampaikan hasil",
          "narration": "Pemeriksaan selesai. Anda merapikan pakaian pasien dan mencuci tangan.",
          "patient": "“Jadi saya sakit apa, Dok? Bahaya nggak?”",
          "choices": [
            {
              "id": "a",
              "text": "“Bu, bagian dalam kelopak mata, bibir, telapak tangan, dan kuku Ibu tampak pucat. Tanda seperti ini bisa menunjukkan kadar sel darah merah Ibu kurang, yang dapat membuat badan lemas. Kelenjar getah bening, hati, dan limpa Ibu tidak membesar. Untuk memastikan dan mencari penyebabnya, Ibu perlu pemeriksaan darah dan kontrol ke dokter, termasuk membicarakan menstruasi yang banyak tadi. Ada yang ingin Ibu tanyakan?”",
              "feedback": "Tepat. Temuan disampaikan dengan bahasa pasien, jujur tanpa menakut-nakuti, tidak menetapkan diagnosis pasti atau terapi, menyarankan pemeriksaan darah lanjutan, dan membuka kesempatan bertanya (item 17–18).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Ibu kena anemia defisiensi besi karena haid. Minum tablet besi tiga kali sehari.”",
              "feedback": "Kurang tepat. Penyebab dan jenis anemia belum bisa dipastikan dari pemeriksaan fisik, dan pemberian terapi tidak dinilai di station ini. Sampaikan temuan dan sarankan pemeriksaan darah.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tidak apa-apa, Bu, hanya kecapekan berdagang.”",
              "feedback": "Kurang tepat. Menyembunyikan temuan pucat tidak jujur dan dapat menunda pemeriksaan yang diperlukan.",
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
      "id": "osce-fase-1-anemia-limfe",
      "title": "OSCE FASE 1 Sistem Hematologi dan Imunologi",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, mengenalkan diri, menanyakan identitas, (nama, umur, alamat tempat tinggal, pekerjaan)",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menggali keluhan utama dan riwayat penyakit sekarang (onset penyakit, karakteristik keluhan utama, gejala penyerta, riwayat pengobatan) dan faktor yang memperberat dan memperingan",
          "competency": "MENGUMPULKAN INFORMASI: PENGGALIAN PERMASALAHAN"
        },
        {
          "id": "i3",
          "name": "Menggali faktor risiko (riwayat diet/gaya hidup, riwayat penyakit serupa pada keluarga/ lingkungan), riwayat penyakit kronik",
          "competency": "MENGUMPULKAN INFORMASI: PENGGALIAN PERMASALAHAN"
        },
        {
          "id": "i4",
          "name": "Melakukan penggalian permasalahan dengan sistematis menggunakan penalaran klinik yang tepat dan resume masalah",
          "competency": "MENGUMPULKAN INFORMASI: PENGGALIAN PERMASALAHAN"
        },
        {
          "id": "i5",
          "name": "Menyampaikan tujuan dan cara pemeriksaan serta meminta persetujuan pasien secara lisan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan dengan alcuta metode WHO",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Meminta pasien merespon pemeriksaan (saat menilai tekstur permukaan, ukuran, nyeri, faktor terkait tumor, dan perdarahan atau infeksi)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Melakukan inspeksi konjungtiva dan sklera (tanpa senter), mulut dan lidah (dengan senter) dengan cara yang tepat",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Melakukan inspeksi di area leher, area supraclavicula, hingga axilla bilateral (benjolan, warna kulit dan tanda inflamasi)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Melakukan pemeriksaan kelenjar limfe di leher dengan tepat pada posisi duduk dan membebaskan area pemeriksaan dari pakaian (palpasi pada occipital, cervicalis posterior, cervicalis superficial, supraclavicular, auricula posterior, cervicalis profundus, tonsilaris, submandibular, submentalis, auricula anterior)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Melakukan pemeriksaan kelenjar limfe axilla bilateral dengan tepat pada posisi pasien duduk dengan membebaskan area pemeriksaan dari pakaian (abduksi lengan sehingga fossa axillaris terekspos) pada area lateral, subscapularis, sentral dan pectoralis",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Meminta pasien berbaring dan membebaskan area abdomen dari pakaian, lengan di samping badan, lutut ditekuk dan dokter berdiri di kanan pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Inspeksi abdomen dengan cara berdiri mengamati dari samping dan atas regio abdomen (terutama menilai adanya benjolan di area abdomen)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i14",
          "name": "Melakukan perkusi hepar dan lien dengan prosedur yang tepat",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i15",
          "name": "Melakukan palpasi dengan cara yang benar untuk pembesaran hepar, lien, ginjal atau adanya limfonodi abdomen yang teraba, termasuk inguinal kanan dan kiri",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i16",
          "name": "Melakukan inspeksi ekstremitas superior-inferior bilateral termasuk kuku (terutama warna pucat, hematoma, dan bentuk kuku)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i17",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan hasil pemeriksaan kepada pasien dan menutup sesi pemeriksaan fisik.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i18",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 1 (Hematologi dan Imunologi) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Pemeriksaan Anemia & Kelenjar Limfe (2024)",
      "url": "https://drive.google.com/file/d/1WnCYIYoHhzo7FfzpZbHltqBSC-TwDPyK/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 1D – IPM 1 Pemeriksaan Anemia dan Kelenjar Limfe (2021), termasuk glosarium",
      "url": "https://drive.google.com/file/d/1oB8A1wHimOwgckhrdzywdUnghbVZllJ0/view"
    },
    {
      "title": "Slide Station 1D – IPM 1 Pemeriksaan Anemia dan Kelenjar Limfe (2021)",
      "url": "https://docs.google.com/presentation/d/1qMKsLKfYg-v5hETJOBaroquNB1YLA0BhCWUKfJ43-wQ/edit"
    }
  ]
};

export default content;

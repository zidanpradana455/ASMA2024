// Konten skill jantung. Pretest, materi, dan simulasi dari content-src/konten/jantung.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Pada orang dewasa normal, ictus cordis (pulsasi apeks jantung) umumnya ditemukan di…",
      "options": [
        "SIC 4 linea parasternal sinistra",
        "SIC 5, sedikit medial dari linea midclavicularis sinistra",
        "SIC 6 linea axillaris anterior sinistra",
        "SIC 2 linea parasternal sinistra"
      ],
      "answer": 1,
      "explanation": "Ictus cordis normal berada di SIC 5 sedikit medial dari linea midclavicularis sinistra. Ictus cordis tidak selalu terlihat, terutama pada pasien gemuk, sehingga perlu dipastikan dengan palpasi."
    },
    {
      "id": "q2",
      "question": "Area auskultasi katup aorta terletak di…",
      "options": [
        "SIC 2 linea parasternal sinistra",
        "SIC 4 linea parasternal sinistra",
        "SIC 5 linea midclavicularis sinistra",
        "SIC 2 linea parasternal dextra"
      ],
      "answer": 3,
      "explanation": "Katup aorta: SIC 2 parasternal dextra; pulmonal: SIC 2 parasternal sinistra; trikuspid: SIC 4 parasternal sinistra; mitral: SIC 5 linea midclavicularis sinistra. Pengecoh lain adalah area katup pulmonal, trikuspid, dan mitral."
    },
    {
      "id": "q3",
      "question": "Saat auskultasi jantung, cara yang diminta checklist untuk membedakan bunyi jantung I (S1) dari bunyi jantung II (S2) adalah…",
      "options": [
        "Tangan kiri meraba pulsasi a. carotis; S1 terdengar bersamaan dengan teraba pulsasi karotis",
        "Meminta pasien menahan napas lalu menghitung jumlah bunyi dalam satu menit",
        "Menganggap bunyi yang paling keras di setiap area selalu sebagai S1",
        "Meraba nadi radialis kedua tangan secara bersamaan"
      ],
      "answer": 0,
      "explanation": "Checklist meminta auskultasi sambil meraba karotis: tangan kanan memegang stetoskop, tangan kiri meraba a. carotis. S1 terdengar bersamaan dengan pulsasi karotis, sedangkan kekerasan bunyi berbeda-beda di tiap area sehingga tidak bisa dijadikan patokan."
    },
    {
      "id": "q4",
      "question": "Pada perkusi, batas kanan jantung normal terletak di…",
      "options": [
        "SIC 2 linea midclavicularis dextra",
        "SIC 5 linea midclavicularis dextra",
        "SIC 4 linea parasternal dextra",
        "SIC 4 linea axillaris anterior dextra"
      ],
      "answer": 2,
      "explanation": "Batas kanan jantung normal di SIC 4 linea parasternal dextra. SIC 2 linea midclavicularis dextra adalah titik awal perkusi untuk mencari batas paru–hati, bukan batas jantung."
    },
    {
      "id": "q5",
      "question": "Manakah teknik perkusi dinding dada yang benar?",
      "options": [
        "Seluruh telapak tangan kiri ditempelkan rapat pada dinding dada sebagai alas ketukan",
        "Hanya satu jari (yang diketuk) menempel di dinding dada, ketukan digerakkan dari pergelangan tangan, dan dilakukan di sela iga",
        "Ketukan digerakkan dari sendi siku agar suara lebih keras",
        "Ketukan dilakukan tepat di atas tulang iga agar suara lebih jelas"
      ],
      "answer": 1,
      "explanation": "Hanya jari pleksimeter yang menempel; jari lain yang ikut menempel meredam suara. Gerakan berasal dari pergelangan tangan, dan suara lebih jelas bila diketuk di sela iga, bukan di atas os costae."
    },
    {
      "id": "q6",
      "question": "Posisi pasien yang tepat untuk menilai tekanan vena jugularis (JVP) adalah…",
      "options": [
        "Berbaring dengan sandaran bed dinaikkan sekitar 45°, kepala sedikit menoleh ke kiri (menjauhi sisi yang diperiksa)",
        "Duduk tegak 90° dengan kepala menunduk",
        "Berbaring datar tanpa bantal dengan kepala menoleh ke kanan",
        "Berbaring miring ke kiri dengan kepala lurus"
      ],
      "answer": 0,
      "explanation": "Checklist meminta posisi semierect 45° dengan kepala menoleh ke arah berlawanan dari pemeriksa. Pemeriksa berada di kanan pasien dan menilai vena jugularis dextra, jadi pasien menoleh sedikit ke kiri."
    },
    {
      "id": "q7",
      "question": "Tinggi pulsasi vena jugularis diukur secara vertikal terhadap titik apa, dan berapa batas normalnya?",
      "options": [
        "Terhadap klavikula; normal ≤ 5 cm",
        "Terhadap angulus mandibula; normal ≤ 3 cm",
        "Terhadap processus xiphoideus; normal ≤ 3 cm",
        "Terhadap angulus sterni; normal ≤ 3 cm"
      ],
      "answer": 3,
      "explanation": "Jarak vertikal diukur dari angulus sterni ke titik tertinggi pulsasi vena jugularis; normalnya tidak lebih dari 3 cm. Angulus sterni dipakai karena letaknya kira-kira 5 cm di atas atrium kanan pada berbagai posisi, sehingga batas 3 cm setara dengan perkiraan tekanan vena sentral sekitar 8 cm H2O (3 + 5)."
    },
    {
      "id": "q8",
      "question": "Saat palpasi di area katup jantung, pemeriksa merasakan sensasi getaran halus di bawah telapak tangan. Temuan ini disebut…",
      "options": [
        "Heaving",
        "Ictus cordis",
        "Thrill",
        "Krepitasi"
      ],
      "answer": 2,
      "explanation": "Thrill adalah getaran yang teraba dan biasanya menyertai bising jantung yang keras. Heaving adalah dorongan kuat dan bertahan yang terasa mengangkat jari atau telapak pemeriksa (kuat angkat), misalnya pada beban berlebih ventrikel kiri."
    },
    {
      "id": "q9",
      "question": "Urutan pemeriksaan fisik jantung yang sesuai checklist adalah…",
      "options": [
        "Auskultasi – inspeksi – palpasi – perkusi – JVP",
        "Inspeksi – palpasi – perkusi – auskultasi – JVP",
        "Palpasi – inspeksi – auskultasi – perkusi – JVP",
        "JVP – auskultasi – perkusi – palpasi – inspeksi"
      ],
      "answer": 1,
      "explanation": "Checklist berurutan: inspeksi, palpasi, perkusi, auskultasi (sambil meraba karotis), lalu posisi 45° untuk JVP. Nilai tertinggi tiap item (3) hanya diberikan bila pemeriksaan lengkap, sistematis, dan tekniknya tepat."
    },
    {
      "id": "q10",
      "question": "Seorang pasien datang dengan nyeri dada saat bekerja yang membaik dengan istirahat. Hasil pemeriksaan fisik jantung Anda normal. Cara menyampaikan hasil yang paling tepat adalah…",
      "options": [
        "“Hasil pemeriksaan jantung Bapak hari ini dalam batas normal, tetapi keluhan nyeri dada saat bekerja tetap perlu diperiksa lebih lanjut, misalnya dengan rekam jantung, dan dikonsultasikan ke dokter.”",
        "“Jantung Bapak sehat, jadi nyeri dadanya tidak perlu dikhawatirkan lagi.”",
        "“Didapatkan S1 S2 tunggal reguler, tanpa murmur dan gallop, JVP tidak meningkat.”",
        "“Saya belum bisa menyampaikan apa pun, nanti Bapak tanyakan langsung ke dokter saja.”"
      ],
      "answer": 0,
      "explanation": "Hasil disampaikan dengan bahasa awam dan jujur: pemeriksaan fisik normal tidak menyingkirkan penyebab keluhan, sehingga pasien perlu pemeriksaan lanjutan atau rujukan. Istilah medis tanpa penjelasan tidak dipahami pasien, dan menenangkan secara berlebihan bisa membahayakan."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "anamnesis",
        "title": "Pembukaan, anamnesis singkat, dan resume",
        "body": "Stasiun dibuka dengan salam, perkenalan diri, dan menanyakan identitas pasien (item 1 checklist). Setelah itu checklist menilai eksplorasi keluhan utama dan riwayat penyakit sekarang dengan pertanyaan terbuka, lalu membuat resume. Mulailah dengan pertanyaan terbuka seperti “Apa yang Bapak rasakan?”, kemudian gali keluhan dengan kerangka OLDCARTS: onset, lokasi, durasi, karakter, faktor yang memperberat, faktor yang memperingan, pengobatan yang sudah dilakukan, dan tingkat keparahan (skala 0–10).\n\nLengkapi dengan riwayat penyakit dahulu (keluhan serupa, kencing manis, hipertensi, penyakit jantung, alergi, obat), riwayat keluarga, serta gaya hidup (merokok, alkohol, kopi/teh, olahraga, stres). Riwayat dahulu dan keluarga dapat ditanyakan bersamaan untuk menghemat waktu.\n\nAkhiri dengan resume: rangkum keterangan pasien lalu tanyakan apakah ada yang perlu dikoreksi atau ditambahkan. Waktu OSCE terbatas, jadi tidak perlu terlalu detail asalkan semua aspek tersentuh.",
        "keyPoints": [
          "Buka dengan pertanyaan terbuka, baru dilanjutkan pertanyaan terarah.",
          "OLDCARTS: Onset, Location, Duration, Characteristics, Aggravating, Relieving, Treatment, Severity.",
          "Resume diakhiri dengan memberi kesempatan pasien mengoreksi atau menambahkan."
        ],
        "steps": [
          "Memberi salam dan memperkenalkan diri",
          "Menanyakan identitas pasien (nama, usia)",
          "Menanyakan keluhan utama dengan pertanyaan terbuka",
          "Menggali riwayat penyakit sekarang (OLDCARTS)",
          "Menanyakan riwayat penyakit dahulu, keluarga, dan gaya hidup",
          "Membuat resume dan menanyakan apakah ada koreksi/tambahan"
        ],
        "redFlag": false
      },
      {
        "id": "tujuan-persiapan",
        "title": "Tujuan dan persiapan pemeriksaan",
        "body": "Pemeriksaan jantung bertujuan menilai bentuk dada, letak dan kekuatan ictus cordis, ada tidaknya thrill atau heaving, perkiraan ukuran jantung lewat batas-batasnya, bunyi jantung I dan II beserta ada tidaknya bising, serta tekanan vena jugularis (JVP). Urutannya: inspeksi – palpasi – perkusi – auskultasi – JVP.\n\nSetelah salam, identitas, dan anamnesis singkat (topik sebelumnya), cuci tangan 6 langkah WHO sebelum menyentuh pasien, lalu jelaskan tujuan dan apa saja yang akan dilakukan dan minta izin. Ulangi cuci tangan setelah pemeriksaan selesai.\n\nPasien berbaring telentang di bed periksa dengan dada terbuka; tutupi bagian tubuh yang tidak diperiksa dan jaga privasi, terutama pada pasien perempuan. Pemeriksa berdiri di sisi kanan pasien. Sebelum pemeriksaan jantung, slide sumber juga membahas kesan umum (kesadaran, ekspresi, status gizi, cara berjalan) dan tanda vital; lakukan bila diminta penguji, karena checklist stasiun ini menilai langsung pemeriksaan jantung dan JVP.",
        "keyPoints": [
          "Urutan baku: inspeksi → palpasi → perkusi → auskultasi → JVP.",
          "Pemeriksa berdiri di sisi kanan pasien.",
          "Cuci tangan sebelum DAN sesudah pemeriksaan.",
          "Dada pasien perlu terbuka, tetapi bagian lain tetap ditutup demi kenyamanan dan privasi."
        ],
        "steps": [
          "Mencuci tangan 6 langkah WHO sebelum memeriksa",
          "Menjelaskan tujuan dan langkah pemeriksaan, lalu meminta izin",
          "Meminta pasien membuka baju dan berbaring telentang, menutup bagian yang tidak diperiksa",
          "Berdiri di sisi kanan pasien dan menyiapkan alat"
        ],
        "redFlag": false
      },
      {
        "id": "inspeksi",
        "title": "Inspeksi: bentuk dada, kesimetrisan, ictus cordis",
        "body": "Amati dinding dada pasien dari sisi kanan, termasuk dengan melihat sejajar permukaan dada agar pulsasi kecil lebih mudah tampak. Nilai bentuk dan kesimetrisan dada serta kelainan kulit. Singkatan WISUDA dari slide membantu mengingat: Warna (jejas/lesi), Inflamasi, Simetrisitas, Ukuran, Deformitas (bentuk).\n\nCari pulsasi ictus cordis (pulsasi apeks jantung) di sekitar SIC 5, sedikit medial dari linea midclavicularis sinistra. Ictus cordis tidak selalu terlihat, terutama pada pasien yang gemuk, sehingga “tidak tampak” saat inspeksi belum tentu abnormal dan harus dikonfirmasi dengan palpasi.",
        "keyPoints": [
          "Normal: dada simetris, tidak ada jejas/deformitas; ictus cordis bisa tampak atau tidak tampak di SIC 5 medial linea midclavicularis sinistra.",
          "Contoh abnormal dasar: deformitas dinding dada, atau pulsasi apeks yang tampak di luar lokasi normal (lebih lateral atau lebih bawah).",
          "WISUDA: Warna, Inflamasi, Simetrisitas, Ukuran, Deformitas."
        ],
        "steps": [
          "Mengamati bentuk dan kesimetrisan dada",
          "Mengamati kulit dinding dada (warna, jejas, tanda inflamasi)",
          "Mencari pulsasi ictus cordis di sekitar SIC 5 linea midclavicularis sinistra"
        ],
        "redFlag": false
      },
      {
        "id": "palpasi",
        "title": "Palpasi: ictus cordis, thrill, heaving di area 4 katup",
        "body": "Palpasi ictus cordis di sekitar SIC 5 linea midclavicularis sinistra dengan 4 jari, lalu persempit area menjadi 3 jari dan akhirnya 2 jari untuk menentukan lokasinya. Bila belum teraba, minta pasien sedikit memiringkan tubuh ke kiri; posisi ini menggeser apeks ke lateral, jadi pakai hanya untuk membantu merasakan ictus, sedangkan lokasinya dilaporkan dari posisi telentang. Catat: teraba atau tidak, lokasi, kekuatan, serta ada tidaknya thrill atau heaving. Untuk menentukan SIC, hitung sela iga mulai dari angulus sterni: iga 2 melekat di angulus sterni, dan sela di bawahnya adalah SIC 2.\n\nLanjutkan palpasi dengan ujung jari atau telapak tangan pada area keempat katup: aorta (SIC 2 linea parasternal dextra), pulmonal (SIC 2 linea parasternal sinistra), trikuspid (SIC 4 linea parasternal sinistra), dan mitral (SIC 5 linea midclavicularis sinistra). Bila pasien mengeluh nyeri di suatu area, palpasi area itu paling akhir.\n\nThrill adalah sensasi getaran yang teraba dan biasanya menyertai bising jantung yang keras. Heaving adalah dorongan kuat dan bertahan yang terasa mengangkat jari pemeriksa (kuat angkat), misalnya akibat beban berlebih ventrikel kiri. Ictus cordis yang bergeser ke lateral dapat ditemukan pada pembesaran jantung (mis. gagal jantung atau kardiomiopati) atau deformitas dada; ictus yang tidak teraba bisa disebabkan lapisan lemak tebal atau paru yang mengembang berlebihan.",
        "keyPoints": [
          "Normal: ictus cordis teraba di SIC 5 sedikit medial linea midclavicularis sinistra, tidak kuat angkat; tidak ada thrill maupun heaving di keempat area katup.",
          "Contoh abnormal dasar: ictus cordis bergeser ke lateral (dan/atau ke bawah), teraba thrill, atau teraba heaving.",
          "Area katup: aorta SIC 2 PS dextra, pulmonal SIC 2 PS sinistra, trikuspid SIC 4 PS sinistra, mitral SIC 5 MCL sinistra."
        ],
        "steps": [
          "Meraba ictus cordis dengan 4 jari di sekitar SIC 5 linea midclavicularis sinistra",
          "Mempersempit palpasi menjadi 3 lalu 2 jari untuk menentukan lokasi ictus cordis",
          "Bila belum teraba, meminta pasien sedikit miring ke kiri lalu meraba ulang (lokasi tetap dilaporkan dari posisi telentang)",
          "Meraba area katup aorta (SIC 2 parasternal dextra)",
          "Meraba area katup pulmonal (SIC 2 parasternal sinistra)",
          "Meraba area katup trikuspid (SIC 4 parasternal sinistra)",
          "Meraba area katup mitral (SIC 5 linea midclavicularis sinistra)",
          "Menyebutkan ada/tidaknya thrill dan heaving"
        ],
        "redFlag": false
      },
      {
        "id": "perkusi",
        "title": "Perkusi: batas kanan, atas, dan bawah jantung",
        "body": "Dinding dada di atas paru umumnya terdengar sonor, sedangkan di atas jantung terdengar redup (dull). Perubahan sonor menjadi redup dipakai untuk memperkirakan batas, dan dengan demikian ukuran, jantung. Checklist meminta batas kanan, atas, dan bawah. Batas bawah jantung yang sebenarnya (permukaan diafragmatika) menyatu dengan redup hati sehingga tidak dapat dipisahkan dengan perkusi; yang ditentukan sebagai batas bawah adalah batas kiri-bawah di daerah apeks. Slide 2021 menyebut batas ini “batas kiri”.\n\nBatas kanan: mulai dari SIC 2 linea midclavicularis dextra, perkusi ke bawah sampai suara berubah dari sonor menjadi redup (batas paru–hati). Naik dua jari, lalu perkusi ke arah medial sampai suara sonor berubah menjadi redup; itulah batas kanan jantung, normalnya di SIC 4 linea parasternal dextra.\n\nBatas atas: perkusi dari atas ke bawah di linea parasternal sinistra sampai suara sonor berubah menjadi redup; normalnya di SIC 2 linea parasternal sinistra.\n\nBatas bawah (kiri-bawah): mulai dari linea axillaris anterior sinistra, perkusi ke bawah sampai suara sonor berubah (batas bawah paru kiri), naik dua jari, lalu perkusi ke medial sampai terdengar redup; normalnya di SIC 5 linea midclavicularis sinistra, kira-kira setinggi ictus cordis.\n\nTeknik: hanya jari pleksimeter yang menempel di dinding dada, ketukan digerakkan dari pergelangan tangan (bukan siku), dan ketuk di sela iga, bukan di atas tulang iga.",
        "keyPoints": [
          "Normal (sesuai slide): batas kanan SIC 4 linea parasternal dextra; batas atas SIC 2 linea parasternal sinistra; batas bawah (kiri-bawah) SIC 5 linea midclavicularis sinistra.",
          "Contoh abnormal dasar: batas kiri-bawah jantung bergeser ke lateral dari linea midclavicularis sinistra, sesuai kesan pembesaran jantung.",
          "Perkusi dari daerah sonor menuju daerah redup, bukan sebaliknya."
        ],
        "steps": [
          "Memperkusi dari SIC 2 linea midclavicularis dextra ke bawah sampai terdengar redup, naik dua jari",
          "Memperkusi ke medial untuk menentukan batas kanan jantung",
          "Memperkusi linea parasternal sinistra dari atas ke bawah untuk menentukan batas atas jantung",
          "Memperkusi dari linea axillaris anterior sinistra ke bawah, naik dua jari, lalu ke medial untuk menentukan batas bawah (kiri-bawah) jantung",
          "Menyebutkan letak batas-batas jantung yang ditemukan"
        ],
        "redFlag": false
      },
      {
        "id": "auskultasi",
        "title": "Auskultasi: S1, S2, dan bising sambil meraba karotis",
        "body": "Hangatkan stetoskop terlebih dahulu. Dengarkan secara berurutan di keempat area katup (aorta, pulmonal, trikuspid, mitral). Tangan kanan mengarahkan stetoskop, tangan kiri meraba pulsasi a. carotis. S1 adalah bunyi yang terdengar bersamaan dengan teraba pulsasi karotis; S2 menyusul sesudahnya.\n\nDi setiap area, tentukan S1 dan S2, nilai iramanya, dan dengarkan ada tidaknya bising (murmur) atau bunyi tambahan. Raba karotis dengan lembut, hanya pada satu sisi, di bagian bawah leher sebelah medial m. sternocleidomastoideus; hindari menekan kuat setinggi tepi atas kartilago tiroid (sinus karotis) karena dapat memperlambat denyut jantung.",
        "keyPoints": [
          "Normal: S1 dan S2 tunggal, irama reguler, tidak terdengar bising maupun bunyi tambahan.",
          "Contoh abnormal dasar: terdengar bising (murmur) di salah satu area katup; sebutkan di area mana bising paling jelas terdengar.",
          "S1 bersamaan dengan pulsasi karotis: inilah alasan checklist meminta auskultasi sambil meraba karotis."
        ],
        "steps": [
          "Menghangatkan stetoskop",
          "Meraba pulsasi a. carotis dengan tangan kiri",
          "Mendengarkan di area katup aorta (SIC 2 parasternal dextra)",
          "Mendengarkan di area katup pulmonal (SIC 2 parasternal sinistra)",
          "Mendengarkan di area katup trikuspid (SIC 4 parasternal sinistra)",
          "Mendengarkan di area katup mitral (SIC 5 linea midclavicularis sinistra)",
          "Menyebutkan S1, S2, irama, dan ada/tidaknya bising"
        ],
        "redFlag": false
      },
      {
        "id": "jvp",
        "title": "Tekanan vena jugularis (JVP)",
        "body": "Naikkan sandaran bed sehingga tubuh bagian atas membentuk sudut sekitar 45° (semierect), lalu minta pasien sedikit menoleh ke kiri, menjauhi sisi kanan yang diperiksa. Sesuaikan sudut bila perlu agar pulsasi vena jugularis tampak paling jelas di separuh bawah leher.\n\nTunjukkan lokasi vena jugularis dextra. Vena jugularis externa letaknya superfisial, berjalan menyilang di atas m. sternocleidomastoideus dari dekat angulus mandibula ke arah tengah klavikula, sehingga lebih mudah dilihat. Vena jugularis interna berada di bawah m. sternocleidomastoideus; pulsasinya paling mudah dicari di bagian bawah leher, di antara kepala sternal dan klavikular otot tersebut, tepat di atas klavikula. Vena jugularis interna lebih akurat menggambarkan tekanan atrium kanan, tetapi karena letaknya dalam, yang terlihat biasanya pulsasinya, bukan venanya.\n\nUkur jarak vertikal dari angulus sterni ke titik tertinggi pulsasi vena; normalnya tidak lebih dari 3 cm. Cara praktis: satu penggaris diletakkan tegak lurus di angulus sterni, penggaris lain mendatar dari puncak pulsasi sampai memotong penggaris pertama. Bila angka ini ditambah sekitar 5 cm (perkiraan jarak angulus sterni ke atrium kanan), hasilnya adalah perkiraan tekanan vena sentral; dengan batas 3 cm, nilai normalnya sekitar ≤ 8 cm H2O. Yang dinilai checklist adalah tinggi vertikal terhadap angulus sterni, jadi laporkan angka itu terlebih dahulu.",
        "keyPoints": [
          "Normal: tinggi pulsasi vena jugularis ≤ 3 cm di atas angulus sterni (sekitar ≤ 8 cm H2O bila ditambah 5 cm).",
          "Contoh abnormal dasar: pulsasi vena jugularis tinggi (> 3 cm di atas angulus sterni) menandakan peningkatan tekanan vena, misalnya pada gangguan jantung kanan.",
          "Ukuran yang dipakai adalah jarak vertikal, bukan jarak miring sepanjang leher."
        ],
        "steps": [
          "Menaikkan sandaran bed hingga sekitar 45°",
          "Meminta pasien sedikit menoleh ke kiri (berlawanan dari pemeriksa)",
          "Menunjukkan lokasi vena jugularis interna/externa dextra",
          "Menentukan titik tertinggi pulsasi vena jugularis",
          "Mengukur jarak vertikal titik tersebut terhadap angulus sterni dengan penggaris",
          "Menyebutkan hasil pengukuran JVP"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyampaikan hasil, edukasi, dan profesionalisme",
        "body": "Setelah selesai, persilakan pasien memakai baju kembali dan duduk, lalu cuci tangan. Simpulkan hasil pemeriksaan dan sampaikan dalam bahasa awam, mis. “Bentuk dada Bapak normal, letak dan ukuran jantung dalam batas normal, bunyi jantung teratur tanpa suara tambahan.” Bila ada temuan abnormal, sebutkan apa yang ditemukan dengan sederhana, jelaskan bahwa perlu pemeriksaan lanjutan, dan rujuk bila perlu.\n\nEdukasi sederhana dapat mengikuti SEHATI: Seimbangkan gizi, Enyahkan rokok, Hindari stres, Awasi tekanan darah, Teratur olahraga, Istirahat cukup. Sesuaikan dengan keluhan dan gaya hidup pasien dari anamnesis; misalnya pada nyeri dada yang muncul saat aktivitas, jenis olahraga ditentukan setelah evaluasi dokter, dan sampaikan tanda bahaya kapan pasien harus segera ke IGD.\n\nSepanjang stasiun, profesionalisme dinilai: berhati-hati agar tidak membahayakan pasien, memperhatikan kenyamanan, bekerja sesuai prioritas, menghormati pasien, dan mengetahui keterbatasan dengan merujuk atau berkonsultasi.",
        "keyPoints": [
          "Hasil normal tidak berarti keluhan pasien bisa diabaikan; keluhan yang mengarah ke jantung tetap perlu pemeriksaan lanjutan.",
          "Gunakan bahasa awam; hindari menyebut istilah seperti “S1 S2 tunggal” tanpa penjelasan.",
          "Edukasi SEHATI: Seimbangkan gizi, Enyahkan rokok, Hindari stres, Awasi tekanan darah, Teratur olahraga, Istirahat cukup."
        ],
        "steps": [
          "Mempersilakan pasien berpakaian kembali",
          "Mencuci tangan setelah pemeriksaan",
          "Menyimpulkan hasil pemeriksaan dan menyampaikannya dengan bahasa awam",
          "Menyarankan pemeriksaan lanjutan/rujukan bila diperlukan",
          "Memberikan edukasi gaya hidup sederhana",
          "Memberi kesempatan bertanya dan menutup pertemuan"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Kesalahan pada stasiun jantung biasanya bukan karena tidak tahu teori, tetapi karena langkah terlewat atau teknik kurang rapi. Periksa kembali daftar di bawah saat berlatih.\n\nIngat bahwa penguji menilai apa yang terlihat dan terdengar: sebutkan temuan setiap tahap secara singkat (“ictus cordis teraba di SIC 5 medial linea midclavicularis sinistra, tidak kuat angkat”) agar penguji tahu Anda benar-benar menilainya.",
        "keyPoints": [
          "Lupa cuci tangan sebelum atau sesudah pemeriksaan, atau memeriksa tanpa meminta izin.",
          "Memeriksa dari sisi kiri pasien atau membiarkan pasien terbuka tanpa penutup.",
          "Menebak lokasi SIC tanpa menghitung dari angulus sterni.",
          "Langsung menyimpulkan ictus cordis “tidak ada” tanpa mencoba memiringkan pasien ke kiri.",
          "Melaporkan lokasi ictus cordis dari posisi miring kiri, padahal posisi ini menggeser apeks ke lateral.",
          "Perkusi dengan seluruh telapak tangan menempel, ketukan dari siku, atau mengetuk di atas tulang iga.",
          "Stetoskop dingin, atau auskultasi tanpa meraba karotis sehingga S1 dan S2 tertukar.",
          "Meraba karotis kanan dan kiri bersamaan atau terlalu keras.",
          "Lupa mengubah posisi menjadi 45° dan meminta pasien menoleh sebelum menilai JVP, atau mengukur jarak miring sepanjang leher.",
          "Menyampaikan hasil dengan istilah medis tanpa penjelasan, atau menyatakan “jantung sehat” sehingga keluhan pasien diabaikan."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Stetoskop",
      "Penggaris atau pita ukur (untuk JVP)",
      "Bed periksa dengan sandaran yang dapat diatur",
      "Kain penutup/selimut",
      "Tisu dan kapas alkohol untuk membersihkan stetoskop",
      "Sfigmomanometer dan termometer (bila diminta memeriksa tanda vital)"
    ]
  },
  "simulasi": [
    {
      "id": "jantung-normal",
      "title": "Nyeri dada saat bekerja, pemeriksaan jantung normal",
      "intro": "Bapak Joko, 42 tahun, buruh bangunan, datang dengan keluhan nyeri dada yang menjalar ke bahu dan lengan kiri. Keluhan muncul terutama saat bekerja dan membaik saat istirahat. Tugas Anda: anamnesis singkat, pemeriksaan jantung lengkap termasuk JVP, lalu menyampaikan hasil dan edukasi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Pasien masuk dan duduk di depan meja Anda. Ia tampak sadar penuh dan tidak sesak.",
          "patient": "“Selamat pagi, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "“Selamat pagi, Pak. Saya dokter muda Rina yang akan memeriksa Bapak hari ini. Boleh saya tahu nama lengkap dan usia Bapak?”",
              "feedback": "Tepat. Salam, perkenalan diri, dan menanyakan identitas adalah item pertama checklist, sekaligus membangun rasa percaya pasien.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "“Pagi, Pak. Langsung saja, silakan buka baju dan berbaring di bed.”",
              "feedback": "Kurang tepat. Anda melewatkan perkenalan, identitas, anamnesis, dan izin. Mulailah dengan salam, perkenalan diri, dan menanyakan identitas.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "“Pagi, Pak. Bapak sakit apa?”",
              "feedback": "Kurang lengkap. Pertanyaan keluhan sudah terbuka, tetapi Anda belum memperkenalkan diri dan memastikan identitas pasien.",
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
          "title": "Anamnesis dan resume",
          "narration": "Pasien bercerita bahwa sudah sekitar dua minggu ia merasa nyeri dada seperti tertekan saat mengangkat material, lalu membaik bila ia beristirahat.",
          "patient": "“Dadanya seperti ketindihan, Dok, sampai ke bahu dan lengan kiri.”",
          "choices": [
            {
              "id": "a",
              "text": "Menggali keluhan dengan OLDCARTS, menanyakan riwayat hipertensi/kencing manis/penyakit jantung pada pasien dan keluarga serta kebiasaan merokok dan olahraga, lalu merangkum: “Jadi Bapak mengalami nyeri dada seperti tertindih sejak dua minggu… Apakah ada yang ingin dikoreksi atau ditambahkan?”",
              "feedback": "Tepat. Pertanyaan terbuka diikuti pertanyaan terarah, mencakup riwayat dahulu, keluarga, dan gaya hidup, lalu ditutup dengan resume yang memberi kesempatan pasien mengoreksi.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Bertanya beruntun dengan pertanyaan tertutup: “Nyerinya tajam? Sudah seminggu? Bapak merokok?” lalu langsung ke pemeriksaan.",
              "feedback": "Kurang tepat. Checklist meminta pertanyaan terbuka dan resume. Pertanyaan tertutup beruntun membuat informasi penting terlewat dan pasien tidak sempat bercerita.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan keluhan dengan lengkap, tetapi tidak merangkum dan langsung meminta pasien ke bed.",
              "feedback": "Hampir. Isi anamnesis sudah baik, tetapi resume adalah bagian yang dinilai. Rangkum dan tanyakan apakah ada yang perlu dikoreksi.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 2
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Persiapan sebelum memeriksa",
          "narration": "Anamnesis selesai. Anda akan memulai pemeriksaan fisik jantung.",
          "patient": "“Jadi sekarang saya diperiksa, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Mencuci tangan, menjelaskan bahwa Anda akan melihat, meraba, mengetuk, dan mendengarkan dada serta melihat pembuluh vena di leher, lalu meminta izin; setelah pasien setuju, memintanya membuka baju dan berbaring telentang dengan bagian lain ditutup, sementara Anda berdiri di sisi kanan pasien.",
              "feedback": "Tepat. Cuci tangan, penjelasan dan permintaan izin, serta posisi yang nyaman dengan privasi terjaga adalah item 3–5 checklist, dalam urutan yang sama. Pemeriksa berada di sisi kanan pasien.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta izin dan memosisikan pasien, tetapi langsung menyentuh dada tanpa cuci tangan.",
              "feedback": "Kurang tepat. Cuci tangan sebelum pemeriksaan wajib dan dinilai tersendiri. Lakukan cuci tangan 6 langkah WHO sebelum menyentuh pasien.",
              "scores": {
                "komunikasi": 2,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Mencuci tangan, lalu meminta pasien berbaring dan membuka baju tanpa menjelaskan apa yang akan dilakukan, dan berdiri di sisi kiri pasien.",
              "feedback": "Kurang tepat. Pasien berhak tahu dan menyetujui pemeriksaan. Selain itu, posisi pemeriksa yang dianjurkan adalah di sisi kanan pasien.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Inspeksi dan palpasi",
          "narration": "Dada tampak simetris tanpa jejas atau deformitas. Pulsasi ictus cordis tidak tampak jelas saat inspeksi.",
          "patient": "“Ada yang kelihatan aneh, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menyebutkan bahwa ictus cordis tidak tampak, lalu meraba dengan 4 jari di sekitar SIC 5 linea midclavicularis sinistra, mempersempit ke 2 jari, kemudian meraba area aorta, pulmonal, trikuspid, dan mitral untuk mencari thrill dan heaving.",
              "feedback": "Tepat. Ictus cordis yang tidak tampak belum tentu abnormal; palpasi memastikannya. Di pasien ini ictus cordis teraba di SIC 5 sedikit medial linea midclavicularis sinistra, tidak kuat angkat, tanpa thrill maupun heaving.",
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
              "text": "Menyimpulkan “ictus cordis tidak ada” karena tidak terlihat, lalu langsung ke perkusi.",
              "feedback": "Kurang tepat. Ictus cordis sering tidak tampak, terutama pada dinding dada tebal. Palpasi ictus cordis dan keempat area katup adalah item checklist tersendiri.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meraba ictus cordis dengan seluruh telapak tangan tanpa mempersempit area, dan tidak meraba area katup lainnya.",
              "feedback": "Kurang lengkap. Telapak tangan boleh untuk merasakan thrill/heaving, tetapi lokasi ictus cordis ditentukan dengan mempersempit ke 3 lalu 2 jari. Keempat area katup juga perlu diraba.",
              "scores": {
                "urutan": 1,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Perkusi batas jantung",
          "narration": "Anda bersiap memperkusi untuk menentukan batas-batas jantung.",
          "patient": "“Kenapa dada saya diketuk-ketuk, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan singkat bahwa ketukan membantu memperkirakan ukuran jantung, lalu memperkusi dari SIC 2 linea midclavicularis dextra ke bawah sampai redup, naik dua jari, ke medial untuk batas kanan; kemudian batas atas dan batas bawah (kiri-bawah), dengan satu jari pleksimeter di sela iga dan ketukan dari pergelangan tangan.",
              "feedback": "Tepat. Anda berkomunikasi sambil memeriksa dan memakai teknik yang benar. Hasil: batas kanan SIC 4 linea parasternal dextra, batas atas SIC 2 linea parasternal sinistra, batas bawah (kiri-bawah) SIC 5 linea midclavicularis sinistra, semuanya normal.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Memperkusi langsung di atas sternum dan tulang iga dengan ketukan dari siku.",
              "feedback": "Kurang tepat. Ketukan di atas tulang dan dari siku menghasilkan suara yang sulit dinilai. Perkusi di sela iga, hanya jari pleksimeter yang menempel, dan gerakan dari pergelangan tangan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Memperkusi dengan teknik benar, tetapi hanya mencari batas kanan jantung.",
              "feedback": "Kurang lengkap. Checklist meminta batas kanan, atas, dan bawah. Tentukan juga batas atas dan batas bawah (kiri-bawah) jantung.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Auskultasi",
          "narration": "Anda mengambil stetoskop untuk mendengarkan bunyi jantung.",
          "patient": "“Dok, stetoskopnya dingin, nggak?”",
          "choices": [
            {
              "id": "a",
              "text": "Menghangatkan stetoskop, lalu dengan tangan kiri meraba a. carotis kanan dan tangan kanan mendengarkan berurutan di area aorta, pulmonal, trikuspid, dan mitral, menentukan S1 sebagai bunyi yang bersamaan dengan pulsasi karotis.",
              "feedback": "Tepat. Ini sesuai checklist: auskultasi keempat area sambil meraba karotis. Hasil: S1 dan S2 tunggal, irama reguler, tidak terdengar bising.",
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
              "text": "Mendengarkan hanya di apeks tanpa meraba karotis, lalu menyimpulkan bunyi jantung normal.",
              "feedback": "Kurang tepat. Bunyi dan bising dapat berbeda di tiap area, jadi keempat area harus didengarkan. Tanpa meraba karotis, S1 dan S2 mudah tertukar.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Mendengarkan keempat area sambil meraba karotis kanan dan kiri bersamaan agar pulsasi lebih jelas.",
              "feedback": "Kurang aman. Karotis diraba lembut pada satu sisi saja; menekan kedua sisi bersamaan dapat mengganggu aliran darah ke otak.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 2
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menilai JVP",
          "narration": "Pemeriksaan dada selesai. Anda akan menilai tekanan vena jugularis.",
          "patient": "“Sekarang leher saya juga diperiksa, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan tujuannya, menaikkan sandaran bed sekitar 45°, meminta pasien sedikit menoleh ke kiri, menunjukkan lokasi vena jugularis dextra, lalu mengukur jarak vertikal puncak pulsasi terhadap angulus sterni dengan dua penggaris.",
              "feedback": "Tepat. Ini mencakup item 10–12 checklist. Hasil: puncak pulsasi sekitar 2 cm di atas angulus sterni, sehingga JVP tidak meningkat (normal ≤ 3 cm).",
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
              "text": "Menilai leher pasien dalam posisi berbaring datar dengan kepala lurus.",
              "feedback": "Kurang tepat. Pada posisi datar vena jugularis normal pun tampak terisi, sehingga penilaian tidak bermakna. Naikkan sandaran sekitar 45° dan minta pasien menoleh ke kiri.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Memosisikan 45°, tetapi mengukur panjang pulsasi miring di sepanjang leher dari klavikula.",
              "feedback": "Kurang tepat. Yang diukur adalah jarak vertikal dari angulus sterni ke puncak pulsasi, bukan panjang di sepanjang leher atau dari klavikula.",
              "scores": {
                "komunikasi": 1,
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
          "narration": "Pasien sudah berpakaian dan kembali duduk. Anda sudah mencuci tangan.",
          "patient": "“Jadi jantung saya bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Dari pemeriksaan tadi, bentuk dada, ukuran jantung, dan bunyi jantung Bapak dalam batas normal, tekanan pembuluh di leher juga normal. Tetapi nyeri dada saat bekerja tetap perlu diperiksa lebih lanjut, misalnya rekam jantung, dan dikonsultasikan ke dokter. Bila nyeri dada muncul saat istirahat, lebih lama dari biasanya, atau disertai keringat dingin dan sesak, segera ke IGD. Sambil menunggu, sebaiknya Bapak tidak merokok, makan seimbang, rutin cek tensi, dan cukup istirahat; untuk olahraga, tanyakan dulu jenis yang aman ke dokter. Ada yang ingin ditanyakan?”",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam dan jujur, keterbatasan pemeriksaan fisik diakui dengan menyarankan pemeriksaan lanjutan, pasien diberi tahu tanda bahaya, dan edukasi SEHATI disesuaikan: olahraga ditunda sampai dievaluasi karena nyerinya muncul saat beraktivitas.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Jantung Bapak sehat, nyerinya mungkin cuma capek. Tidak perlu periksa lagi.”",
              "feedback": "Berbahaya. Nyeri dada saat aktivitas yang membaik dengan istirahat perlu pemeriksaan lanjutan walaupun pemeriksaan fisik normal. Akui keterbatasan pemeriksaan dan sarankan rujukan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Ictus cordis di SIC 5 medial MCL sinistra, batas jantung normal, S1 S2 tunggal reguler tanpa murmur, JVP tidak meningkat.”",
              "feedback": "Kurang tepat untuk pasien. Laporan ini cocok untuk penguji atau rekam medis, tetapi pasien perlu penjelasan dalam bahasa awam, saran tindak lanjut, dan edukasi.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "jantung-ictus-bergeser",
      "title": "Sesak saat aktivitas dengan ictus cordis bergeser",
      "intro": "Ibu Sri, 58 tahun, mengeluh mudah sesak saat naik tangga sejak beberapa bulan terakhir. Ia mengaku punya tekanan darah tinggi sejak lama dan jarang kontrol. Salam, identitas, dan anamnesis sudah dilakukan. Lanjutkan dengan pemeriksaan jantung dan sampaikan temuan Anda.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Persiapan pemeriksaan",
          "narration": "Pasien perempuan, tampak sedikit cemas. Anda sudah mencuci tangan dan akan memulai pemeriksaan fisik.",
          "patient": "“Saya harus buka baju, Dok? Saya agak malu.”",
          "choices": [
            {
              "id": "a",
              "text": "“Ibu tidak perlu khawatir. Saya perlu memeriksa dada Ibu untuk menilai jantung, dan bagian yang tidak diperiksa akan saya tutup dengan kain. Apakah Ibu bersedia?” Lalu memeriksa dari sisi kanan pasien yang berbaring telentang.",
              "feedback": "Tepat. Anda menanggapi rasa malu pasien dengan empati, menjelaskan tujuan, meminta izin, dan menjaga privasi dengan kain penutup.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "“Harus, Bu, ini prosedurnya.” Lalu meminta pasien membuka seluruh pakaian atas tanpa penutup.",
              "feedback": "Kurang tepat. Kekhawatiran pasien perlu ditanggapi dengan empati, dan privasi harus dijaga dengan menutup bagian yang tidak diperiksa.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Mengizinkan pasien tetap berbaju dan memeriksa dari atas pakaian.",
              "feedback": "Kurang tepat. Inspeksi, palpasi, perkusi, dan auskultasi melalui pakaian tidak akurat. Jaga privasi dengan kain penutup, bukan dengan memeriksa dari atas baju.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Inspeksi",
          "narration": "Dada tampak simetris tanpa jejas. Tampak pulsasi di dinding dada kiri, tetapi letaknya tampak lebih ke samping dari yang biasa Anda temukan.",
          "patient": "“Itu yang berdenyut di dada saya kenapa, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Itu denyut ujung jantung, Bu. Saya akan memastikannya dengan meraba.” Lalu mencatat lokasi pulsasi yang tampak dan melanjutkan ke palpasi.",
              "feedback": "Tepat. Temuan inspeksi dicatat lalu dikonfirmasi dengan palpasi. Anda menenangkan pasien tanpa menyimpulkan terlalu dini.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "“Wah, letaknya tidak normal, Bu. Sepertinya jantung Ibu bengkak.”",
              "feedback": "Kurang tepat. Kesimpulan tidak boleh diambil dari inspeksi saja dan disampaikan sambil memeriksa, karena dapat membuat pasien cemas. Konfirmasi dulu dengan palpasi dan perkusi.",
              "scores": {
                "komunikasi": 0,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Mengabaikan pulsasi tersebut dan langsung ke perkusi.",
              "feedback": "Kurang tepat. Palpasi ictus cordis dan area katup terlewat, padahal checklist menilainya dan pulsasi yang tampak tidak biasa justru perlu dipastikan lokasinya.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Palpasi ictus cordis",
          "narration": "Pasien berbaring telentang. Dengan 4 jari lalu dipersempit ke 2 jari, ictus cordis teraba paling jelas di SIC 6, sekitar dua jari lateral dari linea midclavicularis sinistra. Tidak teraba thrill maupun heaving di keempat area katup.",
          "patient": "“Bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menghitung ulang sela iga dari angulus sterni untuk memastikan SIC, lalu menyimpulkan bahwa ictus cordis bergeser ke lateral dan ke bawah dari lokasi normal (SIC 5 medial linea midclavicularis sinistra).",
              "feedback": "Tepat. Konfirmasi SIC dengan menghitung dari angulus sterni mencegah salah lokasi. Ictus cordis yang bergeser ke lateral-bawah memberi kesan pembesaran jantung dan perlu dicocokkan dengan perkusi.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan ictus cordis normal karena masih teraba di dada kiri.",
              "feedback": "Kurang tepat. Lokasi normal ictus cordis adalah SIC 5 sedikit medial dari linea midclavicularis sinistra. Di SIC 6 lateral linea midclavicularis berarti bergeser.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menentukan SIC dengan memperkirakan dari letak puting susu, lalu mencatat ictus cordis di SIC 5.",
              "feedback": "Kurang tepat. Letak puting bervariasi, terutama pada perempuan, sehingga tidak dapat dipakai sebagai patokan. Hitung sela iga mulai dari angulus sterni.",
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
          "title": "Perkusi batas jantung",
          "narration": "Batas kanan jantung di SIC 4 linea parasternal dextra dan batas atas di SIC 2 linea parasternal sinistra. Saat perkusi ke medial untuk batas bawah (kiri-bawah), suara sonor sudah berubah menjadi redup sekitar dua jari lateral dari linea midclavicularis sinistra, kira-kira setinggi ictus cordis.",
          "patient": "“Masih lama, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Sebentar lagi, Bu.” Lalu mencatat bahwa batas kiri-bawah jantung bergeser ke lateral dari linea midclavicularis sinistra, sesuai dengan letak ictus cordis yang bergeser.",
              "feedback": "Tepat. Temuan perkusi konsisten dengan palpasi; keduanya memberi kesan pembesaran jantung ke kiri. Anda juga tetap menanggapi pasien.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengulang perkusi dengan ketukan lebih keras dari siku sampai batasnya “kembali” ke linea midclavicularis.",
              "feedback": "Kurang tepat. Mengubah teknik agar sesuai harapan bukan cara memeriksa. Ketukan dari siku justru membuat hasil kurang akurat. Laporkan temuan apa adanya.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Mencatat batas bawah sebagai normal karena batas kanan dan atas normal.",
              "feedback": "Kurang tepat. Setiap batas dinilai sendiri. Batas kiri-bawah di lateral linea midclavicularis sinistra adalah temuan yang perlu dicatat.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Auskultasi",
          "narration": "Stetoskop sudah dihangatkan. Anda mendengarkan keempat area katup sambil meraba karotis kanan. S1 dan S2 terdengar tunggal dan reguler, tidak terdengar bising.",
          "patient": "“Detak jantung saya teratur, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Iramanya teratur, Bu.” Lalu mencatat: S1 dan S2 tunggal, reguler, tidak terdengar bising di keempat area.",
              "feedback": "Tepat. Anda melaporkan auskultasi sesuai yang didengar dan menjawab pasien dengan sederhana. Tidak ada bising tidak menghapus temuan pergeseran ictus cordis dan batas kiri jantung.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Karena tidak ada bising, menyimpulkan seluruh pemeriksaan jantung normal.",
              "feedback": "Kurang tepat. Auskultasi normal tidak membatalkan temuan palpasi dan perkusi. Kesimpulan harus menggabungkan semua temuan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 2,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menambahkan dugaan adanya bising karena jantung terasa membesar, walaupun tidak terdengar.",
              "feedback": "Kurang tepat. Jangan mengarang temuan. Laporkan apa yang benar-benar terdengar.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menilai JVP",
          "narration": "Anda menaikkan sandaran bed sekitar 45° dan meminta pasien sedikit menoleh ke kiri. Puncak pulsasi vena jugularis dextra terlihat sekitar 2 cm di atas angulus sterni.",
          "patient": "“Leher saya juga diukur, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Iya, Bu, untuk melihat tekanan di pembuluh darah balik.” Lalu menunjukkan lokasi vena jugularis dextra dan mencatat JVP sekitar 2 cm di atas angulus sterni, tidak meningkat.",
              "feedback": "Tepat. Posisi, lokasi vena, dan cara ukur sudah benar. Nilai ≤ 3 cm di atas angulus sterni berarti JVP tidak meningkat.",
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
              "text": "Mencatat JVP meningkat karena ictus cordis sudah bergeser.",
              "feedback": "Kurang tepat. Setiap temuan dinilai dari pemeriksaannya sendiri. Pulsasi 2 cm di atas angulus sterni masih dalam batas normal.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Melewati JVP karena waktu hampir habis.",
              "feedback": "Kurang tepat. Posisi 45°, menunjukkan vena jugularis, dan mengukur tingginya adalah tiga item checklist tersendiri.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyampaikan temuan abnormal",
          "narration": "Pasien sudah berpakaian dan duduk kembali. Anda sudah mencuci tangan.",
          "patient": "“Hasilnya bagaimana, Dok? Jantung saya baik-baik saja?”",
          "choices": [
            {
              "id": "a",
              "text": "“Dari pemeriksaan tadi, denyut ujung jantung Ibu teraba lebih ke samping dan lebih ke bawah dari biasanya, dan dari ketukan, jantung Ibu juga tampak lebih lebar ke kiri. Ini bisa menandakan jantung Ibu lebih besar dari biasanya, tetapi pemeriksaan dengan tangan dan stetoskop belum bisa memastikannya. Bunyi jantung teratur dan tekanan di pembuluh leher normal. Untuk memastikannya, Ibu perlu pemeriksaan lanjutan seperti rontgen dada, rekam jantung, atau USG jantung, jadi saya akan merujuk Ibu ke dokter.”",
              "feedback": "Tepat. Temuan abnormal disampaikan dengan jujur dalam bahasa awam, tanpa menakut-nakuti dan tanpa mendiagnosis berlebihan, disertai rujukan untuk pemeriksaan lanjutan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "“Ibu terkena gagal jantung dan harus segera minum obat jantung.”",
              "feedback": "Kurang tepat. Pemeriksaan fisik saja belum cukup untuk menegakkan diagnosis atau memutuskan terapi. Sampaikan temuan dan rujuk untuk pemeriksaan lanjutan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "“Semuanya baik-baik saja, Bu, tidak perlu khawatir.”",
              "feedback": "Kurang tepat. Menyembunyikan temuan abnormal membuat pasien kehilangan kesempatan diperiksa lebih lanjut. Sampaikan dengan tenang dan jujur.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Edukasi dan penutup",
          "narration": "Pasien memahami penjelasan Anda dan bertanya apa yang bisa ia lakukan sambil menunggu pemeriksaan lanjutan.",
          "patient": "“Terus saya harus bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menyarankan rutin memeriksa dan mengontrol tekanan darah sesuai anjuran dokter, makan seimbang dan mengurangi garam, tidak merokok, beristirahat cukup, serta segera ke fasilitas kesehatan bila sesak memberat, sesak saat berbaring, atau kaki membengkak; lalu menanyakan apakah ada yang belum jelas.",
              "feedback": "Tepat. Edukasi sederhana dan relevan dengan riwayat hipertensi pasien, disertai tanda kapan harus segera berobat, dan diakhiri dengan kesempatan bertanya.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "Menyarankan pasien olahraga berat setiap hari agar jantungnya kuat.",
              "feedback": "Kurang tepat. Pada pasien yang sesak saat aktivitas dan ada kesan pembesaran jantung, jenis dan intensitas aktivitas perlu ditentukan setelah evaluasi dokter. Berikan edukasi umum yang aman.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Nanti dokter yang menjelaskan, Bu.” Lalu menutup pertemuan.",
              "feedback": "Kurang tepat. Edukasi sederhana adalah item checklist tersendiri. Berikan saran gaya hidup dasar dan tanda bahaya sebelum menutup.",
              "scores": {
                "komunikasi": 0,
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
      "id": "osce-fase-1-jantung",
      "title": "OSCE Pemeriksaan Jantung",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, memperkenalkan diri, menanyakan identitas",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi keluhan utama dan riwayat penyakit sekarang menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i4",
          "name": "Menjelaskan maksud tujuan dari pemeriksaan, tindakan/ pemeriksaan yang akan dilakukan dan meminta ijin untuk melakukannya",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Memposisikan pasien dengan mempertimbangkan aspek kenyamanan pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Inspeksi : melihat bentuk, kesimetrisan dada dan pulsasi ictus cordis",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Palpasi : merasakan pulsasi, thrill, heaving pada area 4 katup jantung ictus cordis",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Perkusi : mencari batas jantung kanan, atas dan bawah",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Auskultasi : mendengar S1 dan S2, ada/tidak bising jantung (sambil meraba karotis jantung)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Memposisikan pasien dengan posisi semierect 45∘ dan menoleh ke arah berlawanan dari pemeriksa",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Menunjukkan lokasi vena jugularis interna/eksterna dextra",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Mengukur ketinggian vertikal pulsasi vena jugularis terhadap angulus sternum",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i14",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i15",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 2 (Jantung) untuk peserta.pdf",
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
      "title": "Slide Station 2 – IPM 2 – Pemeriksaan Jantung (OSCE Fase I 2021)",
      "url": "https://docs.google.com/presentation/d/1Sk0mnS_jnKzdndfM6gRdnV1pRHssgF2LL0dXgGvATGM"
    },
    {
      "title": "Student Book I.1 – Skills Training Material (teknik dasar pemeriksaan fisik)",
      "url": "https://drive.google.com/file/d/1nw752OyAt2Yxmv7JtqVElEri_2WOHvX4/view"
    }
  ]
};

export default content;

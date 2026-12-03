// Konten skill lokomotor-pembalutan. Pretest, materi, dan simulasi dari content-src/konten/lokomotor-pembalutan.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Urutan pemeriksaan lokomotor (muskuloskeletal) dasar sesuai checklist adalah …",
      "options": [
        "Move – Look – Feel",
        "Look – Feel – Move",
        "Feel – Look – Move",
        "Look – Move – Feel"
      ],
      "answer": 1,
      "explanation": "Checklist menilai inspeksi, palpasi, lalu gerakan (Look, Feel, Move). Mengamati dulu sebelum menyentuh dan menggerakkan membuat temuan tidak terganggu dan pasien tidak kesakitan lebih dulu."
    },
    {
      "id": "q2",
      "question": "Cara paling tepat menilai suhu kulit di atas sendi yang dikeluhkan adalah …",
      "options": [
        "Menempelkan termometer aksila di atas sendi",
        "Menanyakan kepada pasien apakah sendinya terasa panas",
        "Meraba dengan ujung jari telunjuk hanya pada sendi yang sakit",
        "Meraba dengan punggung tangan dan membandingkannya dengan sendi yang sama di sisi sehat"
      ],
      "answer": 3,
      "explanation": "Punggung tangan lebih peka terhadap suhu. Perbandingan dengan sisi kontralateral diperlukan karena suhu kulit tiap orang berbeda; sendi yang lebih hangat daripada sisinya mengarah ke peradangan."
    },
    {
      "id": "q3",
      "question": "Saat palpasi (Feel) pada pasien yang mengeluh nyeri di satu titik, kapan titik yang paling nyeri diraba?",
      "options": [
        "Paling akhir, setelah area sekitarnya diperiksa dengan lembut",
        "Paling awal, agar lokasi nyeri segera pasti",
        "Tidak perlu diraba sama sekali karena sudah terlihat bengkak",
        "Bersamaan dengan gerakan pasif yang kuat"
      ],
      "answer": 0,
      "explanation": "Area yang paling nyeri diraba terakhir. Bila diraba pertama, pasien akan menegang dan menahan sakit sehingga pemeriksaan bagian lain sulit dinilai."
    },
    {
      "id": "q4",
      "question": "Pernyataan yang benar tentang pemeriksaan gerak (Move) adalah …",
      "options": [
        "Gerakan pasif selalu dilakukan lebih dulu agar pemeriksa bisa mengatur luas gerak",
        "Hanya sisi yang sakit yang digerakkan agar waktu efisien",
        "Pasien diminta bergerak aktif lebih dulu, lalu pemeriksa menggerakkan secara pasif dengan hati-hati, dan hasilnya dibandingkan dengan sisi sehat",
        "Gerakan pasif dipaksakan sampai mencapai luas gerak normal walaupun pasien kesakitan"
      ],
      "answer": 2,
      "explanation": "Gerak aktif menunjukkan seberapa jauh pasien mampu dan berani bergerak; gerak pasif dilakukan setelahnya dengan lembut dan dihentikan bila nyeri. Luas gerak selalu dibandingkan dengan sendi yang sama di sisi sehat."
    },
    {
      "id": "q5",
      "question": "Menurut glosarium checklist, perban yang tepat untuk dipasang pada stase ini adalah …",
      "options": [
        "Kasa gulung non-elastis lebar 2 inci",
        "Perban elastis (elastic bandage) berukuran 4 atau 6 inci",
        "Plester gulung yang ditempel melingkar langsung di kulit",
        "Kain segitiga yang diikat di atas sendi"
      ],
      "answer": 1,
      "explanation": "Glosarium checklist menyebut peserta memilih perban yang bersifat elastis berukuran 4 atau 6 inci. Perban elastis memberi kompresi dan topangan pada sendi yang cedera."
    },
    {
      "id": "q6",
      "question": "Prinsip memasang perban elastis pada pergelangan kaki yang benar adalah …",
      "options": [
        "Dimulai dari distal ke proksimal, tiap putaran menutupi sekitar ½–⅔ lebar putaran sebelumnya, tegangan rata, dan ujung jari kaki dibiarkan terbuka",
        "Dimulai dari proksimal (betis) ke distal, ditarik sekencang mungkin agar bengkak cepat turun",
        "Dimulai dari distal, tetapi seluruh jari kaki ikut dibalut agar tidak bengkak",
        "Hanya satu putaran tebal tepat di atas maleolus yang nyeri"
      ],
      "answer": 0,
      "explanation": "Membalut dari distal ke proksimal mencegah cairan terperangkap di distal. Tegangan yang rata tanpa lipatan dan jari kaki yang terbuka memungkinkan pemantauan sirkulasi setelah pembalutan."
    },
    {
      "id": "q7",
      "question": "Setelah perban terpasang, checklist meminta evaluasi di daerah distal. Yang dinilai adalah …",
      "options": [
        "Refleks fisiologis lutut dan pergelangan kaki",
        "Tekanan darah di lengan dan laju respirasi",
        "Kekuatan otot paha dan panjang tungkai",
        "Sensibilitas, pulsasi, waktu pengisian kapiler, suhu, dan pergerakan"
      ],
      "answer": 3,
      "explanation": "Item checklist menyebut lima hal: sensibilitas, pulsasi, waktu pengisian kapiler, suhu, dan pergerakan di distal. Semuanya menilai apakah perban terlalu kencang sehingga mengganggu sirkulasi atau saraf."
    },
    {
      "id": "q8",
      "question": "Dalam prinsip PRICE yang diedukasikan kepada pasien, huruf E berarti …",
      "options": [
        "Exercise: segera latihan berat agar sendi tidak kaku",
        "Evaluation: langsung foto rontgen pada semua pasien",
        "Elevation: meninggikan bagian yang cedera, sebaiknya lebih tinggi dari letak jantung",
        "Emergency: semua keseleo harus dibawa ke IGD"
      ],
      "answer": 2,
      "explanation": "PRICE = Protection, Rest, Ice, Compression, Elevation. Elevasi membantu mengurangi bengkak dengan memudahkan aliran balik cairan dari daerah yang cedera."
    },
    {
      "id": "q9",
      "question": "Pasien terkilir saat bermain basket (telapak kaki terlipat ke dalam). Tampak bengkak dan memar di sekitar maleolus lateral, teraba hangat, nyeri tekan di depan bawah maleolus lateral, dan gerak terbatas karena nyeri. Pola temuan ini paling sesuai dengan …",
      "options": [
        "Pergelangan kaki normal",
        "Cedera jaringan lunak (keseleo/sprain) ligamen sisi luar pergelangan kaki, perlu dinilai lebih lanjut bila ada tanda curiga patah tulang",
        "Peradangan sendi akibat infeksi bakteri yang pasti",
        "Kelemahan otot akibat gangguan saraf tepi"
      ],
      "answer": 1,
      "explanation": "Mekanisme terkilir ke dalam dengan bengkak, memar, dan nyeri tekan di sisi luar pergelangan kaki sesuai dengan cedera ligamen lateral. Pemeriksa menyampaikan pola temuan, bukan diagnosis pasti, dan merujuk bila ada nyeri tekan tulang atau pasien tidak dapat menumpu."
    },
    {
      "id": "q10",
      "question": "Sebelum memasang perban, hal yang paling tepat dilakukan adalah …",
      "options": [
        "Menyampaikan hasil pemeriksaan, menjelaskan tujuan dan cara pembalutan serta rasa yang mungkin timbul, lalu meminta persetujuan pasien",
        "Langsung membalut karena pasien datang untuk berobat sehingga dianggap setuju",
        "Meminta persetujuan tertulis dari keluarga tanpa menjelaskan kepada pasien",
        "Membalut dulu, lalu menjelaskan setelah selesai agar pasien tidak cemas"
      ],
      "answer": 0,
      "explanation": "Item 6 checklist menilai kesimpulan pemeriksaan fisik dan informed consent tindakan bandaging. Pasien dewasa yang sadar berhak mendapat penjelasan dan memberi persetujuan sendiri sebelum tindakan."
    }
  ],
  "materi": {
    "alat": [
      "Perban elastis (elastic bandage) 4 inci dan 6 inci",
      "Klip perban atau plester untuk mengunci ujung perban",
      "Tempat tidur periksa dan bantal/penyangga tungkai",
      "Kain penutup untuk menjaga privasi",
      "Pita ukur (meteran kain), bila perlu membandingkan lingkar tungkai",
      "Sabun dan air mengalir atau handrub berbasis alkohol"
    ],
    "topics": [
      {
        "id": "persiapan",
        "title": "Tujuan, persiapan, dan membuka interaksi",
        "body": "Stase ini menilai dua keterampilan: pemeriksaan lokomotor dasar (Look, Feel, Move) dan pemasangan perban elastis pada sendi yang cedera. Pada OSCE KKD 1, bagian lokomotor dan pemberian saran kepada pasien dipakai tanpa bagian pembalutan, jadi kuasai keduanya secara terpisah.\n\nPembukaan dinilai pada item komunikasi interpersonal: salam, menanyakan identitas, pertanyaan terbuka, dan membuat resume. Siapkan ruangan yang cukup terang, jaga privasi, dan pastikan sendi yang akan diperiksa beserta sendi yang sama di sisi sehat dapat terbuka.\n\nCuci tangan dinilai sebelum dan sesudah pemeriksaan fisik. Tangan yang hangat dan sikap yang hati-hati membuat pasien lebih nyaman dan lebih kooperatif saat sendinya diraba dan digerakkan.",
        "keyPoints": [
          "Identitas minimal: nama dan usia pasien, dikonfirmasi di awal",
          "Mulai anamnesis dengan pertanyaan terbuka (mis. “Apa yang bisa saya bantu?”)",
          "Cuci tangan sebelum DAN sesudah pemeriksaan fisik (item 4)",
          "Selalu buka dan periksa kedua sisi agar bisa dibandingkan"
        ],
        "steps": [
          "Menyiapkan alat dan memastikan perban elastis 4 dan 6 inci tersedia",
          "Mengucapkan salam dan memperkenalkan diri",
          "Menanyakan dan mengonfirmasi nama serta usia pasien",
          "Membuka anamnesis dengan pertanyaan terbuka",
          "Menjaga privasi dan memposisikan pasien dengan nyaman"
        ],
        "redFlag": false
      },
      {
        "id": "anamnesis",
        "title": "Anamnesis keluhan muskuloskeletal",
        "body": "Item 2 meminta eksplorasi keluhan utama dan riwayat penyakit sekarang, termasuk riwayat trauma, gejala penyerta, dan riwayat pengobatan, ditambah faktor risiko dan riwayat penyakit keluarga.\n\nPada cedera, tanyakan kapan dan bagaimana kejadiannya (mekanisme, mis. kaki terlipat ke dalam saat mendarat), apakah langsung bengkak, apakah masih bisa berjalan atau menumpu, dan apa yang sudah dilakukan atau diminum. Gejala penyerta yang penting: bengkak, memar, kaku, rasa baal atau kesemutan, dan bunyi saat cedera.\n\nAkhiri dengan resume singkat lalu jelaskan pemeriksaan yang akan dilakukan (item 3). Penjelasan ini juga menjadi permintaan izin pemeriksaan.",
        "keyPoints": [
          "Riwayat trauma: waktu, tempat, mekanisme, kemampuan menumpu setelahnya",
          "Gejala penyerta: bengkak, memar, kaku, baal/kesemutan, keterbatasan gerak",
          "Riwayat pengobatan: obat, pijat/urut, kompres yang sudah dilakukan",
          "Faktor risiko: cedera serupa sebelumnya, olahraga tanpa pemanasan, alas kaki; riwayat penyakit sendi dalam keluarga"
        ],
        "steps": [
          "Menggali keluhan utama: lokasi, sejak kapan, dan sifat nyeri",
          "Menanyakan riwayat trauma dan mekanismenya",
          "Menanyakan gejala penyerta (bengkak, memar, kaku, baal/kesemutan)",
          "Menanyakan riwayat pengobatan yang sudah dilakukan",
          "Menanyakan faktor risiko dan riwayat penyakit keluarga",
          "Menyimpulkan hasil anamnesis kepada pasien",
          "Menjelaskan pemeriksaan fisik yang akan dilakukan dan meminta izin"
        ],
        "redFlag": false
      },
      {
        "id": "lokomotor-look",
        "title": "Pemeriksaan lokomotor: Look (inspeksi)",
        "body": "Pemeriksaan lokomotor dinilai pada item 5 (inspeksi, palpasi, movement: Look, Feel, Move). Look dilakukan sebelum menyentuh pasien. Buka kedua sisi, mis. kedua lutut atau kedua pergelangan kaki, dan amati dari depan, samping, dan belakang bila perlu.\n\nPerhatikan kulit (kemerahan, memar, luka, bekas operasi), bentuk (bengkak, deformitas, perubahan kontur), posisi sendi, dan otot (tampak lebih kecil dibanding sisi lain). Bila pasien bisa berjalan, amati cara berjalannya.\n\nBila tampak perbedaan ukuran, lingkar tungkai dapat diukur dengan pita ukur pada jarak yang sama dari patokan tulang di kedua sisi. Pengukuran ini tidak disebut terpisah di checklist; lakukan bila diperlukan atau diminta penguji.",
        "keyPoints": [
          "Look sebelum Feel: jangan langsung menyentuh",
          "Kulit: kemerahan, memar, luka, bekas operasi",
          "Bentuk: bengkak, deformitas, posisi sendi; otot: tampak mengecil atau tidak",
          "Normal: kedua sisi simetris, tanpa bengkak, memar, atau deformitas"
        ],
        "steps": [
          "Mencuci tangan sebelum pemeriksaan fisik",
          "Membuka sendi yang dikeluhkan dan sendi yang sama di sisi sehat",
          "Menginspeksi kulit (warna, memar, luka, bekas operasi)",
          "Menginspeksi bentuk dan posisi sendi (bengkak, deformitas)",
          "Menginspeksi otot sekitar sendi dan membandingkan kiri–kanan",
          "Mengamati cara berjalan bila pasien mampu",
          "Mengukur lingkar tungkai kedua sisi dengan pita ukur bila tampak perbedaan ukuran"
        ],
        "redFlag": false
      },
      {
        "id": "lokomotor-feel",
        "title": "Pemeriksaan lokomotor: Feel (palpasi)",
        "body": "Sebelum meraba, beri tahu pasien dan minta ia memberi tahu bila terasa sakit. Lihat wajah pasien selama palpasi karena ekspresi nyeri sering lebih jujur daripada jawaban lisan.\n\nNilai suhu dengan punggung tangan dan bandingkan dengan sisi sehat. Raba nyeri tekan secara sistematis di sepanjang tulang dan jaringan lunak di sekitar sendi, serta nilai bengkak. Area yang paling nyeri diraba paling akhir. Pada cedera pergelangan kaki, raba juga tulangnya: tepi belakang dan ujung kedua maleolus, pangkal tulang telapak kaki ke-5, dan tulang navikular. Nyeri tekan di titik-titik ini atau pasien tidak mampu menapak beberapa langkah menjadi alasan foto rontgen (Ottawa ankle rules).\n\nPada cedera ekstremitas, raba juga denyut nadi di distal dan nilai rasa raba, karena hasil ini menjadi pembanding setelah perban dipasang.",
        "keyPoints": [
          "Suhu: punggung tangan, bandingkan dengan sisi sehat",
          "Nyeri tekan: sistematis, area paling nyeri terakhir, sambil melihat wajah pasien",
          "Bengkak: lunak/keras, terbatas di satu sisi atau mengelilingi sendi",
          "Normal: suhu sama dengan sisi lain, tidak ada nyeri tekan, tidak ada bengkak"
        ],
        "steps": [
          "Memberi tahu pasien sebelum meraba dan meminta ia menyampaikan bila sakit",
          "Menilai suhu kulit dengan punggung tangan dan membandingkan dengan sisi sehat",
          "Meraba nyeri tekan secara sistematis di sekitar sendi, area paling nyeri terakhir",
          "Menilai bengkak di sekitar sendi",
          "Meraba denyut nadi distal dan menilai rasa raba sebagai data awal"
        ],
        "redFlag": false
      },
      {
        "id": "lokomotor-move",
        "title": "Pemeriksaan lokomotor: Move (gerak aktif dan pasif)",
        "body": "Move menilai luas gerak sendi (range of motion). Mulailah dengan gerak aktif: contohkan gerakannya, lalu minta pasien melakukannya sendiri. Setelah itu lakukan gerak pasif: pemeriksa menggerakkan sendi dengan lembut sambil menopang tungkai, dan berhenti bila pasien kesakitan.\n\nBandingkan luas gerak dan rasa nyeri dengan sendi yang sama di sisi sehat. Gerak aktif yang terbatas tetapi gerak pasif penuh dapat terjadi bila pasien menahan gerak karena nyeri atau ada kelemahan otot; bila keduanya terbatas, masalahnya lebih mungkin di sendi itu sendiri.\n\nGerakan yang dinilai mengikuti sendinya. Lutut: fleksi dan ekstensi (ekstensi normal lurus penuh, fleksi normal sekitar 130–140°). Pergelangan kaki: dorsofleksi (sekitar 20°), plantarfleksi (sekitar 40–50°), inversi, dan eversi. Angka ini perkiraan; yang dinilai di OSCE terutama perbandingan dengan sisi sehat.",
        "keyPoints": [
          "Aktif dulu, baru pasif",
          "Pasif: topang tungkai, gerakkan pelan, hentikan bila nyeri",
          "Bandingkan luas gerak dan nyeri dengan sisi sehat",
          "Normal: luas gerak penuh, sama kiri–kanan, tanpa nyeri"
        ],
        "steps": [
          "Mencontohkan gerakan yang diminta",
          "Meminta pasien menggerakkan sendi secara aktif ke semua arah geraknya",
          "Menggerakkan sendi secara pasif dengan lembut sambil menopang tungkai",
          "Menanyakan dan mengamati nyeri selama gerakan",
          "Membandingkan luas gerak dengan sendi yang sama di sisi sehat"
        ],
        "redFlag": false
      },
      {
        "id": "lokomotor-hasil",
        "title": "Pemeriksaan lokomotor: menyimpulkan hasil dan memberi saran kepada pasien",
        "body": "Item 6 diawali dengan menyimpulkan hasil pemeriksaan fisik. Sampaikan temuan dengan bahasa awam, berurutan Look, Feel, Move, dan jelaskan artinya tanpa melebihkan diagnosis.\n\nBila normal, katakan bahwa sendi tidak bengkak, tidak hangat, tidak nyeri ditekan, dan dapat digerakkan penuh seperti sisi yang lain. Berikan saran yang sesuai: pemanasan dan peregangan sebelum olahraga, menambah beban latihan bertahap, alas kaki yang sesuai, dan kembali bila muncul nyeri, bengkak, atau sendi terasa goyah.\n\nBila ada temuan abnormal, sampaikan polanya (mis. “sesuai dengan cedera pada ikat sendi sisi luar pergelangan kaki”) dan bahwa dokter akan menilai lebih lanjut bila perlu, mis. foto rontgen bila ada nyeri tekan pada tulang atau pasien tidak bisa menumpu. Jangan menyatakan “pasti tidak patah” hanya dari pemeriksaan fisik.",
        "keyPoints": [
          "Normal: simetris, tidak bengkak/hangat/nyeri tekan, luas gerak penuh tanpa nyeri",
          "Contoh abnormal dasar: bengkak dan memar di sisi luar pergelangan kaki, hangat, nyeri tekan di depan bawah maleolus lateral, gerak terbatas karena nyeri",
          "Pakai bahasa awam dan sebut pola temuan, bukan diagnosis pasti",
          "Saran: pemanasan, peregangan, beban bertahap, kontrol bila keluhan muncul atau memburuk"
        ],
        "steps": [
          "Menyampaikan hasil Look, Feel, dan Move dengan bahasa awam",
          "Menjelaskan arti temuan tanpa melebihkan diagnosis",
          "Memberi saran sesuai temuan dan kapan perlu kembali ke dokter",
          "Memberi kesempatan pasien bertanya",
          "Mencuci tangan sesudah pemeriksaan fisik (bila dilanjutkan pembalutan, cuci tangan setelah tindakan selesai)"
        ],
        "redFlag": false
      },
      {
        "id": "pembalutan-pemasangan",
        "title": "Pembalutan (bandaging): informed consent, memilih dan memasang perban elastis",
        "body": "Item 6 diakhiri dengan informed consent tindakan bandaging: jelaskan tujuan (menekan bengkak dan menopang sendi), cara memasang, rasa tertekan yang wajar, lalu minta persetujuan. Item 7 menilai pemilihan perban; glosarium checklist meminta perban yang bersifat elastis berukuran 4 atau 6 inci.\n\nItem 8 menilai posisi dan metode. Posisikan pasien nyaman dengan tungkai disangga dan pergelangan kaki pada posisi netral (telapak kaki kira-kira tegak lurus tungkai). Balut dari distal ke proksimal: mulai dengan putaran melingkar sebagai jangkar di pangkal jari kaki, lanjutkan dengan putaran menyilang berbentuk angka delapan melewati pergelangan kaki, lalu putaran spiral ke arah tungkai bawah. Tiap putaran menutupi sekitar ½–⅔ lebar putaran sebelumnya.\n\nJaga tegangan tetap rata tanpa lipatan atau kerutan, biarkan ujung jari kaki terbuka untuk pemantauan, dan kunci ujung perban dengan klip atau plester di tempat yang tidak tertekan.",
        "keyPoints": [
          "Perban elastis 4 atau 6 inci (glosarium item 7)",
          "Pergelangan kaki posisi netral, tungkai disangga",
          "Distal → proksimal; tumpang tindih ½–⅔; tegangan rata; tanpa kerutan",
          "Ujung jari kaki dibiarkan terbuka"
        ],
        "steps": [
          "Menjelaskan tujuan, cara, dan rasa yang mungkin timbul saat pembalutan",
          "Meminta persetujuan pasien (informed consent) tindakan bandaging",
          "Memilih perban elastis berukuran 4 atau 6 inci",
          "Memposisikan pasien nyaman dengan pergelangan kaki pada posisi netral",
          "Memulai dengan putaran melingkar sebagai jangkar di bagian distal (pangkal jari kaki)",
          "Membalut pergelangan kaki dengan putaran menyilang berbentuk angka delapan",
          "Melanjutkan putaran spiral ke proksimal dengan tumpang tindih ½–⅔ lebar perban",
          "Menjaga tegangan rata tanpa lipatan dan membiarkan ujung jari kaki terbuka",
          "Mengunci ujung perban dengan klip atau plester"
        ],
        "redFlag": false
      },
      {
        "id": "pembalutan-evaluasi",
        "title": "Pembalutan: evaluasi kekencangan, neurovaskular distal, dan edukasi PRICE",
        "body": "Item 9 menilai bahwa perban tidak terlalu kencang atau kendor. Checklist menuliskan bahwa perban dapat menghambat mobilitas sendi: perban menopang sendi yang cedera dan membatasi gerak berlebihan (bukan membuat sendi kaku sepenuhnya seperti bidai; jari kaki tetap bebas bergerak), sementara glosarium menekankan perban tidak terlalu erat dan status neurovaskular distal tetap baik. Satu jari biasanya masih dapat diselipkan di bawah perban.\n\nItem 10 menilai evaluasi di distal: sensibilitas (raba jari kaki, bandingkan dengan sisi sehat), pulsasi (a. dorsalis pedis; bila tertutup perban, raba dengan lembut melalui balutan dan bandingkan dengan hasil sebelum pembalutan, sementara CRT dan warna jari kaki menjadi penanda utama), waktu pengisian kapiler pada kuku jari kaki (normal < 2 detik), suhu (punggung tangan), dan pergerakan jari kaki. Bila ada baal, pucat atau kebiruan, dingin, atau nyeri bertambah, longgarkan dan pasang ulang perban.\n\nItem 11 adalah edukasi PRICE: Protection (lindungi dari cedera ulang), Rest (istirahatkan), Ice (kompres es yang dibungkus kain sekitar 15–20 menit, tidak langsung ke kulit), Compression (perban elastis), dan Elevation (tinggikan tungkai, sebaiknya lebih tinggi dari jantung). Minta pasien kembali ke dokter bila nyeri atau bengkak memburuk, tidak bisa menumpu, atau jari kaki baal, pucat, atau dingin.",
        "keyPoints": [
          "Tidak terlalu kencang atau kendor; satu jari masih bisa masuk",
          "Lima hal di distal: sensibilitas, pulsasi, CRT, suhu, pergerakan",
          "PRICE: Protection, Rest, Ice, Compression, Elevation",
          "Kembali ke dokter bila memburuk, tidak bisa menumpu, atau jari baal/pucat/dingin"
        ],
        "steps": [
          "Memastikan perban tidak terlalu kencang atau kendor dan cukup menopang sendi",
          "Menilai sensibilitas jari kaki dan membandingkan dengan sisi sehat",
          "Meraba pulsasi a. dorsalis pedis dan membandingkan dengan hasil sebelum pembalutan",
          "Memeriksa waktu pengisian kapiler pada kuku jari kaki",
          "Menilai suhu dan meminta pasien menggerakkan jari kaki",
          "Menjelaskan prinsip PRICE kepada pasien",
          "Menjelaskan tanda yang mengharuskan pasien kembali ke dokter",
          "Mencuci tangan setelah tindakan dan merapikan pasien dengan sopan (profesionalisme)"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Sebagian besar nilai hilang bukan karena tidak tahu tekniknya, tetapi karena langkah terlewat saat terburu-buru. Item profesionalisme (hati-hati dan teliti, kenyamanan pasien, prioritas, rasa hormat) dinilai sepanjang stase.",
        "keyPoints": [
          "Langsung menggerakkan sendi sebelum Look dan Feel",
          "Tidak membuka dan membandingkan sisi sehat",
          "Meraba area paling nyeri pertama kali atau memaksa gerak pasif saat pasien kesakitan",
          "Lupa cuci tangan sesudah pemeriksaan fisik",
          "Menyatakan “pasti tidak patah tulang” atau diagnosis pasti lain hanya dari pemeriksaan fisik",
          "Membalut tanpa informed consent",
          "Memilih perban non-elastis atau membalut dari proksimal ke distal",
          "Menutup seluruh jari kaki sehingga sirkulasi tidak bisa dipantau",
          "Tidak mengevaluasi sensibilitas, pulsasi, CRT, suhu, dan gerak distal setelah membalut",
          "Edukasi PRICE tidak lengkap atau tidak menyebut kapan harus kembali"
        ],
        "steps": [],
        "redFlag": true
      }
    ]
  },
  "simulasi": [
    {
      "id": "lokomotor-normal",
      "title": "Pemeriksaan lokomotor lutut dengan temuan normal",
      "intro": "Seorang laki-laki 20 tahun akan mengikuti turnamen futsal kampus. Seminggu lalu lutut kanannya terasa pegal setelah latihan, tetapi keluhan sudah hilang. Penguji meminta Anda melakukan anamnesis singkat, pemeriksaan lokomotor lutut (Look, Feel, Move), lalu menyampaikan hasil dan saran kepada pasien. Tidak ada tindakan pembalutan pada kasus ini.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Pasien duduk di kursi di samping tempat tidur periksa.",
          "patient": "“Selamat siang, Dok. Saya cuma mau memastikan lutut saya aman untuk turnamen.”",
          "choices": [
            {
              "id": "a",
              "text": "Mengucapkan salam, memperkenalkan diri, mengonfirmasi nama dan usia, lalu bertanya, “Boleh diceritakan keluhan lututnya seperti apa?”",
              "feedback": "Tepat. Salam, identitas, dan pertanyaan terbuka adalah isi item komunikasi interpersonal.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung bertanya, “Lutut kanan sakit, ya? Iya atau tidak?”",
              "feedback": "Kurang tepat. Tanpa salam dan identitas, dan pertanyaan tertutup membatasi cerita pasien. Mulailah dengan salam, konfirmasi identitas, lalu pertanyaan terbuka.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Meminta pasien langsung berbaring dan melepas celana panjangnya.",
              "feedback": "Kurang tepat. Pemeriksaan tanpa pembukaan dan penjelasan mengabaikan komunikasi dan kenyamanan pasien.",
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
          "title": "Menggali riwayat",
          "narration": "Pasien bercerita bahwa pegal muncul setelah latihan dua jam tanpa pemanasan dan hilang dalam dua hari.",
          "patient": "“Sekarang sudah tidak sakit sama sekali, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan riwayat trauma (jatuh, terkilir, terbentur), gejala penyerta (bengkak, kaku, lutut terasa goyah atau terkunci), obat atau urut yang sudah dilakukan, riwayat cedera sebelumnya, dan penyakit sendi dalam keluarga.",
              "feedback": "Tepat. Ini mencakup seluruh isi item 2: riwayat trauma, gejala penyerta, pengobatan, faktor risiko, dan riwayat keluarga.",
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
              "text": "Karena sudah tidak sakit, langsung menyatakan lututnya sehat tanpa bertanya lagi.",
              "feedback": "Kurang tepat. Keluhan yang sudah hilang tetap perlu digali; riwayat trauma atau lutut goyah bisa mengubah penilaian.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Hanya menanyakan obat apa yang diminum.",
              "feedback": "Belum lengkap. Riwayat pengobatan hanya satu bagian; trauma, gejala penyerta, faktor risiko, dan riwayat keluarga juga dinilai.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menyimpulkan dan menyiapkan pemeriksaan",
          "narration": "Tidak ada riwayat trauma, bengkak, maupun lutut terkunci. Anda siap memeriksa.",
          "patient": "“Jadi lutut saya mau diperiksa bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menyimpulkan anamnesis, menjelaskan bahwa kedua lutut akan dilihat, diraba, dan digerakkan, meminta izin, mencuci tangan, lalu meminta pasien membuka kedua lutut dengan privasi terjaga.",
              "feedback": "Tepat. Resume, penjelasan pemeriksaan (item 3), cuci tangan sebelum pemeriksaan (item 4), dan membuka kedua sisi untuk perbandingan.",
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
              "text": "Meminta pasien menggulung celana hanya di lutut kanan karena kiri tidak dikeluhkan.",
              "feedback": "Kurang tepat. Tanpa membuka sisi kiri, Anda tidak punya pembanding untuk Look, Feel, dan Move. Cuci tangan dan penjelasan juga terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menjelaskan pemeriksaan dan membuka kedua lutut, tetapi lupa mencuci tangan.",
              "feedback": "Hampir. Cuci tangan sebelum dan sesudah pemeriksaan fisik adalah item tersendiri (item 4).",
              "scores": {
                "komunikasi": 2,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Look",
          "narration": "Pasien berbaring dengan kedua lutut terbuka.",
          "patient": "“Sudah, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menekan lutut kanan untuk mencari titik nyeri.",
              "feedback": "Kurang tepat. Look dilakukan sebelum menyentuh. Mengamati dulu mencegah temuan terlewat dan pasien tidak langsung tidak nyaman.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "b",
              "text": "Mengamati kedua lutut dari depan dan samping: warna kulit, memar atau luka, bengkak, deformitas, dan otot paha, lalu membandingkan kiri dan kanan.",
              "feedback": "Tepat. Kedua lutut tampak simetris, tanpa kemerahan, bengkak, deformitas, maupun otot yang mengecil: temuan normal.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Melihat lutut kanan sekilas lalu langsung meminta pasien menekuk lutut.",
              "feedback": "Kurang lengkap. Inspeksi perlu sistematis (kulit, bentuk, otot) dan dibandingkan dengan sisi kiri sebelum masuk ke Feel.",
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
          "title": "Feel",
          "narration": "Anda akan meraba lutut.",
          "patient": "“Tangan Dokter nanti jangan terlalu keras, ya.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi tahu pasien, menilai suhu kedua lutut dengan punggung tangan, lalu meraba nyeri tekan dan bengkak di sekitar lutut secara sistematis sambil melihat wajah pasien.",
              "feedback": "Tepat. Suhu sama kiri–kanan, tidak ada nyeri tekan, tidak ada bengkak: temuan normal. Melihat wajah pasien membantu menangkap nyeri.",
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
              "text": "Menilai suhu dengan ujung jari hanya pada lutut kanan.",
              "feedback": "Kurang tepat. Suhu dinilai dengan punggung tangan dan dibandingkan dengan sisi sehat; tanpa pembanding, “hangat” tidak bisa dinilai.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Meraba dengan kuat tanpa memberi tahu agar cepat selesai.",
              "feedback": "Kurang tepat. Palpasi dilakukan lembut setelah memberi tahu pasien; ini juga bagian dari profesionalisme dan kenyamanan pasien.",
              "scores": {
                "komunikasi": 0,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Move",
          "narration": "Anda menilai luas gerak lutut.",
          "patient": "“Saya harus gerak bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Langsung menekuk lutut pasien sekuat-kuatnya untuk melihat batasnya.",
              "feedback": "Kurang tepat. Mulailah dengan gerak aktif, lalu gerak pasif yang lembut; gerak pasif yang dipaksakan bisa menyakiti pasien.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "b",
              "text": "Hanya meminta pasien menekuk lutut kanan sekali.",
              "feedback": "Belum lengkap. Ekstensi juga dinilai, gerak pasif perlu dilakukan, dan hasilnya dibandingkan dengan lutut kiri.",
              "scores": {
                "urutan": 1,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Mencontohkan gerakan, meminta pasien menekuk dan meluruskan kedua lutut secara aktif, lalu menggerakkannya secara pasif dengan lembut sambil menopang tungkai dan menanyakan nyeri.",
              "feedback": "Tepat. Fleksi dan ekstensi penuh, sama kiri–kanan, tanpa nyeri, baik aktif maupun pasif: luas gerak normal.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyampaikan hasil dan saran",
          "narration": "Pemeriksaan selesai. Pasien duduk kembali.",
          "patient": "“Jadi lutut saya bagaimana, Dok? Boleh ikut turnamen?”",
          "choices": [
            {
              "id": "a",
              "text": "“Lutut Anda baik-baik saja” lalu mempersilakan pasien keluar.",
              "feedback": "Belum cukup. Hasil perlu dijelaskan (Look, Feel, Move) dan saran pencegahan diberikan; cuci tangan sesudah pemeriksaan juga terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "b",
              "text": "Menjelaskan bahwa kedua lutut tidak bengkak, tidak hangat, tidak nyeri ditekan, dan dapat digerakkan penuh tanpa nyeri; menyarankan pemanasan dan peregangan, menambah beban latihan bertahap, alas kaki yang sesuai, dan kembali bila nyeri, bengkak, atau lutut terasa goyah; lalu mencuci tangan.",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam, saran sesuai keluhan, dan cuci tangan sesudah pemeriksaan dilakukan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "Menyarankan pasien tidak ikut turnamen dan memakai perban elastis setiap latihan.",
              "feedback": "Kurang tepat. Temuan normal tidak mendukung larangan atau pembalutan. Saran harus sesuai dengan hasil pemeriksaan.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 0
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "keseleo-pembalutan",
      "title": "Pergelangan kaki terkilir: pemeriksaan lokomotor dan pembalutan elastis",
      "intro": "Seorang perempuan 22 tahun datang dua jam setelah kaki kirinya terkilir saat mendarat dari lompatan di lapangan basket. Penguji meminta Anda melakukan anamnesis, pemeriksaan lokomotor pergelangan kaki, memasang perban elastis, dan memberi edukasi. Fokus: mengenali dan menyampaikan pola temuan, bukan menentukan diagnosis pasti.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka dan menggali riwayat",
          "narration": "Pasien datang berjalan pincang, dibantu temannya, lalu duduk di tempat tidur periksa.",
          "patient": "“Dok, kaki kiri saya keseleo waktu main basket tadi.”",
          "choices": [
            {
              "id": "a",
              "text": "Salam, perkenalan, konfirmasi nama dan usia, pertanyaan terbuka, lalu menggali mekanisme cedera, bengkak dan memar, baal atau kesemutan, kemampuan menumpu, pengobatan yang sudah dilakukan, riwayat keseleo sebelumnya, dan riwayat keluarga.",
              "feedback": "Tepat. Pasien menjelaskan telapak kakinya terlipat ke dalam saat mendarat, langsung bengkak, masih bisa berjalan walau pincang, belum diobati, dan pernah keseleo di kaki yang sama setahun lalu.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung membalut pergelangan kaki karena keluhannya sudah jelas keseleo.",
              "feedback": "Kurang tepat. Pembalutan baru dilakukan setelah anamnesis, pemeriksaan Look–Feel–Move, kesimpulan, dan persetujuan pasien.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Salam dan identitas, lalu hanya bertanya, “Sakitnya di mana?”",
              "feedback": "Belum lengkap. Riwayat trauma, gejala penyerta, pengobatan, faktor risiko, dan riwayat keluarga belum digali (item 2).",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Resume dan persiapan pemeriksaan",
          "narration": "Anamnesis selesai.",
          "patient": "“Apa yang mau diperiksa, Dok? Masih sakit sekali.”",
          "choices": [
            {
              "id": "a",
              "text": "Menyimpulkan anamnesis, menjelaskan bahwa kedua pergelangan kaki akan dilihat, diraba, dan digerakkan dengan hati-hati, meminta izin, mencuci tangan, lalu membuka kedua kaki termasuk melepas kaus kaki.",
              "feedback": "Tepat. Resume dan penjelasan (item 3), cuci tangan (item 4), dan kedua sisi terbuka untuk perbandingan.",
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
              "text": "Mencuci tangan dan membuka kaki kiri saja tanpa penjelasan karena pasien kesakitan.",
              "feedback": "Kurang tepat. Pasien yang kesakitan justru perlu tahu apa yang akan dilakukan. Kaki kanan juga perlu dibuka sebagai pembanding.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menjelaskan pemeriksaan lalu memeriksa tanpa melepas sepatu pasien.",
              "feedback": "Kurang tepat. Bengkak, memar, dan kontur sendi tidak bisa dinilai tanpa membuka area yang diperiksa. Cuci tangan juga terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Look",
          "narration": "Kedua kaki terbuka. Tampak pergelangan kaki kiri lebih besar daripada kanan, dengan memar kebiruan di bawah dan depan maleolus lateral. Tidak ada luka terbuka maupun deformitas yang jelas.",
          "patient": "“Bengkaknya kelihatan sekali ya, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat hanya “pergelangan kaki kiri bengkak”.",
              "feedback": "Belum lengkap. Lokasi bengkak, memar, ada atau tidaknya luka dan deformitas, serta perbandingan dengan sisi kanan perlu dinilai.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "b",
              "text": "Langsung menekan maleolus lateral untuk memastikan bengkaknya.",
              "feedback": "Kurang tepat. Look selesai dulu sebelum menyentuh, dan area paling nyeri tidak diraba pertama kali.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Mengamati dan membandingkan kedua pergelangan kaki: bengkak dan memar di sekitar maleolus lateral kiri, tanpa luka terbuka dan tanpa deformitas yang jelas.",
              "feedback": "Tepat. Inspeksi sistematis dengan pembanding. Tidak ada luka terbuka, jadi pembalutan nanti tidak memerlukan dressing luka.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            }
          ]
        },
        {
          "id": "s4",
          "title": "Feel dan Move",
          "narration": "Anda melanjutkan ke palpasi dan pemeriksaan gerak.",
          "patient": "“Pelan-pelan ya, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menilai suhu kedua pergelangan kaki dengan punggung tangan, meraba nadi dan rasa raba di distal, meraba nyeri tekan pada tulang dan jaringan lunak mulai dari area yang jauh dari bengkak, dengan area di sekitar maleolus lateral paling akhir; lalu meminta gerak aktif, diikuti gerak pasif lembut dan berhenti bila nyeri, dibandingkan dengan kaki kanan.",
              "feedback": "Tepat. Ditemukan: kiri lebih hangat, nyeri tekan di depan bawah maleolus lateral, tidak ada nyeri tekan pada tulang (tepi belakang dan ujung kedua maleolus, pangkal tulang telapak kaki ke-5, tulang navikular), nadi distal teraba dan rasa raba baik; gerak aktif dan pasif terbatas karena nyeri, terutama inversi dan plantarfleksi.",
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
              "text": "Meraba langsung titik yang paling bengkak, lalu memutar pergelangan kaki secara pasif ke segala arah sampai penuh.",
              "feedback": "Kurang tepat. Area paling nyeri diraba terakhir, gerak aktif dilakukan dulu, dan gerak pasif dihentikan bila nyeri. Memaksa gerak bisa memperberat cedera.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meraba nyeri tekan dengan urutan yang benar, tetapi melewatkan pemeriksaan gerak karena pasien kesakitan.",
              "feedback": "Belum lengkap. Move tetap dinilai, minimal gerak aktif sebatas kemampuan pasien dan gerak pasif yang lembut, karena keduanya bagian dari item 5.",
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
          "title": "Menyimpulkan dan informed consent",
          "narration": "Pemeriksaan lokomotor selesai.",
          "patient": "“Kaki saya patah, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Kaki Anda patah, harus segera dioperasi.”",
              "feedback": "Kurang tepat. Temuan tidak mendukung pernyataan itu, dan menyatakan diagnosis berat tanpa dasar membuat pasien cemas.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "b",
              "text": "Menjelaskan dengan bahasa awam bahwa ada bengkak, memar, dan nyeri di sisi luar pergelangan kaki yang sesuai dengan cedera pada ikat sendi (keseleo); saat ini tidak ditemukan tanda yang mengarah ke patah tulang, tetapi pemeriksaan dengan tangan saja tidak bisa memastikannya sepenuhnya, sehingga perlu foto rontgen bila muncul nyeri pada tulang, tidak bisa menapak, atau keluhan tidak membaik. Lalu menjelaskan tujuan dan cara pemasangan perban elastis serta rasa tertekan yang wajar, dan meminta persetujuan.",
              "feedback": "Tepat. Ini isi item 6: kesimpulan pemeriksaan fisik yang tidak melebihkan diagnosis (patah tulang tidak dinyatakan pasti tidak ada) dan informed consent sebelum bandaging.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "“Cuma keseleo biasa,” lalu langsung mengambil perban.",
              "feedback": "Belum cukup. Temuan perlu dijelaskan dan persetujuan tindakan harus diminta sebelum membalut.",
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
          "title": "Memilih dan memasang perban",
          "narration": "Pasien setuju. Di meja tersedia kasa gulung 2 inci, perban elastis 4 inci, dan perban elastis 6 inci.",
          "patient": "“Silakan, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Memilih kasa gulung 2 inci dan membalut dari betis ke arah jari kaki.",
              "feedback": "Kurang tepat. Glosarium meminta perban elastis 4 atau 6 inci, dan arah balutan dari distal ke proksimal agar cairan tidak terperangkap di distal.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s7"
            },
            {
              "id": "b",
              "text": "Memilih perban elastis 4 inci, memposisikan pergelangan kaki netral dengan tungkai disangga, memulai putaran jangkar di pangkal jari kaki, membalut dengan putaran angka delapan melewati pergelangan kaki, lalu spiral ke proksimal dengan tumpang tindih ½–⅔, tegangan rata, jari kaki terbuka, dan ujung dikunci klip.",
              "feedback": "Tepat. Pemilihan perban (item 7) dan posisi serta metode pemasangan (item 8) sesuai.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "c",
              "text": "Memilih perban elastis 6 inci dan membalut dari distal ke proksimal, tetapi ikut menutup seluruh jari kaki agar rapi.",
              "feedback": "Hampir. Perbannya tepat, tetapi jari kaki harus dibiarkan terbuka agar warna, suhu, CRT, dan gerak distal bisa dipantau.",
              "scores": {
                "urutan": 2,
                "teknik": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Evaluasi setelah pembalutan",
          "narration": "Perban sudah terpasang.",
          "patient": "“Rasanya agak kencang, tapi enak, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Memastikan perban tidak terlalu kencang atau kendor (satu jari masih bisa masuk) dan cukup menopang sendi, lalu menilai sensibilitas jari kaki dibanding kanan, pulsasi a. dorsalis pedis, CRT kuku jari kaki, suhu, dan gerak jari kaki.",
              "feedback": "Tepat. Semua baik: rasa raba sama, nadi teraba, CRT < 2 detik, jari hangat dan dapat digerakkan. Ini isi item 9 dan 10.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Menganggap “agak kencang tapi enak” sudah cukup dan tidak memeriksa apa pun.",
              "feedback": "Kurang tepat. Rasa pasien tidak menggantikan evaluasi objektif sensibilitas, pulsasi, CRT, suhu, dan gerak di distal.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Hanya menekan kuku jari kaki untuk menilai CRT.",
              "feedback": "Belum lengkap. CRT hanya satu dari lima hal; sensibilitas, pulsasi, suhu, dan gerak juga dinilai, serta kekencangan perban.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Edukasi dan menutup",
          "narration": "Pasien bersiap pulang.",
          "patient": "“Di rumah saya harus bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan PRICE: lindungi kaki dari cedera ulang, istirahatkan, kompres es yang dibungkus kain sekitar 15–20 menit, pertahankan perban elastis, dan tinggikan kaki lebih tinggi dari jantung; meminta kembali bila nyeri atau bengkak memburuk, tidak bisa menumpu, atau jari kaki baal, pucat, atau dingin; lalu mencuci tangan dan berterima kasih.",
              "feedback": "Tepat. Edukasi PRICE dan kapan harus kembali (item 11), cuci tangan sesudah tindakan, dan sikap hormat (profesionalisme).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "Menyarankan kaki dikompres hangat dan diurut keras agar cepat sembuh.",
              "feedback": "Kurang tepat. Pada cedera akut, prinsip yang diajarkan adalah PRICE dengan kompres dingin; pengurutan keras dapat memperberat cedera.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Istirahat saja, nanti sembuh sendiri,” lalu pasien dipersilakan pulang.",
              "feedback": "Belum cukup. Komponen PRICE lain dan tanda yang mengharuskan kembali ke dokter tidak disampaikan; cuci tangan sesudah tindakan juga terlewat.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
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
      "id": "osce-fase-1-lokomotor-pembalutan",
      "title": "OSCE FASE 1 Basic Locomotor Examination And Bandaging",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi keluhan utama dan riwayat penyakit sekarang (riwayat trauma, gejala penyerta, riwayat pengobatan), faktor risiko, dan riwayat penyakit keluarga",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "Menyimpulkan hasil anamnesis dan menjelaskan pemeriksaan fisik yang akan dilakukan",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i4",
          "name": "Melakukan cuci tangan sebelum dan sesudah pemeriksaan fisik",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Pemeriksaan musculoskeletal inspeksi, palpasi, movement (Look, Feel dan Move)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan informed consent tindakan bandaging kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Memilih perban yang tepat",
          "competency": "TINDAKAN PEMASANGAN BANDAGE",
          "guide": "Peserta memilih elastic bandage berukuran 4 atau 6 inci Peserta memilih perban yang bersifat elastis"
        },
        {
          "id": "i8",
          "name": "Memasang perban dengan tepat (posisi, metode)",
          "competency": "TINDAKAN PEMASANGAN BANDAGE"
        },
        {
          "id": "i9",
          "name": "Memastikan perban tidak terlalu kencang atau kendor, serta memastikan perban dapat menghambat mobilitas sendi.",
          "competency": "TINDAKAN PEMASANGAN BANDAGE",
          "guide": "Pasca pemasangan elastic perban peserta memastikan perban tidak terlalu erat dan status neurovaskuler bagian distal tetap baik"
        },
        {
          "id": "i10",
          "name": "Melakukan evaluasi sensibilitas, pulsasi, waktu pengisian kapiler, suhu, dan pergerakan di daerah distal luka",
          "competency": "TINDAKAN PEMASANGAN BANDAGE"
        },
        {
          "id": "i11",
          "name": "Menyampaikan edukasi kepada pasien (Prinsip PRICE dan periksa kembali ke dokter jika diperlukan)",
          "competency": "EDUKASI"
        },
        {
          "id": "i12",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PROFESIONALISME",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 14 (Muskuloskeletal Exam dan Bandaging) untuk peserta.docx (2).pdf",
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
      "title": "Checklist OSCE Fase I – Basic Locomotor Examination, Dressing, and Bandaging (2024)",
      "url": "https://drive.google.com/file/d/1DvcpGoFLcCnoE0f7M1ksJVcmCo2FGSQm/view"
    },
    {
      "title": "Ceklis station 14 (Muskuloskeletal Exam dan Bandaging) untuk peserta – salinan teks bersih checklist 2024",
      "url": "https://drive.google.com/file/d/1BQ7vz9pml3z2syTTSbQsDOnq3V7k3LEj/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 14 – Basic Locomotor Examination and Bandaging (2022)",
      "url": "https://drive.google.com/file/d/1IBRiTvClpD9EeYqQoLttdGH2hOg43OF_/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 14 – Basic Locomotor examination and Dressing and bandaging (2021)",
      "url": "https://drive.google.com/file/d/1RgJOL84E2lAYHBCsNJUi6nzHCDp3ZQCB/view"
    },
    {
      "title": "Rangkuman materi Dressing, Bandaging, dan Splinting (prinsip pembalutan, teknik putaran, evaluasi neurovaskular)",
      "url": "https://docs.google.com/document/d/1XEOG5clQ1fCVKqjnWUB88bevsQT5-RmONW4VMzGSNUg/edit"
    }
  ]
};

export default content;

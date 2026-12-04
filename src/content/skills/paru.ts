// Konten skill paru. Pretest, materi, dan simulasi dari content-src/konten/paru.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Urutan pemeriksaan fisik paru anterior yang benar adalah …",
      "options": [
        "Palpasi – inspeksi – auskultasi – perkusi",
        "Auskultasi – inspeksi – palpasi – perkusi",
        "Inspeksi – palpasi – perkusi – auskultasi",
        "Inspeksi – perkusi – palpasi – auskultasi"
      ],
      "answer": 2,
      "explanation": "Pemeriksaan paru dilakukan berurutan inspeksi, palpasi, perkusi, lalu auskultasi, sesuai urutan di checklist. Mengamati dulu sebelum menyentuh membuat temuan inspeksi tidak terganggu."
    },
    {
      "id": "q2",
      "question": "Saat mengukur tekanan darah, setelah sistolik palpatoir didapat (nadi radialis tidak teraba lagi saat manset dipompa), manset kemudian dipompa sampai …",
      "options": [
        "Sekitar 30 mmHg di atas sistolik palpatoir, lalu diturunkan perlahan sambil mendengarkan bunyi Korotkoff",
        "Tepat setinggi sistolik palpatoir, lalu dikempiskan cepat",
        "Setinggi mungkin (300 mmHg) agar aman",
        "Sekitar 30 mmHg di bawah sistolik palpatoir supaya pasien tidak kesakitan"
      ],
      "answer": 0,
      "explanation": "Glosarium checklist meminta memompa sampai sistolik palpatoir + 30 mmHg, lalu menurunkan perlahan untuk mendengar bunyi Korotkoff sistolik dan diastolik. Cara ini mencegah sistolik terlewat tanpa memompa berlebihan."
    },
    {
      "id": "q3",
      "question": "Cara menghitung laju respirasi yang paling tepat pada pasien dengan napas teratur adalah …",
      "options": [
        "Memberi tahu pasien “Sekarang saya hitung napasnya, Pak” lalu menghitung selama 15 detik dikali 4",
        "Menanyakan kepada pasien berapa kali ia bernapas per menit",
        "Meletakkan stetoskop di dada dan menghitung selama 10 detik dikali 6",
        "Mengamati gerak dada dan perut sambil mengalihkan perhatian pasien, menghitung 30 detik lalu dikali 2"
      ],
      "answer": 3,
      "explanation": "Napas bisa dikendalikan secara sadar, jadi perhatian pasien dialihkan (mis. tetap memegang pergelangan tangan seolah menghitung nadi). Glosarium checklist: hitung 30 detik bila reguler lalu dikali 2."
    },
    {
      "id": "q4",
      "question": "Teknik perkusi tidak langsung (indirek) pada dinding dada yang benar adalah …",
      "options": [
        "Seluruh telapak tangan kiri diletakkan di dada lalu dipukul dengan kepalan tangan kanan",
        "Jari tengah tangan nondominan ditekan rapat di sela iga, lalu sendi interfalang distalnya diketuk dengan ujung jari tengah tangan dominan melalui gerakan pergelangan tangan",
        "Jari pleksimeter diletakkan longgar di atas tulang iga, lalu diketuk dengan gerakan siku",
        "Ujung jari tangan dominan mengetuk langsung kulit dada berkali-kali tanpa pleksimeter di sela iga"
      ],
      "answer": 1,
      "explanation": "Jari pleksimeter harus menempel rapat di sela iga (bukan di atas tulang), dan ketukan berasal dari pergelangan tangan yang lentur dengan jari pengetuk segera diangkat. Tekanan longgar atau ketukan dari siku menghasilkan bunyi yang tidak bisa dinilai."
    },
    {
      "id": "q5",
      "question": "Glosarium checklist menekankan ketepatan titik perkusi anterior untuk menilai apeks paru. Di mana apeks paru diperkusi dari depan?",
      "options": [
        "Di sela iga ke-5 linea midklavikularis",
        "Di atas prosesus xifoideus",
        "Di daerah di atas klavikula (fossa supraklavikula), dibandingkan kiri dan kanan",
        "Di linea aksilaris posterior setinggi sela iga ke-8"
      ],
      "answer": 2,
      "explanation": "Apeks paru menjulang sedikit di atas klavikula, sehingga dari depan dinilai di daerah supraklavikula. Perkusi kemudian dilanjutkan turun per sela iga sambil membandingkan sisi kiri dan kanan."
    },
    {
      "id": "q6",
      "question": "Bunyi perkusi normal di atas lapang paru adalah …",
      "options": [
        "Sonor",
        "Redup",
        "Pekak",
        "Timpani"
      ],
      "answer": 0,
      "explanation": "Jaringan paru yang berisi udara memberi bunyi sonor. Redup/pekak normal hanya di atas organ padat seperti jantung dan hati; timpani normal di atas lambung."
    },
    {
      "id": "q7",
      "question": "Suara napas yang normal terdengar di sebagian besar lapang paru perifer adalah …",
      "options": [
        "Suara napas bronkial",
        "Suara napas trakeal",
        "Wheezing halus",
        "Suara napas vesikuler"
      ],
      "answer": 3,
      "explanation": "Vesikuler (lembut, fase inspirasi lebih panjang daripada ekspirasi) adalah suara dasar normal di sebagian besar lapang paru. Bronkovesikuler normal di dekat bronkus besar (sela iga 1–2 parasternal), sedangkan bronkial/trakeal normal di atas trakea dan manubrium; wheezing adalah suara tambahan yang abnormal."
    },
    {
      "id": "q8",
      "question": "Pada paru kanan bawah ditemukan fremitus taktil menurun, perkusi redup, dan suara napas vesikuler melemah. Pola ini paling sesuai dengan …",
      "options": [
        "Paru normal",
        "Cairan di rongga pleura (efusi pleura)",
        "Konsolidasi (mis. pneumonia lobaris)",
        "Hiperinflasi paru"
      ],
      "answer": 1,
      "explanation": "Cairan di rongga pleura meredam getaran suara dan bunyi napas, sehingga fremitus dan suara napas menurun dan perkusi redup. Pada konsolidasi perkusi juga redup, tetapi fremitus biasanya meningkat dan dapat terdengar suara napas bronkial; pada hiperinflasi perkusi hipersonor."
    },
    {
      "id": "q9",
      "question": "Item profesionalisme pada checklist paru yang berkaitan dengan kenyamanan pasien saat auskultasi adalah …",
      "options": [
        "Meminta pasien menahan napas selama seluruh auskultasi",
        "Menempelkan stetoskop di atas baju agar tidak dingin",
        "Melakukan auskultasi secepat mungkin di satu titik saja",
        "Menghangatkan bagian stetoskop yang menempel ke kulit sebelum digunakan"
      ],
      "answer": 3,
      "explanation": "Checklist menilai kenyamanan pasien dengan menghangatkan stetoskop (mis. digosok di telapak tangan). Auskultasi di atas baju justru menimbulkan bunyi gesekan dan tidak dianjurkan."
    },
    {
      "id": "q10",
      "question": "Hasil pemeriksaan paru normal. Cara menyampaikan hasil yang paling sesuai dengan checklist adalah …",
      "options": [
        "“Bapak, dari pemeriksaan tadi, tensi, nadi, napas, dan suhu Bapak normal, paru-parunya juga mengembang sama kiri-kanan dan suara napasnya bersih. Ada yang ingin ditanyakan?”",
        "“Vesikuler kanan-kiri, ronkhi dan wheezing negatif, perkusi sonor, fremitus simetris.”",
        "“Hasilnya nanti dibaca dokter saja ya, Pak.”",
        "“Sepertinya normal, tapi saya kurang yakin.” lalu pemeriksa langsung pergi"
      ],
      "answer": 0,
      "explanation": "Checklist meminta menyimpulkan hasil dan menyampaikannya kepada pasien dengan bahasa pasien, lalu memberi kesempatan bertanya. Istilah medis tanpa penjelasan tidak dipahami pasien."
    }
  ],
  "materi": {
    "alat": [
      "Stetoskop",
      "Sfigmomanometer (tensimeter) dengan manset ukuran sesuai",
      "Termometer aksila (raksa atau digital)",
      "Jam dengan jarum detik",
      "Kapas alkohol/tisu untuk membersihkan termometer",
      "Cairan cuci tangan (handrub) atau wastafel dan sabun",
      "Kain/selimut penutup untuk menjaga privasi pasien"
    ],
    "topics": [
      {
        "id": "persiapan",
        "title": "Tujuan, persiapan, dan membuka interaksi",
        "body": "Pemeriksaan paru di station ini bertujuan menilai tanda vital dan keadaan paru dari sisi depan (anterior) secara sistematis: inspeksi, palpasi, perkusi, dan auskultasi. Langkah pemeriksaan fisik dapat disesuaikan dengan kasus yang diujikan, tetapi kerangka dasarnya tetap sama.\n\nSebelum menyentuh pasien, bangun hubungan (GREET): salam, perkenalkan diri, konfirmasi identitas pasien, dan tunjukkan sikap ramah serta empati. Jelaskan tujuan dan langkah pemeriksaan, minta izin, lalu posisikan pasien dengan nyaman. Cuci tangan dilakukan sebelum dan sesudah pemeriksaan — keduanya dinilai.\n\nUntuk paru anterior, pasien biasanya duduk tegak atau berbaring dengan dada terbuka sampai pinggang. Buka hanya bagian yang perlu dan tutup kembali bagian lain; pada pasien perempuan jaga privasi dengan kain penutup.",
        "keyPoints": [
          "GREET: salam, perkenalan diri, konfirmasi identitas, sikap non-verbal yang ramah",
          "Informed consent lisan: jelaskan apa yang akan dilakukan dan mengapa, lalu minta izin",
          "Cuci tangan sebelum DAN sesudah pemeriksaan",
          "Dada terbuka secukupnya, privasi dijaga, ruangan cukup terang dan hangat"
        ],
        "steps": [
          "Mengucapkan salam dan memperkenalkan diri",
          "Menanyakan dan mengonfirmasi identitas pasien",
          "Mencuci tangan sebelum pemeriksaan",
          "Menjelaskan tujuan dan langkah pemeriksaan dengan bahasa awam",
          "Meminta izin pasien untuk diperiksa",
          "Memposisikan pasien dengan nyaman dan membuka dada secukupnya dengan menjaga privasi"
        ],
        "redFlag": false
      },
      {
        "id": "tekanan-darah",
        "title": "Tanda vital: tekanan darah",
        "body": "Tekanan darah diukur dengan metode palpasi terlebih dahulu untuk memperkirakan sistolik, lalu dengan auskultasi. Mengukur sistolik palpatoir mencegah pemeriksa memompa terlalu rendah dan melewatkan sistolik yang sebenarnya.\n\nGunakan manset yang ukurannya sesuai, pasang pada lengan atas yang terbuka dengan tanda arteri pada manset tepat di atas a. brachialis. Pada tensimeter raksa, buka katup pipa raksa sebelum memompa, dan tutup katup balon pompa.\n\nTekanan diturunkan perlahan. Bunyi Korotkoff pertama yang terdengar adalah sistolik, dan saat bunyi menghilang adalah diastolik. Setelah selesai, lepas manset dan rapikan alat (tutup kembali katup raksa).",
        "keyPoints": [
          "Urutan: palpasi a. brachialis → pasang manset → sistolik palpatoir di a. radialis → auskultasi",
          "Pompa sampai sistolik palpatoir + 30 mmHg sebelum mendengarkan",
          "Bunyi Korotkoff pertama = sistolik; bunyi menghilang = diastolik",
          "Corong/diafragma stetoskop diletakkan di atas a. brachialis, tidak diselipkan di bawah manset"
        ],
        "steps": [
          "Membebaskan lengan atas pasien dari pakaian",
          "Meraba a. brachialis di fossa cubiti",
          "Memasang manset dengan tanda arteri di atas a. brachialis",
          "Membuka katup pipa raksa dan menutup katup balon pompa",
          "Meraba a. radialis lalu memompa pelan-pelan sampai nadi tidak teraba (sistolik palpatoir)",
          "Menurunkan tekanan raksa sampai nol",
          "Memakai ear piece stetoskop dan menempelkan corong stetoskop di atas a. brachialis",
          "Memompa sampai sistolik palpatoir + 30 mmHg",
          "Menurunkan tekanan perlahan (sekitar 2–3 mmHg per detik) dan mencatat bunyi Korotkoff sistolik dan diastolik",
          "Melepas manset dan merapikan alat"
        ],
        "redFlag": false
      },
      {
        "id": "tanda-vital-lain",
        "title": "Tanda vital: suhu, denyut nadi, dan laju respirasi",
        "body": "Suhu diukur di ketiak. Termometer dibersihkan dulu; termometer raksa dikibaskan sampai kolom raksa turun. Pasien diminta membuka ketiak (pastikan ketiak kering agar hasil tidak keliru), ujung termometer diletakkan di puncak ketiak, lengan dirapatkan, dan pemeriksa menunggu sesuai waktu yang diperlukan alat (termometer digital sampai berbunyi).\n\nNadi diraba di a. radialis dengan jari telunjuk dan jari tengah, bukan ibu jari (ibu jari punya denyut sendiri). Bandingkan kedua pergelangan tangan dan nilai keteraturannya. Bila reguler hitung 30 detik lalu dikali 2; bila ireguler hitung penuh 1 menit.\n\nLaju respirasi dihitung dengan mengamati naik-turunnya dada dan perut. Karena pasien bisa mengubah napasnya bila sadar sedang diamati, alihkan perhatiannya — misalnya tetap memegang pergelangan tangan seolah masih menghitung nadi. Bila reguler hitung 30 detik lalu dikali 2.",
        "keyPoints": [
          "Nilai acuan dewasa saat istirahat yang umum dipakai: nadi 60–100 x/menit, respirasi 12–20 x/menit; batasnya sedikit berbeda antarbuku (panduan keterampilan klinis nasional memakai nadi 50–90 x/menit, napas 14–20 x/menit, suhu 36,1–37,2 °C), jadi ikuti acuan yang dipakai di slide kuliah",
          "Nadi: jari telunjuk + tengah, bandingkan kanan-kiri, nilai keteraturan",
          "Napas lebih cepat dari batas normal (takipnea) bisa menjadi tanda awal gangguan paru",
          "Hitung 1 menit penuh bila irama nadi atau napas tidak teratur"
        ],
        "steps": [
          "Membersihkan termometer dan mengibaskannya (termometer raksa)",
          "Meminta pasien membuka ketiak dan meletakkan ujung termometer di ketiak, lalu menunggu sesuai waktu",
          "Meminta pasien menjulurkan kedua pergelangan tangan",
          "Meraba a. radialis dengan jari telunjuk dan jari tengah, membandingkan kanan-kiri dan keteraturannya",
          "Menghitung nadi 30 detik dikali 2 (reguler) atau 1 menit (ireguler)",
          "Mengamati gerak dada dan perut sambil mengalihkan perhatian pasien",
          "Menghitung napas 30 detik dikali 2 bila reguler"
        ],
        "redFlag": false
      },
      {
        "id": "inspeksi",
        "title": "Inspeksi dada anterior",
        "body": "Inspeksi dilakukan dalam keadaan diam (statis) dan saat bernapas (dinamis). Amati dari depan dan juga dari samping untuk menilai bentuk dada.\n\nBentuk dada normal pada dewasa: diameter depan-belakang lebih kecil daripada diameter kiri-kanan. Pada barrel chest diameter depan-belakang mendekati diameter kiri-kanan. Nilai simetrisitas: kedua sisi dada harus tampak sama dan bergerak bersamaan. Sisi yang tertinggal saat bernapas menandakan ada gangguan pengembangan pada sisi tersebut.\n\nPeriksa pula kulit dada: bekas luka atau operasi, benjolan, kemerahan, pelebaran pembuluh darah, atau lesi lain. Perhatikan juga apakah pasien memakai otot bantu napas.",
        "keyPoints": [
          "Normal: bentuk dada simetris, diameter depan-belakang < kiri-kanan, gerak napas kanan dan kiri sama",
          "Abnormal: satu sisi tertinggal saat bernapas, barrel chest, deformitas dinding dada, penggunaan otot bantu napas",
          "Kelainan kulit yang dicari: bekas luka/operasi, benjolan, lesi, pelebaran vena"
        ],
        "steps": [
          "Mengamati bentuk dada dari depan dan samping",
          "Menilai simetrisitas dada saat diam (statis)",
          "Menilai simetrisitas gerak dada saat bernapas (dinamis)",
          "Mengamati kelainan kulit dada"
        ],
        "redFlag": false
      },
      {
        "id": "palpasi",
        "title": "Palpasi: nyeri tekan, pengembangan paru, fremitus taktil",
        "body": "Tanyakan dulu apakah ada bagian dada yang nyeri, lalu raba dinding dada dengan lembut untuk mencari nyeri tekan atau benjolan. Area yang dikeluhkan nyeri diraba paling akhir agar pasien tidak tegang selama sisa pemeriksaan.\n\nPengembangan paru dinilai dengan meletakkan kedua telapak tangan di dada depan bagian bawah, kedua ibu jari di sepanjang tepi lengkung iga dan bertemu di dekat garis tengah dengan sedikit lipatan kulit di antaranya. Minta pasien menarik napas dalam: kedua ibu jari seharusnya bergerak menjauh sama jauh dan sama cepat. Pengembangan bagian atas dapat dinilai serupa dengan tangan di dada atas di bawah klavikula.\n\nFremitus taktil dinilai dengan sisi telapak tangan (bagian ulnar atau pangkal jari) yang diletakkan di titik yang simetris kiri dan kanan, sementara pasien mengucapkan “tujuh puluh tujuh”. Pindahkan tangan dari atas ke bawah dan bandingkan getaran kedua sisi.",
        "keyPoints": [
          "Normal: tidak ada nyeri tekan, pengembangan dada simetris, fremitus sama kuat kiri dan kanan",
          "Fremitus menurun: cairan di rongga pleura (efusi), udara di rongga pleura (pneumotoraks), atau dinding dada tebal",
          "Fremitus meningkat: konsolidasi (paru menjadi padat, mis. pneumonia)",
          "Selalu bandingkan titik yang simetris, bukan meraba satu sisi saja"
        ],
        "steps": [
          "Menanyakan area nyeri, lalu meraba dinding dada untuk mencari nyeri tekan (area yang nyeri diraba paling akhir)",
          "Meletakkan kedua tangan di dada depan bawah dengan ibu jari di tepi lengkung iga",
          "Meminta pasien menarik napas dalam dan menilai kesimetrisan gerak ibu jari",
          "Meletakkan sisi telapak tangan pada titik simetris kiri dan kanan",
          "Meminta pasien mengucapkan “tujuh puluh tujuh” dan membandingkan getaran dari atas ke bawah"
        ],
        "redFlag": false
      },
      {
        "id": "perkusi",
        "title": "Perkusi: dasar dan pengembangan paru",
        "body": "Perkusi tidak langsung: jari tengah tangan nondominan (pleksimeter) ditekan rapat pada sela iga sejajar iga, jari lain diangkat dari kulit. Ujung jari tengah tangan dominan mengetuk sendi interfalang distal jari pleksimeter dengan gerakan dari pergelangan tangan, lalu segera diangkat. Hindari mengetuk di atas tulang.\n\nGlosarium checklist menekankan ketepatan titik perkusi, terutama apeks. Mulai dari daerah di atas klavikula (apeks), lalu turun per sela iga, selalu membandingkan titik yang sama di kanan dan kiri. Gunakan angulus sterni (setinggi iga ke-2) untuk menghitung sela iga. Di sisi kiri, perhatikan area jantung yang memang redup.\n\nPerkusi pengembangan paru dinilai pada batas paru-hati di linea midklavikularis kanan: tentukan batas sonor-redup saat napas biasa, lalu minta pasien menarik napas dalam dan menahannya; batas tersebut normalnya bergeser ke bawah karena paru mengembang. Pergeseran yang berkurang menandakan pengembangan paru terganggu.",
        "keyPoints": [
          "Normal: sonor di seluruh lapang paru, sama kiri dan kanan",
          "Redup normal di area jantung (kiri) dan hati (kanan bawah)",
          "Redup/pekak di lapang paru yang seharusnya sonor: cairan (efusi) atau konsolidasi",
          "Hipersonor: udara berlebih, mis. pneumotoraks atau hiperinflasi",
          "Batas paru-hati turun saat inspirasi dalam (peranjakan) bila paru mengembang baik"
        ],
        "steps": [
          "Meletakkan jari pleksimeter rapat di sela iga, jari lain terangkat",
          "Mengetuk sendi interfalang distal pleksimeter dengan ujung jari tengah melalui gerakan pergelangan tangan",
          "Memulai perkusi di apeks (di atas klavikula) kanan dan kiri",
          "Melanjutkan perkusi turun per sela iga sambil membandingkan titik simetris kanan-kiri",
          "Menentukan batas paru-hati di linea midklavikularis kanan saat napas biasa",
          "Meminta pasien menarik napas dalam dan menahan, lalu menilai pergeseran batas paru-hati"
        ],
        "redFlag": false
      },
      {
        "id": "auskultasi",
        "title": "Auskultasi: suara dasar paru",
        "body": "Hangatkan diafragma stetoskop terlebih dahulu. Tempelkan langsung pada kulit (bukan di atas baju), minta pasien bernapas lewat mulut sedikit lebih dalam dari biasa. Dengarkan minimal satu siklus napas penuh (inspirasi dan ekspirasi) di setiap titik.\n\nUrutan titik mengikuti perkusi: dari apeks turun ke bawah, selalu membandingkan kanan dan kiri pada titik yang simetris.\n\nSuara napas vesikuler normal terdengar di sebagian besar lapang paru: lembut, fase inspirasi lebih panjang daripada ekspirasi. Bronkovesikuler normal di sela iga 1–2 dekat sternum, dan bronkial/trakeal normal di atas trakea serta manubrium. Pada pasien normal tidak terdengar suara tambahan seperti ronkhi atau wheezing.",
        "keyPoints": [
          "Normal: vesikuler kanan = kiri, tanpa suara tambahan (ronkhi, wheezing)",
          "Vesikuler melemah/menghilang di satu area: cairan atau udara di rongga pleura",
          "Suara napas bronkial di lapang paru perifer: dapat terdengar pada konsolidasi",
          "Wheezing dan ronkhi adalah suara tambahan yang abnormal"
        ],
        "steps": [
          "Menghangatkan diafragma stetoskop",
          "Meminta pasien bernapas lewat mulut sedikit lebih dalam",
          "Mendengarkan mulai dari apeks, minimal satu siklus napas per titik",
          "Membandingkan titik simetris kanan-kiri dari atas ke bawah",
          "Menilai jenis suara dasar dan ada-tidaknya suara tambahan"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyampaikan hasil dan edukasi sederhana",
        "body": "Setelah selesai, rapikan pakaian pasien, cuci tangan, lalu simpulkan hasil. Sampaikan dengan bahasa pasien: hindari istilah seperti “vesikuler” atau “sonor” tanpa penjelasan. Contoh: “Paru-paru Bapak mengembang sama kanan dan kiri, dan suara napasnya terdengar bersih.”\n\nBila ada temuan abnormal, sampaikan apa adanya secara tenang dan jujur — apa yang ditemukan dan bahwa perlu pemeriksaan lanjutan oleh dokter — tanpa menakut-nakuti dan tanpa menetapkan diagnosis pasti.\n\nTutup dengan edukasi sederhana sesuai checklist, lalu beri kesempatan pasien bertanya.",
        "keyPoints": [
          "Edukasi menurut checklist: cek kesehatan berkala, tetap tidak merokok, rutin berolahraga, diet seimbang, istirahat cukup, kelola stres",
          "Hasil disampaikan dengan bahasa pasien, ringkas, dan jujur",
          "Temuan abnormal: jelaskan temuan dan perlunya pemeriksaan lanjutan, bukan diagnosis pasti atau terapi"
        ],
        "steps": [
          "Merapikan pakaian pasien",
          "Mencuci tangan setelah pemeriksaan",
          "Menyimpulkan hasil tanda vital dan pemeriksaan paru",
          "Menyampaikan hasil kepada pasien dengan bahasa awam",
          "Memberi edukasi sederhana (cek berkala, tidak merokok, olahraga, diet seimbang, istirahat, kelola stres)",
          "Memberi kesempatan pasien bertanya"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Banyak nilai hilang bukan karena tidak tahu teorinya, tetapi karena detail teknik dan profesionalisme terlewat. Ingat bahwa butir bertanda bintang di checklist (keempat tanda vital dan perkusi pengembangan paru) dapat membuat peserta dinyatakan gagal bila terjadi kesalahan yang dianggap fatal.\n\nLatih urutan sampai otomatis: cuci tangan – GREET – consent – tanda vital – inspeksi – palpasi – perkusi – auskultasi – rapikan – cuci tangan – sampaikan hasil – edukasi.",
        "keyPoints": [
          "Lupa cuci tangan sebelum atau sesudah pemeriksaan",
          "Tidak mengukur sistolik palpatoir sebelum auskultasi tekanan darah",
          "Memberi tahu pasien bahwa napasnya sedang dihitung",
          "Tidak membandingkan kanan-kiri pada titik simetris saat palpasi, perkusi, dan auskultasi",
          "Titik perkusi tidak tepat: melewatkan apeks atau mengetuk di atas tulang iga",
          "Stetoskop dingin atau ditempel di atas baju",
          "Menyampaikan hasil dengan istilah medis yang tidak dipahami pasien",
          "Membuka dada pasien lebih dari perlu atau tanpa menjaga privasi"
        ],
        "steps": [],
        "redFlag": true
      }
    ]
  },
  "simulasi": [
    {
      "id": "sim-normal",
      "title": "Pemeriksaan paru rutin pada pasien sehat",
      "intro": "Seorang laki-laki 35 tahun datang untuk pemeriksaan kesehatan rutin sebelum mulai bekerja. Ia tidak memiliki keluhan. Penguji meminta Anda melakukan pemeriksaan tanda vital dan pemeriksaan fisik paru anterior.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Anda masuk ke ruang periksa. Pasien duduk di kursi samping tempat tidur periksa.",
          "patient": "“Selamat pagi, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Langsung meminta pasien membuka baju karena waktu ujian terbatas.",
              "feedback": "Kurang tepat. Tanpa salam, perkenalan, konfirmasi identitas, dan cuci tangan, beberapa item komunikasi dan profesionalisme hilang. Mulailah dengan cuci tangan dan GREET.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Mencuci tangan, mengucapkan salam, memperkenalkan diri, lalu menanyakan dan mengonfirmasi nama serta usia pasien.",
              "feedback": "Tepat. Cuci tangan sebelum pemeriksaan dan GREET (salam, perkenalan, konfirmasi identitas) adalah item pertama yang dinilai.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "Mengucapkan salam dan memperkenalkan diri, tetapi tidak mencuci tangan dan tidak menanyakan identitas.",
              "feedback": "Belum lengkap. Salam sudah baik, tetapi identitas pasien perlu dikonfirmasi dan cuci tangan sebelum pemeriksaan termasuk item profesionalisme.",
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
          "title": "Penjelasan, izin, dan posisi",
          "narration": "Identitas pasien sudah dikonfirmasi. Anda akan memulai pemeriksaan.",
          "patient": "“Saya mau diperiksa apa saja, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Pemeriksaan standar saja, Pak.” lalu langsung mulai.",
              "feedback": "Kurang tepat. Pasien berhak tahu apa yang akan dilakukan, dan izin harus diminta sebelum pemeriksaan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menjelaskan dengan istilah “inspeksi, palpasi, perkusi, auskultasi” tanpa menanyakan kesediaan pasien.",
              "feedback": "Belum tepat. Penjelasan perlu memakai bahasa pasien dan diakhiri dengan meminta izin.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "“Saya akan memeriksa tensi, nadi, napas, dan suhu, lalu memeriksa paru dengan melihat, meraba, mengetuk, dan mendengarkan dada bagian depan. Bajunya perlu dibuka sebagian. Apakah Bapak bersedia?” Lalu mempersilakan pasien duduk nyaman di tempat periksa.",
              "feedback": "Tepat. Tujuan dan langkah dijelaskan dengan bahasa awam, izin diminta, dan pasien diposisikan dengan nyaman.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Mengukur tekanan darah",
          "narration": "Lengan kanan pasien sudah bebas dari pakaian. Tensimeter raksa dan stetoskop tersedia.",
          "patient": "“Silakan, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Meraba a. brachialis, memasang manset dengan tanda arteri di atasnya, meraba a. radialis sambil memompa sampai nadi hilang, mengempiskan manset, lalu memompa sampai sistolik palpatoir + 30 mmHg dan menurunkan perlahan sambil mendengarkan dengan stetoskop di atas a. brachialis.",
              "feedback": "Tepat. Sistolik palpatoir diukur dulu, lalu auskultasi dimulai dari +30 mmHg. Hasil: 116/76 mmHg. Jangan lupa lepas manset dan rapikan alat.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Memasang manset, langsung memompa sampai 200 mmHg, lalu mendengarkan dengan stetoskop.",
              "feedback": "Kurang tepat. Tanpa sistolik palpatoir, tekanan pompa ditebak — bisa terlalu tinggi (tidak nyaman) atau terlalu rendah (sistolik terlewat). Glosarium meminta palpasi dulu, lalu +30 mmHg.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menyelipkan stetoskop di bawah manset lalu memompa dan mengempiskan dengan cepat.",
              "feedback": "Kurang tepat. Stetoskop diletakkan di atas a. brachialis di luar manset, dan tekanan diturunkan perlahan agar bunyi Korotkoff sistolik dan diastolik dapat dikenali.",
              "scores": {
                "teknik": 0,
                "urutan": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Nadi, napas, dan suhu",
          "narration": "Termometer aksila sudah Anda pasang. Sekarang Anda menghitung nadi dan napas.",
          "patient": "“Masih lama, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Meraba nadi dengan ibu jari selama 10 detik lalu dikali 6.",
              "feedback": "Kurang tepat. Ibu jari punya denyut sendiri sehingga bisa terhitung keliru, dan 10 detik terlalu singkat. Gunakan telunjuk dan jari tengah, 30 detik × 2 bila reguler.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Berkata, “Sekarang saya hitung napas Bapak, tolong bernapas biasa,” lalu menghitung 30 detik.",
              "feedback": "Kurang tepat. Pasien yang tahu napasnya dihitung cenderung mengubah pola napas. Alihkan perhatiannya, misalnya sambil tetap memegang pergelangan tangan.",
              "scores": {
                "teknik": 1,
                "urutan": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Meraba a. radialis kedua tangan dengan jari telunjuk dan tengah, menilai keteraturan, menghitung 30 detik dikali 2; lalu tetap memegang pergelangan tangan sambil mengamati gerak dada-perut dan menghitung napas 30 detik dikali 2.",
              "feedback": "Tepat. Nadi 76 x/menit reguler, napas 16 x/menit, suhu 36,7 °C — semuanya dalam batas normal. Mengalihkan perhatian membuat napas pasien tetap alami.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Inspeksi dan palpasi",
          "narration": "Dada pasien terbuka. Dari depan dan samping, bentuk dada tampak normal, simetris, gerak napas sama kanan-kiri, tanpa kelainan kulit. Anda lanjut ke palpasi.",
          "patient": "“Saya cuma duduk saja, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Menilai fremitus hanya pada dada kanan karena pasien tidak punya keluhan.",
              "feedback": "Kurang tepat. Fremitus hanya bermakna bila dibandingkan dengan titik simetris di sisi lain. Nyeri tekan dan pengembangan paru juga belum dinilai.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Meraba dinding dada mencari nyeri tekan, menilai pengembangan dengan ibu jari di tepi lengkung iga saat napas dalam, lalu menilai fremitus dengan sisi telapak tangan pada titik simetris sambil pasien mengucapkan “tujuh puluh tujuh”.",
              "feedback": "Tepat. Ketiga komponen palpasi checklist (nyeri tekan, pengembangan, fremitus) dilakukan dan dibandingkan kanan-kiri. Hasil: tidak ada nyeri tekan, pengembangan simetris, fremitus sama kuat.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "Menilai pengembangan dada saja, lalu langsung ke perkusi.",
              "feedback": "Belum lengkap. Nyeri tekan dan fremitus taktil juga termasuk item palpasi pada checklist.",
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
          "title": "Perkusi",
          "narration": "Anda bersiap melakukan perkusi dada anterior.",
          "patient": "“Diketuk-ketuk ya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan singkat, lalu memperkusi mulai dari daerah di atas klavikula (apeks) kanan dan kiri, turun per sela iga dengan pleksimeter rapat di sela iga, membandingkan titik simetris; kemudian menilai batas paru-hati kanan saat napas biasa dan saat napas dalam ditahan.",
              "feedback": "Tepat. Apeks tidak terlewat, perkusi dilakukan di sela iga dan dibandingkan kanan-kiri. Hasil: sonor di seluruh lapang paru, redup di area jantung dan hati, batas paru-hati turun saat inspirasi dalam.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Memulai perkusi dari sela iga ke-3 ke bawah di sisi kanan, lalu baru di sisi kiri.",
              "feedback": "Kurang tepat. Glosarium menekankan ketepatan titik perkusi untuk apeks, dan perkusi harus dibandingkan kanan-kiri secara bergantian, bukan satu sisi lalu sisi lain.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Memperkusi dengan pleksimeter di atas tulang iga karena lebih mudah dirasakan.",
              "feedback": "Kurang tepat. Tulang meredam bunyi sehingga hasil tampak lebih redup dari sebenarnya. Letakkan pleksimeter rapat di sela iga.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Auskultasi",
          "narration": "Anda mengambil stetoskop.",
          "patient": "“Napasnya bagaimana, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Mendengarkan dari atas baju pasien agar pasien tidak kedinginan.",
              "feedback": "Kurang tepat. Kain menimbulkan bunyi gesekan dan meredam suara napas. Tempel langsung di kulit dan hangatkan stetoskop dahulu.",
              "scores": {
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Mendengarkan di dua titik saja (kanan atas dan kiri bawah) dengan stetoskop dingin.",
              "feedback": "Kurang tepat. Titik yang dibandingkan harus simetris dan mencakup apeks sampai bawah. Stetoskop dingin juga mengurangi nilai kenyamanan pasien.",
              "scores": {
                "teknik": 0,
                "komunikasi": 0
              },
              "next": "s8"
            },
            {
              "id": "a",
              "text": "Menggosok diafragma stetoskop di telapak tangan, meminta pasien bernapas lewat mulut sedikit lebih dalam, lalu mendengarkan dari apeks ke bawah, minimal satu siklus napas per titik, membandingkan kanan-kiri.",
              "feedback": "Tepat. Stetoskop hangat (item kenyamanan), teknik dan urutan benar. Hasil: vesikuler kanan = kiri, tanpa ronkhi dan wheezing.",
              "scores": {
                "teknik": 2,
                "komunikasi": 2
              },
              "next": "s8",
              "best": true
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pemeriksaan selesai. Pasien sudah merapikan bajunya.",
          "patient": "“Jadi bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Mencuci tangan, lalu: “Tensi, nadi, napas, dan suhu Bapak normal. Paru-paru Bapak mengembang sama kanan-kiri dan suara napasnya bersih. Supaya tetap sehat, rutin cek kesehatan, tetap tidak merokok, olahraga teratur, makan seimbang, cukup istirahat, dan kelola stres. Ada yang ingin ditanyakan?”",
              "feedback": "Tepat. Cuci tangan setelah pemeriksaan, hasil disampaikan dengan bahasa pasien, dan edukasi sesuai checklist diberikan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Vesikuler kanan-kiri, sonor, fremitus simetris, tanda vital dalam batas normal.”",
              "feedback": "Kurang tepat. Isinya benar, tetapi pasien tidak memahami istilah medis. Edukasi dan cuci tangan juga terlewat.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 2
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Semuanya baik, Pak. Silakan pulang.”",
              "feedback": "Belum cukup. Hasil perlu disimpulkan sedikit lebih jelas, diikuti edukasi sederhana dan kesempatan bertanya, serta cuci tangan setelah pemeriksaan.",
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
      "id": "sim-abnormal",
      "title": "Pasien sesak dengan suara napas melemah di kanan bawah",
      "intro": "Seorang perempuan 50 tahun mengeluh sesak napas saat beraktivitas sejak beberapa minggu terakhir. Penguji meminta Anda melakukan pemeriksaan tanda vital dan paru anterior, lalu menyampaikan temuan kepada pasien. Fokus Anda: mengenali pola temuan dan menyampaikannya dengan tepat, bukan menentukan terapi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan posisi",
          "narration": "Pasien duduk agak membungkuk dan tampak sedikit sesak saat berbicara.",
          "patient": "“Dok, saya agak sesak kalau tiduran.”",
          "choices": [
            {
              "id": "b",
              "text": "Meminta pasien berbaring datar karena pemeriksaan paru anterior “harus” telentang.",
              "feedback": "Kurang tepat. Pasien mengatakan lebih sesak saat berbaring. Posisi harus mempertimbangkan kenyamanan; posisi duduk tetap memungkinkan pemeriksaan anterior.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Mencuci tangan, salam, memperkenalkan diri, mengonfirmasi identitas, menjelaskan pemeriksaan dan meminta izin, lalu memeriksa pasien dalam posisi duduk yang nyaman baginya dengan privasi dijaga.",
              "feedback": "Tepat. GREET dan consent dilakukan, dan posisi dipilih dengan mempertimbangkan kenyamanan pasien yang sesak (checklist item 2). Dada anterior bisa diperiksa dalam posisi duduk.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "Langsung mengukur tekanan darah tanpa memperkenalkan diri karena pasien tampak sesak.",
              "feedback": "Kurang tepat. Pasien tidak dalam kondisi gawat; salam, perkenalan, identitas, cuci tangan, dan izin tetap perlu dilakukan dengan singkat.",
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
          "title": "Tanda vital",
          "narration": "Tekanan darah 118/78 mmHg, nadi 96 x/menit reguler, suhu aksila 36,8 °C. Sambil tetap memegang pergelangan tangan pasien, Anda menghitung napas: 12 kali dalam 30 detik, teratur.",
          "patient": "“Bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat laju napas 24 x/menit, lebih cepat dari batas normal dewasa (takipnea), dan menandainya sebagai temuan yang perlu diperhatikan saat memeriksa paru.",
              "feedback": "Tepat. 12 × 2 = 24 x/menit; ini di atas kisaran normal dewasa yang umum dipakai (12–20 x/menit) dan sesuai dengan keluhan sesak.",
              "scores": {
                "interpretasi": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Mencatat laju napas 12 x/menit dan menganggapnya normal.",
              "feedback": "Kurang tepat. Hitungan 30 detik harus dikali 2, sehingga laju napas 24 x/menit — lebih cepat dari normal.",
              "scores": {
                "interpretasi": 0,
                "teknik": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Mengulang hitungan napas selama 10 detik dan mengalikan 6 agar lebih cepat.",
              "feedback": "Kurang tepat. Hitungan 10 detik kurang akurat. Hitungan 30 detik × 2 yang sudah dilakukan sudah sesuai glosarium; yang perlu adalah menginterpretasikannya.",
              "scores": {
                "interpretasi": 0,
                "teknik": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Inspeksi",
          "narration": "Dari depan, bentuk dada tampak simetris saat diam dan kulit tidak tampak kelainan. Saat pasien bernapas, dada kanan bagian bawah tampak bergerak lebih sedikit dibanding kiri.",
          "patient": "“Kenapa dilihat lama, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Mencatat “dada simetris” karena bentuknya saat diam sama kanan dan kiri.",
              "feedback": "Kurang tepat. Inspeksi dinamis (saat bernapas) menunjukkan sisi kanan bawah tertinggal. Simetrisitas dinilai saat diam dan saat bernapas.",
              "scores": {
                "interpretasi": 0,
                "komunikasi": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Diam saja dan langsung lanjut ke palpasi tanpa mencatat temuan.",
              "feedback": "Kurang tepat. Temuan inspeksi perlu dicatat dan pertanyaan pasien sebaiknya dijawab singkat.",
              "scores": {
                "interpretasi": 0,
                "komunikasi": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Menjelaskan singkat bahwa Anda melihat gerak napas, lalu mencatat: dada simetris statis, tetapi gerak dada kanan bawah tertinggal (asimetris dinamis), kulit normal.",
              "feedback": "Tepat. Membedakan simetrisitas statis dan dinamis penting; sisi yang tertinggal menunjukkan sisi yang perlu diperhatikan pada palpasi, perkusi, dan auskultasi.",
              "scores": {
                "interpretasi": 2,
                "komunikasi": 2
              },
              "next": "s4",
              "best": true
            }
          ]
        },
        {
          "id": "s4",
          "title": "Palpasi",
          "narration": "Tidak ada nyeri tekan. Saat napas dalam, ibu jari kanan bergerak lebih sedikit daripada ibu jari kiri. Saat pasien mengucapkan “tujuh puluh tujuh”, getaran di dada kanan bawah teraba lebih lemah dibandingkan titik yang sama di kiri; di bagian atas getaran sama kuat.",
          "patient": "“Tujuh puluh tujuh… tujuh puluh tujuh…”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat: tidak ada nyeri tekan, pengembangan dada kanan tertinggal, fremitus taktil menurun di kanan bawah.",
              "feedback": "Tepat. Fremitus menurun berarti ada sesuatu yang meredam getaran suara antara paru dan dinding dada, misalnya cairan atau udara di rongga pleura.",
              "scores": {
                "interpretasi": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Mencatat fremitus meningkat di kanan bawah karena sisi itu bermasalah.",
              "feedback": "Kurang tepat. Getaran yang teraba lebih lemah berarti fremitus menurun. Fremitus meningkat lebih khas untuk konsolidasi (paru menjadi padat).",
              "scores": {
                "interpretasi": 0,
                "teknik": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menganggap perbedaan getaran tidak bermakna dan mencatat fremitus normal.",
              "feedback": "Kurang tepat. Perbedaan kanan-kiri pada titik simetris justru inti pemeriksaan fremitus dan harus dicatat.",
              "scores": {
                "interpretasi": 0,
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Perkusi",
          "narration": "Apeks kanan dan kiri sonor. Di sisi kiri, lapang paru sonor sampai ke bawah (kecuali area jantung). Di sisi kanan, bunyi berubah menjadi redup mulai sekitar sela iga ke-4 dan meluas ke samping sampai daerah ketiak — lebih tinggi daripada batas hati yang biasa; titik setinggi itu di kiri sonor.",
          "patient": "“Ada apa, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Menganggap redup tersebut normal karena di kanan bawah memang ada hati.",
              "feedback": "Kurang tepat. Redup hati normal ada di kanan bawah, tetapi di sini redup mulai lebih tinggi, meluas ke samping, dan disertai fremitus menurun — bandingkan selalu dengan titik simetris di kiri.",
              "scores": {
                "interpretasi": 0,
                "komunikasi": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Mencatat redup di lapang paru kanan bawah yang seharusnya sonor, dan menjawab pasien bahwa pemeriksaan belum selesai dan hasilnya akan dijelaskan sesudahnya.",
              "feedback": "Tepat. Redup yang lebih tinggi dari batas hati dan meluas ke samping, sementara titik simetris di kiri sonor, bukan redup hati yang normal. Pasien diberi jawaban yang menenangkan.",
              "scores": {
                "interpretasi": 2,
                "komunikasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "Berkata, “Wah, paru Ibu sepertinya berisi cairan banyak,” lalu melanjutkan pemeriksaan.",
              "feedback": "Kurang tepat. Kesimpulan disampaikan setelah pemeriksaan selesai dan dengan kata-kata yang tidak menakutkan. Temuan perkusi saja belum cukup untuk kesimpulan.",
              "scores": {
                "interpretasi": 1,
                "komunikasi": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Auskultasi dan menyatukan temuan",
          "narration": "Dengan stetoskop yang sudah dihangatkan, Anda mendengarkan dari apeks ke bawah. Suara napas vesikuler di kiri dan di kanan atas. Di kanan bawah suara napas terdengar jauh lebih lemah. Tidak terdengar suara napas bronkial, ronkhi, atau wheezing.",
          "patient": "“Hhh… begini, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Menyimpulkan pola konsolidasi (pneumonia) karena perkusi redup.",
              "feedback": "Kurang tepat. Konsolidasi juga redup, tetapi biasanya fremitus meningkat dan dapat terdengar suara napas bronkial. Di sini fremitus dan suara napas justru menurun.",
              "scores": {
                "interpretasi": 0,
                "teknik": 1
              },
              "next": "s7"
            },
            {
              "id": "a",
              "text": "Menyimpulkan: gerak dada kanan tertinggal, fremitus menurun, perkusi redup, dan vesikuler melemah di kanan bawah — pola yang sesuai dengan cairan di rongga pleura kanan (efusi pleura); perlu dilaporkan dan dievaluasi lebih lanjut oleh dokter.",
              "feedback": "Tepat. Keempat temuan menunjuk ke arah yang sama. Fremitus menurun dan tidak adanya suara napas bronkial membedakannya dari konsolidasi. Pemeriksaan fisik hanya menunjukkan pola yang sesuai; kepastiannya memerlukan pemeriksaan penunjang (mis. foto toraks).",
              "scores": {
                "interpretasi": 2,
                "teknik": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "c",
              "text": "Menyimpulkan paru normal karena tidak ada ronkhi maupun wheezing.",
              "feedback": "Kurang tepat. Tidak adanya suara tambahan tidak berarti normal; suara dasar yang melemah di satu sisi adalah temuan abnormal.",
              "scores": {
                "interpretasi": 0,
                "teknik": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyampaikan hasil kepada pasien",
          "narration": "Pemeriksaan selesai. Anda merapikan pakaian pasien dan mencuci tangan.",
          "patient": "“Jadi paru-paru saya kenapa, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Ibu kena efusi pleura kanan, nanti cairannya harus disedot.”",
              "feedback": "Kurang tepat. Istilah medis tidak dipahami pasien, diagnosis belum pasti dari pemeriksaan fisik saja, dan keputusan tindakan bukan bagian station ini. Sampaikan temuan dan perlunya pemeriksaan lanjutan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tidak apa-apa, Bu, hanya kecapekan. Istirahat saja di rumah.”",
              "feedback": "Kurang tepat. Menyembunyikan temuan abnormal tidak jujur dan dapat menunda penanganan. Sampaikan temuan apa adanya dengan tenang dan sarankan evaluasi lanjutan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“Bu, dari pemeriksaan tadi, napas Ibu sedikit lebih cepat dari normal. Paru kanan bagian bawah tidak mengembang sebaik yang kiri, ketukannya terdengar lebih padat, dan suara napasnya lebih pelan. Ini bisa terjadi bila ada cairan di sekitar paru. Untuk memastikan, perlu pemeriksaan lanjutan oleh dokter. Sambil menunggu, posisi duduk yang nyaman boleh dipertahankan, dan tetap tidak merokok. Ada yang ingin Ibu tanyakan?”",
              "feedback": "Tepat. Temuan dijelaskan dengan bahasa pasien, jujur tanpa menakut-nakuti, tidak menetapkan diagnosis pasti atau terapi, menyarankan evaluasi lanjutan, memberi edukasi sederhana, dan membuka kesempatan bertanya.",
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
      "id": "osce-fase-1-paru",
      "title": "OSCE FASE 1 Pemeriksaan Paru",
      "items": [
        {
          "id": "i1",
          "name": "GREET (Salam, memperkenalkan diri, perilaku non verbal, serta menanyakan identitas pasien secara sekuensial dan empati, ramah, membangun kepercayaan pasien)",
          "competency": "INTERAKSI DOKTER-PASIEN"
        },
        {
          "id": "i2",
          "name": "Menjelaskan maksud tujuan dari pemeriksaan, tindakan/ pemeriksaan yang akan dilakukan dan meminta ijin untuk melakukannya serta memposisikan pasien dengan mempertimbangkan aspek kenyamanan pasien.",
          "competency": "PEMERIKSAAN FISIK"
        },
        {
          "id": "i3",
          "name": "Pemeriksaan tekanan darah (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL",
          "guide": "Membebaskan lengan atas pasien, palpasi a. brachialis, memasang manset dg tanda arteri di atas a.brachialis, membuka pipa air raksa, menutup saluran balon pompa, meraba a. Radialis, melakukan pengukuran sistolik palpator dengan memompa pelan-pelan sampai nadi tidak teraba, menurunkan tekanan air raksa, memakai ear piece stetoskop dan menempelkan sisi corong pada a. Brachialis, memompa air raksa sesuai sistolik+ 30 mmHg, menurunkan perlahan untuk mendengarkan suara koroffkof sistolik dan diastolik, melepas dan merapikan alat"
        },
        {
          "id": "i4",
          "name": "Pemeriksaan suhu (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL",
          "guide": "Membersihkan dan mengibaskan termometer(untuk termometer raksa), memberi instruksi ps membuka ketiak, meletakkan ujung termometer pada ketiak pasien dan menunggu sesuai waktu"
        },
        {
          "id": "i5",
          "name": "Pemeriksaan denyut nadi (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL",
          "guide": "Meminta ps menjulurkan kedua pergelangan tangan, meletakkan dua jari telunjuk dan tengah meraba arteri radialis, membandingkan regularitas, menghitung nadi selama 30 detik bila reguler kemudian hasil dikali 2 atau 1 menit bila ireguler"
        },
        {
          "id": "i6",
          "name": "Pemeriksaan laju respirasi (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL",
          "guide": "Mengamati dada, perut, mengalihkan perhatian dan menghitung frekuensi napas pasien selama 30 detik bila reguler kemudian dikali 2."
        },
        {
          "id": "i7",
          "name": "Inspeksi (bentuk dada, simetrisitas, kelainan kulit)",
          "competency": "MELAKUKAN PEMERIKSAAN FISIK PARU ANTERIOR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i8",
          "name": "Palpasi (tenderness, pengembangan paru, taktil fremitus)",
          "competency": "MELAKUKAN PEMERIKSAAN FISIK PARU ANTERIOR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i9",
          "name": "Perkusi (dasar, pengembangan paru*)",
          "competency": "MELAKUKAN PEMERIKSAAN FISIK PARU ANTERIOR DENGAN CARA YANG BENAR",
          "guide": "perhatikan ketepatan titik perkusi anterior paru, terutama untuk menilai apex paru."
        },
        {
          "id": "i10",
          "name": "Auskultasi (suara dasar paru)",
          "competency": "MELAKUKAN PEMERIKSAAN FISIK PARU ANTERIOR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i11",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENYAMPAIKAN HASIL PEMERIKSAAN FISIK DAN MELAKUKAN EDUKASI SEDERHANA"
        },
        {
          "id": "i12",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "MENYAMPAIKAN HASIL PEMERIKSAAN FISIK DAN MELAKUKAN EDUKASI SEDERHANA",
          "points": [
            "Cek kesehatan secara berkala",
            "Tetap tidak merokok",
            "Rutin berolahraga",
            "Diet seimbang",
            "Istirahat cukup",
            "Kelola stress"
          ]
        },
        {
          "id": "i13",
          "name": "Melakukan cuci tangan sebelum dan setelah melakukan pemeriksaan",
          "competency": "PROFESIONALISME"
        },
        {
          "id": "i14",
          "name": "Memperhatikan aspek kenyamanan pasien (menghangatkan stetoskop)",
          "competency": "PROFESIONALISME"
        },
        {
          "id": "i15",
          "name": "Menyampaikan hasil pemeriksaan kepada pasien dengan cakap (bahasa pasien)",
          "competency": "PROFESIONALISME"
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 2 (Paru) untuk peserta.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      },
      "notes": [
        "Langkah pemeriksaan fisik menyesuaikan kasus yang diujikan",
        "* mahasiswa dapat dinyatakan fail apabila melakukan kesalahan yang dianggap fatal"
      ]
    }
  ],
  "references": [
    {
      "title": "Ceklis OSCE Fase I Station 2 – Pemeriksaan Paru (2024), termasuk glosarium",
      "url": "https://drive.google.com/file/d/1znwJaZ9TqCKcgnj6UWcsbDMi6t4K5LmU/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 2 – IPM 2 – Pemeriksaan Paru (2021)",
      "url": "https://drive.google.com/file/d/19QDonr4rrAZZNarYZ_vUT8cAbcTT1MSH/view"
    },
    {
      "title": "Panduan Praktik Klinis (Keterampilan Klinis) – bagian pemeriksaan tekanan darah, denyut nadi, pernapasan, dan suhu",
      "url": "https://drive.google.com/file/d/1-pWgMJBLwlPGAHN3EXynpB9drUA3wUWP/view"
    },
    {
      "title": "Student Book I.1 – bagian teknik dasar pemeriksaan fisik (inspeksi, palpasi, perkusi)",
      "url": "https://drive.google.com/file/d/1nw752OyAt2Yxmv7JtqVElEri_2WOHvX4/view"
    }
  ]
};

export default content;

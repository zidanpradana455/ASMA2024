// Konten skill tanda-vital. Pretest, materi, dan simulasi dari content-src/konten/tanda-vital.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Mengapa tekanan sistolik diperkirakan dulu dengan cara palpasi a. radialis sebelum mengukur dengan stetoskop?",
      "options": [
        "Agar pasien tidak perlu membuka lengan bajunya",
        "Karena hasil palpasi lebih akurat sehingga auskultasi bisa dilewati",
        "Agar target pemompaan cukup tinggi sehingga sistolik tidak terlewat, tetapi pasien tidak dipompa berlebihan",
        "Untuk menentukan tekanan diastolik pasien"
      ],
      "answer": 2,
      "explanation": "Sistolik palpatoir menjadi patokan target pompa (sistolik palpatoir + 30 mmHg). Dengan begitu sistolik sebenarnya tidak terlewat dan manset tidak dipompa terlalu tinggi sehingga pasien lebih nyaman. Palpasi tidak bisa menentukan diastolik."
    },
    {
      "id": "q2",
      "question": "Saat mengukur sistolik palpatoir, denyut a. radialis menghilang pada 120 mmHg. Sebelum mendengarkan dengan stetoskop, manset dipompa sampai …",
      "options": [
        "150 mmHg",
        "120 mmHg",
        "200 mmHg pada semua pasien",
        "130 mmHg"
      ],
      "answer": 0,
      "explanation": "Manset dipompa sampai sistolik palpatoir + 30 mmHg, yaitu 150 mmHg. Memompa hanya sampai 120–130 mmHg berisiko melewatkan sistolik, sedangkan memompa ke angka tetap yang sangat tinggi membuat pasien tidak nyaman."
    },
    {
      "id": "q3",
      "question": "Kecepatan menurunkan tekanan manset yang dianjurkan saat mendengarkan bunyi Korotkoff adalah …",
      "options": [
        "Secepat mungkin agar lengan pasien tidak kesemutan",
        "Sekitar 2–3 mmHg per detik",
        "Sekitar 10 mmHg per detik",
        "Sekitar 1 mmHg setiap 10 detik"
      ],
      "answer": 1,
      "explanation": "Panduan keterampilan klinis menganjurkan 2–3 mmHg per detik. Terlalu cepat membuat sistolik dan diastolik terbaca keliru; terlalu lambat membuat lengan terbendung lama dan tidak nyaman."
    },
    {
      "id": "q4",
      "question": "Pada pengukuran tekanan darah dengan auskultasi, tekanan diastolik dibaca pada saat …",
      "options": [
        "Bunyi ketukan pertama terdengar",
        "Bunyi terdengar paling keras",
        "Denyut a. radialis mulai teraba kembali",
        "Bunyi Korotkoff menghilang"
      ],
      "answer": 3,
      "explanation": "Bunyi ketukan pertama yang jelas dan berulang menandai sistolik, sedangkan titik saat bunyi menghilang (Korotkoff fase V) menandai diastolik, bukan saat bunyi mulai melemah. Dengarkan terus 10–20 mmHg di bawahnya untuk memastikan bunyi benar-benar hilang."
    },
    {
      "id": "q5",
      "question": "Rata-rata tekanan darah seorang pasien dewasa adalah 136/92 mmHg. Menurut klasifikasi JNC VII, hasil ini termasuk kategori …",
      "options": [
        "Prehipertensi",
        "Hipertensi stage 1",
        "Hipertensi stage 2",
        "Normal"
      ],
      "answer": 1,
      "explanation": "Sistolik 136 masuk prehipertensi, tetapi diastolik 92 masuk hipertensi stage 1. Bila sistolik dan diastolik berada di kategori berbeda, pakai kategori yang lebih tinggi. Ingat juga bahwa 120/80 sudah termasuk prehipertensi; normal adalah di bawah 120/80."
    },
    {
      "id": "q6",
      "question": "Saat meraba a. radialis, Anda mendapati irama nadi tidak teratur. Langkah yang paling tepat adalah …",
      "options": [
        "Menghitung 15 detik lalu dikali 4 agar cepat",
        "Menghitung 30 detik lalu dikali 2 seperti biasa",
        "Menghitung penuh 1 menit dan memeriksa ulang irama dengan stetoskop di apeks jantung",
        "Tidak menghitung frekuensi karena nadi ireguler tidak bisa dihitung"
      ],
      "answer": 2,
      "explanation": "Pada nadi ireguler, perhitungan 30 detik × 2 tidak mewakili, jadi hitung penuh 1 menit. Panduan keterampilan klinis menganjurkan memastikan irama dengan mendengarkan detak jantung di apeks."
    },
    {
      "id": "q7",
      "question": "Mengapa nadi diraba dengan jari telunjuk dan jari tengah, bukan dengan ibu jari?",
      "options": [
        "Ibu jari pemeriksa memiliki denyut yang cukup kuat sehingga bisa tertukar dengan denyut pasien",
        "Ibu jari terlalu besar untuk meraba pergelangan tangan",
        "Jari telunjuk dan tengah lebih hangat",
        "Ibu jari dipakai untuk menekan a. ulnaris"
      ],
      "answer": 0,
      "explanation": "Ibu jari pemeriksa punya denyut arteri sendiri yang dapat terasa dan dikira denyut pasien. Ujung jari telunjuk dan jari tengah lebih peka dan tidak menimbulkan kekeliruan ini."
    },
    {
      "id": "q8",
      "question": "Setelah menghitung nadi, pemeriksa tetap memegang pergelangan tangan pasien sambil mengamati gerak dada dan perut. Tujuannya adalah …",
      "options": [
        "Agar pasien tidak menarik tangannya",
        "Untuk menghitung nadi dan napas sekaligus dalam 15 detik",
        "Untuk menilai suhu kulit pasien",
        "Agar pasien tidak sadar napasnya sedang dihitung sehingga pola napasnya tidak berubah"
      ],
      "answer": 3,
      "explanation": "Orang yang tahu napasnya sedang dihitung cenderung mengubah kecepatan atau kedalaman napasnya. Mengalihkan perhatian membuat hitungan lebih mewakili napas yang sebenarnya."
    },
    {
      "id": "q9",
      "question": "Sebelum memasang termometer di ketiak, pemeriksa memastikan ketiak pasien kering. Alasannya adalah …",
      "options": [
        "Agar termometer tidak licin dan jatuh",
        "Agar termometer tidak perlu dibersihkan sesudahnya",
        "Keringat di ketiak dapat membuat hasil pengukuran keliru, biasanya lebih rendah dari suhu sebenarnya",
        "Agar pasien tidak merasa geli"
      ],
      "answer": 2,
      "explanation": "Panduan keterampilan klinis meminta ketiak dipastikan tidak basah agar hasil tidak keliru. Keringat yang menguap mendinginkan kulit sehingga angka yang terbaca cenderung lebih rendah. Bila basah, keringkan dulu dengan tisu."
    },
    {
      "id": "q10",
      "question": "Oksimeter nadi di jari seorang pasien menunjukkan angka yang naik-turun dan tidak stabil. Pasien memakai cat kuku gelap dan jarinya dingin. Tindakan yang paling tepat adalah …",
      "options": [
        "Langsung mencatat angka terendah yang muncul",
        "Memindahkan probe ke jari tanpa cat kuku atau menghapus catnya, menghangatkan tangan, meminta tangan diam, lalu menunggu angka stabil",
        "Menekan probe lebih kuat dengan jari pemeriksa",
        "Mengganti pemeriksaan dengan menghitung napas saja"
      ],
      "answer": 1,
      "explanation": "Cat kuku, jari dingin (aliran darah ke ujung jari berkurang), dan gerakan adalah penyebab umum hasil oksimeter tidak akurat. Perbaiki penyebabnya dan baca angka setelah stabil, lalu cocokkan frekuensi nadi di layar dengan nadi yang Anda raba."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan",
        "title": "Tujuan, persiapan, dan membuka interaksi",
        "body": "Tanda vital (tekanan darah, suhu, denyut nadi, dan laju respirasi) diperiksa pada hampir setiap pasien. Di OSCE Fase I, keempatnya muncul sebagai item tersendiri di checklist pemeriksaan paru dan abdomen dengan urutan: tekanan darah, suhu, denyut nadi, laju respirasi. Di OSCE KKD 1, stase \"Tanda vital + antropometri\" menambahkan pemeriksaan SpO₂ dengan oksimeter nadi.\n\nPemeriksaan dimulai dengan cuci tangan dan GREET: salam, memperkenalkan diri, dan mengonfirmasi identitas pasien dengan ramah. Jelaskan dengan bahasa awam apa yang akan diperiksa (tensi, suhu, nadi, napas), minta izin, lalu posisikan pasien dengan nyaman.\n\nUntuk tekanan darah, pasien sebaiknya duduk tenang dan beristirahat paling tidak 5 menit dalam posisi pemeriksaan, di ruangan yang tenang. Pasien yang baru berjalan cepat, naik tangga, atau tampak cemas perlu diberi waktu istirahat dulu agar hasilnya tidak tinggi palsu.\n\nSusunan yang efisien: ukur tekanan darah, pasang termometer di ketiak, lalu sambil menunggu termometer, hitung nadi dan napas. Termometer dibaca setelah waktunya cukup.",
        "keyPoints": [
          "Urutan di checklist: tekanan darah → suhu → denyut nadi → laju respirasi",
          "Cuci tangan sebelum dan sesudah pemeriksaan termasuk item profesionalisme",
          "Istirahat minimal 5 menit dalam posisi duduk sebelum mengukur tekanan darah",
          "Penjelasan memakai bahasa pasien dan diakhiri dengan meminta izin"
        ],
        "steps": [
          "Mencuci tangan sebelum pemeriksaan",
          "Memberi salam, memperkenalkan diri, dan mengonfirmasi identitas pasien",
          "Menjelaskan tujuan dan langkah pemeriksaan tanda vital dengan bahasa awam",
          "Meminta izin pasien",
          "Mempersilakan pasien duduk nyaman dan beristirahat sekitar 5 menit di ruangan yang tenang",
          "Menyiapkan alat: tensimeter, stetoskop, termometer, jam berjarum detik (dan oksimeter nadi bila diminta)"
        ],
        "redFlag": false
      },
      {
        "id": "tekanan-darah",
        "title": "Tekanan darah: metode palpasi lalu auskultasi",
        "body": "Tekanan darah diukur dua tahap. Tahap pertama adalah sistolik palpatoir: sambil meraba a. radialis, manset dipompa sampai denyut tidak teraba. Angka ini menjadi patokan; manset kemudian dipompa sampai sistolik palpatoir + 30 mmHg sebelum mendengarkan dengan stetoskop, sehingga sistolik yang sebenarnya tidak terlewat dan pasien tidak dipompa berlebihan.\n\nPeriksa dulu lengan yang akan dipakai. Lengan harus bebas dari pakaian dan tidak dipakai bila ada akses dialisis (cimino), bekas luka arteri brachialis, atau limfedema. Raba a. brachialis di fossa cubiti (sisi medial tendon biseps), letakkan lengan setinggi jantung dengan siku sedikit fleksi, dan pilih manset yang ukurannya sesuai. Manset terlalu kecil membuat hasil lebih tinggi dari sebenarnya; manset terlalu besar membuat hasil lebih rendah.\n\nPasang manset kencang tetapi tidak menekan, tepi bawah sekitar 2,5 cm di atas fossa cubiti, dengan tanda arteri pada manset tepat di atas a. brachialis. Pada tensimeter raksa, buka kunci pipa raksa dan tutup katup balon pompa sebelum memompa.\n\nSetelah sistolik palpatoir didapat, kempiskan manset sampai nol dan tunggu 15–30 detik. Letakkan stetoskop di atas a. brachialis (tidak diselipkan di bawah manset). Glosarium checklist menyebut sisi corong, yang lebih peka untuk bunyi Korotkoff yang bernada rendah; panduan keterampilan klinis menyebut membran, dan keduanya lazim dipakai. Pompa sampai sistolik palpatoir + 30 mmHg, lalu turunkan sekitar 2–3 mmHg per detik. Bunyi ketukan pertama yang jelas dan berulang (Korotkoff I) adalah sistolik; titik saat bunyi benar-benar menghilang (Korotkoff fase V) adalah diastolik, bukan saat bunyi mulai melemah atau meredam (fase IV). Dengarkan terus 10–20 mmHg di bawahnya untuk memastikan bunyi benar-benar hilang, lalu kempiskan manset sampai nol.\n\nPanduan keterampilan klinis menganjurkan menunggu sekitar 2 menit lalu mengulang pengukuran untuk mendapatkan nilai rata-rata. Sesudahnya lepas manset dan rapikan alat (pada tensimeter raksa, raksa dikembalikan ke reservoir dan kuncinya ditutup).",
        "keyPoints": [
          "Urutan: palpasi a. brachialis → pasang manset → sistolik palpatoir di a. radialis → kempiskan → auskultasi",
          "Target pompa = sistolik palpatoir + 30 mmHg; penurunan sekitar 2–3 mmHg per detik",
          "Korotkoff I (bunyi pertama yang jelas dan berulang) = sistolik; bunyi menghilang (Korotkoff V) = diastolik",
          "Lengan setinggi jantung; lengan yang tergantung atau tanpa sandaran dapat membuat hasil lebih tinggi",
          "Ukuran manset: lebar kantong karet (bladder) sekitar 40% lingkar lengan dan panjangnya menutupi sekitar 80% lingkar lengan; manset terlalu kecil → hasil tinggi palsu",
          "Pengukuran diulang setelah sekitar 2 menit dan diambil rata-ratanya"
        ],
        "steps": [
          "Membebaskan lengan atas pasien dari pakaian dan memastikan tidak ada cimino, bekas luka arteri, atau limfedema",
          "Meraba a. brachialis di fossa cubiti",
          "Memposisikan lengan setinggi jantung dengan siku sedikit fleksi",
          "Memilih manset yang ukurannya sesuai lengan pasien",
          "Memasang manset dengan tepi bawah sekitar 2,5 cm di atas fossa cubiti dan tanda arteri di atas a. brachialis",
          "Membuka kunci pipa raksa dan menutup katup balon pompa",
          "Meraba a. radialis lalu memompa pelan-pelan sampai denyut tidak teraba (sistolik palpatoir)",
          "Mengempiskan manset sampai nol dan menunggu 15–30 detik",
          "Memakai ear piece stetoskop dan menempelkan sisi corong (atau membran) di atas a. brachialis",
          "Memompa sampai sistolik palpatoir + 30 mmHg",
          "Menurunkan tekanan sekitar 2–3 mmHg per detik sambil mendengarkan bunyi Korotkoff",
          "Mencatat sistolik (bunyi pertama yang jelas) dan diastolik (bunyi menghilang), lalu mengempiskan manset sampai nol",
          "Mengulang pengukuran setelah sekitar 2 menit dan mengambil rata-ratanya",
          "Melepas manset dan merapikan alat (mengembalikan raksa dan menutup kuncinya)"
        ],
        "redFlag": false
      },
      {
        "id": "interpretasi-td",
        "title": "Membaca hasil tekanan darah (JNC VII)",
        "body": "Panduan keterampilan klinis memakai klasifikasi JNC VII untuk dewasa (> 18 tahun). Normal adalah sistolik < 120 dan diastolik < 80 mmHg. Prehipertensi adalah sistolik 120–139 atau diastolik 80–89 mmHg; jadi 120/80 sudah termasuk prehipertensi, bukan normal. Hipertensi stage 1 adalah sistolik 140–159 atau diastolik 90–99 mmHg, dan hipertensi stage 2 adalah sistolik ≥ 160 atau diastolik ≥ 100 mmHg.\n\nBila sistolik dan diastolik jatuh pada kategori berbeda, pakai kategori yang lebih tinggi. Contoh: 170/92 mmHg termasuk hipertensi stage 2 (sistoliknya ≥ 160), dan 136/92 mmHg termasuk hipertensi stage 1 (diastoliknya 90–99).\n\nSatu kali pemeriksaan yang tinggi belum cukup untuk menegakkan hipertensi. Klasifikasi JNC VII didasarkan pada rata-rata dua kali pengukuran atau lebih yang dilakukan dengan benar pada dua kunjungan atau lebih. Di OSCE, sampaikan temuan sebagai \"sesuai dengan kategori …\" dan anjurkan pemeriksaan ulang.\n\nHipotensi ortostatik adalah penurunan sistolik ≥ 20 mmHg atau diastolik ≥ 10 mmHg dalam 3 menit setelah pasien berdiri.",
        "keyPoints": [
          "Normal: < 120 dan < 80 mmHg (contoh normal: 116/76 mmHg)",
          "Prehipertensi: 120–139 atau 80–89 mmHg",
          "Hipertensi stage 1: 140–159 atau 90–99 mmHg",
          "Hipertensi stage 2: ≥ 160 atau ≥ 100 mmHg",
          "Kategori berbeda antara sistolik dan diastolik → pakai yang lebih tinggi",
          "Hipertensi tidak ditegakkan dari satu kali pengukuran; perlu pengukuran ulang pada kunjungan lain"
        ],
        "redFlag": false
      },
      {
        "id": "suhu",
        "title": "Suhu aksila",
        "body": "Di OSCE Fase I, suhu diukur di ketiak (aksila). Termometer dibersihkan dengan kapas alkohol. Termometer raksa dikibaskan dulu sampai kolom raksa turun di bawah skala awal; termometer digital dinyalakan sampai siap dipakai.\n\nMinta pasien membuka ketiak dan pastikan ketiak kering, karena ketiak yang basah dapat membuat hasil keliru. Letakkan ujung termometer di puncak ketiak, lalu minta pasien merapatkan lengan (misalnya menyilangkan lengan di depan dada) agar ujung termometer terjepit kulit, bukan udara. Tunggu sesuai alat: termometer digital sampai berbunyi, termometer raksa menurut panduan sekitar 10 menit. Waktu tunggu ini bisa dipakai untuk menghitung nadi dan napas.\n\nBaca hasil setinggi mata, lalu bersihkan termometer kembali. Panduan keterampilan klinis menyebut suhu normal 36,1–37,2 °C, demam ringan (low-grade) 37,8–38,9 °C, dan demam tinggi > 39,5 °C. Hipotermia adalah suhu di bawah 35 °C (per rektal).\n\nTempat lain: suhu rektal paling mendekati suhu inti dan dianjurkan pada bayi 0–3 bulan; aksila mulai bisa dipakai pada usia 3 bulan–4 tahun; oral pada usia 4 tahun ke atas; termometer membran timpani memerlukan liang telinga yang bebas serumen.",
        "keyPoints": [
          "Ketiak harus kering; keringkan dulu dengan tisu bila basah",
          "Ujung termometer di puncak ketiak dan lengan dirapatkan",
          "Waktu tunggu sesuai alat: digital sampai berbunyi, raksa sekitar 10 menit",
          "Acuan panduan nasional: normal 36,1–37,2 °C; demam ringan 37,8–38,9 °C"
        ],
        "steps": [
          "Membersihkan termometer dengan kapas alkohol",
          "Mengibaskan termometer raksa sampai kolom raksa turun (atau menyalakan termometer digital)",
          "Meminta pasien membuka ketiak dan memastikan ketiak kering",
          "Meletakkan ujung termometer di puncak ketiak dan meminta pasien merapatkan lengan",
          "Menunggu sesuai waktu alat (digital sampai berbunyi)",
          "Membaca hasil dan membersihkan termometer kembali"
        ],
        "redFlag": false
      },
      {
        "id": "nadi",
        "title": "Denyut nadi: frekuensi, irama, kekuatan, dan kesamaan",
        "body": "Minta pasien menjulurkan kedua pergelangan tangan. Raba a. radialis di sisi ibu jari pergelangan tangan dengan ujung jari telunjuk dan jari tengah, tekan secukupnya sampai denyut teraba paling jelas. Jangan memakai ibu jari karena ibu jari pemeriksa punya denyut sendiri.\n\nYang dinilai adalah frekuensi, irama (reguler atau ireguler), kekuatan atau isi denyut (kuat angkat), dan kesamaan kanan–kiri. Raba kedua a. radialis bersamaan untuk membandingkan kekuatan dan waktu denyutnya.\n\nBila irama reguler, hitung 30 detik lalu dikali 2. Bila ireguler, hitung penuh 1 menit; panduan keterampilan klinis juga menganjurkan hitungan 60 detik bila nadi sangat cepat atau sangat lambat, dan memastikan irama yang ireguler dengan mendengarkan detak jantung di apeks.\n\nAcuan dewasa saat istirahat yang umum dipakai adalah 60–100 x/menit; takikardia > 100 x/menit dan bradikardia < 60 x/menit. Panduan keterampilan klinis nasional memakai rentang normal 50–90 x/menit (bradikardia < 50 x/menit), jadi ikuti acuan yang dipakai di kuliah Anda.",
        "keyPoints": [
          "Jari telunjuk + jari tengah, bukan ibu jari",
          "Nilai frekuensi, irama, kekuatan, dan bandingkan kanan–kiri",
          "Reguler: 30 detik × 2; ireguler: hitung penuh 1 menit",
          "Acuan umum 60–100 x/menit (panduan nasional: 50–90 x/menit)",
          "Nadi ireguler dipastikan dengan mendengarkan jantung di apeks; polanya perlu dinilai lebih lanjut (EKG)"
        ],
        "steps": [
          "Meminta pasien menjulurkan kedua pergelangan tangan",
          "Meletakkan jari telunjuk dan jari tengah di atas a. radialis",
          "Membandingkan kekuatan dan keteraturan denyut kanan dan kiri",
          "Menilai irama dan kekuatan (isi) denyut",
          "Menghitung nadi 30 detik dikali 2 bila reguler, atau 1 menit penuh bila ireguler"
        ],
        "redFlag": false
      },
      {
        "id": "respirasi",
        "title": "Laju respirasi tanpa disadari pasien",
        "body": "Laju napas dihitung dengan mengamati naik-turunnya dada dan perut. Satu kali napas adalah satu siklus tarik napas dan buang napas. Karena orang yang sadar sedang diamati cenderung mengubah napasnya, alihkan perhatian pasien: cara yang umum adalah tetap memegang pergelangan tangan seolah-olah masih menghitung nadi, sambil melirik ke dada dan perut.\n\nBila napas teratur, hitung 30 detik lalu dikali 2; bila tidak teratur, hitung penuh 1 menit. Sambil menghitung, perhatikan juga kedalaman napas, keteraturan, tipe napas (dada atau perut), penggunaan otot bantu napas, dan warna bibir (kebiruan menandakan sianosis sentral).\n\nAcuan dewasa saat istirahat yang umum dipakai adalah 12–20 x/menit; panduan keterampilan klinis nasional memakai 14–20 x/menit. Napas lebih cepat dari batas normal disebut takipnea, lebih lambat disebut bradipnea.",
        "keyPoints": [
          "Hitung tanpa memberi tahu pasien; tangan tetap di pergelangan seperti menghitung nadi",
          "Satu napas = satu kali tarik + buang napas",
          "Reguler: 30 detik × 2; ireguler: 1 menit penuh",
          "Acuan umum 12–20 x/menit (panduan nasional: 14–20 x/menit)",
          "Amati juga kedalaman, keteraturan, otot bantu napas, dan sianosis"
        ],
        "steps": [
          "Tetap memegang pergelangan tangan pasien setelah menghitung nadi untuk mengalihkan perhatian",
          "Mengamati gerak naik-turun dada dan perut",
          "Menghitung napas 30 detik dikali 2 bila reguler (1 menit bila tidak teratur)",
          "Mencatat kedalaman, keteraturan, dan ada tidaknya penggunaan otot bantu napas"
        ],
        "redFlag": false
      },
      {
        "id": "spo2",
        "title": "SpO₂ dengan oksimeter nadi (tambahan OSCE KKD 1)",
        "body": "Oksimeter nadi memperkirakan saturasi oksigen darah arteri (SpO₂) dan sekaligus menampilkan frekuensi nadi. Bagian ini tidak ada di checklist OSCE Fase I; isinya pengetahuan umum untuk stase \"Tanda vital + antropometri\" OSCE KKD 1.\n\nPasang probe jepit pada ujung jari (biasanya telunjuk atau jari tengah) dengan sisi kuku menghadap sumber cahaya dan ujung jari masuk penuh ke dalam probe. Tangan sebaiknya hangat, diam, dan diletakkan santai. Tunggu beberapa detik sampai angka stabil dan indikator denyut di layar teratur, lalu baca SpO₂ dan frekuensi nadi. Cocokkan frekuensi nadi di layar dengan nadi yang Anda raba; bila jauh berbeda, bacaan oksimeter kemungkinan tidak andal.\n\nPada orang dewasa sehat di dataran rendah, SpO₂ umumnya 95–100%. Angka di bawah rentang ini perlu dipastikan ulang (cek probe, jari, gerakan) dan dilaporkan.\n\nPenyebab hasil tidak akurat yang sering: cat kuku atau kuku palsu, jari dingin atau aliran darah ke ujung jari berkurang, gerakan atau tremor, probe tidak terpasang pas, dan cahaya ruangan yang sangat terang. Pada keracunan karbon monoksida, angka SpO₂ bisa tampak normal walaupun oksigenasi terganggu.",
        "keyPoints": [
          "Probe di ujung jari, sisi kuku menghadap sumber cahaya; tangan hangat dan diam",
          "Baca setelah angka stabil dan sinyal denyut teratur",
          "Cocokkan frekuensi nadi di layar dengan nadi yang diraba",
          "Normal dewasa sehat umumnya 95–100%",
          "Sumber kesalahan: cat kuku, jari dingin, gerakan, probe tidak pas"
        ],
        "steps": [
          "Menjelaskan pemeriksaan dan memastikan jari bersih, tanpa cat kuku, dan hangat",
          "Memasang probe di ujung jari dengan sisi kuku menghadap sumber cahaya",
          "Meminta pasien meletakkan tangan dengan santai dan tidak bergerak",
          "Menunggu sampai angka stabil dan sinyal denyut teratur",
          "Membaca SpO₂ dan frekuensi nadi, lalu mencocokkannya dengan nadi yang diraba",
          "Melepas probe dan membersihkannya"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyampaikan hasil dan edukasi sederhana",
        "body": "Sebutkan setiap hasil dengan angkanya lalu artinya dalam bahasa awam, misalnya: \"Tekanan darah Ibu 116/76, termasuk normal. Suhu 36,7 derajat, tidak demam. Nadi 76 kali per menit dan teratur, napas 18 kali per menit, semuanya dalam batas normal.\" Hindari istilah seperti takikardia atau prehipertensi tanpa penjelasan.\n\nBila ada hasil yang tidak normal, sampaikan apa adanya tanpa melebih-lebihkan: jelaskan bahwa hasil hari ini lebih tinggi atau lebih rendah dari normal, bahwa perlu diperiksa ulang atau diperiksa lebih lanjut, dan ke mana pasien sebaiknya kontrol. Keputusan pengobatan bukan bagian dari pemeriksaan tanda vital.\n\nEdukasi sederhana mengikuti poin di checklist: cek kesehatan secara berkala, tidak merokok, rutin berolahraga, diet seimbang, istirahat cukup, dan mengelola stres. Akhiri dengan memberi kesempatan bertanya, merapikan alat, dan mencuci tangan.",
        "keyPoints": [
          "Sebut angka + artinya dengan bahasa pasien",
          "Temuan abnormal: \"lebih tinggi dari normal, perlu diperiksa ulang\", bukan diagnosis pasti",
          "Edukasi: cek kesehatan berkala, tidak merokok, olahraga rutin, diet seimbang, istirahat cukup, kelola stres",
          "Tutup dengan kesempatan bertanya dan cuci tangan"
        ],
        "steps": [
          "Menyampaikan hasil tekanan darah, suhu, nadi, dan napas beserta artinya dengan bahasa awam",
          "Menyampaikan bila ada hasil yang perlu diperiksa ulang atau dikontrol",
          "Memberikan edukasi gaya hidup sehat sesuai poin checklist",
          "Memberi kesempatan pasien bertanya",
          "Merapikan alat dan mencuci tangan setelah pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Item tanda vital di checklist bertanda prosedural, dan checklist paru mencatat bahwa kesalahan yang dianggap fatal dapat membuat mahasiswa dinyatakan gagal. Kesalahan di bawah ini paling sering terjadi.\n\nPada tekanan darah: melewatkan sistolik palpatoir, memompa tanpa patokan, mengempiskan terlalu cepat, menyelipkan stetoskop di bawah manset, memakai manset yang terlalu kecil, mengukur di atas lengan baju yang tebal atau tergulung ketat, lupa membuka kunci pipa raksa, dan langsung memompa ulang tanpa mengempiskan manset sampai nol.\n\nPada suhu, nadi, dan napas: memasang termometer di ketiak yang basah atau membaca sebelum waktunya, meraba nadi dengan ibu jari, hanya meraba satu sisi, menghitung 30 detik × 2 pada nadi yang ireguler, dan mengumumkan \"sekarang saya hitung napasnya\" sehingga pasien mengubah napasnya.\n\nPada komunikasi dan interpretasi: menyebut 120/80 sebagai normal (menurut JNC VII itu prehipertensi), menyatakan pasien \"pasti hipertensi\" dari satu kali pengukuran, memakai istilah medis tanpa penjelasan, dan lupa cuci tangan.",
        "keyPoints": [
          "Jangan lewatkan sistolik palpatoir dan target + 30 mmHg",
          "Kempiskan 2–3 mmHg per detik; kempiskan sampai nol sebelum mengulang",
          "Nadi ireguler dihitung 1 menit penuh",
          "Napas dihitung tanpa sepengetahuan pasien",
          "120/80 = prehipertensi; satu kali hasil tinggi belum berarti hipertensi"
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Sfigmomanometer (tensimeter raksa atau aneroid) dengan manset ukuran sesuai",
      "Stetoskop",
      "Termometer aksila (raksa atau digital)",
      "Kapas alkohol dan tisu",
      "Jam dengan jarum detik",
      "Oksimeter nadi jari (untuk OSCE KKD 1)",
      "Kursi dan meja periksa",
      "Cairan cuci tangan (handrub) atau wastafel dan sabun"
    ]
  },
  "simulasi": [
    {
      "id": "tanda-vital-normal",
      "title": "Pemeriksaan tanda vital pada pemeriksaan kesehatan rutin",
      "intro": "Seorang perempuan 28 tahun datang untuk pemeriksaan kesehatan rutin sebelum bekerja. Ia tidak punya keluhan. Tugas Anda: lakukan pemeriksaan tekanan darah, suhu, denyut nadi, dan laju respirasi, lalu sampaikan hasilnya.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Anda masuk ke ruang periksa. Pasien duduk di kursi di samping meja periksa.",
          "patient": "“Selamat pagi, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Mencuci tangan, mengucapkan salam, memperkenalkan diri, lalu menanyakan dan mengonfirmasi nama serta usia pasien.",
              "feedback": "Tepat. Cuci tangan dan GREET (salam, perkenalan, konfirmasi identitas) membuka pemeriksaan dan dinilai di checklist.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung memasang manset di lengan pasien karena waktu ujian terbatas.",
              "feedback": "Kurang tepat. Tanpa salam, perkenalan, konfirmasi identitas, dan cuci tangan, item komunikasi dan profesionalisme hilang. Mulailah dengan cuci tangan dan GREET.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Mengucapkan salam dan memperkenalkan diri, tetapi tidak mencuci tangan dan tidak menanyakan identitas.",
              "feedback": "Belum lengkap. Salam sudah baik, tetapi identitas perlu dikonfirmasi dan cuci tangan sebelum pemeriksaan termasuk item profesionalisme.",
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
          "narration": "Identitas pasien sudah dikonfirmasi. Pasien mengatakan ia baru saja tiba setelah berjalan dari tempat parkir.",
          "patient": "“Saya mau diperiksa apa saja, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Saya akan memeriksa tekanan darah, suhu badan, denyut nadi, dan napas Ibu. Lengan baju kanan perlu digulung sedikit. Apakah Ibu bersedia?” Lalu mempersilakan pasien duduk bersandar dan beristirahat sekitar 5 menit sebelum mulai.",
              "feedback": "Tepat. Penjelasan memakai bahasa awam, izin diminta, dan pasien diberi waktu istirahat agar tekanan darah tidak tinggi palsu setelah berjalan.",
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
              "text": "“Pemeriksaan tanda vital standar, Bu.” lalu langsung mengukur tekanan darah.",
              "feedback": "Kurang tepat. Pasien perlu tahu apa yang akan dilakukan dan izin harus diminta. Pasien yang baru berjalan juga perlu beristirahat sekitar 5 menit sebelum tekanan darah diukur.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menjelaskan pemeriksaan dengan bahasa awam dan meminta izin, lalu langsung mengukur tekanan darah tanpa menunggu.",
              "feedback": "Hampir tepat. Komunikasinya baik, tetapi setelah berjalan pasien sebaiknya beristirahat sekitar 5 menit dalam posisi duduk agar hasil tidak tinggi palsu.",
              "scores": {
                "komunikasi": 2,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menyiapkan lengan dan manset",
          "narration": "Pasien sudah beristirahat. Lengan bajunya cukup ketat.",
          "patient": "“Lengan bajunya digulung ke atas saja ya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Membebaskan lengan atas dari pakaian tanpa gulungan yang menjepit, meraba a. brachialis di fossa cubiti, meletakkan lengan setinggi jantung dengan siku sedikit fleksi, lalu memasang manset ukuran sesuai dengan tepi bawah sekitar 2,5 cm di atas fossa cubiti dan tanda arteri di atas a. brachialis.",
              "feedback": "Tepat. Lengan bebas, arteri dipastikan, posisi lengan setinggi jantung, dan manset dipasang di tempat yang benar.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menggulung lengan baju yang ketat sampai menjepit lengan atas, lalu memasang manset di bawahnya tanpa meraba a. brachialis.",
              "feedback": "Kurang tepat. Gulungan baju yang ketat bekerja seperti tourniquet dan dapat mengganggu hasil. A. brachialis perlu diraba dulu agar tanda arteri pada manset tepat di atasnya.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Memasang manset di atas lengan baju agar pasien tidak perlu menggulung bajunya.",
              "feedback": "Kurang tepat. Manset dipasang langsung di kulit lengan atas yang bebas dari pakaian; kain di bawah manset membuat hasil tidak akurat.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Mengukur tekanan darah",
          "narration": "Kunci pipa raksa sudah dibuka dan katup balon pompa ditutup. Sambil meraba a. radialis, Anda memompa pelan-pelan; denyut menghilang pada 110 mmHg.",
          "patient": "“Lengan saya terasa kencang, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "“Itu wajar, Bu, sebentar lagi dilepas.” Mengempiskan manset sampai nol, menunggu 15–30 detik, menempelkan sisi corong stetoskop di atas a. brachialis, memompa sampai 140 mmHg, lalu menurunkan sekitar 2–3 mmHg per detik. Bunyi pertama terdengar pada 116 dan menghilang pada 76 mmHg.",
              "feedback": "Tepat. Target pompa sistolik palpatoir + 30 mmHg (110 + 30 = 140), penurunan 2–3 mmHg per detik, sistolik pada bunyi pertama dan diastolik saat bunyi menghilang: 116/76 mmHg, normal menurut JNC VII.",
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
              "text": "Langsung memompa lagi sampai 200 mmHg tanpa mengempiskan manset, lalu menurunkan cepat sekitar 10 mmHg per detik.",
              "feedback": "Kurang tepat. Manset dikempiskan sampai nol dulu, target pompa cukup sistolik palpatoir + 30 mmHg, dan penurunan yang terlalu cepat membuat sistolik dan diastolik terbaca keliru.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menyelipkan corong stetoskop di bawah tepi manset, memompa sampai 140 mmHg, dan menurunkan 2–3 mmHg per detik.",
              "feedback": "Belum tepat. Target pompa dan kecepatan sudah benar, tetapi stetoskop ditempelkan di atas a. brachialis di fossa cubiti, tidak diselipkan di bawah manset karena menimbulkan bunyi gesekan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Memasang termometer",
          "narration": "Pengukuran ulang setelah 2 menit memberi hasil yang sama, 116/76 mmHg. Manset dilepas dan alat dirapikan. Berikutnya Anda mengukur suhu dengan termometer digital.",
          "patient": "“Ketiak saya agak berkeringat, Dok, tadi jalan cepat.”",
          "choices": [
            {
              "id": "a",
              "text": "Membersihkan termometer dengan kapas alkohol, meminta pasien mengeringkan ketiak dengan tisu, meletakkan ujung termometer di puncak ketiak, dan meminta pasien merapatkan lengan sampai termometer berbunyi.",
              "feedback": "Tepat. Termometer bersih, ketiak kering, ujung di puncak ketiak, lengan dirapatkan, dan waktu tunggu sesuai alat.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung menyelipkan termometer di ketiak yang basah karena termometer digital tetap akurat.",
              "feedback": "Kurang tepat. Ketiak yang basah dapat membuat hasil keliru (cenderung lebih rendah). Keringkan dulu, dan bersihkan termometer sebelum dipakai.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mengeringkan ketiak dan memasang termometer, lalu mencabutnya setelah 10 detik walaupun belum berbunyi.",
              "feedback": "Belum tepat. Persiapannya baik, tetapi termometer harus dibiarkan sampai waktunya cukup (digital sampai berbunyi) agar hasilnya benar.",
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
          "title": "Menghitung denyut nadi",
          "narration": "Sambil menunggu termometer, Anda memeriksa nadi.",
          "patient": "“Tangan saya dijulurkan begini, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien menjulurkan kedua pergelangan tangan, meraba kedua a. radialis dengan jari telunjuk dan jari tengah, membandingkan kekuatan dan keteraturannya, lalu menghitung 30 detik. Teraba 38 denyut, reguler, kuat, sama kanan–kiri.",
              "feedback": "Tepat. Nadi reguler dihitung 30 detik × 2 = 76 x/menit, kuat dan sama kanan–kiri: normal.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Meraba a. radialis kanan dengan ibu jari dan menghitung 15 detik lalu dikali 4.",
              "feedback": "Kurang tepat. Ibu jari pemeriksa punya denyut sendiri, kedua sisi perlu dibandingkan, dan checklist meminta hitungan 30 detik × 2 untuk nadi reguler.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Meraba a. radialis kanan dengan jari telunjuk dan jari tengah lalu menghitung 30 detik, tanpa meraba sisi kiri.",
              "feedback": "Belum lengkap. Teknik dan cara menghitung benar, tetapi kedua pergelangan tangan perlu diraba untuk membandingkan kanan–kiri.",
              "scores": {
                "urutan": 1,
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menghitung napas dan membaca suhu",
          "narration": "Nadi selesai dihitung. Termometer belum berbunyi.",
          "patient": "“Sudah selesai nadinya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Sebentar lagi, Bu.” Tetap memegang pergelangan tangan sambil mengamati naik-turun dada dan perut selama 30 detik: 9 kali napas, teratur. Setelah termometer berbunyi, membaca 36,7 °C.",
              "feedback": "Tepat. Napas dihitung tanpa disadari pasien: 9 × 2 = 18 x/menit, teratur. Suhu 36,7 °C dalam batas normal.",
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
              "text": "“Sudah, Bu. Sekarang saya hitung napasnya, tolong bernapas biasa ya.” lalu menghitung 30 detik.",
              "feedback": "Kurang tepat. Pasien yang tahu napasnya dihitung cenderung mengubah pola napasnya. Alihkan perhatian dengan tetap memegang pergelangan tangan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Melewatkan hitungan napas karena pasien tampak bernapas normal, lalu membaca termometer.",
              "feedback": "Kurang tepat. Laju respirasi adalah item tersendiri di checklist dan harus dihitung, bukan diperkirakan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Semua tanda vital sudah diperiksa: TD 116/76 mmHg, suhu 36,7 °C, nadi 76 x/menit reguler, napas 18 x/menit.",
          "patient": "“Bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Tekanan darah Ibu 116/76, termasuk normal. Suhu 36,7 derajat, tidak demam. Nadi 76 kali per menit dan teratur, napas 18 kali per menit, semuanya normal. Pertahankan dengan cek kesehatan berkala, tidak merokok, olahraga rutin, makan seimbang, istirahat cukup, dan kelola stres. Ada yang ingin ditanyakan?” Lalu merapikan alat dan mencuci tangan.",
              "feedback": "Tepat. Hasil disampaikan dengan angka dan artinya dalam bahasa pasien, edukasi sesuai poin checklist, dan ditutup dengan cuci tangan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“TD 116/76, normotensi, afebris, nadi dan RR dalam batas normal.”",
              "feedback": "Kurang tepat. Istilah medis tanpa penjelasan sulit dipahami pasien. Edukasi dan cuci tangan juga terlewat.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1,
                "urutan": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Hasilnya baik semua, Bu.” lalu mencuci tangan dan mempersilakan pasien keluar.",
              "feedback": "Belum lengkap. Pasien perlu mendengar hasil tiap pemeriksaan beserta artinya, dan edukasi sederhana termasuk item yang dinilai.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0,
                "urutan": 1
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "tanda-vital-tekanan-tinggi",
      "title": "Tekanan darah tinggi pada pengukuran ulang",
      "intro": "Seorang laki-laki 52 tahun, pekerja kantor, datang untuk pemeriksaan kesehatan. Ia tidak punya keluhan dan belum pernah memeriksakan tekanan darah. Lakukan pemeriksaan tanda vital, kenali temuan yang tidak normal, dan sampaikan kepada pasien.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan persiapan",
          "narration": "Anda sudah mencuci tangan, memberi salam, memperkenalkan diri, dan mengonfirmasi identitas. Pasien tampak terengah-engah.",
          "patient": "“Maaf, Dok, saya tadi naik tangga buru-buru karena takut terlambat.”",
          "choices": [
            {
              "id": "a",
              "text": "“Tidak apa-apa, Pak. Saya akan memeriksa tekanan darah, suhu, nadi, dan napas Bapak. Apakah Bapak bersedia? Silakan duduk bersandar dan istirahat sekitar 5 menit dulu supaya hasilnya akurat.”",
              "feedback": "Tepat. Pemeriksaan dijelaskan, izin diminta, dan pasien diberi waktu istirahat karena aktivitas fisik barusan dapat menaikkan tekanan darah dan nadi.",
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
              "text": "Meminta izin lalu langsung mengukur tekanan darah selagi pasien masih terengah-engah.",
              "feedback": "Kurang tepat. Setelah naik tangga, tekanan darah dan nadi bisa naik sementara. Beri waktu istirahat sekitar 5 menit dalam posisi duduk.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Meminta pasien berbaring dan langsung mengukur suhu terlebih dulu tanpa menjelaskan apa pun.",
              "feedback": "Kurang tepat. Pemeriksaan perlu dijelaskan dan izin diminta, urutan di checklist dimulai dari tekanan darah, dan pasien perlu beristirahat dulu.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "teknik": 1
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Memilih manset",
          "narration": "Lengan atas pasien besar. Manset dewasa standar yang tersedia hanya bisa ditutup bila ditarik sangat kencang; di meja juga ada manset ukuran besar.",
          "patient": "“Biasanya manset di apotek juga sempit di lengan saya, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Memakai manset ukuran besar yang pas dengan lengan pasien, memasangnya dengan tepi bawah sekitar 2,5 cm di atas fossa cubiti dan tanda arteri di atas a. brachialis, dengan lengan setinggi jantung.",
              "feedback": "Tepat. Manset yang terlalu kecil membuat hasil lebih tinggi dari sebenarnya. Ukuran manset harus disesuaikan dengan lengan pasien.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Tetap memakai manset standar yang ditarik kencang karena itu manset yang biasa dipakai.",
              "feedback": "Kurang tepat. Manset terlalu kecil memberi hasil tinggi palsu, sehingga pasien bisa keliru dianggap bertekanan darah tinggi.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Memasang manset standar di lengan bawah karena lebih kecil.",
              "feedback": "Kurang tepat. Pengukuran baku di OSCE adalah di lengan atas dengan stetoskop di atas a. brachialis. Pilih manset yang sesuai ukuran lengan atas.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Pengukuran pertama",
          "narration": "Sistolik palpatoir: denyut a. radialis menghilang pada 140 mmHg. Anda mengempiskan manset sampai nol dan menunggu sebentar.",
          "patient": "“Tensinya tinggi ya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Sebentar ya, Pak, saya ukur dulu dengan stetoskop.” Menempelkan sisi corong stetoskop di atas a. brachialis, memompa sampai 170 mmHg, menurunkan sekitar 2–3 mmHg per detik: bunyi pertama terdengar pada 148 dan menghilang pada 94 mmHg.",
              "feedback": "Tepat. Target pompa 140 + 30 = 170 mmHg dan penurunan perlahan memberi hasil 148/94 mmHg. Belum saatnya menyimpulkan sebelum pengukuran selesai.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "“Wah, tinggi, Pak.” lalu memompa sampai 150 mmHg dan mendengarkan.",
              "feedback": "Kurang tepat. Jangan menyimpulkan sebelum pengukuran selesai. Memompa hanya sampai 150 mmHg berisiko melewatkan sistolik; targetnya sistolik palpatoir + 30 mmHg (170 mmHg).",
              "scores": {
                "komunikasi": 0,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Memompa sampai 170 mmHg lalu membuka katup lebar-lebar sehingga raksa turun dengan cepat.",
              "feedback": "Belum tepat. Target pompa sudah benar, tetapi penurunan yang cepat membuat sistolik dan diastolik terbaca keliru. Turunkan sekitar 2–3 mmHg per detik.",
              "scores": {
                "komunikasi": 1,
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Menanggapi hasil yang tinggi",
          "narration": "Hasil pengukuran pertama 148/94 mmHg.",
          "patient": "“Jadi saya kena darah tinggi, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Angkanya memang di atas normal, Pak. Saya ulangi sekali lagi supaya lebih pasti.” Mengempiskan manset sampai nol, menunggu sekitar 2 menit, lalu mengukur ulang di lengan yang sama dengan teknik yang sama: 144/92 mmHg. Rata-ratanya 146/93 mmHg.",
              "feedback": "Tepat. Panduan menganjurkan pengulangan setelah sekitar 2 menit untuk mendapatkan rata-rata, dan pasien dijawab jujur tanpa langsung memberi diagnosis.",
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
              "text": "“Iya, Bapak hipertensi.” lalu melanjutkan ke pemeriksaan suhu.",
              "feedback": "Kurang tepat. Satu kali pengukuran belum cukup untuk menyatakan hipertensi. Ulangi pengukuran setelah sekitar 2 menit dan ambil rata-ratanya.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Langsung memompa ulang tanpa mengempiskan manset sampai nol dan tanpa jeda.",
              "feedback": "Belum tepat. Mengulang pengukuran sudah benar, tetapi manset perlu dikempiskan sampai nol dan diberi jeda sekitar 2 menit agar aliran darah di lengan kembali normal.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menafsirkan tekanan darah",
          "narration": "Rata-rata dua pengukuran hari ini adalah 146/93 mmHg.",
          "choices": [
            {
              "id": "a",
              "text": "Sistolik 146 dan diastolik 93 sama-sama berada pada rentang hipertensi stage 1 menurut JNC VII; hasil hari ini sesuai dengan kategori tersebut, tetapi perlu dipastikan dengan pengukuran ulang pada kunjungan lain.",
              "feedback": "Tepat. Hipertensi stage 1 adalah 140–159 atau 90–99 mmHg. Penegakan hipertensi membutuhkan rata-rata pengukuran pada dua kunjungan atau lebih.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Prehipertensi, karena sistoliknya masih di bawah 150 mmHg.",
              "feedback": "Kurang tepat. Prehipertensi adalah 120–139 atau 80–89 mmHg. Sistolik 146 dan diastolik 93 sudah masuk rentang hipertensi stage 1.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Hipertensi stage 2, karena pengukuran pertama 148/94 mmHg.",
              "feedback": "Kurang tepat. Hipertensi stage 2 adalah ≥ 160 atau ≥ 100 mmHg. Baik hasil pertama maupun rata-ratanya berada di rentang stage 1.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Melengkapi tanda vital lain",
          "narration": "Termometer digital sudah terpasang di ketiak yang kering. Anda meraba kedua a. radialis: reguler, kuat, sama kanan–kiri, 42 denyut dalam 30 detik.",
          "patient": "“Masih ada lagi, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Sedikit lagi, Pak.” Tetap memegang pergelangan tangan sambil menghitung napas 30 detik: 8 kali, teratur. Termometer berbunyi: 36,6 °C.",
              "feedback": "Tepat. Nadi 84 x/menit reguler, napas 16 x/menit, suhu 36,6 °C: semuanya dalam batas normal. Napas dihitung tanpa disadari pasien.",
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
              "text": "“Sekarang saya hitung napas Bapak ya, jangan bicara dulu.” lalu menghitung 30 detik.",
              "feedback": "Kurang tepat. Pasien yang tahu napasnya dihitung cenderung mengubah napasnya. Alihkan perhatian dengan tetap memegang pergelangan tangan.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Mencabut termometer sebelum berbunyi agar waktu cukup untuk menjelaskan hasil tekanan darah.",
              "feedback": "Kurang tepat. Termometer harus dibiarkan sampai waktunya cukup. Laju napas juga belum dihitung.",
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
          "title": "Menyampaikan hasil dengan bahasa awam",
          "narration": "Hasil: TD rata-rata 146/93 mmHg, nadi 84 x/menit reguler, napas 16 x/menit, suhu 36,6 °C.",
          "patient": "“Jadi bagaimana, Dok? Saya tidak merasa pusing sama sekali.”",
          "choices": [
            {
              "id": "a",
              "text": "“Suhu, nadi, dan napas Bapak normal. Tekanan darah Bapak hari ini rata-rata 146/93, lebih tinggi dari normal yang di bawah 120/80. Angka ini sesuai dengan tekanan darah tinggi tingkat 1, tetapi satu hari pemeriksaan belum cukup untuk memastikan. Tekanan darah tinggi sering tidak menimbulkan keluhan, jadi Bapak perlu kontrol ke dokter atau puskesmas untuk diukur ulang di hari lain. Sambil itu, kurangi garam, rutin berolahraga, tidak merokok, istirahat cukup, dan kelola stres.”",
              "feedback": "Tepat. Temuan disampaikan jujur dan tidak dilebih-lebihkan, dijelaskan bahwa perlu konfirmasi pada kunjungan lain, pasien diingatkan bahwa tekanan darah tinggi sering tanpa keluhan, dan edukasi gaya hidup diberikan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "“Karena Bapak tidak pusing, tekanan darahnya tidak masalah. Mungkin tadi hanya capek naik tangga.”",
              "feedback": "Kurang tepat. Pasien sudah beristirahat dan pengukuran diulang. Tidak adanya keluhan tidak menyingkirkan tekanan darah tinggi; hasil ini perlu ditindaklanjuti.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "“Bapak menderita hipertensi stage 1 dan berisiko stroke. Mulai hari ini harus minum obat.”",
              "feedback": "Kurang tepat. Diagnosis hipertensi belum bisa ditegakkan dari satu kunjungan, istilah medis tanpa penjelasan membuat pasien cemas, dan keputusan obat bukan bagian dari pemeriksaan tanda vital.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menjawab pertanyaan dan menutup",
          "narration": "Pasien tampak sedikit khawatir.",
          "patient": "“Apa saya harus mulai minum obat darah tinggi, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Belum bisa diputuskan hari ini, Pak. Dokter yang memeriksa Bapak nanti akan mengukur ulang dan menilai apakah perlu pemeriksaan lain sebelum memutuskan pengobatan. Yang bisa Bapak mulai sekarang adalah perubahan gaya hidup tadi. Ada yang ingin ditanyakan lagi?” Lalu merapikan alat dan mencuci tangan.",
              "feedback": "Tepat. Pertanyaan dijawab jujur tanpa mengambil keputusan obat, pasien diarahkan untuk kontrol dan pemeriksaan lanjutan, diberi kesempatan bertanya, dan pemeriksaan ditutup dengan cuci tangan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Iya, Pak. Beli saja obat darah tinggi di apotek dan diminum setiap hari.”",
              "feedback": "Kurang tepat. Menyarankan obat tanpa konfirmasi diagnosis dan penilaian dokter tidak aman dan di luar cakupan pemeriksaan tanda vital. Arahkan pasien untuk kontrol.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0,
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tidak perlu, Pak, tidak usah khawatir.” lalu mempersilakan pasien pulang tanpa anjuran kontrol.",
              "feedback": "Kurang tepat. Menenangkan pasien itu baik, tetapi hasil yang tinggi perlu ditindaklanjuti dengan pengukuran ulang di hari lain. Cuci tangan setelah pemeriksaan juga terlewat.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0,
                "urutan": 0
              },
              "next": null
            }
          ]
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Checklist OSCE Fase I – Pemeriksaan Paru (2024), item tanda vital 3–6 beserta glosarium",
      "url": "https://drive.google.com/file/d/1znwJaZ9TqCKcgnj6UWcsbDMi6t4K5LmU/view"
    },
    {
      "title": "Checklist OSCE Fase I – Pemeriksaan Abdomen (2024), item tanda vital 3–6",
      "url": "https://drive.google.com/file/d/1usB6e0kNGLSrKmktnHOXcVBsNCwN_YeU/view"
    },
    {
      "title": "Panduan Praktik Klinis (Keterampilan Klinis) – Bab IV Tanda Vital: pemeriksaan tekanan darah, denyut nadi, pernapasan, dan suhu",
      "url": "https://drive.google.com/file/d/1-pWgMJBLwlPGAHN3EXynpB9drUA3wUWP/view"
    }
  ]
};

export default content;

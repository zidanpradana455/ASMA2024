// Konten skill ekg. Pretest, materi, dan simulasi dari content-src/konten/ekg.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Elektroda prekordial V1 diletakkan di …",
      "options": [
        "Sela iga ke-2 tepi kanan sternum",
        "Sela iga ke-4 tepi kanan sternum",
        "Sela iga ke-4 tepi kiri sternum",
        "Sela iga ke-5 linea midklavikularis kanan"
      ],
      "answer": 1,
      "explanation": "V1 berada di sela iga ke-4 tepat di tepi kanan sternum, sedangkan V2 di sela iga ke-4 tepi kiri sternum. Memasang V1–V2 terlalu tinggi (sela iga 2–3) adalah kesalahan yang sering terjadi dan mengubah bentuk gelombang."
    },
    {
      "id": "q2",
      "question": "Lokasi elektroda V4 yang benar adalah …",
      "options": [
        "Sela iga ke-4 linea aksilaris anterior kiri",
        "Di tengah antara V2 dan V4",
        "Sela iga ke-5 linea aksilaris media kiri",
        "Sela iga ke-5 linea midklavikularis kiri"
      ],
      "answer": 3,
      "explanation": "V4 di sela iga ke-5 linea midklavikularis kiri. V3 di tengah antara V2 dan V4, sedangkan V5 (linea aksilaris anterior) dan V6 (linea aksilaris media) diletakkan sejajar horizontal dengan V4."
    },
    {
      "id": "q3",
      "question": "Pengaturan standar mesin EKG untuk perekaman 12 sadapan rutin adalah …",
      "options": [
        "Kecepatan kertas 25 mm/detik dan kalibrasi 10 mm/mV",
        "Kecepatan kertas 50 mm/detik dan kalibrasi 5 mm/mV",
        "Kecepatan kertas 10 mm/detik dan kalibrasi 25 mm/mV",
        "Kecepatan kertas 25 mm/detik dan kalibrasi 20 mm/mV"
      ],
      "answer": 0,
      "explanation": "Standarnya 25 mm/detik dan 10 mm/mV, sehingga pulsa kalibrasi setinggi 10 mm (2 kotak besar). Hanya dengan pengaturan ini perhitungan waktu (1 kotak kecil = 0,04 detik) dan nilai normal amplitudo berlaku."
    },
    {
      "id": "q4",
      "question": "Pada rekaman dengan kecepatan 25 mm/detik, irama teratur, jarak antara dua gelombang R berturutan tepat 4 kotak besar. Heart rate-nya adalah …",
      "options": [
        "60 x/menit",
        "100 x/menit",
        "75 x/menit",
        "120 x/menit"
      ],
      "answer": 2,
      "explanation": "Untuk irama teratur, HR = 300 dibagi jumlah kotak besar antara dua R: 300 / 4 = 75 x/menit. Cara lain yang lebih teliti: 1500 dibagi jumlah kotak kecil (1500 / 20 = 75)."
    },
    {
      "id": "q5",
      "question": "Temuan manakah yang paling sesuai dengan irama sinus normal?",
      "options": [
        "Gelombang P negatif di lead II dan muncul sesudah QRS",
        "Setiap QRS didahului gelombang P yang positif di lead I dan II, PR konstan, HR 60–100 x/menit",
        "Tidak tampak gelombang P dan jarak R-R tidak teratur",
        "Gelombang P lebih banyak daripada QRS dengan PR yang terus memanjang"
      ],
      "answer": 1,
      "explanation": "Irama sinus berasal dari nodus SA: setiap QRS didahului P, setiap P diikuti QRS, P positif di lead I dan II, dan PR konstan. Dengan laju 60–100 x/menit disebut irama sinus normal."
    },
    {
      "id": "q6",
      "question": "Pasien diminta melepas jam tangan dan perhiasan logam serta diminta tidak berbicara dan tidak bergerak selama perekaman. Tujuan utamanya adalah …",
      "options": [
        "Mengurangi gangguan (artefak) agar rekaman EKG bersih dan dapat dibaca",
        "Mencegah pasien tersengat listrik dari mesin EKG",
        "Mempercepat waktu perekaman",
        "Agar elektroda prekordial lebih mudah melekat"
      ],
      "answer": 0,
      "explanation": "Logam, gerakan otot, menggigil, dan berbicara dapat menimbulkan artefak sehingga garis dasar bergelombang atau bergerigi. Mesin EKG hanya merekam aktivitas listrik jantung, tidak mengalirkan listrik ke tubuh pasien."
    },
    {
      "id": "q7",
      "question": "Setelah perekaman, di lead I gelombang P, QRS, dan T semuanya negatif dan aVR tampak positif, tetapi V1–V6 tampak wajar dengan R yang makin tinggi dari V1 ke V5. Langkah yang paling tepat adalah …",
      "options": [
        "Melaporkan kepada penguji bahwa pasien mengalami dekstrokardia",
        "Melepas semua elektroda dan menyampaikan bahwa EKG pasien normal",
        "Meminta pasien segera dirujuk ke dokter spesialis jantung",
        "Mencurigai kabel lengan kanan (RA) dan lengan kiri (LA) tertukar, memeriksa label kabel, membetulkan, lalu merekam ulang"
      ],
      "answer": 3,
      "explanation": "Lead I yang terbalik dengan sadapan prekordial yang wajar adalah pola khas tertukarnya kabel RA–LA (aVR dan aVL ikut bertukar, demikian pula lead II dan III; aVF dan V1–V6 tidak berubah). Kesalahan teknis harus disingkirkan dulu: periksa label kabel, betulkan, rekam ulang. Rekaman yang salah tidak boleh dibaca sebagai kelainan jantung."
    },
    {
      "id": "q8",
      "question": "Pada kecepatan 25 mm/detik, interval PR seorang pasien selebar 4 kotak kecil. Penilaian yang tepat adalah …",
      "options": [
        "PR 0,08 detik, memendek",
        "PR 0,40 detik, memanjang",
        "PR 0,16 detik, dalam batas normal",
        "PR 0,20 detik, memanjang"
      ],
      "answer": 2,
      "explanation": "Satu kotak kecil = 0,04 detik, jadi 4 kotak kecil = 0,16 detik. Interval PR normal 0,12–0,20 detik (3–5 kotak kecil)."
    },
    {
      "id": "q9",
      "question": "Cara melepas elektroda prekordial jenis balon isap (suction) yang benar setelah perekaman selesai adalah …",
      "options": [
        "Menarik kabelnya sekaligus agar cepat",
        "Menekan balon isapnya agar lepas sendiri, lalu membersihkan sisa gel dan mempersilakan pasien berpakaian kembali",
        "Membiarkan elektroda menempel sampai pasien selesai berpakaian",
        "Mencabut kabel pasien dari mesin terlebih dahulu, lalu meminta pasien melepas sendiri elektrodanya"
      ],
      "answer": 1,
      "explanation": "Menekan balon menghilangkan isapan sehingga elektroda lepas tanpa menyakiti kulit dan tanpa merusak kabel. Checklist menilai pelepasan seluruh elektroda, pembersihan gel, dan meminta pasien memakai baju kembali."
    },
    {
      "id": "q10",
      "question": "Hasil EKG pasien menunjukkan irama sinus reguler 75 x/menit tanpa kelainan yang tampak. Cara menyampaikan hasil kepada pasien yang paling tepat adalah …",
      "options": [
        "“Rekaman jantung Bapak sudah selesai. Iramanya teratur dan kecepatan denyutnya normal, tidak tampak kelainan pada rekaman ini. Ada yang ingin Bapak tanyakan?”",
        "“Irama sinus, reguler, HR 75, aksis normal, PR 0,16, QRS sempit, ST isoelektrik.”",
        "“Nanti saja hasilnya dibacakan dokter, saya tidak boleh memberi tahu.”",
        "“Jantung Bapak pasti sehat dan tidak akan pernah sakit jantung.”"
      ],
      "answer": 0,
      "explanation": "Item 17 menilai penyampaian hasil secara umum kepada pasien dengan bahasa awam dan memberi kesempatan bertanya. Istilah teknis disampaikan kepada penguji (item 16); janji berlebihan seperti “pasti sehat” tidak tepat karena satu rekaman EKG istirahat tidak menyingkirkan semua penyakit jantung."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan-pasien",
        "title": "Tujuan dan persiapan pasien",
        "body": "Elektrokardiografi (EKG) merekam aktivitas listrik jantung dari permukaan tubuh. Dari 10 elektroda (4 di ekstremitas dan 6 di dada) mesin menghasilkan 12 sadapan: sadapan ekstremitas standar I, II, III; sadapan augmented aVR, aVL, aVF; dan sadapan prekordial V1–V6. Di station ini Anda dinilai mulai dari persiapan pasien, teknik perekaman, sampai membaca irama dan heart rate serta menyampaikan hasil.\n\nAwali dengan salam, perkenalan diri, dan konfirmasi identitas pasien. Jelaskan dengan bahasa awam apa yang akan dilakukan: beberapa elektroda ditempel di pergelangan tangan, pergelangan kaki, dan dada; pemeriksaan tidak nyeri, hanya beberapa menit, dan mesin tidak mengalirkan listrik ke tubuh. Lalu minta persetujuan.\n\nMinta pasien melepas barang berbahan logam (jam tangan, gelang, kalung, dan sejenisnya) dan simpan dengan aman. Pasien membuka baju bagian depan dan berbaring telentang dengan rileks di bed pemeriksaan, lengan di samping tubuh. Buka hanya bagian yang perlu dan tutup bagian lain dengan kain; pada pasien perempuan jaga privasi dengan baik.",
        "keyPoints": [
          "12 sadapan berasal dari 10 elektroda: 4 ekstremitas + 6 prekordial",
          "Penjelasan awam: tidak nyeri, tidak menyetrum, beberapa menit, pasien perlu diam dan rileks",
          "Barang logam dilepas sebelum perekaman (checklist item 3)",
          "Pasien membuka baju bagian depan dan berbaring telentang, privasi dijaga (item 4)"
        ],
        "steps": [
          "Memberi salam dan memperkenalkan diri",
          "Menanyakan dan mengonfirmasi identitas pasien",
          "Menjelaskan tujuan dan cara perekaman EKG dengan bahasa awam",
          "Meminta persetujuan pasien",
          "Meminta pasien melepas barang-barang berbahan logam dan menyimpannya dengan aman",
          "Meminta pasien membuka baju bagian depan dan berbaring telentang di bed pemeriksaan dengan privasi dijaga"
        ],
        "redFlag": false
      },
      {
        "id": "persiapan-alat",
        "title": "Persiapan mesin EKG, cuci tangan, dan elektroda",
        "body": "Sebelum menyentuh pasien, periksa mesin EKG: kondisi mesin, kabel daya tersambung ke sumber listrik, mesin menyala, dan kabel pasien terpasang ke mesin dengan kesepuluh kabel elektroda utuh. Setiap ujung kabel berlabel; untuk ekstremitas biasanya RA (lengan kanan), LA (lengan kiri), RL (tungkai kanan), LL (tungkai kiri), atau R/L/N/F pada standar lain, dan untuk dada V1–V6 (atau C1–C6).\n\nWarna kabel berbeda antara standar yang satu dengan yang lain, jadi biasakan membaca label pada kabel, bukan hanya menghafal warna.\n\nCuci tangan sebelum tindakan (dan nanti setelah tindakan — keduanya masuk item 6). Bersihkan elektroda, baik jepit ekstremitas maupun balon isap prekordial, dengan kapas alkohol agar permukaan logamnya bersih dan kontak dengan kulit baik.",
        "keyPoints": [
          "Item 5: cek mesin, sambungkan ke listrik, pastikan semua kabel terpasang",
          "Baca label kabel (RA, LA, RL, LL, V1–V6); jangan mengandalkan warna saja",
          "Cuci tangan sebelum dan sesudah tindakan",
          "Elektroda dibersihkan dengan alkohol sebelum dipasang (item 7)"
        ],
        "steps": [
          "Memeriksa kondisi mesin EKG",
          "Menyambungkan kabel daya ke sumber listrik dan menyalakan mesin",
          "Memastikan kabel pasien terpasang ke mesin dan kesepuluh kabel elektroda utuh serta berlabel",
          "Mencuci tangan sebelum tindakan",
          "Membersihkan elektroda ekstremitas dan prekordial dengan kapas alkohol"
        ],
        "redFlag": false
      },
      {
        "id": "elektroda-ekstremitas",
        "title": "Persiapan kulit dan elektroda ekstremitas",
        "body": "Bersihkan kulit di setiap lokasi elektroda (pergelangan tangan, pergelangan kaki, dan dada) dengan kapas alkohol untuk menghilangkan minyak dan kotoran, lalu biarkan kering. Oleskan gel secukupnya di lokasi yang akan dipasang elektroda; gel memperbaiki hantaran antara kulit dan elektroda.\n\nElektroda ekstremitas dipasang di bagian distal anggota gerak, pada jaringan lunak dan bukan di atas tonjolan tulang, dengan posisi yang simetris kiri dan kanan: lengan kanan (RA), lengan kiri (LA), tungkai kiri (LL), dan tungkai kanan (RL). Elektroda tungkai kanan berfungsi sebagai elektroda netral (ground).\n\nSetelah memasang, cocokkan sekali lagi label setiap kabel dengan anggota gerak tempatnya terpasang. Kabel lengan yang tertukar adalah penyebab tersering rekaman yang aneh di lead I.",
        "keyPoints": [
          "Urutan sesuai checklist: kulit dibersihkan alkohol → gel → elektroda dipasang di atas gel",
          "Lokasi: pergelangan tangan/lengan bawah dan pergelangan kaki/tungkai bawah, di jaringan lunak, simetris",
          "RL = netral (ground); RA, LA, LL membentuk sadapan ekstremitas",
          "Cocokkan label kabel dengan anggota gerak sebelum merekam"
        ],
        "steps": [
          "Membersihkan kulit di setiap lokasi elektroda dengan kapas alkohol dan membiarkannya kering",
          "Mengoleskan gel pada lokasi yang akan dipasang elektroda",
          "Memasang elektroda RA di lengan kanan dan LA di lengan kiri",
          "Memasang elektroda LL di tungkai kiri dan RL di tungkai kanan",
          "Mencocokkan label setiap kabel dengan anggota gerak tempatnya terpasang"
        ],
        "redFlag": false
      },
      {
        "id": "elektroda-prekordial",
        "title": "Elektroda prekordial V1–V6",
        "body": "Ketepatan sela iga adalah kunci. Raba angulus sterni (sudut Louis), yaitu tonjolan pada pertemuan manubrium dan korpus sterni; iga ke-2 melekat di sini dan sela iga ke-2 tepat di bawahnya. Dari situ hitung ke bawah sampai sela iga ke-4 dan ke-5.\n\nV1 di sela iga ke-4 tepi kanan sternum dan V2 di sela iga ke-4 tepi kiri sternum. Pasang V4 di sela iga ke-5 linea midklavikularis kiri, baru V3 di tengah antara V2 dan V4. V5 di linea aksilaris anterior kiri dan V6 di linea aksilaris media kiri, keduanya sejajar horizontal dengan V4 (bukan mengikuti sela iga yang melengkung ke atas).\n\nPada pasien perempuan, elektroda V4–V6 diletakkan di dinding dada di bawah payudara, bukan di atas jaringan payudara, dengan privasi tetap dijaga. Pastikan elektroda balon isap melekat kuat dan tidak saling bersentuhan atau terhubung oleh gel.",
        "keyPoints": [
          "Angulus sterni = patokan iga 2; sela iga 2 tepat di bawahnya",
          "V1: SIC 4 parasternal kanan · V2: SIC 4 parasternal kiri",
          "V4: SIC 5 linea midklavikularis kiri · V3: di tengah V2 dan V4",
          "V5: linea aksilaris anterior kiri · V6: linea aksilaris media kiri, sejajar horizontal dengan V4",
          "Elektroda tidak saling bersentuhan dan gel tidak menyambung antar-elektroda"
        ],
        "steps": [
          "Meraba angulus sterni dan menghitung sela iga ke bawah",
          "Memasang V1 di sela iga ke-4 tepi kanan sternum",
          "Memasang V2 di sela iga ke-4 tepi kiri sternum",
          "Memasang V4 di sela iga ke-5 linea midklavikularis kiri",
          "Memasang V3 di tengah antara V2 dan V4",
          "Memasang V5 di linea aksilaris anterior kiri, sejajar horizontal dengan V4",
          "Memasang V6 di linea aksilaris media kiri, sejajar horizontal dengan V4 dan V5"
        ],
        "redFlag": false
      },
      {
        "id": "perekaman",
        "title": "Kertas, pengaturan mesin, perekaman, dan identitas",
        "body": "Pastikan kertas EKG terpasang dengan benar (arah sesuai tanda pada mesin, persediaan cukup, penutup terkunci). Periksa pengaturan: kecepatan kertas 25 mm/detik dan kalibrasi 10 mm/mV. Pada pengaturan ini satu kotak kecil (1 mm) = 0,04 detik dan 0,1 mV; satu kotak besar (5 mm) = 0,20 detik; pulsa kalibrasi tampak sebagai kotak setinggi 10 mm (2 kotak besar).\n\nMinta pasien rileks, bernapas biasa, tidak berbicara, dan tidak bergerak. Rekam 12 sadapan (banyak mesin juga mencetak strip irama panjang lead II). Periksa kualitas hasil: pulsa kalibrasi ada, garis dasar stabil, tidak ada artefak getaran atau garis terputus, dan semua sadapan terekam. Bila ada artefak atau pola yang mencurigakan kesalahan pemasangan, perbaiki penyebabnya dan rekam ulang.\n\nTuliskan identitas pasien (nama, umur, jenis kelamin) serta tanggal dan jam pemeriksaan pada hasil EKG (item 13). Rekaman tanpa identitas dan waktu tidak dapat dipakai atau dibandingkan dengan rekaman berikutnya.",
        "keyPoints": [
          "Standar: 25 mm/detik dan 10 mm/mV",
          "1 kotak kecil = 0,04 detik; 1 kotak besar = 0,20 detik; 5 kotak besar = 1 detik",
          "Pasien diam, rileks, tidak berbicara selama perekaman",
          "Cek kualitas: kalibrasi, garis dasar, artefak, semua sadapan; rekam ulang bila perlu",
          "Identitas pasien + tanggal dan jam ditulis pada hasil EKG"
        ],
        "steps": [
          "Memastikan kertas print terpasang dengan benar",
          "Memeriksa pengaturan kecepatan 25 mm/detik dan kalibrasi 10 mm/mV",
          "Meminta pasien rileks, bernapas biasa, tidak berbicara, dan tidak bergerak",
          "Melakukan perekaman EKG 12 sadapan",
          "Memeriksa kualitas rekaman dan merekam ulang bila ada artefak atau kesalahan pemasangan",
          "Menuliskan identitas pasien serta tanggal dan jam pemeriksaan pada hasil EKG"
        ],
        "redFlag": false
      },
      {
        "id": "menyelesaikan",
        "title": "Melepas elektroda dan merapikan",
        "body": "Setelah hasil dinilai layak, lepas seluruh elektroda. Elektroda balon isap dilepas dengan menekan balonnya sampai isapan hilang, bukan dengan menarik kabel; jepit ekstremitas dibuka perlahan.\n\nBersihkan sisa gel dari dada dan anggota gerak pasien dengan tisu atau kain, lalu persilakan pasien memakai baju kembali dan kembalikan barang-barangnya. Bersihkan elektroda dan rapikan kabel serta mesin. Akhiri dengan mencuci tangan.",
        "keyPoints": [
          "Lepas balon isap dengan menekan balonnya, jangan menarik kabel",
          "Gel dibersihkan sampai tuntas sebelum pasien berpakaian (item 15)",
          "Cuci tangan setelah tindakan (bagian dari item 6)"
        ],
        "steps": [
          "Melepas seluruh elektroda prekordial dengan menekan balon isap",
          "Melepas elektroda ekstremitas",
          "Membersihkan sisa gel dari tubuh pasien",
          "Meminta pasien memakai baju kembali dan mengembalikan barang-barangnya",
          "Membersihkan elektroda serta merapikan kabel dan mesin",
          "Mencuci tangan setelah tindakan"
        ],
        "redFlag": false
      },
      {
        "id": "membaca-ekg",
        "title": "Membaca irama dan heart rate (dan gambaran EKG normal)",
        "body": "Item 16 menilai penyampaian irama dan heart rate kepada penguji. Sebelum membaca, pastikan kecepatan 25 mm/detik dan kalibrasi 10 mm/mV. Nilai irama paling mudah di lead II atau strip irama: apakah jarak R-R teratur, apakah setiap QRS didahului gelombang P dan setiap P diikuti QRS, dan apakah P positif di lead I dan II. Bila ya dan PR konstan, iramanya sinus; dengan laju 60–100 x/menit disebut irama sinus normal, di atas 100 x/menit takikardia sinus, di bawah 60 x/menit bradikardia sinus. (Untuk tanda vital, panduan keterampilan klinis nasional memakai rentang nadi 50–90 x/menit; untuk istilah irama sinus normal pada EKG lazim dipakai 60–100 x/menit.)\n\nMenghitung heart rate pada irama teratur: 300 dibagi jumlah kotak besar antara dua R berturutan, atau 1500 dibagi jumlah kotak kecil (lebih teliti). Pada irama tidak teratur: hitung jumlah QRS dalam rekaman 10 detik (50 kotak besar, biasanya selebar satu strip irama) lalu kalikan 6.\n\nSebagai bagian pembacaan sistematis, EKG normal juga menunjukkan: aksis normal, sekitar −30° sampai +90° (cara cepat: bila QRS dominan positif di lead I dan aVF, aksis pasti normal; bila lead I positif tetapi aVF negatif, lihat lead II — bila lead II masih dominan positif, aksis tetap normal); gelombang P lebarnya kurang dari 0,12 detik dan tingginya kurang dari 2,5 mm; interval PR 0,12–0,20 detik; QRS sempit, kurang dari 0,12 detik (umumnya 0,06–0,10 detik); segmen ST isoelektrik (sejajar garis dasar); gelombang T positif di sebagian besar sadapan (I, II, V3–V6) dan negatif di aVR; interval QT yang dikoreksi terhadap laju (QTc) umumnya tidak lebih dari sekitar 0,44 detik, dengan batas yang sedikit berbeda antar-rujukan dan jenis kelamin.",
        "keyPoints": [
          "Irama sinus: P sebelum setiap QRS, QRS setelah setiap P, P positif di I dan II, PR konstan",
          "HR reguler: 300 / kotak besar R-R atau 1500 / kotak kecil R-R",
          "HR ireguler: jumlah QRS dalam 10 detik × 6",
          "Normal: PR 0,12–0,20 detik; QRS < 0,12 detik; ST isoelektrik; T negatif normal di aVR",
          "Aksis normal cepat: QRS positif di lead I dan aVF (bila aVF negatif tetapi lead II positif, aksis masih normal)",
          "Contoh laporan ke penguji: “Irama sinus, reguler, heart rate 75 x/menit”"
        ],
        "steps": [
          "Memastikan kecepatan 25 mm/detik dan kalibrasi 10 mm/mV sebelum membaca",
          "Menilai keteraturan jarak R-R di lead II",
          "Menilai hubungan gelombang P dengan QRS dan arah P di lead I dan II",
          "Menghitung heart rate dengan metode yang sesuai keteraturan irama",
          "Menilai aksis, gelombang P, interval PR, QRS, segmen ST, gelombang T, dan interval QT",
          "Menyampaikan irama dan heart rate kepada penguji"
        ],
        "redFlag": false
      },
      {
        "id": "menyampaikan-hasil",
        "title": "Menyampaikan hasil kepada pasien dan perilaku profesional",
        "body": "Item 17 menilai penyampaian hasil EKG secara umum kepada pasien. Gunakan bahasa awam, misalnya “irama jantung teratur dan kecepatan denyutnya normal, tidak tampak kelainan pada rekaman ini”, lalu beri kesempatan bertanya. Hindari istilah teknis berderet kepada pasien dan hindari janji berlebihan; satu rekaman EKG saat istirahat tidak menyingkirkan semua penyakit jantung.\n\nBila rekaman tidak normal atau Anda ragu, sampaikan dengan tenang bahwa hasilnya perlu dinilai atau diperiksa lebih lanjut oleh dokter, tanpa menakut-nakuti dan tanpa menyimpulkan diagnosis sendiri. Ini bagian dari poin profesionalisme: mengetahui keterbatasan dan berkonsultasi bila perlu.\n\nSepanjang station, item 18 menilai kehati-hatian (tidak membahayakan pasien dan diri sendiri, misalnya kabel dan listrik aman), kenyamanan pasien (tidak dibiarkan terbuka dan kedinginan), tindakan sesuai prioritas, dan sikap hormat.",
        "keyPoints": [
          "Kepada penguji: istilah teknis (irama, HR); kepada pasien: bahasa awam",
          "Beri kesempatan pasien bertanya",
          "Bila ragu atau tidak normal: sampaikan perlunya penilaian lanjutan, jangan mendiagnosis berlebihan",
          "Profesionalisme: hati-hati, nyaman, prioritas, hormat, tahu batas"
        ],
        "steps": [
          "Menyampaikan hasil EKG secara umum kepada pasien dengan bahasa awam",
          "Memberi kesempatan pasien bertanya",
          "Menyampaikan perlunya penilaian lanjutan bila hasil tidak normal atau meragukan",
          "Menjaga kenyamanan, privasi, dan keselamatan pasien sepanjang tindakan"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Sebagian besar nilai di station EKG hilang karena langkah kecil yang terlewat (cuci tangan sesudah tindakan, identitas dan jam pada kertas) atau elektroda prekordial yang salah sela iga. Rekaman yang aneh lebih sering disebabkan kesalahan teknis daripada kelainan jantung, jadi biasakan memeriksa ulang pemasangan sebelum menginterpretasi.\n\nJangan membaca rekaman yang jelas salah pasang sebagai kelainan, dan jangan menyampaikan kepada pasien kesimpulan yang lebih jauh daripada yang tampak pada rekaman.",
        "keyPoints": [
          "V1–V2 dipasang terlalu tinggi (sela iga 2–3) karena tidak menghitung dari angulus sterni",
          "V5–V6 mengikuti sela iga ke atas, bukan sejajar horizontal dengan V4",
          "Kabel RA dan LA tertukar sehingga lead I terbalik; tidak dikenali dan tidak direkam ulang",
          "Lupa melepas logam, pasien berbicara atau menggigil → artefak",
          "Tidak mengecek kecepatan 25 mm/detik dan kalibrasi 10 mm/mV sebelum menghitung HR",
          "Lupa menulis identitas pasien serta tanggal dan jam pada hasil EKG",
          "Menarik kabel untuk melepas balon isap; gel tidak dibersihkan",
          "Hanya berkata “normal” tanpa menyebut irama dan heart rate kepada penguji",
          "Lupa cuci tangan sesudah tindakan atau membiarkan pasien terbuka terlalu lama"
        ],
        "steps": [
          "Menghitung sela iga dari angulus sterni sebelum memasang V1–V2",
          "Memastikan V4–V6 sejajar horizontal",
          "Mencocokkan label kabel ekstremitas sebelum merekam",
          "Memeriksa lead I pada hasil: gelombang P normalnya positif (QRS umumnya juga positif)",
          "Menulis identitas dan waktu pada hasil EKG",
          "Mencuci tangan sebelum dan sesudah tindakan"
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Mesin EKG 12 sadapan dengan kabel daya",
      "Kabel pasien (4 kabel ekstremitas dan 6 kabel prekordial berlabel)",
      "Elektroda ekstremitas (jepit) dan elektroda prekordial (balon isap) atau elektroda tempel sekali pakai",
      "Kertas EKG",
      "Gel EKG",
      "Kapas alkohol",
      "Tisu atau kain lap untuk membersihkan gel",
      "Bed pemeriksaan dan kain penutup untuk privasi",
      "Alat tulis untuk identitas dan waktu pemeriksaan",
      "Sabun/air mengalir atau handrub"
    ]
  },
  "simulasi": [
    {
      "id": "ekg-normal",
      "title": "Perekaman EKG pada pasien sehat",
      "intro": "Seorang laki-laki 40 tahun datang untuk pemeriksaan kesehatan rutin sebelum bekerja dan tidak memiliki keluhan. Penguji meminta Anda melakukan perekaman EKG 12 sadapan, menyampaikan irama dan heart rate kepada penguji, lalu menyampaikan hasil secara umum kepada pasien.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan persetujuan",
          "narration": "Pasien duduk di tepi bed dan tampak sedikit canggung melihat mesin EKG.",
          "patient": "“Dok, ini nanti kesetrum tidak?”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, mengonfirmasi identitas, lalu menjelaskan bahwa EKG hanya merekam aktivitas listrik jantung, tidak menyetrum dan tidak nyeri, berlangsung beberapa menit, kemudian meminta persetujuan.",
              "feedback": "Tepat. Item 1 dan 2 terpenuhi, dan kekhawatiran pasien dijawab dengan bahasa awam: mesin tidak mengalirkan listrik ke tubuh.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Menjawab “Tidak, Pak” lalu langsung mengambil kabel tanpa memperkenalkan diri dan tanpa meminta persetujuan.",
              "feedback": "Kurang tepat. Salam, perkenalan, konfirmasi identitas, penjelasan, dan persetujuan adalah item tersendiri yang dinilai sebelum tindakan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memperkenalkan diri dan mengonfirmasi identitas, lalu menjelaskan prosedur dengan istilah “10 elektroda, 12 sadapan, sadapan bipolar dan unipolar” tanpa menjawab apakah menyetrum.",
              "feedback": "Kurang tepat. Penjelasan harus dalam bahasa awam dan menjawab kekhawatiran pasien, lalu diakhiri dengan meminta persetujuan.",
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
          "title": "Menyiapkan pasien",
          "narration": "Pasien setuju. Ia memakai jam tangan logam dan kalung, serta kemeja berkancing.",
          "patient": "“Saya perlu ganti baju, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien melepas jam tangan dan kalung lalu menyimpannya dengan aman, membuka kemeja bagian depan, dan berbaring telentang dengan rileks; bagian tubuh lain ditutup kain.",
              "feedback": "Tepat. Item 3 dan 4 terpenuhi: logam dilepas untuk mengurangi gangguan rekaman, dada terbuka secukupnya, pasien berbaring dan privasinya dijaga.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien tetap duduk dan hanya menyingkap kemeja dari bawah agar cepat.",
              "feedback": "Kurang tepat. Checklist meminta pasien membuka baju bagian depan dan berbaring di bed; posisi berbaring rileks juga mengurangi artefak gerak.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Meminta pasien membuka baju dan berbaring, tetapi membiarkan jam tangan dan kalungnya tetap terpakai.",
              "feedback": "Kurang tepat. Melepas barang berbahan logam adalah item checklist tersendiri (item 3).",
              "scores": {
                "komunikasi": 1,
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Mesin, cuci tangan, dan elektroda",
          "narration": "Mesin EKG berada di samping bed. Kabel dayanya belum tercolok.",
          "choices": [
            {
              "id": "a",
              "text": "Memeriksa mesin, menyambungkan kabel daya ke listrik dan menyalakan mesin, memastikan kabel pasien terpasang dan kesepuluh kabel elektroda utuh berlabel, mencuci tangan, lalu membersihkan elektroda dengan kapas alkohol.",
              "feedback": "Tepat. Item 5, 6, dan 7 dikerjakan sesuai urutan checklist.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung menempel elektroda ke pasien, lalu baru mencolokkan mesin saat akan merekam.",
              "feedback": "Kurang tepat. Mesin dan kabel diperiksa lebih dulu (item 5), lalu cuci tangan dan pembersihan elektroda sebelum menyentuh pasien.",
              "scores": {
                "urutan": 0,
                "teknik": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menyiapkan mesin dengan benar, tetapi tidak mencuci tangan dan tidak membersihkan elektroda karena elektroda tampak bersih.",
              "feedback": "Kurang tepat. Cuci tangan (item 6) dan membersihkan elektroda dengan alkohol (item 7) tetap dinilai.",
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
          "title": "Persiapan kulit dan elektroda ekstremitas",
          "narration": "Anda siap memasang elektroda ekstremitas.",
          "choices": [
            {
              "id": "a",
              "text": "Membersihkan kulit di lokasi elektroda dengan kapas alkohol, mengoleskan gel, lalu memasang RA di pergelangan tangan kanan, LA di kiri, LL di pergelangan kaki kiri, RL di kanan, pada jaringan lunak dan simetris, sambil mencocokkan label kabel.",
              "feedback": "Tepat. Urutan kulit dibersihkan → gel → elektroda (item 8–10), lokasi simetris di jaringan lunak, dan label dicocokkan.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengoleskan gel lalu memasang elektroda tanpa membersihkan kulit, dan memasang jepit tepat di atas tonjolan tulang pergelangan.",
              "feedback": "Kurang tepat. Kulit dibersihkan dengan alkohol lebih dulu (item 8), dan elektroda diletakkan di jaringan lunak, bukan di tonjolan tulang, agar kontak baik.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Membersihkan kulit dan memberi gel dengan benar, lalu memasang keempat jepit berdasarkan perkiraan warna tanpa membaca label kabel.",
              "feedback": "Kurang tepat. Warna kabel berbeda antar-standar; membaca label (RA, LA, RL, LL) mencegah kabel tertukar.",
              "scores": {
                "teknik": 1,
                "urutan": 2
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Elektroda prekordial",
          "narration": "Kulit dada sudah dibersihkan dan diberi gel. Anda meraba angulus sterni untuk mulai menghitung sela iga.",
          "choices": [
            {
              "id": "a",
              "text": "V1 di sela iga 4 tepi kanan sternum, V2 di sela iga 4 tepi kiri sternum, V4 di sela iga 5 linea midklavikularis kiri, V3 di tengah V2–V4, V5 di linea aksilaris anterior dan V6 di linea aksilaris media kiri sejajar horizontal dengan V4.",
              "feedback": "Tepat. Lokasi V1–V6 benar dan dihitung dari angulus sterni (item 10).",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "V1 dan V2 di sela iga 2 kiri-kanan sternum karena paling mudah diraba, lalu V3–V6 berjajar ke lateral di sela iga 4.",
              "feedback": "Kurang tepat. Sela iga 2 tepat di bawah angulus sterni; V1–V2 harus di sela iga 4, dan V4 di sela iga 5 linea midklavikularis.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "V1–V4 benar, tetapi V5 dan V6 dipasang mengikuti sela iga 5 yang melengkung naik ke aksila.",
              "feedback": "Kurang tepat. V5 dan V6 diletakkan sejajar horizontal dengan V4, bukan mengikuti lengkung sela iga.",
              "scores": {
                "teknik": 1,
                "urutan": 2
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Kertas, perekaman, dan identitas",
          "narration": "Semua elektroda terpasang. Pasien berbaring tenang.",
          "patient": "“Saya harus bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Memastikan kertas terpasang benar dan pengaturan 25 mm/detik serta 10 mm/mV, meminta pasien rileks, bernapas biasa, dan tidak berbicara, merekam, memeriksa kualitas hasil, lalu menuliskan nama, umur, jenis kelamin, tanggal, dan jam pada hasil.",
              "feedback": "Tepat. Item 11, 12, dan 13 dilakukan berurutan, termasuk cek pengaturan dan kualitas rekaman.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Menekan tombol rekam sambil mengajak pasien mengobrol agar tidak tegang, lalu menyerahkan hasil tanpa identitas.",
              "feedback": "Kurang tepat. Berbicara menimbulkan artefak; pasien diminta diam. Identitas dan waktu wajib ditulis pada hasil (item 13), dan kertas perlu dicek sebelum merekam (item 11).",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "urutan": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Merekam dengan benar dan menulis nama pasien, tetapi tidak menulis tanggal dan jam pemeriksaan.",
              "feedback": "Kurang tepat. Checklist meminta identitas pasien dan waktu pemeriksaan; tanpa waktu, rekaman tidak bisa dibandingkan dengan rekaman lain.",
              "scores": {
                "komunikasi": 2,
                "teknik": 1,
                "urutan": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Melepas elektroda dan merapikan",
          "narration": "Rekaman bersih dan lengkap. Gel masih menempel di dada dan pergelangan pasien.",
          "choices": [
            {
              "id": "a",
              "text": "Melepas balon isap dengan menekan balonnya dan membuka jepit ekstremitas, membersihkan sisa gel, mempersilakan pasien memakai baju dan mengembalikan barangnya, merapikan alat, lalu mencuci tangan.",
              "feedback": "Tepat. Item 14 dan 15 dikerjakan dengan cara yang tidak menyakiti pasien, dan cuci tangan setelah tindakan melengkapi item 6.",
              "scores": {
                "teknik": 2,
                "urutan": 2,
                "komunikasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Menarik semua kabel sekaligus sehingga elektroda lepas, lalu meminta pasien langsung berpakaian.",
              "feedback": "Kurang tepat. Menarik kabel dapat menyakiti kulit dan merusak kabel; gel harus dibersihkan dulu sebelum pasien berpakaian.",
              "scores": {
                "teknik": 0,
                "urutan": 1,
                "komunikasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Melepas elektroda dan membersihkan gel dengan benar, lalu langsung membaca hasil tanpa mencuci tangan.",
              "feedback": "Kurang tepat. Cuci tangan setelah tindakan termasuk item 6.",
              "scores": {
                "teknik": 2,
                "urutan": 1,
                "komunikasi": 2
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Membaca irama, heart rate, dan menyampaikan hasil",
          "narration": "Pengaturan 25 mm/detik, 10 mm/mV. Di strip lead II, setiap QRS didahului gelombang P yang positif (P juga positif di lead I), PR konstan sekitar 4 kotak kecil, QRS sempit, dan jarak R-R teratur tepat 4 kotak besar. Penguji meminta laporan Anda, lalu pasien bertanya.",
          "patient": "“Bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Kepada penguji: “Irama sinus, reguler, heart rate 75 x/menit.” Kepada pasien: “Irama jantung Bapak teratur dan kecepatannya normal, tidak tampak kelainan pada rekaman ini. Ada yang ingin ditanyakan?”",
              "feedback": "Tepat. 300 / 4 kotak besar = 75 x/menit; P sebelum setiap QRS dan positif di I dan II menunjukkan irama sinus (item 16). Pasien diberi penjelasan awam dan kesempatan bertanya (item 17).",
              "scores": {
                "interpretasi": 2,
                "komunikasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "Kepada penguji: “Irama sinus, heart rate 60 x/menit,” karena menghitung 300 dibagi 5. Kepada pasien: “Normal.”",
              "feedback": "Kurang tepat. Jarak R-R 4 kotak besar, jadi 300 / 4 = 75 x/menit. Penjelasan kepada pasien juga terlalu singkat dan tanpa kesempatan bertanya.",
              "scores": {
                "interpretasi": 0,
                "komunikasi": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Kepada penguji: “EKG normal.” Kepada pasien membacakan “irama sinus, PR 0,16 detik, QRS sempit, ST isoelektrik”.",
              "feedback": "Kurang tepat. Penguji meminta irama dan heart rate secara eksplisit; kepada pasien gunakan bahasa awam, bukan istilah teknis.",
              "scores": {
                "interpretasi": 1,
                "komunikasi": 0
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "ekg-kabel-tertukar",
      "title": "Rekaman dengan lead I terbalik: kabel lengan tertukar",
      "intro": "Seorang perempuan 45 tahun diminta menjalani EKG sebagai bagian dari pemeriksaan kesehatan. Ia tidak memiliki keluhan. Mesin EKG kebetulan diletakkan di sisi kiri bed sehingga kabel menyilang di atas tubuh pasien. Penguji meminta Anda merekam EKG 12 sadapan, menyampaikan irama dan heart rate, lalu menjelaskan hasil kepada pasien. Fokus Anda: mengenali kesalahan teknis pada rekaman dan memperbaikinya sesuai checklist, bukan menegakkan diagnosis.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan menyiapkan pasien",
          "narration": "Pasien tampak cemas dan memakai cincin, gelang, dan kalung.",
          "patient": "“Saya agak takut, Dok. Harus buka baju juga?”",
          "choices": [
            {
              "id": "a",
              "text": "Salam, memperkenalkan diri, mengonfirmasi identitas, menjelaskan prosedur dengan bahasa awam dan meminta persetujuan, meminta pasien melepas perhiasan logam, lalu membuka baju bagian depan dan berbaring telentang dengan tubuh lain ditutup kain untuk menjaga privasi.",
              "feedback": "Tepat. Item 1–4 terpenuhi dengan memperhatikan kecemasan dan privasi pasien perempuan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien membuka seluruh pakaian atas dan berbaring tanpa penutup agar pemasangan lebih cepat.",
              "feedback": "Kurang tepat. Buka hanya bagian depan yang diperlukan dan tutup bagian lain; perkenalan, penjelasan, persetujuan, dan pelepasan logam juga terlewat.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memperkenalkan diri dan meminta persetujuan, lalu menyiapkan pasien tetapi membiarkan perhiasannya karena pasien enggan melepasnya.",
              "feedback": "Kurang tepat. Jelaskan alasan melepas logam (mengurangi gangguan rekaman) dan bantu menyimpannya dengan aman; item 3 tetap dinilai.",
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
          "title": "Persiapan mesin, elektroda, dan kulit",
          "narration": "Kabel pasien tergulung dan menyilang karena mesin berada di sisi kiri pasien.",
          "choices": [
            {
              "id": "a",
              "text": "Memeriksa dan menyalakan mesin, mengurai kabel dan memastikan semuanya terpasang serta berlabel, mencuci tangan, membersihkan elektroda dengan alkohol, lalu membersihkan kulit pasien dengan alkohol dan mengoleskan gel di lokasi elektroda.",
              "feedback": "Tepat. Item 5–9 berurutan. Mengurai kabel yang menyilang memudahkan pencocokan label nantinya.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengoleskan gel langsung ke kulit tanpa membersihkannya, karena kulit pasien tampak bersih.",
              "feedback": "Kurang tepat. Kulit dibersihkan dengan alkohol sebelum diberi gel (item 8), dan mesin serta elektroda disiapkan lebih dulu.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menyalakan mesin dan langsung memasang elektroda tanpa mencuci tangan dan tanpa membersihkan elektroda.",
              "feedback": "Kurang tepat. Cuci tangan (item 6) dan membersihkan elektroda dengan alkohol (item 7) terlewat.",
              "scores": {
                "urutan": 0,
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Memasang elektroda",
          "narration": "Keempat jepit ekstremitas sudah terpasang; karena kabel menyilang dari sisi kiri bed, labelnya belum dicocokkan ulang. Sekarang Anda memasang keenam elektroda prekordial. Pasien memiliki payudara yang cukup besar.",
          "choices": [
            {
              "id": "a",
              "text": "Menghitung sela iga dari angulus sterni; V1–V2 di sela iga 4 kanan-kiri sternum, V4 di sela iga 5 linea midklavikularis kiri di dinding dada bawah payudara, V3 di antara V2–V4, V5–V6 sejajar horizontal dengan V4 di linea aksilaris anterior dan media, dengan privasi dijaga.",
              "feedback": "Tepat. Lokasi prekordial benar, dan pada perempuan elektroda diletakkan di dinding dada di bawah payudara, bukan di atas jaringan payudara.",
              "scores": {
                "teknik": 2,
                "komunikasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Memasang V4–V6 di atas payudara setinggi puting agar tidak perlu menyingkap payudara.",
              "feedback": "Kurang tepat. Elektroda di atas jaringan payudara bergeser dari landmark yang benar; V4 tetap di sela iga 5 linea midklavikularis di dinding dada, dengan privasi dijaga memakai kain penutup.",
              "scores": {
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Memasang V1–V2 di sela iga 3 karena sela iga 4 sulit diraba, sisanya disesuaikan.",
              "feedback": "Kurang tepat. Hitung dari angulus sterni (sela iga 2 di bawahnya) sampai sela iga 4; V1–V2 yang terlalu tinggi mengubah bentuk gelombang.",
              "scores": {
                "teknik": 0,
                "komunikasi": 2
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Hasil perekaman pertama",
          "narration": "Kertas sudah dicek, pengaturan 25 mm/detik dan 10 mm/mV, pasien diam saat direkam. Pada hasil: di lead I gelombang P, QRS, dan T semuanya negatif, sedangkan aVR tampak positif. Sadapan V1–V6 tampak wajar, dengan gelombang R makin tinggi dari V1 ke V5. Garis dasar stabil tanpa artefak.",
          "choices": [
            {
              "id": "a",
              "text": "Mengenali pola ini sebagai kemungkinan kabel lengan kanan (RA) dan lengan kiri (LA) tertukar, memeriksa label jepit di kedua pergelangan tangan, lalu menukar ke posisi yang benar sebelum merekam ulang.",
              "feedback": "Tepat. Lead I yang terbalik dengan sadapan prekordial yang wajar khas untuk kabel RA–LA tertukar. Ini kesalahan pemasangan (item 10) yang harus diperbaiki, bukan dibaca sebagai kelainan.",
              "scores": {
                "interpretasi": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan pasien mengalami kelainan letak jantung dan menyiapkan laporan untuk penguji.",
              "feedback": "Kurang tepat. Kesalahan teknis harus disingkirkan dulu. Sadapan prekordial yang wajar tidak mendukung kelainan letak jantung; pola ini jauh lebih sering karena kabel lengan tertukar.",
              "scores": {
                "interpretasi": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Merekam ulang tanpa memeriksa kabel, berharap hasil kedua berbeda.",
              "feedback": "Kurang tepat. Tanpa memperbaiki penyebabnya, rekaman ulang akan sama. Periksa label kabel ekstremitas dulu.",
              "scores": {
                "interpretasi": 1,
                "teknik": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Rekam ulang dan identitas",
          "narration": "Ternyata jepit berlabel LA terpasang di pergelangan tangan kanan dan RA di kiri. Setelah ditukar dan direkam ulang, P dan QRS di lead I serta II positif, aVR negatif, dan sadapan prekordial tidak berubah.",
          "patient": "“Kenapa diulang, Dok? Ada yang salah dengan jantung saya?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan dengan tenang bahwa tadi ada kabel yang tertukar sehingga rekaman diulang, lalu menuliskan identitas pasien serta tanggal dan jam pada rekaman yang benar dan menandai rekaman pertama sebagai salah pasang (tidak dipakai).",
              "feedback": "Tepat. Pasien diberi penjelasan jujur tanpa menakut-nakuti, dan rekaman yang dipakai diberi identitas dan waktu (item 13) sehingga tidak tertukar dengan rekaman yang salah.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Diam saja, lalu menyerahkan kedua rekaman tanpa keterangan kepada penguji.",
              "feedback": "Kurang tepat. Pertanyaan pasien perlu dijawab, dan rekaman yang salah pasang dapat terbaca sebagai kelainan bila tidak ditandai. Identitas dan waktu harus ditulis.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0,
                "urutan": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mengatakan “Tadi ada gambaran jantung terbalik, Bu, jadi saya cek lagi,” lalu menulis identitas di rekaman yang benar.",
              "feedback": "Kurang tepat. Kalimat itu menakutkan dan tidak akurat; masalahnya ada pada kabel, bukan jantung pasien.",
              "scores": {
                "komunikasi": 0,
                "teknik": 2,
                "urutan": 2
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Melepas elektroda dan merapikan",
          "narration": "Rekaman ulang bersih dan lengkap.",
          "choices": [
            {
              "id": "a",
              "text": "Melepas balon isap dengan menekan balonnya dan membuka jepit, membersihkan gel, mempersilakan pasien berpakaian dan memakai kembali perhiasannya, merapikan kabel agar tidak lagi menyilang, lalu mencuci tangan.",
              "feedback": "Tepat. Item 14, 15, dan cuci tangan setelah tindakan terpenuhi; merapikan kabel mencegah kesalahan yang sama pada pasien berikutnya.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Melepas elektroda dan meminta pasien langsung berpakaian walaupun gel masih menempel.",
              "feedback": "Kurang tepat. Gel dibersihkan dulu (item 15) dan tangan dicuci setelah tindakan.",
              "scores": {
                "teknik": 1,
                "urutan": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Membiarkan elektroda terpasang sambil membaca hasil, kalau-kalau perlu merekam lagi.",
              "feedback": "Kurang tepat. Rekaman sudah layak; melepas elektroda dan membersihkan pasien dilakukan sebelum interpretasi sesuai urutan checklist, dan pasien tidak dibiarkan terbuka.",
              "scores": {
                "teknik": 1,
                "urutan": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Membaca irama dan heart rate",
          "narration": "Pada rekaman ulang (25 mm/detik): di lead II setiap QRS didahului P yang positif, PR konstan, QRS sempit, dan jarak R-R teratur 18 kotak kecil.",
          "choices": [
            {
              "id": "a",
              "text": "Kepada penguji: “Rekaman pertama salah pasang karena kabel RA dan LA tertukar dan sudah diulang. Pada rekaman ulang: irama sinus, reguler, heart rate sekitar 83 x/menit.”",
              "feedback": "Tepat. 1500 / 18 kotak kecil ≈ 83 x/menit; P positif sebelum setiap QRS dengan PR konstan menunjukkan irama sinus (item 16). Menyebut koreksi teknis menunjukkan ketelitian.",
              "scores": {
                "interpretasi": 2,
                "komunikasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Kepada penguji: “Irama sinus, heart rate 167 x/menit,” karena menghitung 300 / 1,8.",
              "feedback": "Kurang tepat. Rumus 300 dipakai dengan jumlah kotak besar (18 kotak kecil = 3,6 kotak besar → 300 / 3,6 ≈ 83). Dengan kotak kecil gunakan 1500 / 18 ≈ 83 x/menit.",
              "scores": {
                "interpretasi": 0,
                "komunikasi": 1
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Membaca rekaman pertama: “Irama tidak normal karena P negatif di lead I.”",
              "feedback": "Kurang tepat. Rekaman pertama salah pasang dan tidak boleh diinterpretasi; bacalah rekaman ulang yang benar.",
              "scores": {
                "interpretasi": 0,
                "komunikasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil kepada pasien",
          "narration": "Pasien sudah berpakaian dan menunggu penjelasan.",
          "patient": "“Jadi jantung saya bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Tadi rekaman pertama diulang karena kabelnya tertukar, bukan karena jantung Ibu. Pada rekaman yang benar, irama jantung Ibu teratur dan kecepatannya normal, tidak tampak kelainan. Kalau suatu saat ada keluhan seperti nyeri dada atau berdebar, sebaiknya diperiksakan lagi. Ada yang ingin ditanyakan?”",
              "feedback": "Tepat. Penjelasan awam, jujur tentang pengulangan, tidak berlebihan, dan memberi kesempatan bertanya (item 17 dan profesionalisme item 18).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Jantung Ibu sempat terbalik di rekaman, tapi sekarang sudah normal.”",
              "feedback": "Kurang tepat. Kalimat ini membingungkan dan menakutkan; yang terbalik hanyalah kabel, bukan jantung.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Jantung Ibu dijamin sehat, tidak perlu periksa lagi seumur hidup.”",
              "feedback": "Kurang tepat. Satu rekaman EKG istirahat tidak menjamin bebas penyakit jantung; hindari janji berlebihan.",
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
      "id": "osce-fase-1-ekg",
      "title": "OSCE Pemeriksaan EKG",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, memperkenalkan diri, menanyakan identitas",
          "competency": "PERSIAPAN TINDAKAN"
        },
        {
          "id": "i2",
          "name": "Memberikan penjelasan mengenai tindakan dan meminta persetujuan pasien",
          "competency": "PERSIAPAN TINDAKAN"
        },
        {
          "id": "i3",
          "name": "Meminta pasien untuk melepaskan barang-barang berbahan logam",
          "competency": "PERSIAPAN TINDAKAN"
        },
        {
          "id": "i4",
          "name": "Meminta pasien untuk membuka baju bagian depan dan berbaring di bed pemeriksaan",
          "competency": "PERSIAPAN TINDAKAN"
        },
        {
          "id": "i5",
          "name": "Melakukan pengecekan mesin EKG, menyambungkan kabel ke sumber listrik, memastikan kabel-kabel sudah terpasang",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i6",
          "name": "Melakukan cuci tangan sebelum dan setelah melakukan tindakan",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i7",
          "name": "Membersihkan . elektroda dengan alkohol",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i8",
          "name": "Membersihkan kulit pasien dengan alkohol",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i9",
          "name": "Memberikan gel pada lokasi yang akan dipasang elektroda",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i10",
          "name": "Meletakkan elektroda dengan benar pada lokasi yang telah diberikan gel",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i11",
          "name": "Memastikan kertas print sudah terpasang dengan benar",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i12",
          "name": "Melakukan perekaman EKG",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i13",
          "name": "Menuliskan identitas pasien dan waktu pemeriksaan pada hasil EKG",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i14",
          "name": "Melepas seluruh elektroda dari tubuh pasien",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i15",
          "name": "Membersihkan gel dari tubuh pasien, meminta untuk memakai baju kembali",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i16",
          "name": "Menyampaikan bacaan irama dan heart rate hasil EKG pasien kepada penguji",
          "competency": "INTERPRETASI HASIL EKG"
        },
        {
          "id": "i17",
          "name": "Menyampaikan hasil EKG secara umum kepada pasien",
          "competency": "INTERPRETASI HASIL EKG"
        },
        {
          "id": "i18",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — CEKLIS Station 9 - EKG.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik"
      }
    }
  ],
  "references": [
    {
      "title": "Checklist OSCE Fase I – Pemeriksaan EKG (2024)",
      "url": "https://drive.google.com/file/d/1lXnGMLA2GLWuLtMZFb2dK0wLTlFg632J/view"
    },
    {
      "title": "Checklist OSCE Fase I Station 9 – Pemeriksaan EKG (2022)",
      "url": "https://drive.google.com/file/d/1VL9rYlMSkTEnwMHk2zsFNOWDh7EVe0fR/view"
    },
    {
      "title": "Checklist OSCE Fase I Station 9 – Pemeriksaan EKG (2021)",
      "url": "https://drive.google.com/file/d/1mtwg9sFv5kU0SpTViYQg4l64hiirGtlX/view"
    }
  ]
};

export default content;

// Konten skill abdomen. Pretest, materi, dan simulasi dari content-src/konten/abdomen.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Urutan pemeriksaan fisik abdomen yang benar adalah …",
      "options": [
        "Inspeksi – palpasi – perkusi – auskultasi",
        "Inspeksi – auskultasi – perkusi – palpasi",
        "Inspeksi – perkusi – palpasi – auskultasi",
        "Auskultasi – inspeksi – palpasi – perkusi"
      ],
      "answer": 1,
      "explanation": "Pada abdomen, auskultasi dilakukan tepat setelah inspeksi, sebelum perkusi dan palpasi. Ketukan dan tekanan dapat membuat otot perut menegang (apalagi bila ada nyeri) dan mengganggu penilaian bising usus. Urutan inspeksi–palpasi–perkusi–auskultasi adalah urutan pemeriksaan toraks."
    },
    {
      "id": "q2",
      "question": "Saat menghitung laju respirasi, cara yang dianjurkan agar hasilnya tidak dipengaruhi kesadaran pasien adalah …",
      "options": [
        "Meminta pasien bernapas sedalam mungkin lalu menghitung selama 15 detik",
        "Memberi tahu pasien bahwa napasnya sedang dihitung agar ia bernapas teratur",
        "Menghitung napas sambil pasien berbicara menjawab pertanyaan",
        "Menghitung gerakan dada selama 1 menit sambil jari tetap seolah-olah meraba nadi"
      ],
      "answer": 3,
      "explanation": "Pasien yang tahu napasnya dihitung cenderung mengubah pola napasnya. Karena itu napas dihitung diam-diam (misalnya sambil tetap memegang pergelangan tangan setelah menghitung nadi) selama 1 menit penuh."
    },
    {
      "id": "q3",
      "question": "Manakah gambaran bising usus normal pada auskultasi abdomen?",
      "options": [
        "Bunyi klik dan gurgle (berdeguk) yang terdengar sekitar 5–35 kali per menit",
        "Bunyi gesekan kasar yang terdengar setiap kali pasien bernapas",
        "Tidak terdengar bunyi apa pun selama 1 menit",
        "Bunyi bernada tinggi seperti denting logam yang terus-menerus"
      ],
      "answer": 0,
      "explanation": "Bising usus normal berupa bunyi klik dan gurgle; slide memakai rentang sekitar 5–35 kali per menit, didengarkan dengan diafragma stetoskop selama 1 menit. Bising usus yang tidak terdengar atau bernada tinggi seperti logam bukan temuan normal."
    },
    {
      "id": "q4",
      "question": "Pada perkusi abdomen orang sehat, bunyi yang terdengar di sebagian besar area abdomen adalah …",
      "options": [
        "Sonor",
        "Redup (dull) di seluruh kuadran",
        "Timpani",
        "Hipersonor"
      ],
      "answer": 2,
      "explanation": "Abdomen normal berisi gas di usus sehingga perkusi terdengar timpani. Bunyi redup normal didapat di area hepar dan di suprapubik bila kandung kemih terisi."
    },
    {
      "id": "q5",
      "question": "Batas lobus kanan hepar (liver span) diukur pada garis apa, dan berapa rentang normalnya menurut materi?",
      "options": [
        "Linea axillaris anterior kanan; 2–4 cm",
        "Linea parasternalis kiri; 10–15 cm",
        "Linea midclavicularis kanan; 6–12 cm",
        "Garis tengah tubuh dari umbilikus ke bawah; 4–8 cm"
      ],
      "answer": 2,
      "explanation": "Perkusi dilakukan di linea midclavicularis kanan dari atas ke bawah: batas atas di perubahan sonor → redup, batas bawah di perubahan redup → timpani. Jarak keduanya normalnya 6–12 cm; batas lobus kiri ditentukan di garis tengah dengan rentang 4–8 cm."
    },
    {
      "id": "q6",
      "question": "Perkusi lien dilakukan pada saat ekspirasi lalu diulang saat pasien menarik napas dalam. Hasil normalnya adalah …",
      "options": [
        "Bunyi tetap timpani baik saat ekspirasi maupun saat inspirasi dalam",
        "Bunyi berubah dari timpani menjadi redup saat inspirasi dalam",
        "Bunyi redup saat ekspirasi dan sonor saat inspirasi",
        "Bunyi hipersonor saat inspirasi dalam"
      ],
      "answer": 0,
      "explanation": "Saat inspirasi dalam lien terdorong ke bawah. Pada lien normal bunyi di titik perkusi tetap timpani; bila berubah menjadi redup saat inspirasi, hal itu mengarah pada pembesaran lien."
    },
    {
      "id": "q7",
      "question": "Mengapa pasien diminta menekuk lutut (disangga bantal) selama pemeriksaan abdomen?",
      "options": [
        "Agar pemeriksa bisa berdiri di sisi kiri pasien",
        "Agar bising usus terdengar lebih keras",
        "Agar perkusi hepar tidak perlu dilakukan",
        "Agar otot dinding perut rileks sehingga pemeriksaan, terutama palpasi, lebih akurat dan nyaman"
      ],
      "answer": 3,
      "explanation": "Lutut yang ditekuk mengendurkan otot dinding perut, sehingga perkusi dan palpasi lebih mudah dan pasien lebih nyaman. Posisi ini dipertahankan dari awal sampai akhir pemeriksaan, dengan pemeriksa berdiri di sisi kanan pasien."
    },
    {
      "id": "q8",
      "question": "Pasien mengeluh nyeri di perut kanan bawah. Bagaimana sebaiknya urutan palpasi?",
      "options": [
        "Mulai dari area yang nyeri agar keluhan utama segera dinilai",
        "Mulai dari area yang jauh dari nyeri, area nyeri dipalpasi paling akhir sambil memperhatikan ekspresi pasien",
        "Palpasi dalam langsung di area nyeri, lalu diulang beberapa kali untuk memastikan",
        "Area nyeri tidak perlu dipalpasi sama sekali"
      ],
      "answer": 1,
      "explanation": "Area nyeri dipalpasi paling akhir agar pasien tidak langsung menegangkan perutnya dan bagian lain tetap bisa dinilai. Perhatikan wajah pasien, dan bila sudah terbukti nyeri, jangan mengulang tekanan di tempat yang sama."
    },
    {
      "id": "q9",
      "question": "Pada pembagian abdomen menjadi 9 regio, regio epigastrium terletak di …",
      "options": [
        "Bagian atas tengah, di bawah processus xiphoideus, di antara regio hipokondrium kanan dan kiri",
        "Bagian tengah di sekitar umbilikus",
        "Bagian bawah tengah di atas simfisis pubis",
        "Bagian atas kanan di bawah arkus kosta kanan"
      ],
      "answer": 0,
      "explanation": "Epigastrium adalah regio atas tengah (ulu hati), diapit hipokondrium kanan dan kiri. Sekitar umbilikus adalah regio umbilikal, di atas simfisis adalah regio hipogastrium/suprapubik."
    },
    {
      "id": "q10",
      "question": "Setelah pemeriksaan, Anda menemukan nyeri tekan di epigastrium. Cara menyampaikan yang paling tepat kepada pasien adalah …",
      "options": [
        "“Ada nyeri tekan regio epigastrium, timpani di 13 titik, liver span normal.”",
        "“Ibu pasti sakit maag, nanti saya berikan obatnya.”",
        "“Perut Ibu terasa nyeri saat saya tekan di daerah ulu hati, sedangkan hasil pemeriksaan lainnya baik. Keluhan ini masih perlu diperiksa lebih lanjut untuk mengetahui penyebabnya.”",
        "“Hasilnya tidak apa-apa, Bu, tidak perlu dipikirkan.”"
      ],
      "answer": 2,
      "explanation": "Hasil disampaikan dengan bahasa pasien (ulu hati, bukan epigastrium), jujur, tanpa menegakkan diagnosis atau memberi obat hanya dari pemeriksaan fisik ini. Menyembunyikan temuan juga tidak tepat."
    }
  ],
  "materi": {
    "alat": [
      "Stetoskop (dihangatkan sebelum dipakai)",
      "Sfigmomanometer",
      "Termometer",
      "Alkohol swab (alcohol cotton) untuk membersihkan alat",
      "Tisu",
      "Selimut untuk menutup bagian tubuh yang tidak diperiksa",
      "Dua bantal untuk menyangga lutut",
      "Penggaris/pita ukur (untuk mengukur liver span)"
    ],
    "topics": [
      {
        "id": "tujuan-persiapan",
        "title": "Tujuan dan persiapan pemeriksaan",
        "body": "Pemeriksaan abdomen bertujuan menilai bentuk dan dinding perut, gerakan usus, isi rongga perut (gas, cairan, atau massa padat), serta ukuran organ seperti hepar dan lien. Di OSCE Fase I station ini, pemeriksaan abdomen didahului pemeriksaan tanda vital.\n\nSebelum menyentuh pasien, sapa pasien, perkenalkan diri, dan tanyakan identitasnya. Jelaskan tujuan dan apa saja yang akan dilakukan, lalu minta izin, dan posisikan pasien dengan nyaman untuk pemeriksaan tanda vital (item 1–2).\n\nCuci tangan 6 langkah WHO sebelum menyentuh pasien dan setelah pemeriksaan selesai. Checklist menilai cuci tangan di dua item: item 7 (dicantumkan sesudah tanda vital, tepat sebelum pemeriksaan abdomen) dan item 17 (profesionalisme); keduanya berbunyi cuci tangan sebelum dan setelah pemeriksaan. Praktik yang aman: cuci tangan sebelum pertama kali menyentuh pasien (sebelum tanda vital), lalu bersihkan tangan lagi sebelum memulai pemeriksaan abdomen bila tangan sempat memegang benda lain (mis. merapikan alat), dan cuci tangan setelah pemeriksaan selesai. Lakukan dengan jelas agar terlihat oleh penguji.\n\nSetelah tanda vital, untuk pemeriksaan abdomen (item 8) pasien berbaring telentang di bed, area perut dibuka (celana diturunkan sedikit), bagian tubuh lain ditutup selimut sampai panggul. Lutut ditekuk dan disangga 2 bantal agar otot perut rileks; posisi ini dipertahankan dari awal sampai akhir. Pemeriksa berdiri di sisi kanan pasien.",
        "steps": [
          "Salam, perkenalkan diri, tanyakan identitas pasien dengan ramah dan empatik",
          "Jelaskan tujuan dan prosedur pemeriksaan, lalu minta izin pasien",
          "Posisikan pasien dengan nyaman untuk pemeriksaan tanda vital",
          "Siapkan alat: stetoskop, sfigmomanometer, termometer, alkohol swab, tisu, selimut",
          "Cuci tangan 6 langkah WHO sebelum menyentuh pasien"
        ],
        "keyPoints": [
          "Persetujuan pasien diminta sebelum pemeriksaan, bukan di tengah pemeriksaan.",
          "Lutut ditekuk dari awal sampai akhir pemeriksaan untuk merilekskan otot perut.",
          "Pemeriksa di sisi kanan pasien, termasuk saat memeriksa organ sisi kiri (lien, ginjal kiri)."
        ]
      },
      {
        "id": "tanda-vital",
        "title": "Pemeriksaan tanda vital",
        "body": "Checklist abdomen memuat empat tanda vital yang dinilai secara prosedural: tekanan darah, suhu, denyut nadi, dan laju respirasi. Artinya, yang dinilai adalah langkah-langkahnya dilakukan dengan benar dan hasilnya dilaporkan.\n\nNadi dan napas sebaiknya dihitung berurutan: setelah menghitung nadi radialis, jari tetap di pergelangan tangan sambil menghitung gerakan dada, supaya pasien tidak sadar napasnya sedang dihitung.",
        "steps": [
          "Tekanan darah: pasang manset di lengan atas setinggi jantung, tepi bawah sekitar 2,5 cm di atas lipat siku",
          "Tekanan darah: raba arteri radialis, pompa manset sampai denyut hilang, catat angkanya dan tambahkan 30 mmHg sebagai target; kempiskan manset dan tunggu 15–30 detik",
          "Tekanan darah: letakkan diafragma stetoskop di arteri brakialis, pompa sampai target, kempiskan 2–3 mmHg per detik; bunyi pertama = sistolik, bunyi menghilang = diastolik",
          "Suhu: bersihkan termometer dengan kapas alkohol, pasang di ketiak yang kering, tunggu sampai termometer digital berbunyi, baca hasilnya",
          "Nadi: raba arteri radialis dengan jari telunjuk dan tengah, hitung selama 1 menit, nilai frekuensi, irama, dan kekuatan",
          "Laju respirasi: hitung gerakan naik-turun dada/perut selama 1 menit tanpa diketahui pasien",
          "Bersihkan alat dan laporkan hasil tanda vital"
        ],
        "keyPoints": [
          "Nilai acuan dewasa saat istirahat yang umum dipakai: nadi 60–100 kali/menit, napas 12–20 kali/menit (batasnya sedikit berbeda antarsumber).",
          "Suhu tubuh normal 36,1–37,2 °C menurut panduan keterampilan klinis nasional; batasnya sedikit berbeda antarsumber dan menurut lokasi pengukuran.",
          "Tekanan darah dilaporkan sebagai sistolik/diastolik dalam mmHg."
        ]
      },
      {
        "id": "peta-urutan",
        "title": "Peta abdomen dan urutan I–A–Pe–Pa",
        "body": "Untuk mendeskripsikan lokasi temuan, abdomen dibagi menjadi 4 kuadran oleh garis vertikal dan horizontal yang melalui umbilikus (kanan atas, kiri atas, kanan bawah, kiri bawah), atau 9 regio oleh dua garis vertikal dan dua garis horizontal: hipokondrium kanan, epigastrium, hipokondrium kiri; lumbal kanan, umbilikal, lumbal kiri; iliaka/inguinal kanan, hipogastrium (suprapubik), iliaka/inguinal kiri.\n\nUrutan pemeriksaan abdomen berbeda dengan toraks: inspeksi – auskultasi – perkusi – palpasi. Auskultasi diletakkan sebelum perkusi dan palpasi karena ketukan dan tekanan, apalagi pada perut yang nyeri, dapat membuat otot perut menegang dan mengganggu penilaian bising usus.",
        "keyPoints": [
          "Abdomen: Inspeksi – Auskultasi – Perkusi – Palpasi. Toraks: Inspeksi – Palpasi – Perkusi – Auskultasi.",
          "Hepar terutama berada di kuadran kanan atas (hipokondrium kanan); lien di kuadran kiri atas, di balik arkus kosta kiri.",
          "Sebutkan lokasi temuan dengan nama regio atau kuadran (mis. nyeri tekan epigastrium)."
        ]
      },
      {
        "id": "inspeksi-auskultasi",
        "title": "Posisi pasien, inspeksi, dan auskultasi",
        "body": "Pemeriksaan abdomen dimulai dengan tangan bersih (item 7) dan posisi yang benar (item 8): pemeriksa berdiri di sisi kanan, pasien berbaring telentang dengan area perut terbuka dan bagian lain ditutup selimut, lutut ditekuk dan disangga 2 bantal.\n\nInspeksi dilakukan pada seluruh abdomen dengan pasien berbaring dan lutut ditekuk. Nilai bentuk dan kontur perut serta bandingkan dengan dada, kulit (luka, bekas luka, ruam), pelebaran pembuluh darah, massa atau pembesaran organ yang tampak, serta gerakan peristaltik dan pulsasi aorta. Peristaltik dan pulsasi lebih mudah terlihat pada orang kurus; amati dengan mencondongkan badan atau melihat dari samping setinggi perut.\n\nAuskultasi memakai bagian diafragma stetoskop yang sudah dihangatkan. Sesuai checklist, auskultasi dilakukan di 1 titik sebelum perkusi dan palpasi: letakkan stetoskop di titik bising usus terdengar paling jelas dan dengarkan selama 1 menit. Slide juga mengajarkan mendengarkan aorta abdominalis di perut atas tengah, antara processus xiphoideus dan umbilikus.",
        "steps": [
          "Pastikan tangan bersih sebelum memulai pemeriksaan abdomen (cuci tangan/handrub ulang bila tangan sempat memegang benda lain)",
          "Berdiri di sisi kanan pasien",
          "Minta pasien berbaring dan membuka area abdomen; tutup bagian lain dengan selimut",
          "Tekuk lutut pasien dan sangga dengan 2 bantal",
          "Inspeksi seluruh abdomen: bentuk/kontur, simetri, dibandingkan dengan dada",
          "Inspeksi kulit dan dinding perut: luka, bekas luka, ruam, pelebaran vena, massa yang tampak",
          "Amati peristaltik dan pulsasi aorta dengan mencondongkan badan setinggi perut",
          "Hangatkan diafragma stetoskop (misalnya digosok di telapak tangan)",
          "Auskultasi bising usus di 1 titik selama 1 menit, sebelum perkusi dan palpasi",
          "Laporkan sifat dan frekuensi bising usus"
        ],
        "keyPoints": [
          "Bentuk abdomen: flat dan rounded dapat normal; skafoid (cekung) dapat dijumpai pada orang kurus; protuberant (sangat membuncit) dapat disebabkan antara lain oleh asites.",
          "Bising usus normal: bunyi klik dan gurgle, sekitar 5–35 kali/menit (slide).",
          "Bising usus dapat meningkat (mis. pada diare) atau menurun; pengenalannya cukup sebagai nice to know di tahap ini.",
          "Auskultasi di atas aorta abdominalis (antara processus xiphoideus dan umbilikus) mencari bruit (bising aliran pembuluh darah); bunyi aliran aorta kadang terdengar pada orang kurus dan biasanya teredam pada orang gemuk."
        ]
      },
      {
        "id": "perkusi",
        "title": "Perkusi: 13 titik, hepar, dan lien",
        "body": "Perkusi menilai apakah rongga perut berisi gas, cairan, atau massa padat, dan membantu menilai pembesaran organ. Hangatkan tangan dulu. Jari tengah tangan kiri ditempelkan rapat ke kulit, sedangkan jari lain direnggangkan dan tidak menempel kulit (bila rapat, bunyinya teredam), lalu diketuk dua kali dengan ujung jari tengah tangan kanan; gerakan berasal dari pergelangan tangan, bukan siku.\n\nChecklist menulis \"perkusi 13 titik di 4 kuadran atau 9 regio serta perkusi hepar & lien\". Letak ke-13 titik tidak dijabarkan dalam teks slide, jadi ikuti peta titik yang diajarkan asisten; yang penting perkusi mencakup seluruh kuadran/regio secara sistematis lalu dilanjutkan perkusi hepar dan lien. Untuk liver span lobus kanan, perkusi di linea midclavicularis kanan dari atas (dada) ke bawah: tandai perubahan sonor → redup (batas atas), lalu lanjutkan sampai redup → timpani (batas bawah), dan ukur jaraknya. Batas lobus kiri ditentukan di garis tengah: perkusi dari umbilikus ke atas menuju processus xiphoideus sampai timpani berubah redup; rentang redup hepar di garis tengah ini yang dibandingkan dengan nilai normal.\n\nLien normalnya tersembunyi di bawah arkus kosta kiri. Perkusi lien dilakukan di sela iga terbawah pada linea axillaris anterior kiri (titik Castell, menurut slide SIC 8 atau 9), pertama saat ekspirasi, lalu diulang di titik yang sama saat pasien menarik napas dalam dan menahannya.",
        "steps": [
          "Hangatkan tangan sebelum menyentuh pasien",
          "Perkusi 13 titik yang tersebar di 4 kuadran/9 regio",
          "Perkusi liver span di linea midclavicularis kanan: tandai batas sonor → redup lalu redup → timpani, ukur jaraknya",
          "Tentukan batas lobus kiri hepar dengan perkusi di garis tengah dari umbilikus ke arah processus xiphoideus",
          "Perkusi lien di sela iga terbawah linea axillaris anterior kiri saat ekspirasi",
          "Ulangi perkusi lien di titik yang sama saat pasien menarik napas dalam dan menahannya"
        ],
        "keyPoints": [
          "Normal: timpani di sebagian besar abdomen; redup di area hepar dan di suprapubik bila kandung kemih terisi.",
          "Liver span lobus kanan normal 6–12 cm; lobus kiri 4–8 cm (slide).",
          "Lien normal: bunyi tetap timpani saat ekspirasi maupun inspirasi dalam. Berubah menjadi redup saat inspirasi mengarah pada splenomegali.",
          "Slide juga menyebut Traube's space (dada kiri bawah di atas arkus kosta kiri): normal timpani; bila redup juga mengarah pada splenomegali.",
          "Liver span yang jauh melebihi rentang normal mengarah pada pembesaran hepar (hepatomegali)."
        ]
      },
      {
        "id": "palpasi",
        "title": "Palpasi superfisial, dalam, dan organ",
        "body": "Palpasi menilai ketegangan otot, nyeri tekan, massa, dan pembesaran organ. Tangan harus hangat, dan wajah pasien diperhatikan selama palpasi. Tanyakan dulu apakah ada bagian yang nyeri; bagian itu dipalpasi paling akhir, dan bila pasien sudah merasa nyeri, jangan ulangi tekanan di tempat yang sama.\n\nPalpasi superfisial dilakukan di keempat kuadran dengan telapak dan jari mendatar, menekan lembut dengan ujung-ujung jari. Palpasi dalam memakai satu tangan atau dua tangan bertumpuk untuk menilai organ dan massa (ukuran, bentuk, konsistensi, mobilitas). Palpasi bimanual memakai dua tangan dari depan dan belakang, untuk hepar, lien, dan ginjal.\n\nHepar: tangan kiri di punggung kanan sejajar kosta 11–12 mendorong ke atas, tangan kanan di sisi lateral m. rectus abdominis kanan di bawah batas redup bawah; minta pasien menarik napas dalam dan rasakan apakah tepi hepar menyentuh ujung jari. Lien: tangan kiri melintang menyangga punggung kiri bawah mendorong ke atas, tangan kanan di bawah arkus kosta kiri menekan ke dalam dan ke atas saat pasien menarik napas dalam; pemeriksaan dapat diulang dengan pasien miring ke kanan. Ginjal dipalpasi bimanual, pemeriksa tetap di sisi kanan pasien.",
        "steps": [
          "Tanyakan area yang nyeri dan rencanakan memalpasinya paling akhir",
          "Hangatkan tangan, perhatikan ekspresi wajah pasien selama palpasi",
          "Palpasi superfisial di keempat kuadran",
          "Palpasi dalam di keempat kuadran",
          "Palpasi hepar secara bimanual saat pasien menarik napas dalam",
          "Palpasi lien secara bimanual saat pasien menarik napas dalam",
          "Palpasi ginjal kanan dan kiri secara bimanual"
        ],
        "keyPoints": [
          "Normal: dinding perut lemas, tidak ada nyeri tekan, tidak teraba massa.",
          "Normal: hepar, lien, dan ginjal pada umumnya tidak teraba.",
          "Contoh abnormal dasar: nyeri tekan di regio tertentu (mis. epigastrium), atau tepi hepar teraba jauh di bawah arkus kosta.",
          "Jangan menekan berulang di titik yang sudah terbukti nyeri."
        ]
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyampaikan hasil dan edukasi",
        "body": "Setelah pemeriksaan, rapikan pakaian pasien, bantu pasien kembali ke posisi nyaman, dan cuci tangan. Simpulkan hasil pemeriksaan lalu sampaikan dengan bahasa pasien: hindari istilah seperti timpani, liver span, atau epigastrium tanpa penjelasan. Bila ada temuan abnormal, sampaikan apa yang ditemukan dan di mana, tanpa menegakkan diagnosis, dan katakan bahwa temuan itu masih perlu diperiksa lebih lanjut.\n\nEdukasi sederhana mengikuti enam poin checklist: cek kesehatan berkala, tetap tidak merokok, rutin berolahraga, diet seimbang dan teratur, istirahat cukup, serta kelola stres (urutannya sama dengan akronim CERDIK). Slide 2021 memakai akronim SEHATI yang isinya mirip tetapi tidak sama (mis. \"awasi tekanan darah\" sebagai ganti cek kesehatan berkala); untuk ujian, ikuti poin checklist. Beri kesempatan pasien bertanya.",
        "steps": [
          "Rapikan pakaian pasien dan bantu ke posisi nyaman",
          "Cuci tangan setelah pemeriksaan",
          "Simpulkan hasil tanda vital dan pemeriksaan abdomen",
          "Sampaikan hasil dengan bahasa pasien, termasuk lokasi temuan bila ada",
          "Berikan edukasi: cek kesehatan berkala, tetap tidak merokok, rutin olahraga, diet seimbang dan teratur, istirahat cukup, kelola stres",
          "Tanyakan apakah pasien punya pertanyaan, lalu ucapkan terima kasih"
        ],
        "keyPoints": [
          "Contoh hasil normal: “Tekanan darah, suhu, nadi, dan napas Bapak normal. Bentuk perut, suara usus, dan ukuran hati serta limpa dalam batas normal, tidak ada nyeri saat ditekan.”",
          "Contoh temuan abnormal: “Perut Ibu terasa nyeri saat ditekan di daerah ulu hati; hasil lain baik. Keluhan ini masih perlu diperiksa lebih lanjut untuk mengetahui penyebabnya.”",
          "Hasil disampaikan jujur dan menenangkan, tanpa menjanjikan atau mendiagnosis."
        ]
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Kesalahan pada station abdomen biasanya bukan karena tidak tahu tekniknya, tetapi karena urutan, kenyamanan pasien, dan komunikasi terlupa saat gugup. Hafalkan urutan I–A–Pe–Pa dan jadikan cuci tangan serta menghangatkan alat sebagai kebiasaan.",
        "redFlag": true,
        "keyPoints": [
          "Memakai urutan toraks (palpasi sebelum auskultasi) atau melakukan perkusi/palpasi sebelum auskultasi.",
          "Lupa meminta pasien menekuk lutut, atau membiarkan lutut lurus kembali di tengah pemeriksaan.",
          "Berdiri di sisi kiri pasien.",
          "Stetoskop atau tangan dingin saat menyentuh perut.",
          "Lupa cuci tangan sebelum menyentuh pasien atau setelah pemeriksaan (dinilai di dua item).",
          "Hanya mendengar bising usus beberapa detik, bukan 1 menit.",
          "Perkusi lien hanya saat ekspirasi, tanpa diulang saat inspirasi dalam.",
          "Memalpasi area nyeri lebih dulu, menekan berulang di titik nyeri, atau tidak memperhatikan wajah pasien.",
          "Menyampaikan hasil dengan istilah medis atau menyebut diagnosis kepada pasien."
        ]
      }
    ]
  },
  "simulasi": [
    {
      "id": "abdomen-normal",
      "title": "Pemeriksaan abdomen rutin pada pasien sehat",
      "intro": "Anda diminta melakukan pemeriksaan tanda vital dan pemeriksaan fisik abdomen pada Bapak Andi, 30 tahun, yang datang untuk cek kesehatan rutin dan tidak memiliki keluhan. Ikuti alur checklist dan sampaikan hasilnya kepada pasien.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Bapak Andi duduk di kursi samping bed pemeriksaan. Ia tampak santai.",
          "patient": "“Selamat pagi, Dok. Saya mau cek kesehatan saja.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, menanyakan nama dan usia pasien, menjelaskan bahwa akan diperiksa tanda vital dan perut beserta tujuannya, lalu meminta izin.",
              "feedback": "Tepat. Salam, perkenalan, identitas, penjelasan tujuan dan prosedur, serta permintaan izin semuanya dilakukan sebelum menyentuh pasien (item 1–2).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung meminta pasien berbaring dan membuka bajunya karena pemeriksaan harus cepat.",
              "feedback": "Kurang tepat. Tanpa perkenalan, identitas, penjelasan, dan izin, pasien bisa merasa tidak nyaman. Mulailah dengan salam, perkenalan, identitas, penjelasan, lalu minta izin.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memperkenalkan diri, lalu mengatakan “Saya periksa perutnya ya, Pak” tanpa menanyakan identitas atau menjelaskan tujuan.",
              "feedback": "Belum lengkap. Identitas pasien perlu dikonfirmasi, dan tujuan serta prosedur perlu dijelaskan sebelum meminta izin.",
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
          "title": "Cuci tangan dan tanda vital",
          "narration": "Pasien setuju diperiksa. Sfigmomanometer, termometer, dan stetoskop sudah tersedia.",
          "choices": [
            {
              "id": "a",
              "text": "Langsung mengukur tekanan darah, suhu, nadi, dan napas tanpa cuci tangan karena tanda vital belum termasuk pemeriksaan abdomen.",
              "feedback": "Kurang tepat. Cuci tangan dilakukan sebelum menyentuh pasien, termasuk sebelum tanda vital, dan setelah pemeriksaan selesai.",
              "scores": {
                "urutan": 0,
                "teknik": 1
              },
              "next": "s3"
            },
            {
              "id": "b",
              "text": "Cuci tangan 6 langkah, mengukur tekanan darah, suhu, menghitung nadi radialis 1 menit, lalu tetap memegang pergelangan tangan sambil menghitung napas 1 menit.",
              "feedback": "Tepat (item 3–6). Cuci tangan sebelum menyentuh pasien memenuhi prinsip cuci tangan sebelum pemeriksaan (dinilai di item 7 dan 17). Keempat tanda vital diperiksa sesuai urutan checklist, dan napas dihitung diam-diam agar pasien tidak mengubah pola napasnya. Hasil: TD 118/76 mmHg, suhu 36,7 °C, nadi 76 kali/menit reguler, napas 16 kali/menit.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Cuci tangan, mengukur tekanan darah dan nadi, lalu berkata “Sekarang tarik napas biasa ya, Pak, saya hitung napasnya.”",
              "feedback": "Kurang tepat. Suhu terlewat, dan memberi tahu pasien bahwa napasnya dihitung dapat mengubah frekuensi napas. Hitung napas tanpa diketahui pasien.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Memposisikan pasien",
          "narration": "Tanda vital selesai dan alat sudah dirapikan. Anda membersihkan tangan lagi dengan handrub, lalu akan memulai pemeriksaan abdomen.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien berbaring dengan kaki lurus, berdiri di sisi kiri pasien, lalu membuka baju sampai dada.",
              "feedback": "Kurang tepat. Kaki lurus membuat otot perut tegang, dan pemeriksa seharusnya berdiri di sisi kanan.",
              "scores": {
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s4"
            },
            {
              "id": "b",
              "text": "Berdiri di sisi kanan, meminta pasien berbaring dan membuka area perut, menutup bagian lain dengan selimut, lalu menekuk lututnya dan menyangga dengan 2 bantal.",
              "feedback": "Tepat (item 8). Lutut ditekuk agar otot perut rileks, dan posisi ini dipertahankan sampai pemeriksaan selesai. Selimut menjaga privasi pasien.",
              "scores": {
                "teknik": 2,
                "komunikasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Berdiri di sisi kanan dan meminta pasien berbaring, tanpa menekuk lutut karena pasien tidak mengeluh nyeri.",
              "feedback": "Belum lengkap. Lutut tetap perlu ditekuk pada semua pasien, bukan hanya pasien yang nyeri, agar otot perut rileks.",
              "scores": {
                "teknik": 1,
                "komunikasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Inspeksi",
          "narration": "Area abdomen sudah terbuka dan pasien berbaring nyaman dengan lutut ditekuk.",
          "choices": [
            {
              "id": "a",
              "text": "Mengamati seluruh abdomen: bentuk dan kontur dibandingkan dengan dada, kulit, pembuluh darah, massa, lalu mencondongkan badan setinggi perut untuk melihat peristaltik dan pulsasi.",
              "feedback": "Tepat (item 9). Inspeksi mencakup bentuk, kulit, pembuluh darah, massa, peristaltik, dan pulsasi. Temuan: perut datar, simetris, tidak ada bekas luka, pelebaran vena, atau massa yang tampak.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Melihat sekilas dari kepala pasien, lalu langsung mengambil stetoskop.",
              "feedback": "Kurang tepat. Inspeksi yang terburu-buru dapat melewatkan bekas luka, pelebaran vena, atau massa. Amati seluruh abdomen secara sistematis, termasuk dari samping.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meraba seluruh perut terlebih dahulu sambil melihat bentuknya, agar lebih cepat.",
              "feedback": "Kurang tepat. Meraba termasuk palpasi dan pada abdomen dilakukan paling akhir. Inspeksi dilakukan hanya dengan melihat.",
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
          "title": "Auskultasi",
          "narration": "Inspeksi selesai. Anda memegang stetoskop.",
          "choices": [
            {
              "id": "a",
              "text": "Melakukan perkusi terlebih dahulu agar tahu letak organ, baru auskultasi.",
              "feedback": "Kurang tepat. Pada abdomen urutannya inspeksi – auskultasi – perkusi – palpasi. Ketukan dan tekanan bisa memengaruhi bising usus.",
              "scores": {
                "urutan": 0,
                "teknik": 1
              },
              "next": "s6"
            },
            {
              "id": "b",
              "text": "Menghangatkan diafragma stetoskop, meletakkannya di 1 titik di abdomen, dan mendengarkan bising usus selama 1 menit.",
              "feedback": "Tepat (item 10 dan 18). Terdengar bunyi klik dan gurgle sekitar 12 kali/menit, yang termasuk normal.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "c",
              "text": "Meletakkan stetoskop yang dingin langsung di perut dan mendengarkan sekitar 10 detik.",
              "feedback": "Kurang tepat. Stetoskop dingin membuat pasien tidak nyaman dan otot perut menegang. Bising usus perlu didengarkan selama 1 menit agar frekuensinya dapat dinilai.",
              "scores": {
                "urutan": 2,
                "teknik": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Perkusi abdomen, hepar, dan lien",
          "narration": "Bising usus normal. Anda menghangatkan tangan dan bersiap melakukan perkusi.",
          "choices": [
            {
              "id": "a",
              "text": "Perkusi 13 titik di keempat kuadran; mengukur liver span di linea midclavicularis kanan dan batas lobus kiri di garis tengah; perkusi lien di sela iga terbawah linea axillaris anterior kiri saat ekspirasi lalu saat inspirasi dalam.",
              "feedback": "Tepat (item 11–13). Temuan: timpani di seluruh kuadran kecuali area hepar, liver span kanan 9 cm, dan perkusi lien tetap timpani saat ekspirasi maupun inspirasi dalam. Semuanya normal.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Perkusi 13 titik, lalu perkusi lien hanya sekali tanpa meminta pasien menarik napas.",
              "feedback": "Belum lengkap. Liver span tidak diukur, dan perkusi lien harus dibandingkan antara ekspirasi dan inspirasi dalam.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Mengetuk dengan jari-jari tangan kiri yang dirapatkan dan mengayun dari siku, hanya di 4 titik.",
              "feedback": "Kurang tepat. Jari yang rapat meredam bunyi, ayunan seharusnya dari pergelangan tangan, dan perkusi dilakukan di 13 titik beserta hepar dan lien.",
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
          "title": "Palpasi",
          "narration": "Sebelum meraba, Anda bertanya apakah ada bagian perut yang nyeri. Pasien menjawab tidak ada.",
          "patient": "“Tidak ada yang sakit, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Palpasi superfisial lalu dalam di keempat kuadran sambil memperhatikan wajah pasien, dilanjutkan palpasi bimanual hepar dan lien saat pasien menarik napas dalam, serta ginjal.",
              "feedback": "Tepat (item 14). Temuan: dinding perut lemas, tidak ada nyeri tekan, tidak teraba massa; hepar, lien, dan ginjal tidak teraba. Semuanya normal.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung palpasi dalam dengan kuat di seluruh perut tanpa melihat wajah pasien.",
              "feedback": "Kurang tepat. Mulai dengan palpasi superfisial yang lembut, lalu palpasi dalam, sambil memperhatikan ekspresi pasien.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Palpasi superfisial di keempat kuadran saja, lalu selesai.",
              "feedback": "Belum lengkap. Palpasi dalam dan palpasi organ (hepar, lien, ginjal) juga perlu dilakukan.",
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
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pemeriksaan selesai. Anda merapikan pakaian pasien dan membantunya duduk.",
          "patient": "“Bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Abdomen flat, bising usus normal, timpani, liver span 9 cm, perkusi lien timpani saat inspirasi dalam.”",
              "feedback": "Kurang tepat. Isinya benar, tetapi istilah medis sulit dipahami pasien. Sampaikan dengan bahasa sehari-hari, lalu berikan edukasi.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 2
              },
              "next": null
            },
            {
              "id": "b",
              "text": "Cuci tangan, lalu: “Tekanan darah, suhu, nadi, dan napas Bapak normal. Bentuk perut, suara usus, serta ukuran hati dan limpa juga normal, tidak ada nyeri saat ditekan.” Dilanjutkan edukasi: cek kesehatan berkala, tetap tidak merokok, olahraga rutin, makan seimbang dan teratur, istirahat cukup, kelola stres.",
              "feedback": "Tepat (item 15–17 dan 19). Hasil disimpulkan dan disampaikan dengan bahasa pasien, edukasi sesuai checklist, dan cuci tangan setelah pemeriksaan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "“Normal semua, Pak. Silakan pulang.”",
              "feedback": "Belum cukup. Hasil perlu disimpulkan lebih jelas, edukasi sederhana perlu diberikan, dan cuci tangan setelah pemeriksaan jangan terlewat.",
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
      "id": "abdomen-nyeri-epigastrium",
      "title": "Pasien dengan nyeri tekan di ulu hati",
      "intro": "Ibu Sari, 35 tahun, mengeluh perih di ulu hati sejak dua hari terakhir. Anda diminta melakukan pemeriksaan tanda vital dan pemeriksaan fisik abdomen, lalu menyampaikan hasilnya. Fokus pada urutan, kenyamanan pasien, dan cara mengenali serta menyampaikan temuan.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Ibu Sari masuk sambil sesekali memegang perut bagian atas.",
          "patient": "“Dok, ulu hati saya perih sejak dua hari ini.”",
          "choices": [
            {
              "id": "a",
              "text": "“Wah, itu pasti maag, Bu. Langsung saya periksa ya.”",
              "feedback": "Kurang tepat. Jangan menyimpulkan diagnosis sebelum memeriksa. Mulailah dengan salam, perkenalan, identitas, penjelasan, dan izin.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "b",
              "text": "Memberi salam dan memperkenalkan diri, menanyakan identitas, menunjukkan empati atas keluhannya, menjelaskan pemeriksaan tanda vital dan perut beserta tujuannya, lalu meminta izin.",
              "feedback": "Tepat (item 1–2). Empati penting karena pasien sedang tidak nyaman, dan izin diminta sebelum pemeriksaan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "c",
              "text": "Menyapa singkat lalu menanyakan detail keluhan panjang lebar tanpa menjelaskan pemeriksaan yang akan dilakukan.",
              "feedback": "Belum tepat. Station ini menilai pemeriksaan fisik; perkenalan, identitas, penjelasan tujuan, dan izin pemeriksaan tetap harus disampaikan.",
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
          "title": "Tanda vital",
          "narration": "Pasien setuju diperiksa. Anda sudah mencuci tangan.",
          "choices": [
            {
              "id": "a",
              "text": "Mengukur tekanan darah, suhu, nadi radialis 1 menit, dan napas 1 menit secara diam-diam.",
              "feedback": "Tepat (item 3–6). Hasil: TD 116/78 mmHg, suhu 36,8 °C, nadi 84 kali/menit reguler, napas 18 kali/menit. Tanda vital dalam batas normal.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Melewati tanda vital karena keluhan pasien ada di perut.",
              "feedback": "Kurang tepat. Tanda vital adalah bagian checklist station ini dan tetap harus diperiksa.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Mengukur tekanan darah dan nadi selama 15 detik saja.",
              "feedback": "Belum lengkap. Suhu dan laju respirasi terlewat, dan nadi sebaiknya dihitung 1 menit.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Posisi dan inspeksi",
          "narration": "Setelah tanda vital, Anda membersihkan tangan lagi dan berdiri di sisi kanan pasien. Ibu Sari berbaring, area perut terbuka, dan lututnya ditekuk dengan 2 bantal.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien meluruskan kaki agar perut terlihat lebih jelas, lalu inspeksi.",
              "feedback": "Kurang tepat. Lutut harus tetap ditekuk sepanjang pemeriksaan agar otot perut rileks, apalagi pada pasien yang nyeri.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s4"
            },
            {
              "id": "b",
              "text": "Inspeksi seluruh abdomen: bentuk dan kontur, kulit, pembuluh darah, massa, peristaltik, dan pulsasi, dengan mencondongkan badan setinggi perut.",
              "feedback": "Tepat (item 8–9). Temuan: perut datar, simetris, tidak ada bekas luka, pelebaran vena, atau massa yang tampak. Inspeksi dalam batas normal.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Hanya mengamati daerah ulu hati karena keluhannya di sana.",
              "feedback": "Belum tepat. Inspeksi dilakukan pada seluruh abdomen, bukan hanya area keluhan.",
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
          "title": "Langkah berikutnya setelah inspeksi",
          "narration": "Pasien masih tampak menahan rasa tidak nyaman. Anda ingin segera tahu penyebab nyerinya.",
          "patient": "“Yang sakit di sini, Dok,” (menunjuk perut atas bagian tengah).",
          "choices": [
            {
              "id": "a",
              "text": "Langsung menekan ulu hati untuk memastikan nyerinya.",
              "feedback": "Kurang tepat. Palpasi dilakukan paling akhir, dan area nyeri dipalpasi paling akhir di antara semua area. Menekan di awal membuat otot perut tegang dan mengganggu auskultasi.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "b",
              "text": "Perkusi dulu di area ulu hati, auskultasi nanti saja.",
              "feedback": "Kurang tepat. Urutan abdomen adalah inspeksi – auskultasi – perkusi – palpasi.",
              "scores": {
                "urutan": 0,
                "teknik": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menghangatkan stetoskop, lalu auskultasi bising usus di 1 titik selama 1 menit sebelum perkusi dan palpasi.",
              "feedback": "Tepat (item 10 dan 18). Terdengar bunyi klik dan gurgle sekitar 15 kali/menit, dalam batas normal.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Perkusi",
          "narration": "Anda menghangatkan tangan dan melakukan perkusi.",
          "choices": [
            {
              "id": "a",
              "text": "Perkusi 13 titik, mengukur liver span kanan dan batas lobus kiri, serta perkusi lien saat ekspirasi dan inspirasi dalam, sambil memperhatikan wajah pasien.",
              "feedback": "Tepat (item 11–13). Temuan: timpani di seluruh kuadran kecuali area hepar, liver span kanan 10 cm, dan perkusi lien tetap timpani saat inspirasi dalam. Perkusi dalam batas normal.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Melewati perkusi hepar dan lien karena keluhan pasien di ulu hati, bukan di kanan atau kiri atas.",
              "feedback": "Kurang tepat. Perkusi hepar dan lien adalah item checklist tersendiri dan tetap dilakukan apa pun keluhannya.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Perkusi 13 titik dan liver span, lalu perkusi lien hanya saat ekspirasi.",
              "feedback": "Belum lengkap. Perkusi lien perlu diulang saat inspirasi dalam untuk menilai perubahan bunyi.",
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
          "title": "Palpasi",
          "narration": "Anda memulai palpasi superfisial dari kuadran kiri bawah, berputar ke kuadran lain, dan menyisakan ulu hati untuk terakhir. Ketika ulu hati ditekan lembut, Ibu Sari mengernyit dan memegang tangan Anda. Di area lain tidak ada nyeri, tidak teraba massa, dan hepar serta lien tidak teraba.",
          "patient": "“Aduh, Dok, yang itu sakit.”",
          "choices": [
            {
              "id": "a",
              "text": "Menekan lebih dalam dan berulang di titik yang sama untuk memastikan nyerinya benar.",
              "feedback": "Kurang tepat. Bila nyeri sudah terbukti, jangan ulangi tekanan di tempat yang sama karena menambah rasa sakit dan membuat otot perut menegang.",
              "scores": {
                "teknik": 0,
                "komunikasi": 0
              },
              "next": "s7"
            },
            {
              "id": "b",
              "text": "Mengabaikan ucapan pasien dan melanjutkan palpasi dalam ke seluruh perut seperti biasa.",
              "feedback": "Kurang tepat. Reaksi nyeri adalah temuan yang perlu dicatat, dan pasien perlu ditenangkan.",
              "scores": {
                "teknik": 1,
                "komunikasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Segera mengangkat tangan, meminta maaf dan menenangkan pasien, mencatat adanya nyeri tekan di area tersebut, lalu menyelesaikan palpasi lain dengan lembut tanpa mengulang tekanan di titik nyeri.",
              "feedback": "Tepat (item 14 dan 18). Palpasi area nyeri paling akhir, ekspresi pasien diperhatikan, dan nyeri tidak diprovokasi berulang.",
              "scores": {
                "teknik": 2,
                "komunikasi": 2
              },
              "next": "s7",
              "best": true
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menentukan lokasi temuan",
          "narration": "Nyeri tekan didapat di perut bagian atas tengah, tepat di bawah processus xiphoideus, di antara kedua arkus kosta. Temuan lain dalam batas normal.",
          "choices": [
            {
              "id": "a",
              "text": "Nyeri tekan di regio epigastrium.",
              "feedback": "Tepat. Regio atas tengah di bawah processus xiphoideus, diapit hipokondrium kanan dan kiri, adalah epigastrium.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Nyeri tekan di regio hipokondrium kanan.",
              "feedback": "Kurang tepat. Hipokondrium kanan berada di kanan atas di bawah arkus kosta kanan; lokasi ini di atas tengah, yaitu epigastrium.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Nyeri tekan di regio umbilikal.",
              "feedback": "Kurang tepat. Regio umbilikal berada di sekitar pusar; lokasi ini lebih tinggi, yaitu epigastrium.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pemeriksaan selesai. Anda merapikan pakaian pasien, membantunya duduk, dan mencuci tangan.",
          "patient": "“Jadi perut saya kenapa, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Ibu ada nyeri tekan epigastrium, bising usus normal, timpani, hepar dan lien tidak teraba.”",
              "feedback": "Kurang tepat. Isinya benar, tetapi istilah medis tidak dipahami pasien. Gunakan bahasa sehari-hari seperti “ulu hati” dan “nyeri saat ditekan”.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 2
              },
              "next": null
            },
            {
              "id": "b",
              "text": "“Ibu sakit maag. Nanti minum obat maag saja, pasti sembuh.”",
              "feedback": "Kurang tepat. Pemeriksaan ini tidak cukup untuk menegakkan diagnosis, dan keputusan pengobatan di luar tugas station ini. Sampaikan temuan apa adanya.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tekanan darah, suhu, nadi, dan napas Ibu normal. Saat perut diperiksa, ada nyeri ketika ulu hati saya tekan, sedangkan bagian perut lainnya, suara usus, serta ukuran hati dan limpa baik. Nyeri di ulu hati ini masih perlu diperiksa lebih lanjut untuk mengetahui penyebabnya.” Dilanjutkan edukasi: makan teratur dan seimbang, tidak merokok, istirahat cukup, kelola stres, olahraga rutin, dan cek kesehatan berkala.",
              "feedback": "Tepat (item 15, 16, 19). Temuan dan lokasinya disampaikan dengan bahasa pasien, hasil normal juga disebutkan, tanpa diagnosis atau pengobatan, diikuti edukasi sesuai checklist.",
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
      "id": "osce-fase-1-abdomen",
      "title": "OSCE FASE 1 Pemeriksaan Abdomen",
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
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL"
        },
        {
          "id": "i4",
          "name": "Pemeriksaan suhu (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL"
        },
        {
          "id": "i5",
          "name": "Pemeriksaan denyut nadi (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL"
        },
        {
          "id": "i6",
          "name": "Pemeriksaan laju respirasi (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL"
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i8",
          "name": "Berdiri di kanan pasien dan meminta pasien membuka area abdomen kemudian menekuk lutut pasien dengan diberi 2 bantal untuk disangga",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i9",
          "name": "Inspeksi seluruh abdomen",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i10",
          "name": "Melakukan auskultasi di 1 titik sebelum perkusi dan palpasi",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i11",
          "name": "Melakukan perkusi 13 titik di 4 kuadran atau 9 regio serta perkusi hepar & lien",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i12",
          "name": "Melakukan perkusi liver span, menentukan batas lobus kanan dan lobus kiri hepar",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i13",
          "name": "Melakukan perkusi di lien pada saat ekspirasi dan saat inspirasi dalam",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i14",
          "name": "Melakukan palpasi",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i15",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i16",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "MENYAMPAIKAN HASIL PEMERIKSAAN FISIK DAN MELAKUKAN EDUKASI SEDERHANA",
          "points": [
            "Cek kesehatan secara berkala",
            "Tetap tidak merokok",
            "Rutin berolahraga",
            "Diet seimbang dan teratur",
            "Istirahat cukup",
            "Kelola stress"
          ]
        },
        {
          "id": "i17",
          "name": "Melakukan cuci tangan sebelum dan setelah melakukan pemeriksaan",
          "competency": "PROFESIONALISME"
        },
        {
          "id": "i18",
          "name": "Memperhatikan aspek kenyamanan pasien (menghangatkan stetoskop)",
          "competency": "PROFESIONALISME"
        },
        {
          "id": "i19",
          "name": "Menyampaikan hasil pemeriksaan kepada pasien dengan cakap (bahasa pasien)",
          "competency": "PROFESIONALISME"
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 2 (Abdomen) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I Station 2 Pemeriksaan Abdomen (2024)",
      "url": "https://drive.google.com/file/d/1usB6e0kNGLSrKmktnHOXcVBsNCwN_YeU/view"
    },
    {
      "title": "Slide Station 2 - IPM 2 - Pemeriksaan Abdomen (tentir asisten, 2021)",
      "url": "https://drive.google.com/file/d/1DUlDKQa4YNwn30CNs_ZH6KI4AVad9uAq/view"
    },
    {
      "title": "Panduan Praktik Klinis (Keterampilan Klinis): pemeriksaan tekanan darah, nadi, pernapasan, suhu",
      "url": "https://drive.google.com/file/d/1-pWgMJBLwlPGAHN3EXynpB9drUA3WUWP/view"
    },
    {
      "title": "Student Book I.1: hand hygiene dan teknik dasar perkusi",
      "url": "https://drive.google.com/file/d/1nw752OyAt2Yxmv7JtqVElEri_2WOHvX4/view"
    }
  ]
};

export default content;

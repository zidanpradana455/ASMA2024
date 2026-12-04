// Konten skill visus-buta-warna. Pretest, materi, dan simulasi dari content-src/konten/visus-buta-warna.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Menurut checklist, posisi pasien saat pemeriksaan visus dengan Snellen chart adalah …",
      "options": [
        "Berdiri 1 meter dari Snellen chart dengan kacamata tetap dipakai",
        "Duduk menghadap Snellen chart pada jarak 6 meter; bila memakai kacamata, kacamata dilepas dulu",
        "Duduk 3 meter dari chart sambil memicingkan mata agar huruf lebih jelas",
        "Berbaring dengan chart dipegang pemeriksa di atas wajah pasien"
      ],
      "answer": 1,
      "explanation": "Checklist meminta pasien duduk menghadap Snellen chart pada jarak 6 meter dan melepas kacamata. Visus tanpa kacamata diperiksa dulu, lalu dengan kacamata bila pasien memilikinya."
    },
    {
      "id": "q2",
      "question": "Mengapa mata yang tidak diperiksa harus ditutup TANPA ditekan?",
      "options": [
        "Supaya pasien tidak merasa bosan selama pemeriksaan",
        "Karena menekan mata membuat pupil mata yang diperiksa mengecil",
        "Karena menekan mata akan membuat hasil mata yang sedang diperiksa lebih baik dari sebenarnya",
        "Karena tekanan pada bola mata dapat membuat penglihatan mata itu kabur sementara, sehingga hasilnya keliru saat giliran mata itu diperiksa"
      ],
      "answer": 3,
      "explanation": "Penekanan bola mata dapat mengaburkan penglihatan mata tersebut untuk sementara. Akibatnya, visus mata itu tampak lebih buruk dari sebenarnya ketika diperiksa berikutnya. Tutup dengan telapak tangan yang dicekungkan atau okluder."
    },
    {
      "id": "q3",
      "question": "Hasil visus mata kanan ditulis 6/18. Artinya …",
      "options": [
        "Pada jarak 6 m pasien hanya dapat membaca baris yang oleh mata normal dapat dibaca dari jarak 18 m",
        "Pasien membaca 6 huruf dari 18 huruf yang ditunjukkan",
        "Pasien dapat membaca dari jarak 18 m baris yang normalnya terbaca dari 6 m",
        "Penglihatan pasien lebih tajam dari normal"
      ],
      "answer": 0,
      "explanation": "Pembilang adalah jarak pasien ke chart, penyebut adalah jarak di mana mata normal masih dapat membaca baris terkecil yang dibaca pasien. Makin besar penyebutnya, makin rendah tajam penglihatannya."
    },
    {
      "id": "q4",
      "question": "Pasien tidak dapat membaca huruf terbesar di Snellen chart. Saat jari pemeriksa didekatkan bertahap, ia baru dapat menghitung jari dengan benar pada jarak 2 meter. Visusnya ditulis …",
      "options": [
        "2/6",
        "6/2",
        "2/60",
        "2/300"
      ],
      "answer": 2,
      "explanation": "Mata normal dapat menghitung jari dari jarak 60 m, sehingga visus hitung jari ditulis jarak (meter)/60. Menghitung jari pada 2 meter berarti visus 2/60."
    },
    {
      "id": "q5",
      "question": "Pasien tidak dapat menghitung jari pada jarak 1 meter, tetapi dapat melihat lambaian tangan pemeriksa pada jarak 1 meter. Visusnya ditulis …",
      "options": [
        "1/60",
        "1/300",
        "1/∞ (satu per tak hingga)",
        "0"
      ],
      "answer": 1,
      "explanation": "Lambaian tangan pada jarak 1 meter ditulis 1/300. Bila hanya dapat membedakan ada/tidaknya cahaya ditulis 1/∞, dan bila tidak dapat melihat cahaya sama sekali ditulis 0."
    },
    {
      "id": "q6",
      "question": "Visus mata kiri 6/12. Saat diulang dengan pinhole, visus membaik menjadi 6/6. Kesimpulan yang paling tepat adalah …",
      "options": [
        "Penurunan visus kemungkinan besar disebabkan kelainan refraksi",
        "Pasien pasti mengalami kekeruhan lensa (katarak)",
        "Pinhole tidak berguna karena hasil pertama yang dicatat",
        "Penurunan visus pasti disebabkan gangguan saraf optik"
      ],
      "answer": 0,
      "explanation": "Pinhole hanya meloloskan berkas cahaya di tengah sehingga mengurangi pengaruh kelainan refraksi. Visus yang membaik dengan pinhole mengarah ke kelainan refraksi; bila tidak membaik, perlu dicari penyebab lain."
    },
    {
      "id": "q7",
      "question": "Kondisi pemeriksaan dengan buku Ishihara yang benar adalah …",
      "options": [
        "Ruangan diredupkan agar warna titik terlihat lebih kontras",
        "Buku dipegang sedekat mungkin (sekitar 20 cm) dan pasien boleh mengamati tiap halaman selama yang ia mau",
        "Buku disinari langsung dengan sinar matahari terik",
        "Pencahayaan terang menyerupai cahaya siang, buku sekitar 75 cm dari mata dan tegak lurus terhadap arah pandang, jawaban tiap halaman sekitar 3 detik"
      ],
      "answer": 3,
      "explanation": "Penilaian warna bergantung pada cahaya: ruang redup, sinar matahari langsung, atau lampu yang sangat kekuningan dapat mengubah tampilan warna. Jarak sekitar 75 cm dan waktu sekitar 3 detik per halaman mengikuti petunjuk buku Ishihara."
    },
    {
      "id": "q8",
      "question": "Urutan pemeriksaan buta warna yang dinilai di checklist station ini adalah …",
      "options": [
        "Kedua mata dibuka bersamaan, lalu mata kiri saja",
        "Mata kiri lebih dahulu karena mata kanan sudah lelah setelah tes visus",
        "Mata kanan dahulu dengan mata kiri ditutup tanpa ditekan, lalu prosedur yang sama untuk mata kiri",
        "Cukup satu mata saja karena buta warna selalu sama di kedua mata"
      ],
      "answer": 2,
      "explanation": "Checklist meminta tes Ishihara dilakukan per mata, dimulai mata kanan dengan mata kiri ditutup tanpa ditekan, lalu diulang pada mata kiri. Memeriksa tiap mata juga membantu menemukan perbedaan antara kedua mata."
    },
    {
      "id": "q9",
      "question": "Pernyataan yang benar tentang gangguan penglihatan warna merah-hijau bawaan adalah …",
      "options": [
        "Lebih sering pada perempuan dan biasanya hanya mengenai satu mata",
        "Diturunkan terkait kromosom X sehingga jauh lebih sering pada laki-laki, dan biasanya mengenai kedua mata sama",
        "Disebabkan kekurangan vitamin A dan dapat sembuh dengan suplemen",
        "Selalu disertai penurunan visus berat"
      ],
      "answer": 1,
      "explanation": "Gangguan warna merah-hijau bawaan diturunkan terkait kromosom X, sehingga jauh lebih sering pada laki-laki, dan umumnya simetris di kedua mata dengan visus normal. Gangguan yang hanya di satu mata atau baru muncul lebih mengarah ke penyebab didapat dan perlu dievaluasi."
    },
    {
      "id": "q10",
      "question": "Visus pasien 6/6 di kedua mata, tetapi pada tes Ishihara beberapa halaman tidak terbaca di kedua mata. Penjelasan yang paling tepat kepada pasien adalah …",
      "options": [
        "“Penglihatan tajam Mas baik. Pada tes warna ada beberapa gambar yang tidak terbaca, yang sesuai dengan kesulitan membedakan sebagian warna, terutama merah dan hijau. Ini umumnya bawaan, bukan karena mata sakit. Untuk memastikan jenis dan derajatnya, perlu pemeriksaan lanjutan ke dokter mata.”",
        "“Mas buta warna total, jadi semua terlihat hitam putih.”",
        "“Hasil tes ini tidak penting, abaikan saja.”",
        "“Mata Mas rusak dan penglihatannya akan terus memburuk.”"
      ],
      "answer": 0,
      "explanation": "Hasil disampaikan jujur dengan bahasa awam, tidak berlebihan, tidak menyimpulkan lebih dari yang didukung tes skrining, dan menyarankan pemeriksaan lanjutan. Buta warna total jarang dan tidak dapat disimpulkan dari pola ini."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan",
        "title": "Tujuan, persiapan, dan membuka interaksi",
        "body": "Station ini menilai dua pemeriksaan mata dasar: tajam penglihatan (visus) tiap mata dengan Snellen chart, lalu penglihatan warna dengan buku Ishihara. Keduanya diawali komunikasi dan anamnesis singkat, dan diakhiri edukasi hasil. Di stase 4 ada beberapa varian pemeriksaan mata yang semuanya diawali visus, jadi bagian visus di sini berlaku juga untuk varian lain.\n\nBuka dengan salam, perkenalan diri, dan konfirmasi identitas. Gunakan pertanyaan terbuka (mis. “Ada yang bisa saya bantu terkait mata Anda?”), lalu gali kebutuhan pasien (mis. keperluan surat keterangan sehat, keluhan kabur), riwayat penyakit sekarang (kabur jauh/dekat, satu atau dua mata, mendadak atau perlahan, sulit membedakan warna), riwayat dahulu (kacamata, trauma atau operasi mata, penyakit seperti diabetes atau hipertensi), riwayat keluarga (kacamata, gangguan warna), dan riwayat pengobatan. Tutup anamnesis dengan resume singkat.\n\nSebelum memeriksa, jelaskan maksud dan tujuan, apa yang akan dilakukan (membaca huruf di papan dari jauh dan menyebutkan angka di buku bergambar titik-titik), lalu minta izin. Cuci tangan sebelum dan sesudah pemeriksaan; keduanya dinilai.",
        "keyPoints": [
          "Salam, identitas, pertanyaan terbuka, dan resume termasuk satu item checklist",
          "Anamnesis: kebutuhan pasien, riwayat sekarang, dahulu, keluarga, pengobatan",
          "Tanyakan apakah pasien memakai kacamata, dan sejak kapan",
          "Informed consent lisan: maksud, tujuan, tindakan, lalu minta izin",
          "Cuci tangan sebelum DAN sesudah pemeriksaan"
        ],
        "steps": [
          "Memberi salam, memperkenalkan diri, dan menanyakan identitas pasien",
          "Menggali keluhan dengan pertanyaan terbuka dan membuat resume",
          "Menanyakan kebutuhan pasien, riwayat penyakit sekarang, dahulu, keluarga, dan pengobatan (termasuk pemakaian kacamata dan riwayat gangguan warna di keluarga)",
          "Menjelaskan maksud, tujuan, dan langkah pemeriksaan visus dan buta warna dengan bahasa awam",
          "Meminta izin pasien untuk diperiksa",
          "Mencuci tangan sebelum pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "visus-posisi",
        "title": "Visus: menyiapkan pasien di depan Snellen chart",
        "body": "Snellen chart berisi baris huruf (atau angka/huruf E) yang makin ke bawah makin kecil. Di samping tiap baris tertera jarak di mana mata normal masih dapat membacanya. Chart dipasang kira-kira setinggi mata dengan pencahayaan cukup. Checklist 2024 memakai jarak 6 meter (checklist 2021 menulis 5 atau 6 meter); pakai jarak yang sesuai kalibrasi chart, dan angka jarak itu yang menjadi pembilang hasil visus.\n\nPasien duduk menghadap chart. Bila memakai kacamata, minta dilepas dulu: visus diperiksa tanpa kacamata, kemudian dengan kacamata bila ada.\n\nPeriksa satu mata dalam satu waktu, dimulai dari mata kanan. Mata yang tidak diperiksa ditutup dengan telapak tangan yang dicekungkan atau okluder, TANPA menekan bola mata, karena penekanan membuat mata itu kabur sementara saat gilirannya diperiksa. Minta pasien memandang lurus ke depan dengan santai dan tidak memicingkan mata; memicing menciptakan efek celah kecil yang membuat hasil tampak lebih baik dari sebenarnya.",
        "keyPoints": [
          "Jarak 6 meter sesuai checklist 2024 (chart 5 meter juga ada; pembilang mengikuti jarak)",
          "Kacamata dilepas dulu; dengan kacamata diperiksa sesudahnya bila ada",
          "Satu mata satu kali, mulai mata kanan",
          "Tutup mata lain tanpa menekan",
          "Pandang lurus, santai, tidak memicing"
        ],
        "steps": [
          "Meminta pasien duduk menghadap Snellen chart pada jarak 6 meter",
          "Meminta pasien melepas kacamata bila memakainya",
          "Meminta pasien menutup mata kiri dengan telapak tangan/okluder tanpa menekan, untuk memeriksa mata kanan lebih dahulu",
          "Meminta pasien memandang ke depan dengan santai tanpa memicingkan mata"
        ],
        "redFlag": false
      },
      {
        "id": "visus-snellen",
        "title": "Visus: membaca Snellen chart dan menuliskan hasil",
        "body": "Tunjuk huruf satu per satu, dimulai dari baris paling atas lalu turun. Jangan menunjuk terlalu dekat sampai menutupi huruf. Teruskan ke baris yang lebih kecil sampai pasien tidak lagi dapat membaca sebagian besar huruf dalam satu baris.\n\nVisus ditulis sebagai pecahan: pembilang = jarak pasien ke chart (6 m), penyebut = angka jarak pada baris terkecil yang masih terbaca dengan benar. Contoh: 6/6 berarti pasien membaca pada 6 m baris yang mata normal baca pada 6 m (normal; setara 20/20 dalam satuan feet). 6/18 berarti baris terkecil yang terbaca adalah baris yang mata normal baca dari 18 m. 6/60 berarti hanya huruf terbesar yang terbaca. Bila chart memiliki baris lebih kecil dari 6/6 dan pasien dapat membacanya (mis. 6/5), itu tetap normal.\n\nTulis hasil per mata, mis. VOD (visus okulus dekstra) 6/6 dan VOS (visus okulus sinistra) 6/9. Bila pasien memakai kacamata, catat visus tanpa kacamata dan dengan kacamata secara terpisah.",
        "keyPoints": [
          "Mulai dari baris paling atas, turun satu per satu",
          "Pembilang = jarak pemeriksaan; penyebut = jarak baca mata normal untuk baris terkecil yang terbaca",
          "6/6 normal; makin besar penyebut, makin rendah visus",
          "Catat VOD dan VOS terpisah, tanpa dan dengan kacamata (bila ada)"
        ],
        "steps": [
          "Menunjuk huruf satu per satu dari baris paling atas lalu menurun",
          "Menentukan baris terkecil yang masih terbaca dengan benar",
          "Mencatat visus mata kanan tanpa kacamata (mis. VOD 6/6)",
          "Mengulang pembacaan dengan kacamata bila pasien memilikinya dan mencatatnya terpisah"
        ],
        "redFlag": false
      },
      {
        "id": "visus-lanjutan",
        "title": "Visus: hitung jari, lambaian tangan, persepsi cahaya, dan pinhole",
        "body": "Checklist meminta pemeriksa memakai Snellen chart, hitung jari, lambaian tangan, atau persepsi cahaya sesuai temuan. Bila pasien tidak dapat membaca huruf terbesar, lanjutkan bertahap:\n\n1) Hitung jari: perlihatkan sejumlah jari dengan latar yang kontras, mulai dari jarak agak jauh lalu dekatkan bertahap sampai pasien dapat menyebutkan jumlahnya dengan benar. Mata normal dapat menghitung jari dari 60 m, sehingga visus ditulis jarak (meter)/60, mis. 3/60 atau 1/60.\n2) Lambaian tangan: bila jari tidak terhitung pada 1 meter, lambaikan tangan pada jarak 1 meter dan tanyakan apakah tangan terlihat bergerak. Bila ya, visus 1/300.\n3) Persepsi cahaya: bila lambaian tangan tidak terlihat, redupkan ruangan dan sorotkan senter ke mata yang diperiksa (mata lain tetap tertutup). Bila pasien dapat membedakan terang dan gelap, visus 1/∞ (satu per tak hingga); arah datangnya cahaya juga dapat dinilai. Bila cahaya sama sekali tidak terlihat, visus 0.\n\nBila visus kurang dari 6/6, ulangi dengan pinhole di depan mata yang diperiksa. Visus yang membaik dengan pinhole mengarah ke kelainan refraksi; bila tidak membaik, penyebab lain perlu dievaluasi lebih lanjut. Pinhole tidak tertulis sebagai item tersendiri di checklist, tetapi merupakan bagian dari memeriksa “sesuai temuan”.\n\nSetelah mata kanan selesai, lakukan prosedur yang sama pada mata kiri, dengan mata kanan ditutup tanpa ditekan.",
        "keyPoints": [
          "Hitung jari: jarak/60 (mis. 1/60 pada 1 meter)",
          "Lambaian tangan pada 1 meter: 1/300",
          "Persepsi cahaya: 1/∞; tidak ada persepsi cahaya: 0",
          "Visus < 6/6 membaik dengan pinhole → mengarah ke kelainan refraksi",
          "Ulangi seluruh prosedur untuk mata kiri"
        ],
        "steps": [
          "Bila huruf terbesar tidak terbaca, memeriksa hitung jari dengan mendekatkan jari bertahap dan mencatat jarak/60",
          "Bila jari tidak terhitung pada 1 meter, memeriksa lambaian tangan pada 1 meter (1/300)",
          "Bila lambaian tangan tidak terlihat, memeriksa persepsi cahaya dengan senter (1/∞ atau 0)",
          "Bila visus kurang dari 6/6, mengulang pemeriksaan dengan pinhole",
          "Melakukan prosedur yang sama pada mata kiri dan mencatat VOS"
        ],
        "redFlag": false
      },
      {
        "id": "ishihara-prosedur",
        "title": "Buta warna: prosedur tes Ishihara",
        "body": "Buku Ishihara berisi halaman (plate) bergambar titik-titik berwarna yang membentuk angka, atau garis berliku (pola) untuk pasien yang tidak dapat membaca angka. Tes ini dirancang terutama untuk skrining gangguan penglihatan warna merah-hijau.\n\nKondisi pemeriksaan: pencahayaan terang menyerupai cahaya siang; hindari ruang redup, sinar matahari langsung, atau lampu yang sangat kekuningan karena dapat mengubah tampilan warna. Pegang buku sekitar 75 cm dari mata pasien, tegak lurus terhadap arah pandang. Beri waktu sekitar 3 detik untuk tiap plate. Bila pasien biasa memakai kacamata, kacamata biasa (bukan lensa berwarna) boleh dipakai untuk tes ini.\n\nSesuai checklist, tes dilakukan per mata: mulai mata kanan dengan mata kiri ditutup tanpa ditekan, minta pasien melihat buku Ishihara dan menyebutkan angka atau menelusuri pola yang ia lihat, lalu ulangi pada mata kiri. Petunjuk buku sendiri umumnya untuk kedua mata bersamaan; saat ujian, ikuti checklist. Pola ditelusuri dengan penunjuk atau kuas kering, bukan jari yang menyentuh permukaan plate. Jangan memberi petunjuk atau membenarkan jawaban; catat jawaban tiap plate (benar, salah, atau tidak terlihat).",
        "keyPoints": [
          "Cahaya terang seperti siang hari, tanpa sinar matahari langsung",
          "Jarak sekitar 75 cm, buku tegak lurus arah pandang",
          "Sekitar 3 detik per plate",
          "Per mata sesuai checklist: kanan dulu, lalu kiri; mata lain ditutup tanpa ditekan",
          "Pasien menyebutkan angka atau menelusuri pola; pemeriksa tidak memberi petunjuk"
        ],
        "steps": [
          "Menyiapkan pencahayaan yang cukup terang dan buku Ishihara",
          "Meminta pasien menutup mata kiri tanpa menekannya, dimulai pemeriksaan mata kanan",
          "Meminta pasien melihat buku Ishihara pada jarak sekitar 75 cm",
          "Meminta pasien menyebutkan angka atau mendeskripsikan pola tiap plate dalam sekitar 3 detik, tanpa diberi petunjuk",
          "Mencatat jawaban pasien untuk tiap plate",
          "Melakukan prosedur yang sama pada mata kiri"
        ],
        "redFlag": false
      },
      {
        "id": "interpretasi",
        "title": "Membaca hasil: visus dan penglihatan warna",
        "body": "Visus normal 6/6 di tiap mata. Visus yang menurun dicatat sesuai angka; bila membaik dengan pinhole, mengarah ke kelainan refraksi. Pemeriksaan ini tidak menentukan penyebab pasti penurunan visus.\n\nPada Ishihara, hitung jumlah plate yang terbaca benar dan bandingkan dengan kriteria di petunjuk buku yang dipakai; jumlah plate dan batas normal berbeda antar edisi. Plate pertama adalah plate contoh yang dapat dibaca oleh semua orang, termasuk yang memiliki gangguan warna. Bila plate ini pun tidak terbaca, kemungkinan visus sangat buruk atau pasien belum memahami instruksi, sehingga hasil tes tidak dapat diandalkan.\n\nBila visus baik tetapi beberapa plate salah dibaca atau tidak terlihat, hasilnya sesuai dengan gangguan penglihatan warna merah-hijau. Jenis dan derajatnya tidak dapat dipastikan dari tes skrining ini dan memerlukan pemeriksaan lanjutan. Gangguan bawaan diturunkan terkait kromosom X, jauh lebih sering pada laki-laki, dan biasanya mengenai kedua mata sama. Bila hasil kedua mata berbeda jelas, atau gangguan baru dirasakan, pikirkan penyebab didapat (penyakit mata/saraf optik, obat tertentu) dan sarankan evaluasi. Ishihara tidak dirancang untuk menilai gangguan biru-kuning.",
        "keyPoints": [
          "Normal: VOD dan VOS 6/6, semua plate terbaca sesuai kriteria buku",
          "Plate pertama (contoh) terbaca oleh semua orang; bila tidak, hasil tidak dapat diandalkan",
          "Beberapa plate salah dengan visus baik: sesuai dengan gangguan warna merah-hijau",
          "Jenis dan derajat perlu pemeriksaan lanjutan; jangan menyimpulkan “buta warna total”",
          "Gangguan di satu mata atau baru muncul: pikirkan penyebab didapat, perlu evaluasi"
        ],
        "redFlag": false
      },
      {
        "id": "edukasi",
        "title": "Menyampaikan hasil, edukasi, dan perilaku profesional",
        "body": "Sampaikan hasil visus dan buta warna dengan bahasa awam: “tajam penglihatan” untuk visus, “kemampuan membedakan warna” untuk tes Ishihara. Jelaskan apa artinya bagi pasien, tanpa istilah teknis yang membingungkan dan tanpa melebih-lebihkan.\n\nBila visus menurun, jelaskan bahwa penglihatannya kurang tajam dan perlu pemeriksaan lanjutan untuk mencari penyebab dan koreksinya (mis. pemeriksaan kacamata). Bila ada gangguan penglihatan warna, jelaskan bahwa kondisi ini umumnya bawaan, bukan penyakit yang merusak mata dan bukan penyebab penglihatan makin kabur, tetapi jenis dan derajatnya perlu dipastikan dengan pemeriksaan lanjutan. Beri contoh praktis: lampu lalu lintas dapat dikenali dari posisi nyalanya, minta bantuan bila harus membedakan kode warna penting, dan tanyakan persyaratan bila sekolah atau pekerjaan yang dituju mensyaratkan penglihatan warna normal.\n\nPerilaku profesional dinilai sepanjang station: hati-hati dan teliti, memperhatikan kenyamanan pasien, melakukan tindakan sesuai prioritas, menghormati pasien, dan mengetahui keterbatasan dengan merujuk atau berkonsultasi bila perlu. Akhiri dengan memberi kesempatan bertanya dan mencuci tangan.",
        "keyPoints": [
          "Sampaikan hasil visus (per mata) dan hasil tes warna dengan bahasa awam",
          "Jujur tanpa menakut-nakuti; tidak menyimpulkan lebih dari yang didukung tes",
          "Hasil abnormal: sarankan pemeriksaan lanjutan/rujukan",
          "Beri kesempatan bertanya; cuci tangan setelah pemeriksaan"
        ],
        "steps": [
          "Menyampaikan hasil visus kedua mata dengan bahasa awam",
          "Menyampaikan hasil tes buta warna dengan bahasa awam",
          "Memberi edukasi sederhana sesuai hasil dan menyarankan pemeriksaan lanjutan bila abnormal",
          "Memberi kesempatan pasien bertanya",
          "Mencuci tangan setelah pemeriksaan",
          "Menjaga perilaku profesional: hati-hati, memperhatikan kenyamanan, sesuai prioritas, hormat, merujuk bila perlu"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Sebagian besar nilai di station ini hilang karena detail kecil yang mudah dilupakan saat gugup: urutan mata, cara menutup mata, dan kondisi pemeriksaan. Biasakan menyebut setiap langkah kepada pasien supaya penguji juga mendengar apa yang Anda lakukan.\n\nKesalahan lain adalah menyimpulkan terlalu jauh. Tes visus dan Ishihara adalah pemeriksaan skrining: catat angkanya dengan benar dan sampaikan polanya, bukan diagnosis pasti.",
        "keyPoints": [
          "Lupa melepas kacamata, atau lupa memeriksa ulang dengan kacamata bila ada",
          "Mata yang ditutup ditekan, atau pasien dibiarkan mengintip/memicing",
          "Memulai dari mata kiri, atau hanya memeriksa satu mata",
          "Mulai membaca dari baris kecil, atau menulis hasil tanpa notasi per mata (VOD/VOS)",
          "Salah notasi: hitung jari ditulis jarak/60, lambaian tangan 1/300, persepsi cahaya 1/∞",
          "Ishihara di ruang redup, terlalu dekat, atau pasien diberi waktu lama/diberi petunjuk",
          "Ishihara tidak dilakukan per mata seperti diminta checklist",
          "Menyebut “buta warna total” atau diagnosis pasti dari skrining; lupa menyarankan pemeriksaan lanjutan",
          "Lupa cuci tangan sesudah pemeriksaan atau lupa edukasi"
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Snellen chart (dipasang setinggi mata, pencahayaan cukup)",
      "Penanda jarak 6 meter (meteran atau tanda di lantai)",
      "Okluder/penutup mata (atau telapak tangan pasien)",
      "Pinhole",
      "Senter/penlight untuk persepsi cahaya",
      "Buku Ishihara",
      "Penunjuk atau kuas kering untuk menelusuri pola",
      "Kursi untuk pasien",
      "Cairan cuci tangan (handrub) atau wastafel dan sabun",
      "Lembar catatan dan alat tulis"
    ]
  },
  "simulasi": [
    {
      "id": "normal",
      "title": "Pemeriksaan untuk surat keterangan sehat, hasil normal",
      "intro": "Seorang perempuan 21 tahun datang untuk pemeriksaan mata sebagai syarat magang. Ia tidak memakai kacamata dan tidak punya keluhan. Penguji meminta Anda melakukan pemeriksaan visus dan buta warna, lalu menyampaikan hasilnya.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka interaksi dan anamnesis",
          "narration": "Pasien masuk dan duduk di kursi di depan meja Anda.",
          "patient": "“Selamat pagi, Dok. Saya perlu surat keterangan sehat mata untuk magang.”",
          "choices": [
            {
              "id": "b",
              "text": "Langsung meminta pasien duduk di depan Snellen chart karena ia tidak punya keluhan.",
              "feedback": "Kurang tepat. Pasien tanpa keluhan tetap perlu disapa, dikonfirmasi identitasnya, dan dianamnesis singkat (kacamata, riwayat mata, keluarga, obat). Bagian ini dinilai.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memperkenalkan diri, lalu hanya bertanya: “Matanya sehat, kan?”",
              "feedback": "Kurang tepat. Pertanyaan tertutup yang mengarahkan tidak menggali kebutuhan dan riwayat pasien. Gunakan pertanyaan terbuka dan lengkapi riwayat dahulu, keluarga, serta pengobatan.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, mengonfirmasi nama dan usia, lalu bertanya terbuka: “Boleh diceritakan keperluannya dan apakah ada keluhan pada mata?” Dilanjutkan menanyakan pemakaian kacamata, riwayat penyakit atau operasi mata, gangguan warna di keluarga, dan obat yang rutin diminum, lalu membuat resume.",
              "feedback": "Tepat. Item 1 dan 2 checklist terpenuhi: salam, identitas, pertanyaan terbuka, eksplorasi kebutuhan dan riwayat, serta resume.",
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
          "title": "Informed consent dan cuci tangan",
          "narration": "Anamnesis tidak menunjukkan keluhan, riwayat penyakit mata, maupun gangguan warna di keluarga.",
          "patient": "“Jadi nanti saya diperiksa apa saja, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Nanti lihat saja, ya,” lalu langsung ke Snellen chart tanpa cuci tangan.",
              "feedback": "Kurang tepat. Informed consent dan cuci tangan sebelum pemeriksaan adalah item checklist tersendiri.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "“Saya akan memeriksa ketajaman penglihatan tiap mata dengan membaca huruf di papan dari jarak 6 meter, lalu kemampuan membedakan warna dengan buku bergambar titik-titik. Pemeriksaannya tidak sakit. Apakah Anda bersedia?” Setelah pasien setuju, Anda mencuci tangan.",
              "feedback": "Tepat. Maksud, tujuan, dan tindakan dijelaskan dengan bahasa awam, izin diminta, dan cuci tangan dilakukan sebelum pemeriksaan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Mencuci tangan, lalu menjelaskan: “Saya akan memeriksa visus dengan Snellen dan buta warna dengan Ishihara,” tanpa menanyakan kesediaan pasien.",
              "feedback": "Kurang tepat. Istilah teknis sulit dipahami dan izin tidak diminta. Jelaskan dengan bahasa awam lalu tanyakan kesediaannya.",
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
          "title": "Posisi dan menutup mata",
          "narration": "Snellen chart terpasang setinggi mata dengan penanda jarak 6 meter di lantai.",
          "patient": "“Saya duduk di sini, Dok? Mata mana yang ditutup?”",
          "choices": [
            {
              "id": "a",
              "text": "“Ya, silakan duduk menghadap papan. Kita mulai dari mata kanan. Tolong tutup mata kiri dengan telapak tangan yang dicekungkan seperti ini, tanpa menekan bola matanya.”",
              "feedback": "Tepat. Jarak 6 meter, mulai mata kanan, dan mata kiri ditutup tanpa ditekan sesuai item 5 dan 6 checklist.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "“Tutup mata kiri dengan jari, tekan yang kuat supaya tidak mengintip.”",
              "feedback": "Kurang tepat. Menekan bola mata membuat mata kiri kabur sementara sehingga visusnya keliru saat diperiksa berikutnya. Tutup tanpa menekan.",
              "scores": {
                "urutan": 2,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "“Tutup mata kanan dulu, kita periksa mata kiri.”",
              "feedback": "Kurang tepat. Checklist meminta pemeriksaan dimulai dari mata kanan. Urutan yang konsisten juga mencegah hasil tertukar.",
              "scores": {
                "urutan": 0,
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Membaca Snellen chart",
          "narration": "Saat Anda bersiap menunjuk huruf, Anda melihat pasien mulai memicingkan mata kanannya.",
          "patient": "“Hurufnya agak kecil-kecil, Dok…”",
          "choices": [
            {
              "id": "b",
              "text": "Membiarkannya memicing karena yang penting hurufnya terbaca.",
              "feedback": "Kurang tepat. Visus yang didapat dengan memicing bukan visus sebenarnya. Minta pasien memandang santai tanpa memicing.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Langsung menunjuk baris paling kecil agar pemeriksaan cepat selesai.",
              "feedback": "Kurang tepat. Mulai dari baris paling atas lalu menurun agar baris terkecil yang terbaca dapat ditentukan dengan benar, dan ingatkan pasien untuk tidak memicing.",
              "scores": {
                "teknik": 1,
                "urutan": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "“Coba matanya dibuka biasa saja dan memandang santai ke depan, tidak perlu dipicingkan. Saya tunjuk satu per satu mulai dari baris paling atas, ya.”",
              "feedback": "Tepat. Memicing membuat hasil tampak lebih baik dari sebenarnya. Pembacaan dimulai dari baris teratas lalu turun, satu per satu (item 7 dan 8).",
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
          "title": "Mencatat visus dan memeriksa mata kiri",
          "narration": "Dengan mata kanan, pasien membaca semua huruf sampai baris bertanda 6 dengan benar, dan tidak dapat membaca baris di bawahnya.",
          "patient": "“Yang bawah itu sudah tidak kelihatan, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat VOD 6/6, lalu meminta pasien menutup mata kanan tanpa menekan dan mengulang prosedur yang sama untuk mata kiri. Mata kiri juga membaca baris 6 dengan benar: VOS 6/6.",
              "feedback": "Tepat. Hasil dicatat per mata dengan notasi yang benar, dan mata kiri diperiksa dengan prosedur yang sama (item 10). Karena visus 6/6, pinhole maupun hitung jari tidak diperlukan.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Mencatat “visus 6/6 kedua mata” berdasarkan hasil mata kanan saja.",
              "feedback": "Kurang tepat. Setiap mata harus diperiksa sendiri; visus kedua mata bisa berbeda. Ulangi prosedur untuk mata kiri.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Melanjutkan dengan pemeriksaan hitung jari dan pinhole pada mata kanan supaya lengkap.",
              "feedback": "Kurang tepat. Hitung jari hanya bila huruf terbesar tidak terbaca, dan pinhole bila visus kurang dari 6/6. Pemeriksaan disesuaikan dengan temuan.",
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
          "title": "Tes Ishihara",
          "narration": "Anda mengambil buku Ishihara. Ruang pemeriksaan terang dengan lampu putih; jendela di samping kursi pasien terkena sinar matahari langsung.",
          "patient": "“Sekarang lihat buku ini, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Membuka buku di dekat jendela yang terkena sinar matahari, sekitar 20 cm dari wajah pasien, dan membiarkannya mengamati tiap halaman selama yang ia mau.",
              "feedback": "Kurang tepat. Sinar matahari langsung mengubah tampilan warna, jarak terlalu dekat, dan waktu yang lama mengurangi ketepatan skrining. Pakai cahaya terang tanpa sinar langsung, jarak sekitar 75 cm, sekitar 3 detik per plate.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s7"
            },
            {
              "id": "a",
              "text": "Memposisikan pasien di bawah cahaya terang tanpa sinar matahari langsung, meminta ia menutup mata kiri tanpa menekan, memegang buku sekitar 75 cm di depannya tegak lurus arah pandang, dan meminta ia menyebutkan angka yang terlihat dalam sekitar 3 detik per halaman. Jawaban dicatat, lalu prosedur diulang untuk mata kiri.",
              "feedback": "Tepat. Pencahayaan, jarak, waktu, dan urutan per mata (kanan lalu kiri) sesuai checklist dan petunjuk buku. Pasien membaca semua plate dengan benar di kedua mata.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "c",
              "text": "Memperlihatkan buku pada kedua mata yang terbuka sambil bertanya, “Ini angka yang ini, kan?”",
              "feedback": "Kurang tepat. Checklist meminta pemeriksaan per mata, dan pertanyaan yang mengarahkan membuat hasil tidak sahih. Biarkan pasien menyebutkan sendiri apa yang ia lihat.",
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
          "title": "Menyampaikan hasil dan menutup pemeriksaan",
          "narration": "Visus kedua mata 6/6 dan semua plate Ishihara terbaca benar di kedua mata.",
          "patient": "“Bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“VOD dan VOS 6/6, Ishihara normal.” Lalu mempersilakan pasien keluar.",
              "feedback": "Kurang tepat. Istilah teknis tidak dipahami pasien, tidak ada edukasi atau kesempatan bertanya, dan cuci tangan setelah pemeriksaan terlewat.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“Hasilnya baik. Ketajaman penglihatan mata kanan dan kiri normal, dan kemampuan membedakan warna juga normal di kedua mata. Untuk menjaga mata, istirahatkan mata secara berkala saat lama menatap layar dan periksa lagi bila nanti ada keluhan. Ada yang ingin ditanyakan?” Lalu mencuci tangan.",
              "feedback": "Tepat. Hasil visus dan buta warna disampaikan dengan bahasa awam, ada edukasi sederhana, kesempatan bertanya, dan cuci tangan setelah pemeriksaan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "“Mata Anda normal, tapi sebaiknya tetap pakai kacamata baca supaya tidak minus.”",
              "feedback": "Kurang tepat. Saran ini tidak didukung hasil pemeriksaan. Sampaikan hasil apa adanya dan beri edukasi yang sesuai.",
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
      "id": "abnormal",
      "title": "Visus normal, beberapa plate Ishihara tidak terbaca",
      "intro": "Seorang laki-laki 19 tahun datang untuk pemeriksaan mata sebagai syarat pendaftaran kuliah. Penguji meminta Anda melakukan pemeriksaan visus dan buta warna, lalu menyampaikan hasilnya. Fokus Anda: melakukan tes dengan benar, mengenali pola hasil, dan menjelaskannya tanpa menyimpulkan lebih dari yang didukung tes.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka interaksi dan anamnesis",
          "narration": "Pasien masuk sambil membawa formulir pemeriksaan kesehatan.",
          "patient": "“Pagi, Dok. Saya perlu tes mata untuk daftar kuliah. Kadang saya memang suka ragu bedain warna baju, sih.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, mengonfirmasi identitas, lalu bertanya terbuka: “Boleh diceritakan lebih jauh soal ragu membedakan warna itu?” Dilanjutkan menanyakan sejak kapan, keluhan kabur, riwayat penyakit atau cedera mata, riwayat keluarga dengan masalah serupa, dan obat rutin, lalu membuat resume.",
              "feedback": "Tepat. Petunjuk penting dari pasien digali dengan pertanyaan terbuka. Pasien menyebut sudah begitu sejak kecil, penglihatan tidak kabur, tidak ada penyakit mata atau obat rutin, dan kakek dari pihak ibu juga sering keliru warna.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "“Wah, itu kemungkinan buta warna. Kita langsung tes saja.”",
              "feedback": "Kurang tepat. Menyimpulkan sebelum anamnesis dan pemeriksaan selesai dapat membuat pasien cemas dan melewatkan informasi penting seperti riwayat keluarga dan penyakit mata.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memperkenalkan diri lalu hanya bertanya: “Ada keluhan kabur? Tidak, ya?”",
              "feedback": "Kurang tepat. Pertanyaan tertutup melewatkan keluhan warna yang baru saja disebut pasien. Gali dengan pertanyaan terbuka dan lengkapi riwayat keluarga serta pengobatan.",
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
          "title": "Informed consent dan cuci tangan",
          "narration": "Anda sudah membuat resume anamnesis dan pasien membenarkannya.",
          "patient": "“Tesnya lama, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Sebentar saja,” lalu langsung memulai tanpa menjelaskan dan tanpa cuci tangan.",
              "feedback": "Kurang tepat. Penjelasan tindakan, permintaan izin, dan cuci tangan sebelum pemeriksaan masing-masing dinilai.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "“Tidak lama. Saya akan memeriksa ketajaman penglihatan tiap mata dengan membaca huruf di papan, lalu kemampuan membedakan warna dengan buku bergambar titik-titik. Tidak ada yang sakit. Boleh saya mulai?” Setelah pasien setuju, Anda mencuci tangan.",
              "feedback": "Tepat. Informed consent lengkap dengan bahasa awam dan cuci tangan sebelum pemeriksaan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Mencuci tangan dan menjelaskan pemeriksaan, tetapi menambahkan: “Kalau nanti hasilnya buta warna, kuliahnya pasti tidak bisa, ya.”",
              "feedback": "Kurang tepat. Pernyataan itu menakut-nakuti dan belum tentu benar. Jelaskan pemeriksaan secara netral lalu minta izin.",
              "scores": {
                "komunikasi": 0,
                "urutan": 2
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Visus mata kanan",
          "narration": "Pasien duduk menghadap Snellen chart pada jarak 6 meter. Ia tidak memakai kacamata. Saat diminta menutup mata kiri, ia menekan telapak tangannya kuat-kuat ke bola mata kiri.",
          "patient": "“Begini, Dok? Biar nggak kelihatan sama sekali.”",
          "choices": [
            {
              "id": "b",
              "text": "Membiarkannya karena mata kiri memang harus tertutup rapat.",
              "feedback": "Kurang tepat. Tekanan pada bola mata membuat mata kiri kabur sementara sehingga visusnya tampak lebih buruk saat diperiksa. Minta pasien menutup tanpa menekan.",
              "scores": {
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "“Cukup ditutup dengan telapak tangan yang dicekungkan, jangan ditekan, supaya mata kirinya tidak kabur waktu nanti diperiksa. Pandang santai ke depan, ya.” Lalu menunjuk huruf satu per satu dari baris teratas.",
              "feedback": "Tepat. Penekanan dikoreksi dengan sopan, pasien diingatkan memandang santai, dan pembacaan dimulai dari baris teratas. Mata kanan membaca baris 6 dengan benar.",
              "scores": {
                "teknik": 2,
                "komunikasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "“Jangan begitu, salah!” lalu memindahkan tangan pasien tanpa penjelasan.",
              "feedback": "Kurang tepat. Tujuannya benar, tetapi cara menyampaikannya tidak menghormati pasien. Jelaskan dengan sopan apa yang perlu dilakukan dan alasannya.",
              "scores": {
                "teknik": 2,
                "komunikasi": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Mencatat visus dan memeriksa mata kiri",
          "narration": "Mata kanan membaca semua huruf sampai baris bertanda 6. Anda mengulang prosedur untuk mata kiri dengan mata kanan ditutup tanpa ditekan; hasilnya sama.",
          "patient": "“Huruf yang kecil di bawah sudah tidak kebaca, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Menulis “penglihatan baik” saja tanpa angka dan tanpa membedakan mata kanan dan kiri.",
              "feedback": "Kurang tepat. Hasil visus harus ditulis dengan notasi per mata (VOD/VOS) agar dapat dibandingkan dan ditindaklanjuti.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Melakukan hitung jari dan persepsi cahaya pada kedua mata agar lengkap.",
              "feedback": "Kurang tepat. Hitung jari, lambaian tangan, dan persepsi cahaya hanya dipakai bila huruf terbesar tidak terbaca. Pemeriksaan disesuaikan dengan temuan.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Mencatat VOD 6/6 dan VOS 6/6, lalu melanjutkan ke tes buta warna.",
              "feedback": "Tepat. Visus dicatat per mata dengan notasi yang benar. Karena visus 6/6, tidak diperlukan pinhole atau hitung jari. Visus yang baik juga penting untuk menafsirkan tes Ishihara.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            }
          ]
        },
        {
          "id": "s5",
          "title": "Menyiapkan tes Ishihara",
          "narration": "Ruangan terang dengan lampu putih, tanpa sinar matahari langsung. Anda membuka buku Ishihara.",
          "patient": "“Saya lihat pakai dua mata, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Satu-satu dulu, ya. Tutup mata kiri tanpa menekan, kita mulai mata kanan. Sebutkan angka yang Mas lihat di tiap halaman.” Buku dipegang sekitar 75 cm di depan pasien, tegak lurus arah pandang, sekitar 3 detik per halaman.",
              "feedback": "Tepat. Sesuai checklist (per mata, mulai kanan) dan kondisi tes yang benar. Pasien membaca plate pertama (plate contoh) dengan benar, jadi ia memahami instruksi dan hasil tes dapat dinilai.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "“Pakai dua mata saja biar cepat,” lalu membalik halaman tanpa batas waktu.",
              "feedback": "Kurang tepat. Checklist menilai tes per mata, dan waktu sekitar 3 detik per plate merupakan bagian dari teknik yang benar.",
              "scores": {
                "teknik": 1,
                "urutan": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Meredupkan lampu agar warna titik lebih menonjol, lalu memegang buku sekitar 25 cm dari wajah pasien.",
              "feedback": "Kurang tepat. Ruang redup dan jarak terlalu dekat mengubah hasil. Tes Ishihara memerlukan cahaya terang dan jarak sekitar 75 cm.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Ketika beberapa plate tidak terbaca",
          "narration": "Dengan mata kanan, pasien membaca sebagian plate dengan benar. Pada beberapa plate lain ia menyebut angka yang berbeda, dan pada beberapa plate ia mengatakan tidak melihat angka apa pun.",
          "patient": "“Yang ini… nggak ada angkanya, Dok. Cuma titik-titik.”",
          "choices": [
            {
              "id": "b",
              "text": "“Coba lihat lagi, Mas. Ada angkanya, kok, di sini,” sambil menunjuk bentuk angkanya dan mengulang halaman itu sampai terjawab.",
              "feedback": "Kurang tepat. Memberi petunjuk dan mengulang sampai benar membuat hasil tidak sahih. Catat jawaban pertama pasien dan lanjutkan ke plate berikutnya.",
              "scores": {
                "teknik": 0,
                "komunikasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Menghentikan tes saat itu juga dan berkata, “Sudah jelas, Mas buta warna.”",
              "feedback": "Kurang tepat. Tes harus dilengkapi pada kedua mata sesuai checklist sebelum hasil dinilai, dan kesimpulan disampaikan dengan hati-hati setelahnya.",
              "scores": {
                "teknik": 0,
                "komunikasi": 0
              },
              "next": "s7"
            },
            {
              "id": "a",
              "text": "Tetap bersikap netral tanpa memberi petunjuk atau membenarkan jawaban, melanjutkan seluruh plate dengan waktu yang sama, dan mencatat jawaban tiap plate (benar, salah, atau tidak terlihat).",
              "feedback": "Tepat. Tes skrining hanya bermakna bila dilakukan lengkap dan tanpa petunjuk. Catatan per plate diperlukan untuk menilai hasil sesuai kriteria buku.",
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
          "title": "Mata kiri dan menafsirkan hasil",
          "narration": "Anda mengulang tes pada mata kiri dengan mata kanan ditutup tanpa ditekan. Polanya serupa: plate contoh terbaca benar, sebagian plate lain salah dibaca atau tidak terlihat. Jumlah plate yang benar di kedua mata berada di bawah kriteria normal pada petunjuk buku.",
          "patient": "“Itu artinya gimana, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Menyimpulkan buta warna total karena ada plate yang sama sekali tidak terlihat.",
              "feedback": "Kurang tepat. Pasien masih membaca plate contoh dan sebagian plate lain, sehingga tidak sesuai dengan buta warna total. Ishihara juga tidak dirancang untuk menyimpulkan hal itu.",
              "scores": {
                "interpretasi": 0,
                "teknik": 1
              },
              "next": "s8"
            },
            {
              "id": "a",
              "text": "Menyimpulkan: visus 6/6 kedua mata; pada Ishihara beberapa plate salah dibaca atau tidak terlihat di kedua mata dengan pola serupa, sedangkan plate contoh terbaca. Hasil ini sesuai dengan gangguan penglihatan warna merah-hijau; jenis dan derajatnya perlu dipastikan dengan pemeriksaan lanjutan.",
              "feedback": "Tepat. Visus yang baik dan plate contoh yang terbaca menunjukkan hasil dapat diandalkan. Pola simetris di kedua mata dengan riwayat sejak kecil dan riwayat keluarga cocok dengan gangguan bawaan, tetapi pemeriksaan skrining tidak menentukan jenis atau derajatnya.",
              "scores": {
                "interpretasi": 2,
                "teknik": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "c",
              "text": "Menganggap hasilnya karena mata lelah setelah tes visus, sehingga dicatat normal.",
              "feedback": "Kurang tepat. Kelelahan tidak menjelaskan pola yang konsisten di kedua mata dengan plate contoh tetap terbaca. Hasil abnormal harus dicatat apa adanya.",
              "scores": {
                "interpretasi": 0,
                "teknik": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pemeriksaan selesai. Pasien tampak khawatir.",
          "patient": "“Saya buta warna, Dok? Mata saya sakit, ya?”",
          "choices": [
            {
              "id": "a",
              "text": "“Ketajaman penglihatan kedua mata Mas baik, normal. Pada tes warna, ada beberapa gambar angka yang tidak terbaca atau terbaca berbeda, di kedua mata. Hasil ini sesuai dengan kesulitan membedakan sebagian warna, terutama merah dan hijau. Kondisi seperti ini umumnya bawaan sejak lahir dan bisa diturunkan dalam keluarga, bukan karena mata sakit, dan tidak membuat penglihatan makin kabur. Jenis dan derajatnya perlu dipastikan dengan pemeriksaan lanjutan ke dokter spesialis mata. Sehari-hari, lampu lalu lintas bisa dikenali dari posisi nyalanya, dan bila ada hal penting yang memakai kode warna, tidak apa-apa minta bantuan. Ada jurusan atau pekerjaan yang mensyaratkan penglihatan warna normal, jadi baik ditanyakan persyaratannya. Ada yang ingin ditanyakan?” Lalu mencuci tangan.",
              "feedback": "Tepat. Hasil visus dan buta warna dijelaskan jujur dengan bahasa awam, menjawab kekhawatiran pasien, tidak menyimpulkan lebih dari tes, memberi implikasi praktis, merujuk untuk pemeriksaan lanjutan, membuka kesempatan bertanya, dan diakhiri cuci tangan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Iya, Mas buta warna. Tidak bisa disembuhkan, jadi banyak jurusan dan pekerjaan yang tertutup.”",
              "feedback": "Kurang tepat. Kesimpulan dan implikasinya dilebih-lebihkan dan membuat pasien cemas. Jenis dan derajat belum dipastikan, dan persyaratan tiap jurusan berbeda. Sampaikan hasil dengan hati-hati dan sarankan pemeriksaan lanjutan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tidak apa-apa, Mas, mungkin hanya kurang konsentrasi. Tidak perlu dipikirkan.”",
              "feedback": "Kurang tepat. Menutupi hasil abnormal tidak jujur dan dapat merugikan pasien, mis. saat persyaratan pendaftaran. Sampaikan hasil apa adanya dengan tenang dan sarankan evaluasi lanjutan.",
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
      "id": "osce-fase-1-visus-buta-warna",
      "title": "OSCE FASE 1 Station 4 - IPM 4 - Pemeriksaan Mata (Visus dan Buta Warna)",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi permasalahan (kebutuhan pasien, riwayat penyakit sekarang, dahulu, keluarga, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "INFORMED CONSENT: Menjelaskan maksud dan tujuan pemeriksaan yang akan dilakukan, tindakan/pemeriksaan yang akan dilakukan, dan meminta ijin untuk melakukannya",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i4",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Minta pasien agar duduk menghadap Snellen chart dengan jarak 6 meter. Jika pasien memakai kacamata, minta agar ia melepaskannya.",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i6",
          "name": "Minta pasien agar menutup sebelah mata satu persatu yang tidak diperiksa tanpa menekannya, pemeriksaan dimulai pada mata kanan",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i7",
          "name": "Minta pasien agar memandang ke depan dengan santai, tanpa memicingkan mata.",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i8",
          "name": "Minta pasien untuk mengidentifikasi tulisan yang tercetak pada Snellen chart, dimulai dari deretan paling atas kemudian menurun, satu persatu tanpa kaca mata dan dengan kaca mata (bila ada)",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i9",
          "name": "Gunakan Snellen chart, menghitung jari, lambaian tangan, atau daya tangkap terhadap cahaya dengan cara yang benar sesuai temuan",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i10",
          "name": "Lakukan prosedur yang sama pada mata kiri",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i11",
          "name": "Minta pasien untuk menutup sebelah mata yang tidak diperiksa tanpa menekannya, dimulai pada mata kanan",
          "competency": "PEMERIKSAAN BUTA WARNA"
        },
        {
          "id": "i12",
          "name": "Minta pasien untuk melihat buku Ishihara",
          "competency": "PEMERIKSAAN BUTA WARNA"
        },
        {
          "id": "i13",
          "name": "Minta pasien untuk mendeskripsikan angka / pola yang dilihat di buku Ishihara",
          "competency": "PEMERIKSAAN BUTA WARNA"
        },
        {
          "id": "i14",
          "name": "Lakukan prosedur yang sama pada mata kiri",
          "competency": "PEMERIKSAAN BUTA WARNA"
        },
        {
          "id": "i15",
          "name": "Menyampaikan edukasi sederhana (hasil pemeriksaan visus dan buta warna) kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i16",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan:",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan hati-hati & teliti sehingga tidak membahayakan pasien & diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 4 (Visus dan Buta Warna) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Visus dan Buta Warna (2024)",
      "url": "https://drive.google.com/file/d/1DkcChTt_BwMSRpKr-5zTX1WtAduDc4gl/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 4 – IPM 4 – Pemeriksaan Mata (Visus dan Buta Warna) (2022)",
      "url": "https://drive.google.com/file/d/1azKxHLD0KXeFnEyH3e_uVvtkGOxZeUu2/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 4 – IPM 4 – Pemeriksaan Mata (Visus dan Buta Warna) (2021)",
      "url": "https://drive.google.com/file/d/16tsnudF0IWiaWW8PLE6vOWp30sh6fw1t/view"
    },
    {
      "title": "Panduan FGD Penyamaan Persepsi Stase IPM – bagian Mata (prosedur visus dan tes Ishihara)",
      "url": "https://docs.google.com/document/d/1Cx-RCpUI4VYvpFxDuBfxJlwaFE0t4kWOy1JWD94WXGM/edit"
    }
  ]
};

export default content;

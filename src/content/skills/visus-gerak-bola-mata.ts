// Konten skill visus-gerak-bola-mata. Pretest, materi, dan simulasi dari content-src/konten/visus-gerak-bola-mata.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Menurut checklist OSCE 2024, pada jarak berapa pasien duduk menghadap Snellen chart saat pemeriksaan visus?",
      "options": [
        "1 meter",
        "6 meter",
        "3 meter",
        "Sejauh pasien masih bisa membaca huruf terbesar"
      ],
      "answer": 1,
      "explanation": "Checklist 2024 meminta pasien duduk 6 meter dari Snellen chart. Pada jarak ini sinar dari huruf dianggap sejajar sehingga mata tidak perlu berakomodasi, dan angka pembilang notasi visus menjadi 6."
    },
    {
      "id": "q2",
      "question": "Bagaimana cara menutup mata yang tidak diperiksa saat menilai visus?",
      "options": [
        "Pasien memejamkan mata yang tidak diperiksa sekuat mungkin",
        "Pasien menekan kelopak mata dengan jari agar tertutup rapat",
        "Kedua mata dibiarkan terbuka agar pasien nyaman",
        "Ditutup dengan telapak tangan atau penutup mata (okluder) tanpa menekan bola mata"
      ],
      "answer": 3,
      "explanation": "Checklist meminta menutup sebelah mata tanpa menekannya. Tekanan pada bola mata membuat penglihatan mata itu kabur sementara sehingga hasilnya keliru saat giliran mata tersebut diperiksa."
    },
    {
      "id": "q3",
      "question": "Dari jarak 6 meter, mata kanan pasien hanya dapat membaca sampai baris yang bertanda 18 (baris yang dapat dibaca mata normal dari jarak 18 meter). Visus mata kanan ditulis …",
      "options": [
        "6/18",
        "18/6",
        "1/18",
        "6/6"
      ],
      "answer": 0,
      "explanation": "Notasi visus = jarak pemeriksaan / jarak yang seharusnya masih bisa dibaca mata normal untuk baris tersebut. Pasien di 6 meter membaca baris 18 meter, jadi visusnya 6/18 (lebih buruk dari normal 6/6)."
    },
    {
      "id": "q4",
      "question": "Pasien tidak dapat membaca huruf terbesar di Snellen chart. Ia baru dapat menghitung jari pemeriksa dengan benar pada jarak 2 meter. Visusnya adalah …",
      "options": [
        "2/6",
        "1/300",
        "2/60",
        "6/60"
      ],
      "answer": 2,
      "explanation": "Jari tangan dapat dihitung mata normal dari jarak 60 meter, sehingga hitung jari di jarak 2 meter ditulis 2/60. 6/60 berarti huruf terbesar masih terbaca dari 6 meter, dan 1/300 adalah lambaian tangan."
    },
    {
      "id": "q5",
      "question": "Pasien tidak dapat menghitung jari, tetapi dapat melihat arah lambaian tangan pemeriksa pada jarak 1 meter. Visusnya ditulis …",
      "options": [
        "1/60",
        "1/300",
        "1/∞ (tak hingga)",
        "0"
      ],
      "answer": 1,
      "explanation": "Lambaian tangan dapat dilihat mata normal dari jarak 300 meter, sehingga visusnya 1/300. 1/60 adalah hitung jari di 1 meter, 1/∞ hanya persepsi cahaya, dan 0 berarti tidak ada persepsi cahaya."
    },
    {
      "id": "q6",
      "question": "Mengapa pasien diminta memandang santai dan tidak memicingkan mata saat membaca Snellen chart?",
      "options": [
        "Agar pasien tidak cepat lelah sehingga pemeriksaan bisa diulang",
        "Agar pupil melebar sehingga lebih banyak cahaya masuk",
        "Karena memicingkan mata membuat pasien tidak bisa menengok",
        "Karena memicingkan mata mempersempit celah masuk cahaya (seperti lubang kecil) sehingga hasil visus tampak lebih baik dari sebenarnya"
      ],
      "answer": 3,
      "explanation": "Celah kelopak yang menyempit bekerja seperti lubang kecil (pinhole) yang mengurangi kabur akibat kelainan refraksi. Akibatnya visus terukur lebih baik daripada visus sebenarnya."
    },
    {
      "id": "q7",
      "question": "Saat pasien melirik ke samping kanan, mata kanan bergerak ke luar (abduksi). Otot dan saraf yang terutama berperan adalah …",
      "options": [
        "Muskulus rektus lateral, dipersarafi nervus abdusens (N. VI)",
        "Muskulus rektus medial, dipersarafi nervus okulomotorius (N. III)",
        "Muskulus oblikus superior, dipersarafi nervus troklearis (N. IV)",
        "Muskulus rektus superior, dipersarafi nervus troklearis (N. IV)"
      ],
      "answer": 0,
      "explanation": "Gerak ke luar (abduksi) adalah kerja rektus lateral yang dipersarafi N. VI. Rektus medial (N. III) menggerakkan mata ke dalam, oblikus superior (N. IV) menggerakkan mata ke bawah saat mata menghadap ke dalam, dan rektus superior dipersarafi N. III, bukan N. IV."
    },
    {
      "id": "q8",
      "question": "Checklist meminta pemeriksa membuka kedua kelopak mata pasien dengan tangan yang tidak memegang objek ketika pasien melirik ke titik bawah huruf H. Apa alasannya?",
      "options": [
        "Agar pasien tidak berkedip sehingga air mata tidak keluar",
        "Untuk memeriksa refleks kornea sekaligus",
        "Saat melirik ke bawah, kelopak mata atas ikut turun menutupi bola mata sehingga posisi dan gerak bola mata sulit dinilai",
        "Agar kepala pasien tidak ikut menunduk"
      ],
      "answer": 2,
      "explanation": "Kelopak atas ikut turun saat mata melirik ke bawah. Mengangkat kelopak dengan lembut membuat posisi kedua bola mata tetap terlihat sehingga keterbatasan gerak ke bawah tidak terlewat."
    },
    {
      "id": "q9",
      "question": "Saat pasien melirik ke kanan bawah, mata kiri bergerak ke arah dalam-bawah. Otot yang terutama dinilai pada mata kiri di posisi ini adalah …",
      "options": [
        "Rektus inferior kiri (N. III)",
        "Oblikus superior kiri (N. IV)",
        "Oblikus inferior kiri (N. III)",
        "Rektus lateral kiri (N. VI)"
      ],
      "answer": 1,
      "explanation": "Oblikus superior paling kuat menurunkan bola mata saat mata menghadap ke dalam (adduksi), sehingga dinilai saat mata melirik ke bawah-dalam. Pada lirikan kanan bawah, mata kiri berada di posisi dalam-bawah tersebut."
    },
    {
      "id": "q10",
      "question": "Pada pemeriksaan konvergensi, objek digerakkan dari 50 cm di depan pasien ke arah hidungnya. Respons normal yang diharapkan adalah …",
      "options": [
        "Kedua mata bergerak ke dalam secara simetris mengikuti objek dan objek tetap tampak tunggal hingga cukup dekat ke hidung",
        "Satu mata bergerak ke dalam, sedangkan mata lainnya tetap lurus ke depan",
        "Kedua mata bergerak ke luar dan pasien melihat objek menjadi dua sejak awal",
        "Kepala pasien ikut maju mendekati objek"
      ],
      "answer": 0,
      "explanation": "Konvergensi normal: kedua mata bergerak ke dalam bersamaan (biasanya disertai pupil mengecil) dan pasien tetap melihat satu objek. Pasien diminta melapor bila objek tampak kabur, membayang, atau ganda."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan",
        "title": "Tujuan, persiapan, dan membuka interaksi",
        "body": "Stase ini menilai dua hal: tajam penglihatan (visus) masing-masing mata dan gerakan kedua bola mata. Visus menilai seberapa jelas mata melihat benda jauh; gerak bola mata menilai kerja otot-otot penggerak mata beserta sarafnya (N. III, IV, dan VI).\n\nSeperti stase lain, pemeriksaan dibuka dengan salam, memastikan identitas, pertanyaan terbuka tentang keluhan, lalu eksplorasi riwayat penyakit sekarang, dahulu, keluarga, dan pengobatan, kemudian diringkas (resume). Untuk keluhan mata, gali antara lain: mata mana yang terganggu, kabur jauh atau dekat, sejak kapan, mendadak atau perlahan, ada mata merah/nyeri, dan apakah ada penglihatan ganda. Tanyakan juga apakah pasien biasa memakai kacamata.\n\nSetelah itu jelaskan tujuan dan cara pemeriksaan, minta izin (informed consent), dan cuci tangan sebelum dan setelah pemeriksaan.",
        "keyPoints": [
          "Tanyakan pemakaian kacamata sejak awal: checklist meminta visus diperiksa tanpa kacamata, lalu dengan kacamata bila ada.",
          "Bila ada keluhan penglihatan ganda, tanyakan apakah bayangan ganda hilang saat satu mata ditutup dan apakah bayangan berdampingan (kiri–kanan) atau atas–bawah.",
          "Ruangan cukup terang dan Snellen chart diterangi baik."
        ],
        "steps": [
          "Memberi salam, memperkenalkan diri, dan menanyakan identitas pasien",
          "Menggali keluhan dengan pertanyaan terbuka",
          "Mengeksplorasi riwayat penyakit sekarang, dahulu, keluarga, dan pengobatan (termasuk pemakaian kacamata)",
          "Membuat resume singkat keluhan pasien",
          "Menjelaskan maksud, tujuan, dan cara pemeriksaan visus dan gerak bola mata, lalu meminta izin",
          "Mencuci tangan sebelum pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "visus-snellen",
        "title": "Pemeriksaan visus dengan Snellen chart",
        "body": "Pasien duduk menghadap Snellen chart pada jarak 6 meter (checklist 2021–2022 menyebut 5 atau 6 meter; checklist 2024 menyebut 6 meter). Bila pasien memakai kacamata, minta ia melepasnya dulu.\n\nMata diperiksa satu per satu, dimulai dari mata kanan. Mata yang tidak diperiksa ditutup dengan telapak tangan atau penutup mata tanpa menekan bola mata. Minta pasien memandang ke depan dengan santai tanpa memicingkan mata, lalu membaca huruf satu per satu mulai dari baris paling atas ke bawah.\n\nVisus dicatat dari baris terkecil yang masih dapat dibaca. Bila pasien punya kacamata, ulangi pembacaan dengan kacamata terpasang dan catat terpisah (tanpa dan dengan kacamata). Setelah mata kanan selesai, lakukan prosedur yang sama pada mata kiri.",
        "keyPoints": [
          "Notasi: jarak pemeriksaan / jarak baris tersebut seharusnya terbaca oleh mata normal. Visus normal 6/6.",
          "Contoh: dari 6 meter hanya terbaca sampai baris 18 → visus 6/18; hanya huruf terbesar (baris 60) → 6/60.",
          "Catat per mata: visus mata kanan (VOD) dan visus mata kiri (VOS).",
          "Checklist 2024 menulis “lakukan prosedur yang sama pada mata kiri (atau mata yang sakit)”; urutan standar di checklist tetap dimulai dari mata kanan."
        ],
        "steps": [
          "Meminta pasien duduk menghadap Snellen chart pada jarak 6 meter",
          "Meminta pasien melepas kacamata bila memakai",
          "Meminta pasien menutup mata kiri dengan telapak tangan/penutup mata tanpa menekan (mulai dari mata kanan)",
          "Meminta pasien memandang ke depan dengan santai tanpa memicingkan mata",
          "Meminta pasien membaca huruf satu per satu dari baris paling atas ke bawah",
          "Mencatat baris terkecil yang terbaca sebagai visus mata kanan",
          "Mengulang pembacaan dengan kacamata bila pasien memilikinya",
          "Melakukan prosedur yang sama pada mata kiri"
        ],
        "redFlag": false
      },
      {
        "id": "visus-rendah",
        "title": "Bila huruf terbesar tidak terbaca: hitung jari, lambaian tangan, cahaya",
        "body": "Checklist meminta pemeriksa memilih cara yang benar sesuai temuan: Snellen chart, menghitung jari, lambaian tangan, atau daya tangkap terhadap cahaya. Bila huruf terbesar (baris 60) tidak terbaca dari 6 meter, turun ke cara berikutnya secara berurutan.\n\nHitung jari: pemeriksa menunjukkan sejumlah jari dengan latar belakang yang kontras, mulai dari jarak yang lebih jauh lalu mendekat, sampai pasien dapat menyebut jumlah jari dengan benar. Mata normal dapat menghitung jari dari 60 meter, sehingga hitung jari pada jarak 3 meter ditulis 3/60, pada 1 meter ditulis 1/60.\n\nLambaian tangan: bila jari tidak terhitung pada 1 meter, pemeriksa melambaikan tangan di depan mata pasien dan menanyakan arah gerakannya. Bila dapat dikenali, visus 1/300. Persepsi cahaya: bila lambaian pun tidak terlihat, senter dinyalakan dan dimatikan di depan mata yang diperiksa. Bila pasien dapat membedakan terang dan gelap, visus 1/∞ (tak hingga); bila tidak sama sekali, visus 0.\n\nTambahan di luar checklist: bila visus kurang dari 6/6, banyak pemeriksa memakai lempeng berlubang kecil (pinhole). Visus yang membaik dengan pinhole mengarah ke kelainan refraksi; yang tidak membaik perlu pemeriksaan lanjutan.",
        "keyPoints": [
          "Urutan turun: Snellen → hitung jari (x/60) → lambaian tangan (1/300) → persepsi cahaya (1/∞) → tidak ada persepsi cahaya (0).",
          "Hitung jari dilakukan dari jarak yang lebih jauh lalu mendekat; catat jarak terjauh yang masih benar.",
          "Mata yang tidak diperiksa tetap tertutup selama hitung jari, lambaian tangan, dan uji cahaya.",
          "Pinhole tidak tercantum di checklist stase ini; pakai sebagai pengetahuan tambahan."
        ],
        "steps": [
          "Memastikan pasien tidak dapat membaca huruf terbesar sebelum beralih dari Snellen chart",
          "Memeriksa hitung jari dari jarak lebih jauh lalu mendekat dan mencatat sebagai x/60",
          "Bila hitung jari pada 1 meter gagal, memeriksa lambaian tangan (1/300)",
          "Bila lambaian tangan tidak terlihat, memeriksa persepsi cahaya dengan senter (1/∞ atau 0)"
        ],
        "redFlag": false
      },
      {
        "id": "gerak-h",
        "title": "Gerak bola mata: pola huruf H",
        "body": "Dengan kedua mata terbuka, minta pasien mengikuti objek atau jari pemeriksa hanya dengan matanya, tanpa menggerakkan kepala. Bila pasien cenderung menengok, ingatkan dengan sopan atau tahan dagunya dengan lembut.\n\nMulai dari depan pasien pada jarak sekitar 1 meter (sesuai checklist), gerakkan objek membentuk huruf H: ke samping kanan, kanan atas, kanan bawah, kembali lewat tengah ke samping kiri, kiri atas, dan kiri bawah. Berhenti sekitar 2 detik di setiap ujung (ekstrem) huruf H. Pada jeda ini amati apakah kedua mata bergerak penuh dan sejajar, apakah ada gerakan bergetar (nistagmus), dan tanyakan apakah objek tampak ganda.\n\nSaat pasien melirik ke titik bawah huruf H, kelopak atas ikut turun. Buka kedua kelopak mata pasien dengan lembut memakai tangan yang tidak memegang objek agar posisi bola mata tetap terlihat.",
        "keyPoints": [
          "Kedua mata terbuka, kepala diam, hanya mata yang bergerak.",
          "Enam titik ekstrem huruf H = enam arah lirikan utama (kanan, kanan atas, kanan bawah, kiri, kiri atas, kiri bawah).",
          "Jeda ±2 detik di setiap titik untuk menilai gerak penuh, nistagmus, dan penglihatan ganda.",
          "Beberapa denyut nistagmus halus di lirikan paling ekstrem yang segera hilang bisa normal; nistagmus yang menetap dicatat sebagai temuan."
        ],
        "steps": [
          "Meminta pasien membuka kedua mata dan mengikuti objek/jari tanpa menggerakkan kepala",
          "Memegang objek di depan pasien pada jarak sekitar 1 meter",
          "Menggerakkan objek membentuk huruf H ke enam titik ekstrem",
          "Berhenti sekitar 2 detik di setiap titik ekstrem",
          "Menanyakan apakah objek tampak ganda dan mengamati nistagmus di setiap titik",
          "Membuka kedua kelopak mata pasien dengan tangan yang bebas saat pasien melirik ke titik bawah"
        ],
        "redFlag": false
      },
      {
        "id": "otot-saraf",
        "title": "Otot dan saraf di setiap arah lirikan",
        "body": "Setiap mata digerakkan enam otot ekstraokular. Pola H dipakai karena di setiap titik ekstremnya satu otot pada masing-masing mata bekerja paling dominan, sehingga kelemahan otot itu paling mudah terlihat.\n\nRingkasnya: rektus lateral dipersarafi N. VI (abdusens), oblikus superior dipersarafi N. IV (troklearis), dan empat otot lainnya (rektus medial, rektus superior, rektus inferior, oblikus inferior) dipersarafi N. III (okulomotorius).\n\nContoh membaca pola: saat melirik ke kanan, mata kanan memakai rektus lateral kanan (N. VI) dan mata kiri memakai rektus medial kiri (N. III). Saat melirik ke kanan bawah, mata kanan memakai rektus inferior kanan (N. III) dan mata kiri yang sedang menghadap ke dalam memakai oblikus superior kiri (N. IV). Sisi kiri adalah cerminannya.",
        "keyPoints": [
          "Ke luar (abduksi): rektus lateral – N. VI.",
          "Ke dalam (adduksi): rektus medial – N. III.",
          "Ke atas-luar: rektus superior – N. III; ke bawah-luar: rektus inferior – N. III.",
          "Ke atas-dalam: oblikus inferior – N. III; ke bawah-dalam: oblikus superior – N. IV.",
          "Pada lirikan ke satu sisi, satu mata abduksi dan mata lainnya adduksi; nilai keduanya."
        ],
        "redFlag": false
      },
      {
        "id": "konvergensi",
        "title": "Pemeriksaan konvergensi",
        "body": "Setelah pola H, lanjutkan dengan konvergensi. Minta pasien menatap objek atau jari pemeriksa yang dipegang sekitar 50 cm di depannya, lalu gerakkan objek perlahan lurus ke arah depan hidung pasien.\n\nAmati kedua mata: normalnya keduanya bergerak ke dalam secara bersamaan dan simetris, biasanya disertai pupil yang mengecil. Minta pasien melaporkan bila objek mulai tampak kabur, membayang, atau ganda. Catat bila satu mata berhenti mengikuti atau keluar lebih dulu, atau bila pasien sudah melihat ganda saat objek masih jauh dari hidung.",
        "keyPoints": [
          "Mulai 50 cm di depan pasien, gerakkan ke arah depan hidung.",
          "Normal: kedua mata bergerak ke dalam bersamaan dan objek tetap tampak tunggal sampai cukup dekat.",
          "Minta pasien melapor bila objek kabur, membayang, atau ganda."
        ],
        "steps": [
          "Meminta pasien menatap objek/jari pemeriksa untuk pemeriksaan konvergensi",
          "Menggerakkan objek dari 50 cm di depan pasien ke arah depan hidung",
          "Meminta pasien melaporkan bila objek tampak kabur/membayang/ganda",
          "Mengamati apakah kedua mata bergerak ke dalam secara simetris"
        ],
        "redFlag": false
      },
      {
        "id": "temuan",
        "title": "Temuan normal dan contoh abnormal dasar",
        "body": "Temuan normal: visus 6/6 pada masing-masing mata, kedua bola mata bergerak penuh dan sejajar ke enam arah huruf H tanpa penglihatan ganda dan tanpa nistagmus yang menetap, serta konvergensi baik.\n\nContoh abnormal dasar yang perlu dikenali, cukup dideskripsikan dan dirujuk tanpa menetapkan penyebab: visus di bawah 6/6 pada satu atau kedua mata; satu mata tidak dapat bergerak penuh ke satu arah; penglihatan ganda yang muncul atau memburuk pada arah lirikan tertentu; nistagmus yang menetap; atau satu mata tertinggal saat konvergensi.",
        "keyPoints": [
          "Visus di bawah 6/6: catat per mata; bila tidak membaik dengan kacamata atau pinhole, perlu pemeriksaan lanjutan.",
          "Satu mata tidak dapat bergerak ke luar, disertai bayangan ganda berdampingan (horizontal) yang memburuk saat melirik ke sisi itu: sesuai dengan gangguan rektus lateral/N. VI sisi tersebut.",
          "Bayangan ganda atas–bawah yang memburuk saat melirik ke bawah-dalam (mis. saat membaca atau turun tangga) dapat berkaitan dengan oblikus superior/N. IV; mata yang turun ke bawah-luar disertai kelopak jatuh dapat berkaitan dengan N. III. Keduanya perlu dirujuk.",
          "Penglihatan ganda yang hilang saat satu mata ditutup berasal dari ketidaksejajaran kedua mata (binokular)."
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyampaikan hasil dan edukasi sederhana",
        "body": "Sampaikan hasil visus dan gerak bola mata dengan bahasa awam. Contoh normal: “Ketajaman penglihatan kedua mata Bapak normal, 6/6, artinya Bapak bisa membaca huruf sekecil yang dapat dibaca mata normal dari jarak 6 meter. Gerakan kedua bola mata juga baik ke semua arah.”\n\nBila ada temuan abnormal, jelaskan apa yang ditemukan tanpa menyebut penyebab yang belum pasti, jelaskan bahwa perlu pemeriksaan lanjutan, dan rujuk ke dokter spesialis yang sesuai. Akhiri dengan memberi kesempatan bertanya dan mencuci tangan.",
        "keyPoints": [
          "Sebutkan hasil per mata dan arti angka visus dengan bahasa sederhana.",
          "Temuan abnormal: deskripsikan, katakan “perlu pemeriksaan lanjutan”, rujuk; jangan menebak diagnosis penyebab.",
          "Profesionalisme: hati-hati, perhatikan kenyamanan pasien, hormati pasien, dan ketahui batas kewenangan."
        ],
        "steps": [
          "Menyampaikan hasil visus mata kanan dan kiri dengan bahasa awam",
          "Menyampaikan hasil gerak bola mata dan konvergensi",
          "Menjelaskan rencana rujukan/pemeriksaan lanjutan bila ada temuan abnormal",
          "Memberi kesempatan pasien bertanya",
          "Mencuci tangan setelah pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Sebagian besar nilai di stase ini hilang karena detail teknik kecil yang sebenarnya tertulis jelas di checklist. Perhatikan daftar berikut saat berlatih.",
        "keyPoints": [
          "Lupa meminta pasien melepas kacamata, atau lupa mengulang pembacaan dengan kacamata bila ada.",
          "Membiarkan pasien menekan mata yang ditutup, atau mengintip dari sela jari.",
          "Memulai dari mata kiri, atau memeriksa kedua mata sekaligus.",
          "Membiarkan pasien memicingkan mata sehingga visus tampak lebih baik.",
          "Langsung beralih ke hitung jari tanpa memastikan huruf terbesar memang tidak terbaca, atau salah menulis notasi (mis. 18/6).",
          "Pasien ikut menengok saat pemeriksaan gerak bola mata.",
          "Menggerakkan objek terlalu cepat tanpa jeda ±2 detik di setiap titik huruf H.",
          "Lupa mengangkat kelopak mata saat pasien melirik ke bawah.",
          "Lupa pemeriksaan konvergensi atau lupa meminta pasien melapor bila objek tampak ganda.",
          "Menyebut diagnosis penyebab (mis. tumor, stroke) saat menemukan gangguan gerak mata, alih-alih mendeskripsikan dan merujuk."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Snellen chart (dipasang pada jarak 6 meter, diterangi baik)",
      "Penutup mata (okluder), atau telapak tangan pasien",
      "Senter/penlight untuk uji persepsi cahaya",
      "Objek fiksasi (ujung pena atau jari pemeriksa)",
      "Pinhole (bila tersedia, tambahan di luar checklist)",
      "Kursi pasien",
      "Sabun/handrub untuk cuci tangan"
    ]
  },
  "simulasi": [
    {
      "id": "sim-normal",
      "title": "Pemeriksaan mata untuk surat keterangan sehat",
      "intro": "Seorang mahasiswa berusia 20 tahun datang untuk pemeriksaan kesehatan sebagai syarat pendaftaran kegiatan kampus. Ia tidak memiliki keluhan mata. Lakukan pemeriksaan visus dan gerak bola mata sesuai checklist.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka interaksi dan menggali kebutuhan",
          "narration": "Pasien duduk di depan Anda dan tampak santai.",
          "patient": "“Selamat pagi, Dok. Saya perlu surat keterangan sehat, katanya harus ada pemeriksaan mata.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, memastikan nama dan usia, lalu bertanya: “Apakah ada keluhan pada mata atau penglihatan Anda selama ini?”",
              "feedback": "Tepat. Salam, identitas, dan pertanyaan terbuka membuka ruang bagi pasien menyampaikan keluhan yang mungkin tidak terpikir olehnya.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung meminta pasien berdiri dan pindah ke depan Snellen chart.",
              "feedback": "Kurang tepat. Identitas dan keluhan belum digali, padahal itu item checklist pertama dan kedua.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Bertanya: “Matanya tidak ada masalah, kan?”",
              "feedback": "Kurang tepat. Pertanyaan tertutup yang mengarahkan membuat pasien cenderung menjawab “tidak”. Gunakan pertanyaan terbuka setelah salam dan memastikan identitas.",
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
          "title": "Eksplorasi riwayat",
          "narration": "Pasien mengatakan tidak ada keluhan mata.",
          "patient": "“Tidak ada, Dok. Melihat jauh dan dekat jelas, tidak pernah dobel.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan riwayat sakit mata atau cedera mata sebelumnya, pemakaian kacamata, riwayat keluarga, dan obat yang rutin diminum, lalu merangkum: “Jadi Anda datang untuk surat sehat, tanpa keluhan mata dan tidak berkacamata, betul?”",
              "feedback": "Tepat. Eksplorasi riwayat dahulu, keluarga, pengobatan, dan pemakaian kacamata, lalu diakhiri resume, sesuai item 1–2.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung menulis “tidak ada keluhan” dan menutup anamnesis.",
              "feedback": "Kurang lengkap. Riwayat dahulu, keluarga, pengobatan, dan kacamata belum ditanyakan, dan belum ada resume.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan riwayat penyakit jantung, paru, dan perut secara rinci satu per satu.",
              "feedback": "Kurang terarah. Anamnesis sebaiknya fokus pada mata dan penglihatan, termasuk pemakaian kacamata, sesuai tujuan pemeriksaan.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Informed consent dan cuci tangan",
          "narration": "Anda siap memulai pemeriksaan fisik.",
          "patient": "“Pemeriksaannya seperti apa, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan: “Saya akan memeriksa ketajaman penglihatan dengan membaca huruf di papan itu, satu mata bergantian, lalu memeriksa gerakan bola mata dengan mengikuti jari saya. Tidak sakit. Boleh saya lakukan?” Setelah pasien setuju, mencuci tangan.",
              "feedback": "Tepat. Maksud, tujuan, dan cara pemeriksaan dijelaskan, izin diminta, dan tangan dicuci sebelum pemeriksaan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menjawab “Nanti juga tahu” lalu mulai memeriksa.",
              "feedback": "Kurang tepat. Pasien berhak tahu apa yang akan dilakukan dan memberi izin. Cuci tangan juga terlewat.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menjelaskan pemeriksaan dan meminta izin, tetapi tidak mencuci tangan karena pemeriksaan visus tidak menyentuh pasien.",
              "feedback": "Kurang lengkap. Cuci tangan sebelum dan setelah pemeriksaan tetap item checklist, apalagi Anda akan menyentuh kelopak mata pasien saat pemeriksaan gerak bola mata.",
              "scores": {
                "komunikasi": 2,
                "urutan": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Posisi dan menutup mata",
          "narration": "Snellen chart terpasang di dinding. Pasien tidak berkacamata.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien duduk menghadap Snellen chart pada jarak 6 meter, menutup mata kiri dengan telapak tangan tanpa menekan, dan memandang santai ke depan tanpa memicingkan mata.",
              "feedback": "Tepat. Jarak 6 meter, mulai dari mata kanan, mata kiri ditutup tanpa ditekan, dan pandangan santai sesuai item 5–7.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien menekan mata kanannya dengan jari agar tertutup rapat, lalu membaca dengan mata kiri.",
              "feedback": "Kurang tepat. Pemeriksaan dimulai dari mata kanan, dan mata yang ditutup tidak boleh ditekan karena penglihatannya akan kabur sementara saat gilirannya diperiksa.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meminta pasien membaca dengan kedua mata terbuka agar lebih cepat.",
              "feedback": "Kurang tepat. Visus dinilai per mata; dengan kedua mata terbuka, mata yang lebih baik akan menutupi kekurangan mata lainnya.",
              "scores": {
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Membaca Snellen chart: mata kanan",
          "narration": "Pasien membaca baris demi baris dari atas. Ia membaca seluruh huruf sampai baris bertanda 6 dengan benar dan tidak dapat membaca baris di bawahnya.",
          "patient": "“E… F, P… T, O, Z… sampai yang ini masih jelas, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat visus mata kanan (VOD) 6/6.",
              "feedback": "Tepat. Dari jarak 6 meter pasien membaca baris yang seharusnya terbaca mata normal dari 6 meter, jadi visusnya 6/6 (normal).",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Mencatat visus mata kanan 6/60 karena pasien mulai dari baris teratas.",
              "feedback": "Kurang tepat. Yang dicatat adalah baris terkecil yang masih terbaca, bukan baris tempat mulai membaca.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Melanjutkan dengan uji hitung jari untuk memastikan.",
              "feedback": "Kurang tepat. Hitung jari hanya dipakai bila huruf terbesar tidak terbaca. Pilih cara pemeriksaan sesuai temuan (item 9).",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Mata kiri",
          "narration": "Mata kanan selesai diperiksa.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien membuka mata kiri dan menutup mata kanan tanpa menekan, lalu mengulang pembacaan dari baris atas. Pasien membaca sampai baris 6: visus mata kiri (VOS) 6/6.",
              "feedback": "Tepat. Prosedur yang sama diulang untuk mata kiri, sesuai item 10.",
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
              "text": "Menganggap mata kiri sama dengan mata kanan karena pasien tidak punya keluhan.",
              "feedback": "Kurang tepat. Kedua mata harus diperiksa; perbedaan visus kanan–kiri sering tidak disadari pasien.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Memeriksa mata kiri dengan meminta pasien membaca baris yang sama dari bawah ke atas.",
              "feedback": "Kurang tepat. Pembacaan dimulai dari deretan paling atas kemudian menurun, sama seperti mata kanan.",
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
          "title": "Gerak bola mata dan konvergensi",
          "narration": "Anda berdiri sekitar 1 meter di depan pasien dengan jari telunjuk sebagai objek. Kedua mata pasien terbuka.",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien mengikuti jari tanpa menengok, menggerakkan jari membentuk huruf H dengan jeda ±2 detik di setiap titik sambil menanyakan penglihatan ganda, mengangkat kedua kelopak mata saat melirik ke bawah, lalu memeriksa konvergensi dari 50 cm ke arah hidung.",
              "feedback": "Tepat. Semua item 11–17 dilakukan. Kedua mata bergerak penuh dan sejajar ke enam arah, tanpa penglihatan ganda dan tanpa nistagmus, dan kedua mata bergerak ke dalam simetris saat konvergensi.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Menggerakkan jari ke kanan, kiri, atas, dan bawah dengan cepat tanpa berhenti, lalu selesai.",
              "feedback": "Kurang tepat. Pola harus berbentuk H (enam titik ekstrem) dengan jeda ±2 detik, kelopak diangkat saat melirik ke bawah, dan konvergensi tidak boleh terlewat.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Membentuk huruf H dengan benar, tetapi membiarkan pasien menengokkan kepala mengikuti jari.",
              "feedback": "Kurang tepat. Bila kepala ikut bergerak, keterbatasan gerak bola mata bisa tertutupi. Pasien hanya boleh menggerakkan mata; ingatkan atau tahan dagunya dengan lembut.",
              "scores": {
                "urutan": 2,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan menutup",
          "narration": "Pemeriksaan selesai: visus kedua mata 6/6, gerak bola mata normal ke semua arah, konvergensi baik.",
          "patient": "“Bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Ketajaman penglihatan kedua mata Anda normal, 6/6, artinya Anda bisa membaca huruf sekecil yang dibaca mata normal dari jarak 6 meter. Gerakan kedua bola mata juga baik ke semua arah. Ada yang ingin ditanyakan?” Lalu mencuci tangan.",
              "feedback": "Tepat. Hasil disampaikan per pemeriksaan dengan bahasa awam, pasien diberi kesempatan bertanya, dan tangan dicuci setelah pemeriksaan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“VOD VOS 6/6, gerak bola mata dalam batas normal.”",
              "feedback": "Kurang tepat. Istilah dan singkatan medis perlu dijelaskan dengan bahasa yang dipahami pasien.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 2
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Semuanya baik,” lalu langsung menulis surat tanpa menjelaskan atau mencuci tangan.",
              "feedback": "Kurang lengkap. Edukasi sederhana tentang hasil visus dan gerak bola mata adalah item checklist, dan cuci tangan setelah pemeriksaan juga dinilai.",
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
      "title": "Penglihatan ganda saat melirik ke kiri",
      "intro": "Seorang laki-laki berusia 50 tahun datang dengan keluhan penglihatan ganda sejak 3 hari. Lakukan pemeriksaan visus dan gerak bola mata, kenali temuan, sampaikan, dan tentukan tindak lanjut sesuai batas kewenangan.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka interaksi",
          "narration": "Pasien masuk dengan kepala sedikit menoleh ke kiri.",
          "patient": "“Dok, sudah tiga hari ini penglihatan saya dobel. Saya jadi takut menyetir.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memastikan identitas, lalu berkata: “Baik, Pak. Coba ceritakan lebih lanjut tentang penglihatan dobelnya.”",
              "feedback": "Tepat. Salam, identitas, lalu pertanyaan terbuka memberi pasien ruang menjelaskan keluhannya sendiri.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "“Wah, dobel itu bisa tanda stroke, Pak. Kita periksa cepat ya.”",
              "feedback": "Kurang tepat. Menyebut kemungkinan penyakit berat sebelum anamnesis dan pemeriksaan membuat pasien cemas tanpa dasar. Gali keluhan dulu.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Langsung meminta pasien membaca Snellen chart.",
              "feedback": "Kurang tepat. Identitas dan keluhan belum digali.",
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
          "title": "Menggali penglihatan ganda",
          "narration": "Pasien menjelaskan keluhannya sambil menunjuk ke arah kiri.",
          "patient": "“Bayangannya jadi dua, berdampingan kiri-kanan. Paling parah kalau saya melihat ke kiri atau melihat jauh. Kalau satu mata saya tutup, dobelnya hilang.”",
          "choices": [
            {
              "id": "a",
              "text": "Melengkapi riwayat: mata merah/nyeri, nyeri kepala, kelopak turun, kelemahan atau kesemutan anggota gerak, riwayat cedera kepala, penyakit dahulu, keluarga, obat rutin, dan pemakaian kacamata, lalu merangkum keluhan.",
              "feedback": "Tepat. Ciri penglihatan ganda (hilang bila satu mata ditutup, berdampingan, memburuk ke kiri) dilengkapi riwayat lain dan resume. Ini cukup untuk anamnesis tanpa menetapkan penyebab.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan bahwa pasien butuh kacamata baru dan tidak bertanya lebih lanjut.",
              "feedback": "Kurang tepat. Penglihatan ganda yang hilang saat satu mata ditutup berasal dari ketidaksejajaran kedua mata, bukan sekadar masalah kacamata. Riwayat perlu digali lengkap.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan riwayat penyakit sekarang saja, tanpa riwayat dahulu, keluarga, dan pengobatan.",
              "feedback": "Kurang lengkap. Checklist meminta eksplorasi riwayat penyakit sekarang, dahulu, keluarga, dan pengobatan.",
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
          "title": "Consent, cuci tangan, dan pemeriksaan visus",
          "narration": "Anda menjelaskan pemeriksaan, pasien setuju, dan Anda mencuci tangan. Pasien tidak berkacamata.",
          "patient": "“Kalau baca hurufnya dengan dua mata, hurufnya jadi dobel, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Memeriksa satu mata bergantian dari 6 meter, mulai mata kanan dengan mata kiri ditutup tanpa ditekan. Kedua mata membaca sampai baris 6: VOD 6/6, VOS 6/6.",
              "feedback": "Tepat. Visus diperiksa per mata sesuai checklist. Dengan satu mata tertutup, penglihatan ganda pasien juga hilang, sehingga visus dapat dinilai akurat.",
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
              "text": "Melewatkan pemeriksaan visus karena keluhannya penglihatan ganda, bukan kabur.",
              "feedback": "Kurang tepat. Visus tetap item checklist dan harus diperiksa pada setiap pasien di stase ini.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Memeriksa dengan kedua mata terbuka dan mencatat visus 6/60 karena pasien melihat huruf dobel.",
              "feedback": "Kurang tepat. Visus dinilai satu mata per satu; penglihatan ganda dengan dua mata terbuka bukan ukuran ketajaman penglihatan.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Memulai pemeriksaan gerak bola mata",
          "narration": "Anda berdiri sekitar 1 meter di depan pasien dan mulai menggerakkan jari ke kiri. Kepala pasien ikut berputar ke kiri.",
          "choices": [
            {
              "id": "a",
              "text": "Berhenti, lalu berkata: “Pak, cukup matanya saja yang mengikuti jari saya, kepalanya tetap lurus ya,” sambil menahan dagu pasien dengan lembut, kemudian mengulang dari tengah.",
              "feedback": "Tepat. Kepala harus diam agar keterbatasan gerak bola mata tidak tertutupi gerakan kepala (item 11). Pasien dengan gangguan gerak mata sering tanpa sadar menengok untuk menghindari bayangan ganda.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Membiarkan saja karena pasien tetap bisa melihat jari.",
              "feedback": "Kurang tepat. Bila kepala ikut menengok, mata tidak perlu melirik penuh sehingga keterbatasannya tidak terlihat.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menegur dengan nada keras: “Jangan gerakkan kepala!”",
              "feedback": "Kurang tepat. Tujuannya benar, tetapi cara menyampaikannya tidak menghormati pasien. Ingatkan dengan sopan dan bantu tahan dagu.",
              "scores": {
                "komunikasi": 0,
                "teknik": 2
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Temuan pola H",
          "narration": "Dengan kepala diam, Anda membentuk huruf H dengan jeda ±2 detik di setiap titik dan mengangkat kelopak saat pasien melirik ke bawah. Saat melirik ke kiri, mata kanan bergerak ke dalam dengan penuh, tetapi mata kiri hampir tidak bergerak ke luar melewati garis tengah. Pasien melaporkan bayangan berdampingan yang makin jauh terpisah saat melirik ke kiri. Ke kanan, kanan atas, dan kanan bawah gerakan penuh tanpa keluhan ganda; tidak tampak nistagmus.",
          "patient": "“Nah, kalau ke kiri begini jarinya jadi dua, Dok, berjejer.”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat: gerak mata kiri ke luar (abduksi) terbatas, disertai penglihatan ganda horizontal yang memburuk saat melirik ke kiri; gerakan ke arah lain penuh; tidak ada nistagmus.",
              "feedback": "Tepat. Temuan dideskripsikan apa adanya: mata mana, ke arah mana geraknya terbatas, dan arah penglihatan ganda.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Mencatat: mata kanan tidak dapat bergerak ke dalam saat melirik ke kiri.",
              "feedback": "Kurang tepat. Mata kanan justru bergerak ke dalam dengan penuh; yang tertinggal adalah mata kiri yang seharusnya bergerak ke luar.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mencatat gerak bola mata normal karena kedua mata tetap dapat melihat jari.",
              "feedback": "Kurang tepat. Bisa melihat jari bukan berarti gerak bola mata normal. Mata kiri tidak melewati garis tengah saat melirik ke kiri, dan itu harus dicatat.",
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
          "title": "Mengenali pola",
          "narration": "Anda menilai otot dan saraf yang berperan pada gerakan yang terganggu.",
          "choices": [
            {
              "id": "a",
              "text": "Keterbatasan abduksi mata kiri sesuai dengan gangguan otot rektus lateral kiri atau saraf yang mempersarafinya (N. VI kiri); penyebabnya belum dapat ditentukan dan perlu pemeriksaan lanjutan.",
              "feedback": "Tepat. Rektus lateral (N. VI) menggerakkan mata ke luar. Anda mengenali pola temuan tanpa menetapkan penyebab yang belum terbukti.",
              "scores": {
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Sesuai dengan gangguan N. IV kiri (oblikus superior).",
              "feedback": "Kurang tepat. Oblikus superior (N. IV) menurunkan mata saat menghadap ke dalam; gangguannya khas menimbulkan bayangan ganda atas–bawah yang memburuk saat melirik ke bawah-dalam, bukan bayangan berdampingan saat melirik ke luar.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Pasti stroke batang otak; pasien harus segera diberi obat pengencer darah.",
              "feedback": "Kurang tepat. Temuan pemeriksaan fisik ini belum cukup untuk menetapkan penyebab, dan keputusan terapi di luar lingkup stase ini. Deskripsikan pola temuan dan rujuk.",
              "scores": {
                "interpretasi": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Konvergensi",
          "narration": "Anda memegang jari 50 cm di depan pasien dan menggerakkannya ke arah hidung. Kedua mata bergerak ke dalam secara simetris.",
          "patient": "“Kalau dekat begini malah tidak dobel, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien terus melapor bila jari tampak kabur, membayang, atau ganda sampai dekat hidung, lalu mencatat konvergensi baik.",
              "feedback": "Tepat. Konvergensi tetap diperiksa sesuai item 15–17. Gerak ke dalam memakai rektus medial (N. III), sehingga dapat tetap baik meski abduksi mata kiri terbatas.",
              "scores": {
                "urutan": 2,
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "Melewatkan konvergensi karena kelainan sudah ditemukan pada pola H.",
              "feedback": "Kurang tepat. Semua item checklist tetap dikerjakan walaupun sudah ada temuan abnormal.",
              "scores": {
                "urutan": 0,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "Menggerakkan jari dari depan hidung menjauh ke 1 meter.",
              "feedback": "Kurang tepat. Checklist meminta objek digerakkan dari 50 cm di depan pasien ke arah depan hidung.",
              "scores": {
                "urutan": 1,
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan rujukan",
          "narration": "Pemeriksaan selesai.",
          "patient": "“Jadi mata saya kenapa, Dok? Berbahaya tidak?”",
          "choices": [
            {
              "id": "a",
              "text": "“Ketajaman penglihatan kedua mata Bapak baik. Yang terganggu adalah gerakan mata kiri ke arah luar, sehingga kedua mata tidak sejajar saat melirik ke kiri dan bayangan jadi dua. Ini berkaitan dengan otot atau saraf penggerak mata kiri dan penyebabnya perlu dicari dengan pemeriksaan lanjutan. Saya akan membuat rujukan ke dokter spesialis. Sementara ini sebaiknya Bapak tidak menyetir dulu, dan segera ke IGD bila muncul nyeri kepala hebat, kelemahan anggota gerak, atau bicara pelo.” Lalu memberi kesempatan bertanya dan mencuci tangan.",
              "feedback": "Tepat. Hasil visus dan gerak bola mata disampaikan dalam bahasa awam, tanpa menetapkan penyebab, dengan rujukan dan tanda bahaya yang jelas. Ini sesuai dengan item edukasi dan profesionalisme (mengetahui keterbatasan dan merujuk).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Tidak apa-apa, Pak, nanti hilang sendiri. Istirahat saja.”",
              "feedback": "Kurang tepat. Penglihatan ganda baru dengan keterbatasan gerak bola mata perlu pemeriksaan lanjutan. Menenangkan tanpa dasar dan tanpa rujukan dapat menunda penanganan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Kemungkinan ada tumor di kepala Bapak, harus segera CT scan.”",
              "feedback": "Kurang tepat. Menyebut penyebab yang belum terbukti membuat pasien takut dan melampaui temuan pemeriksaan. Deskripsikan temuan, jelaskan perlunya pemeriksaan lanjutan, dan rujuk.",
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
      "id": "osce-fase-1-visus-gerak-bola-mata",
      "title": "OSCE FASE 1 Station 4 - Pemeriksaan Mata (Visus dan Gerakan Bola Mata)",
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
          "name": "Minta pasien untuk mengidentifikasi huruf yang tercetak pada Snellen chart, dimulai dari deretan paling atas kemudian menurun, satu persatu tanpa kaca mata dan dengan kaca mata (bila ada)",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i9",
          "name": "Gunakan Snellen chart, menghitung jari, lambaian tangan, atau daya tangkap terhadap cahaya dengan cara yang benar sesuai temuan",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i10",
          "name": "Lakukan prosedur yang sama pada mata kiri (atau mata yang sakit)",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i11",
          "name": "Dengan kedua mata terbuka, minta pasien untuk melihat objek/jari pemeriksa dan mengikuti gerakannya tanpa menggerakan kepala (pasien tidak boleh menengok)",
          "competency": "PEMERIKSAAN GERAKAN BOLA MATA"
        },
        {
          "id": "i12",
          "name": "Gerakkan objek/jari pemeriksa dari depan pasien (jarak 1 meter di depan pasien) sehingga membentuk huruf H",
          "competency": "PEMERIKSAAN GERAKAN BOLA MATA"
        },
        {
          "id": "i13",
          "name": "Berhenti sekitar 2 detik ketika objek/jari pemeriksa mencapai setiap ekstrim/titik dari huruf H",
          "competency": "PEMERIKSAAN GERAKAN BOLA MATA"
        },
        {
          "id": "i14",
          "name": "Buka kedua kelopak mata pasien (dengan tangan yang tidak memeriksa/memegang objek) pada saat pasien melirik ke ekstrim/titik yang ada di bawah",
          "competency": "PEMERIKSAAN GERAKAN BOLA MATA"
        },
        {
          "id": "i15",
          "name": "Lanjutkan pemeriksaan untuk konvergensi mata dengan meminta pasien untuk melihat objek/jari pemeriksa",
          "competency": "PEMERIKSAAN GERAKAN BOLA MATA"
        },
        {
          "id": "i16",
          "name": "Gerakan objek/jari pemeriksa dari hadapan pasien (jarak 50 cm di depan pasien) ke arah depan hidung pasien",
          "competency": "PEMERIKSAAN GERAKAN BOLA MATA"
        },
        {
          "id": "i17",
          "name": "Minta pasien untuk melaporkan apabila objek/jari pemeriksa tampak kabur/membayang/ganda",
          "competency": "PEMERIKSAAN GERAKAN BOLA MATA"
        },
        {
          "id": "i18",
          "name": "Menyampaikan edukasi sederhana (hasil pemeriksaan visus dan gerakan bola mata) kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i19",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 4 (Visus dan Gerak Bola Mata) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Visus & Gerak Bola Mata (2024)",
      "url": "https://drive.google.com/file/d/1_0gBZaEGbxoyye9QD-gd-HYeecpGnmUU/view"
    },
    {
      "title": "Checklist OSCE Fase I – Pemeriksaan Mata, Checklist Gerak Bola Mata (2022)",
      "url": "https://drive.google.com/file/d/17DpBTWfyPkICGKwm6Z2xso4N4z79ZgOO/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 4 – IPM 4 – Pemeriksaan Mata (Visus dan Gerakan Bola Mata) (2021)",
      "url": "https://drive.google.com/file/d/13dzziDthR64G5pybeKt5YJKq-gDAInC8/view"
    }
  ]
};

export default content;

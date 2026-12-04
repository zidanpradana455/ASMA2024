// Konten skill telinga. Pretest, materi, dan simulasi dari content-src/konten/telinga.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Saat memeriksa liang telinga dan membran timpani pasien dewasa dengan otoskop, daun telinga (pinna) ditarik ke arah …",
      "options": [
        "Anteroinferior (depan bawah)",
        "Posteroinferior (belakang bawah)",
        "Posterosuperior (belakang atas)",
        "Anterosuperior (depan atas)"
      ],
      "answer": 2,
      "explanation": "Checklist meminta pinna ditarik ke posterosuperior pada pasien dewasa agar liang telinga yang melengkung menjadi lebih lurus. Tarikan ke posteroinferior dipakai pada pasien balita."
    },
    {
      "id": "q2",
      "question": "Otoskop dipegang seperti memegang pensil dengan jari kelingking menempel di pipi/wajah pasien. Tujuan utama cara ini adalah …",
      "options": [
        "Bila kepala pasien bergerak tiba-tiba, otoskop ikut bergerak sehingga spekulum tidak melukai liang telinga",
        "Agar cahaya otoskop lebih terang",
        "Agar pemeriksa bisa menekan spekulum lebih dalam",
        "Agar pasien tidak bisa menoleh selama pemeriksaan"
      ],
      "answer": 0,
      "explanation": "Kelingking yang bertumpu di pipi menjadi penyangga: kepala dan otoskop bergerak bersama, sehingga ujung spekulum tidak menusuk liang telinga. Ini bagian dari aspek keselamatan pasien."
    },
    {
      "id": "q3",
      "question": "Menurut checklist, saat memeriksa liang telinga KANAN pasien dengan otoskop, pembagian tugas tangan pemeriksa yang benar adalah …",
      "options": [
        "Tangan kiri memegang otoskop, tangan kanan menarik pinna",
        "Kedua tangan memegang otoskop agar stabil",
        "Tangan dominan selalu memegang otoskop, apa pun sisi telinganya",
        "Tangan kanan memegang otoskop, tangan kiri menarik pinna"
      ],
      "answer": 3,
      "explanation": "Telinga kanan diperiksa dengan tangan kanan dan telinga kiri dengan tangan kiri, sementara tangan lainnya menarik pinna. Dengan begitu lengan pemeriksa tidak menyilang di depan wajah pasien."
    },
    {
      "id": "q4",
      "question": "Gambaran membran timpani normal pada otoskopi adalah …",
      "options": [
        "Merah terang dan menonjol ke arah liang telinga",
        "Utuh, berwarna putih keabuan seperti mutiara, tembus cahaya, dengan refleks cahaya",
        "Berlubang di bagian tengah dengan sekret jernih",
        "Tertutup massa coklat kehitaman sehingga tidak tampak"
      ],
      "answer": 1,
      "explanation": "Membran timpani normal utuh, abu-abu mengkilap (pearly grey), agak tembus cahaya, dan memantulkan refleks cahaya (cone of light). Merah menonjol, perforasi, atau tertutup serumen adalah temuan yang perlu dilaporkan."
    },
    {
      "id": "q5",
      "question": "Pada membran timpani telinga KANAN yang normal, refleks cahaya (cone of light) tampak kira-kira pada arah …",
      "options": [
        "Jam 12 (kuadran superior)",
        "Jam 7",
        "Jam 5 (kuadran anteroinferior)",
        "Jam 1 (kuadran posterosuperior)"
      ],
      "answer": 2,
      "explanation": "Refleks cahaya normal berada di kuadran anteroinferior: sekitar jam 5 pada telinga kanan dan sekitar jam 7 pada telinga kiri."
    },
    {
      "id": "q6",
      "question": "Pada tes Rinne, garpu tala 512 Hz yang sudah tidak terdengar di planum mastoid dipindah ke depan liang telinga dan pasien masih mendengarnya. Hasil ini disebut …",
      "options": [
        "Rinne negatif, menunjukkan gangguan konduktif",
        "Rinne positif: hantaran udara lebih panjang daripada hantaran tulang, seperti pada telinga normal",
        "Lateralisasi ke telinga yang diperiksa",
        "Schwabach memanjang"
      ],
      "answer": 1,
      "explanation": "Glosarium checklist: Rinne (+) bila konduksi udara lebih panjang daripada konduksi tulang di planum mastoid; Rinne (−) sebaliknya. Rinne positif didapat pada telinga normal (dan juga pada gangguan sensorineural), sedangkan Rinne negatif mengarah ke gangguan konduktif."
    },
    {
      "id": "q7",
      "question": "Seorang pasien mengeluh telinga kanan terasa buntu. Tes Rinne kanan negatif, kiri positif; tes Weber lateralisasi ke kanan. Pola ini paling sesuai dengan …",
      "options": [
        "Pendengaran kedua telinga normal",
        "Gangguan pendengaran sensorineural telinga kanan",
        "Gangguan pendengaran sensorineural telinga kiri",
        "Gangguan pendengaran tipe konduktif telinga kanan"
      ],
      "answer": 3,
      "explanation": "Rinne negatif di kanan menunjukkan hantaran tulang lebih panjang daripada hantaran udara, dan pada gangguan konduktif bunyi Weber terdengar lebih keras di telinga yang sakit. Lateralisasi ke kanan pada gangguan sensorineural justru berarti telinga kiri yang terganggu, tetapi pola Rinne kanan negatif tidak sesuai dengan itu."
    },
    {
      "id": "q8",
      "question": "Pada tes Schwabach, setelah pasien tidak lagi mendengar garpu tala di planum mastoidnya, garpu tala dipindah ke planum mastoid pemeriksa (yang dianggap normal) dan pemeriksa masih mendengarnya. Interpretasinya adalah …",
      "options": [
        "Schwabach memendek, sesuai dengan gangguan pendengaran tipe sensorineural",
        "Schwabach memanjang, sesuai dengan gangguan pendengaran tipe konduktif",
        "Schwabach sama dengan pemeriksa (normal)",
        "Tes tidak bisa dinilai karena harus memakai garpu tala 128 Hz"
      ],
      "answer": 0,
      "explanation": "Hantaran tulang pasien lebih pendek daripada pemeriksa, disebut memendek, dan sesuai glosarium mengarah ke gangguan sensorineural. Bila hantaran pasien lebih panjang (memanjang) mengarah ke tipe konduktif; sama panjang berarti normal."
    },
    {
      "id": "q9",
      "question": "Cara menggetarkan garpu tala 512 Hz yang tepat sebelum tes Rinne, Weber, atau Schwabach adalah …",
      "options": [
        "Memukulkan garpu tala keras-keras ke tepi meja agar bunyinya lama",
        "Memukulkan kaki garpu tala dengan ringan pada permukaan yang kenyal, misalnya siku atau lutut pemeriksa",
        "Menjentikkan tangkainya dengan kuku",
        "Menggetarkan garpu tala dengan menempelkannya ke otoskop"
      ],
      "answer": 1,
      "explanation": "Garpu tala dipukulkan ringan ke benda kenyal agar bergetar dengan nada murni. Memukul ke benda keras menimbulkan nada tambahan (overtone) dan bunyi terlalu keras yang membuat hasil tes tidak akurat."
    },
    {
      "id": "q10",
      "question": "Posisi duduk pasien dan pemeriksa pada pemeriksaan telinga sesuai checklist adalah …",
      "options": [
        "Pasien berbaring telentang, pemeriksa berdiri di sisi kanan",
        "Pemeriksa berdiri di belakang pasien yang duduk",
        "Duduk berhadapan dengan posisi oblique (serong) sehingga lutut pasien dan lutut pemeriksa bersentuhan",
        "Duduk berdampingan menghadap arah yang sama"
      ],
      "answer": 2,
      "explanation": "Checklist meminta pasien dan pemeriksa duduk berhadapan secara oblique dengan lutut bersentuhan. Posisi ini mendekatkan telinga pasien ke cahaya headlamp dan memudahkan pemeriksa mengatur kepala pasien ke kiri atau ke kanan."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "persiapan-anamnesis",
        "title": "Tujuan, anamnesis singkat, dan menjelaskan pemeriksaan",
        "body": "Pemeriksaan telinga bertujuan menilai telinga luar (daun telinga dan sekitarnya), liang telinga (kanalis auditorius eksternus), membran timpani, serta fungsi pendengaran secara sederhana dengan garpu tala. Di stase ini, checklist dimulai dengan komunikasi dan anamnesis singkat sebelum pemeriksaan fisik.\n\nGali keluhan dengan pertanyaan terbuka, lalu perjelas keluhan telinga yang umum: pendengaran berkurang (satu atau dua telinga, sejak kapan, mendadak atau perlahan), telinga terasa penuh/buntu, nyeri telinga, keluar cairan, telinga berdenging, dan pusing berputar. Tanyakan juga riwayat penyakit (infeksi telinga sebelumnya, batuk pilek, trauma, operasi telinga, obat-obatan), riwayat keluarga (gangguan pendengaran), dan pola hidup (kebiasaan membersihkan telinga dengan cotton bud, berenang, paparan bising, penggunaan earphone).\n\nSetelah itu buat resume anamnesis secara sistematis, jelaskan tujuan dan jalannya pemeriksaan dengan bahasa awam, dan minta persetujuan pasien.",
        "keyPoints": [
          "Mulai dengan salam, perkenalan, konfirmasi identitas, dan pertanyaan terbuka.",
          "Riwayat kesehatan mencakup riwayat penyakit pasien, riwayat penyakit keluarga, dan pola hidup (checklist item 3).",
          "Resume anamnesis dibacakan kembali agar pasien bisa mengoreksi.",
          "Jelaskan bahwa pemeriksaan memakai lampu kepala, alat teropong telinga (otoskop), dan garpu tala, tidak menyakitkan, dan pasien boleh memberi tahu bila tidak nyaman."
        ],
        "steps": [
          "Memberi salam, memperkenalkan diri, dan menanyakan identitas pasien",
          "Menanyakan keluhan dengan pertanyaan terbuka",
          "Mengeksplorasi masalah: sisi telinga, onset, pendengaran, rasa penuh, nyeri, cairan, telinga berdenging, pusing berputar",
          "Menanyakan riwayat penyakit, riwayat keluarga, dan pola hidup (cara membersihkan telinga, berenang, bising, earphone)",
          "Membuat resume anamnesis secara sistematis",
          "Menjelaskan tujuan dan jalannya pemeriksaan serta meminta persetujuan"
        ],
        "redFlag": false
      },
      {
        "id": "alat-posisi",
        "title": "Alat, headlamp, cuci tangan, dan posisi duduk",
        "body": "Siapkan alat sebelum pasien diperiksa: lampu kepala (headlamp), otoskop dengan spekulum beberapa ukuran, dan garpu tala 512 Hz. Pastikan lampu dan otoskop menyala dengan baik.\n\nHeadlamp dikenakan dengan benar: ikat kepala dikencangkan secukupnya, lampu berada di tengah dahi sehingga arah sinarnya segaris dengan pandangan mata pemeriksa, lalu cahaya difokuskan sampai terang dan terpusat pada telinga yang diperiksa. Bila lampu miring atau terlalu tinggi, pemeriksa harus menunduk-nunduk dan bagian yang dilihat tidak terang.\n\nCuci tangan sebelum dan setelah pemeriksaan. Posisi sesuai checklist: pasien dan pemeriksa duduk berhadapan secara oblique (serong) dengan lutut pasien dan lutut pemeriksa bersentuhan. Kepala pasien kemudian dapat dimiringkan dan diputar sedikit sehingga telinga yang diperiksa menghadap cahaya.",
        "keyPoints": [
          "Garpu tala yang dipakai di checklist adalah 512 Hz.",
          "Sinar headlamp harus segaris dengan arah pandang dan difokuskan pada telinga.",
          "Cuci tangan dua kali: sebelum dan setelah pemeriksaan (checklist item 7).",
          "Duduk berhadapan oblique, lutut bersentuhan (checklist item 8)."
        ],
        "steps": [
          "Menyiapkan headlamp, otoskop dengan spekulum yang sesuai, dan garpu tala 512 Hz",
          "Mengenakan headlamp di tengah dahi dan memfokuskan cahayanya",
          "Mencuci tangan sebelum pemeriksaan",
          "Mengatur posisi duduk berhadapan secara oblique dengan lutut pasien dan pemeriksa bersentuhan"
        ],
        "redFlag": false
      },
      {
        "id": "inspeksi-palpasi",
        "title": "Inspeksi dan palpasi daun telinga serta sekitarnya",
        "body": "Dengan cahaya headlamp, inspeksi daun telinga (pinna) dan daerah sekitarnya: depan telinga (preaurikula) dan belakang telinga (retroaurikula). Checklist menyebut hal yang dicari: jaringan parut (scar), bekas luka operasi, tanda peradangan (merah, bengkak), serta lubang kecil (pits) atau sinus. Jangan lupa melihat ke belakang daun telinga, karena bekas operasi sering tersembunyi di lipatan belakang telinga. Bandingkan telinga kanan dan kiri.\n\nPalpasi pinna, tulang mastoid, ujung (tip) mastoid, regio parotis, dan sendi temporomandibular untuk mencari nyeri dan nyeri tekan (tenderness). Tanyakan dan perhatikan ekspresi pasien saat meraba. Bila pasien sudah menyebut satu sisi yang nyeri, raba sisi itu paling akhir dan dengan lembut.",
        "keyPoints": [
          "Normal: bentuk daun telinga simetris, kulit utuh, tidak merah/bengkak, tidak ada pits/sinus atau bekas operasi, dan tidak ada nyeri tekan.",
          "Nyeri saat pinna ditarik atau tragus ditekan perlu dicatat karena mengarah ke peradangan liang telinga luar.",
          "Nyeri tekan atau bengkak di belakang telinga (mastoid) perlu dicatat dan dilaporkan sebagai temuan abnormal.",
          "Lubang kecil di depan telinga (pits/sinus preaurikula) dan bekas luka operasi termasuk hal yang diminta checklist untuk dicari."
        ],
        "steps": [
          "Inspeksi daun telinga dan sekitarnya (scar, bekas luka operasi, inflamasi, pits/sinus), termasuk belakang telinga",
          "Membandingkan telinga kanan dan kiri",
          "Palpasi pinna",
          "Palpasi tulang mastoid dan tip mastoid",
          "Palpasi regio parotis",
          "Palpasi sendi temporomandibular sambil menanyakan nyeri"
        ],
        "redFlag": false
      },
      {
        "id": "teknik-otoskop",
        "title": "Headlamp dan otoskop: teknik memeriksa liang telinga",
        "body": "Checklist membagi alat: telinga luar dilihat dengan headlamp sejauh yang terlihat, sedangkan bagian liang telinga yang lebih dalam sampai membran timpani diperiksa dengan otoskop. Dengan headlamp, pemeriksa melihat lubang telinga luar sambil menarik pinna; setelah itu otoskop dipakai untuk melihat ke dalam.\n\nPilih spekulum terbesar yang masih masuk dengan nyaman. Otoskop dipegang seperti memegang pensil, dengan jari kelingking menempel di pipi/wajah pasien sebagai penyangga, sehingga bila pasien bergerak otoskop ikut bergerak dan tidak melukai liang telinga.\n\nTelinga kanan pasien diperiksa dengan tangan kanan pemeriksa, telinga kiri dengan tangan kiri. Tangan lainnya menarik pinna: ke arah posterosuperior pada pasien dewasa, atau ke arah posteroinferior pada pasien balita, agar liang telinga lebih lurus. Masukkan spekulum perlahan hanya di bagian luar liang telinga sambil melihat melalui lensa, lalu arahkan cahaya untuk menelusuri dinding liang telinga sampai tampak membran timpani.",
        "keyPoints": [
          "Pegangan pensil + kelingking di pipi = keamanan bila pasien bergerak.",
          "Tangan yang memegang otoskop sesuai sisi telinga pasien (kanan–kanan, kiri–kiri).",
          "Dewasa: pinna ditarik posterosuperior; balita: posteroinferior.",
          "Spekulum dimasukkan perlahan dan tidak didorong dalam-dalam; bagian dalam liang telinga sensitif dan mudah nyeri."
        ],
        "steps": [
          "Memeriksa telinga luar dengan cahaya headlamp",
          "Memilih spekulum otoskop yang sesuai ukuran liang telinga",
          "Memegang otoskop seperti memegang pensil dengan jari kelingking menempel di pipi pasien",
          "Memakai tangan kanan untuk telinga kanan dan tangan kiri untuk telinga kiri",
          "Menarik pinna ke posterosuperior (dewasa) atau posteroinferior (balita) dengan tangan lainnya",
          "Memasukkan spekulum perlahan dan menelusuri liang telinga sampai membran timpani"
        ],
        "redFlag": false
      },
      {
        "id": "temuan-otoskopi",
        "title": "Menilai liang telinga dan membran timpani",
        "body": "Checklist meminta identifikasi kondisi kanalis auditorius eksternus dan membran timpani pada kedua telinga. Pada liang telinga nilai: lapang atau sempit, warna kulit, ada tidaknya bengkak, sekret (cairan), benda asing, dan serumen. Serumen dalam jumlah sedikit adalah normal; yang dicatat adalah bila serumen menutup liang telinga sehingga membran timpani tidak terlihat.\n\nMembran timpani normal tampak utuh, berwarna putih keabuan mengkilap seperti mutiara (pearly grey), agak tembus cahaya, dan memantulkan refleks cahaya (cone of light) di kuadran anteroinferior: sekitar arah jam 5 pada telinga kanan dan jam 7 pada telinga kiri. Bila membran timpani tidak dapat dilihat, tuliskan alasannya (mis. tertutup serumen) dan jangan menyimpulkan bahwa membran timpani normal.",
        "keyPoints": [
          "Liang telinga normal: lapang, kulit tidak merah/bengkak, tanpa sekret; serumen sedikit masih normal.",
          "Membran timpani normal: utuh, pearly grey, refleks cahaya di anteroinferior (kanan ±jam 5, kiri ±jam 7).",
          "Abnormal dasar: serumen menutup liang telinga sehingga membran timpani tidak tampak.",
          "Abnormal dasar: liang telinga sempit, merah, bengkak, atau ada sekret.",
          "Abnormal dasar: membran timpani berlubang (perforasi), tampak merah, menonjol, atau refleks cahaya tidak tampak; laporkan sebagai temuan yang perlu pemeriksaan lanjutan."
        ],
        "steps": [
          "Menilai liang telinga: lapang/sempit, warna, bengkak, sekret, benda asing, serumen",
          "Menilai membran timpani: utuh atau tidak, warna, refleks cahaya",
          "Memeriksa telinga sisi lainnya dan membandingkan",
          "Mencatat bila membran timpani tidak dapat dinilai beserta alasannya"
        ],
        "redFlag": false
      },
      {
        "id": "garpu-tala",
        "title": "Tes garpu tala 512 Hz: Rinne, Weber, Schwabach",
        "body": "Garpu tala 512 Hz digetarkan dengan memukulkannya secara ringan pada benda kenyal (mis. siku atau lutut pemeriksa), bukan ke meja. Pegang tangkainya saja; menyentuh kedua kaki garpu tala akan meredam getaran. Jelaskan dulu kepada pasien apa yang harus ia laporkan.\n\nTes Rinne membandingkan hantaran udara dan hantaran tulang pada satu telinga. Tangkai garpu tala yang bergetar ditekankan pada planum mastoid; pasien diminta memberi tanda bila bunyi sudah tidak terdengar. Garpu tala segera dipindah ke depan liang telinga. Menurut glosarium checklist, Rinne (+) bila konduksi udara lebih panjang daripada konduksi tulang (pasien masih mendengar di depan liang telinga), dan Rinne (−) sebaliknya. Rinne positif didapat pada telinga normal; Rinne negatif mengarah ke gangguan tipe konduktif.\n\nTes Weber membandingkan hantaran tulang kedua telinga. Tangkai garpu tala diletakkan di garis tengah kepala (mis. dahi), lalu pasien ditanya apakah bunyi terdengar lebih keras di kanan, di kiri, atau sama. Tidak ada lateralisasi berarti kondisi kedua telinga sama. Lateralisasi ke kanan terjadi bila telinga kanan mengalami gangguan tipe konduktif atau telinga kiri mengalami gangguan tipe sensorineural (dengan telinga sisi lainnya normal); lateralisasi ke kiri diinterpretasikan sebaliknya.\n\nTes Schwabach membandingkan hantaran tulang pasien dengan pemeriksa, yang pendengarannya dianggap normal. Garpu tala diletakkan pada planum mastoid pasien sampai pasien tidak mendengar, lalu dipindah ke planum mastoid pemeriksa; bila pemeriksa juga tidak mendengar, ulangi dengan urutan terbalik (pemeriksa dulu, lalu pasien). Sama panjang berarti normal; lebih panjang dari pemeriksa (memanjang) sesuai dengan gangguan tipe konduktif; lebih pendek (memendek) sesuai dengan gangguan tipe sensorineural.",
        "keyPoints": [
          "Normal: Rinne (+) kedua telinga, Weber tanpa lateralisasi, Schwabach sama dengan pemeriksa.",
          "Pola konduktif (mis. telinga kanan): Rinne kanan (−), Weber lateralisasi ke kanan, Schwabach kanan memanjang.",
          "Pola sensorineural (mis. telinga kanan): Rinne kanan (+), Weber lateralisasi ke kiri, Schwabach kanan memendek.",
          "Tes garpu tala adalah penyaring; hasil abnormal perlu pemeriksaan pendengaran lanjutan."
        ],
        "steps": [
          "Menjelaskan cara tes dan apa yang harus dilaporkan pasien",
          "Menggetarkan garpu tala 512 Hz pada benda kenyal dan memegang tangkainya",
          "Tes Rinne: tangkai di planum mastoid sampai tidak terdengar, lalu pindahkan ke depan liang telinga; ulangi pada telinga lain",
          "Interpretasi Rinne (+) atau (−) tiap telinga",
          "Tes Weber: tangkai di garis tengah kepala, tanyakan sisi yang lebih keras",
          "Interpretasi Weber: tanpa lateralisasi atau lateralisasi ke kanan/kiri",
          "Tes Schwabach: bandingkan planum mastoid pasien dengan pemeriksa untuk tiap telinga",
          "Interpretasi Schwabach: sama, memanjang, atau memendek"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyimpulkan hasil, menyampaikan, dan edukasi sederhana",
        "body": "Simpulkan pemeriksaan per bagian dan per sisi: telinga luar, liang telinga, membran timpani, lalu hasil tes Rinne, Weber, dan Schwabach. Contoh kesimpulan normal: daun telinga dan sekitarnya dalam batas normal tanpa nyeri tekan, liang telinga lapang, membran timpani utuh dengan refleks cahaya positif, Rinne (+) kedua telinga, Weber tanpa lateralisasi, Schwabach sama dengan pemeriksa.\n\nSampaikan kepada pasien dengan bahasa awam, misalnya “gendang telinga Bapak utuh dan tes pendengaran sederhana tadi hasilnya baik”. Bila ada temuan abnormal, jelaskan apa yang terlihat dan bahwa diperlukan pemeriksaan atau penanganan lanjutan oleh dokter, tanpa menakut-nakuti dan tanpa memastikan diagnosis.\n\nEdukasi sederhana yang relevan: tidak memasukkan cotton bud, jepit rambut, atau benda lain ke liang telinga; menjaga telinga tetap kering; membatasi paparan bising dan volume earphone; serta segera periksa bila muncul nyeri, keluar cairan, atau pendengaran menurun. Tutup dengan memberi kesempatan bertanya, cuci tangan, dan mengucapkan terima kasih.",
        "keyPoints": [
          "Kesimpulan disampaikan sistematis: kanan dan kiri, dari luar ke dalam, lalu tes garpu tala.",
          "Gunakan kata awam: “gendang telinga”, “kotoran telinga”, “saluran telinga”.",
          "Temuan abnormal: jelaskan apa yang dilihat dan perlunya pemeriksaan/penanganan lanjutan; mengetahui keterbatasan dengan merujuk atau berkonsultasi termasuk penilaian profesionalisme.",
          "Edukasi singkat dan sesuai keluhan, bukan ceramah panjang."
        ],
        "steps": [
          "Menyimpulkan hasil pemeriksaan fisik telinga kanan dan kiri",
          "Menyampaikan hasil kepada pasien dengan bahasa awam",
          "Memberi edukasi sederhana sesuai temuan",
          "Memberi kesempatan bertanya",
          "Mencuci tangan setelah pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Banyak nilai hilang bukan karena tidak tahu teori, tetapi karena detail teknik yang dinilai langsung oleh penguji. Perhatikan daftar berikut saat berlatih.",
        "keyPoints": [
          "Headlamp dipakai miring atau cahayanya tidak difokuskan ke telinga.",
          "Duduk tidak oblique atau terlalu jauh sehingga lutut tidak bersentuhan dan pemeriksa harus membungkuk.",
          "Hanya melihat bagian depan daun telinga; belakang telinga (bekas operasi) dan pits/sinus di depan telinga terlewat.",
          "Palpasi tidak lengkap: lupa tip mastoid, regio parotis, atau sendi temporomandibular.",
          "Memegang otoskop seperti memegang palu tanpa tumpuan kelingking di pipi.",
          "Memakai tangan yang salah atau lupa menarik pinna, atau menarik ke arah yang salah untuk pasien dewasa.",
          "Mendorong spekulum terlalu dalam sehingga pasien kesakitan.",
          "Menyebut membran timpani “normal” padahal tidak terlihat karena tertutup serumen.",
          "Memukulkan garpu tala ke meja, atau memegang kaki garpu tala sehingga getarannya teredam.",
          "Melakukan tes garpu tala tanpa menjelaskan apa yang harus dilaporkan pasien, atau tidak menyebut interpretasinya.",
          "Lupa cuci tangan setelah pemeriksaan atau menyampaikan hasil dengan istilah medis yang tidak dipahami pasien."
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Lampu kepala (headlamp)",
      "Otoskop dengan spekulum telinga beberapa ukuran",
      "Garpu tala 512 Hz",
      "Dua kursi untuk pasien dan pemeriksa",
      "Cairan cuci tangan (handrub) atau wastafel dan sabun",
      "Wadah untuk spekulum bekas pakai"
    ]
  },
  "simulasi": [
    {
      "id": "telinga-normal",
      "title": "Pemeriksaan telinga dengan hasil normal",
      "intro": "Pasien laki-laki 24 tahun datang untuk memeriksakan telinga karena sering memakai earphone untuk bekerja dan ingin tahu apakah pendengarannya baik. Ikuti alur checklist dari komunikasi sampai edukasi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Pasien masuk dan duduk. Alat sudah tersedia di meja.",
          "patient": "“Selamat pagi, Dok. Saya mau periksa telinga.”",
          "choices": [
            {
              "id": "b",
              "text": "Langsung bertanya, “Telinga yang kanan atau kiri yang sakit?”",
              "feedback": "Kurang tepat. Belum ada salam dan identitas, dan pertanyaan tertutup mengasumsikan ada keluhan sakit. Mulailah dengan salam lalu pertanyaan terbuka.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memberi salam lalu langsung memasang headlamp karena pasien sudah menyebut ingin periksa telinga.",
              "feedback": "Kurang tepat. Anamnesis (item 2–4) dan penjelasan tujuan (item 5) harus dilakukan sebelum pemeriksaan fisik.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, mengonfirmasi nama dan usia pasien, lalu bertanya, “Apa yang membuat Bapak ingin memeriksakan telinga?”",
              "feedback": "Tepat. Salam, perkenalan, identitas, dan pertanyaan terbuka sesuai checklist item 1.",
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
          "title": "Riwayat, resume, dan menjelaskan tujuan",
          "narration": "Pasien bekerja sebagai operator call center dan memakai earphone sekitar 8 jam sehari. Ia tidak merasa telinga buntu, nyeri, berdenging, atau keluar cairan.",
          "patient": "“Sebenarnya tidak ada keluhan, Dok. Cuma khawatir saja.”",
          "choices": [
            {
              "id": "b",
              "text": "Mengatakan, “Kalau tidak ada keluhan, tidak perlu banyak tanya. Kita langsung periksa saja.”",
              "feedback": "Kurang tepat. Tanpa keluhan pun riwayat kesehatan dan pola hidup (paparan bising) tetap relevan dan dinilai di checklist.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menanyakan riwayat infeksi telinga, operasi, trauma, keluarga dengan gangguan pendengaran, cara membersihkan telinga, dan kebiasaan volume earphone; lalu meresume dan menjelaskan pemeriksaan dengan lampu kepala, otoskop, dan garpu tala serta meminta izin.",
              "feedback": "Tepat. Riwayat penyakit, keluarga, dan pola hidup tergali (item 3), resume dibuat (item 4), dan tujuan pemeriksaan dijelaskan dengan persetujuan (item 5).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Menggali riwayat dengan lengkap, lalu langsung memeriksa tanpa meresume dan tanpa menjelaskan apa yang akan dilakukan.",
              "feedback": "Kurang lengkap. Resume anamnesis dan penjelasan tujuan pemeriksaan adalah item tersendiri (item 4 dan 5).",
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
          "title": "Persiapan alat dan posisi",
          "narration": "Pasien setuju diperiksa. Anda akan mulai pemeriksaan fisik.",
          "patient": "“Saya duduk di mana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menyiapkan otoskop dan garpu tala 512 Hz, mengenakan headlamp di tengah dahi dan memfokuskan cahayanya, mencuci tangan, lalu duduk berhadapan secara oblique dengan lutut pasien dan pemeriksa bersentuhan.",
              "feedback": "Tepat. Item 6–8 dilakukan dengan benar: alat siap, headlamp terpasang benar, cuci tangan, dan posisi oblique dengan lutut bersentuhan.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Meminta pasien duduk di kursi, lalu pemeriksa berdiri di belakangnya sambil memakai headlamp.",
              "feedback": "Kurang tepat. Checklist meminta duduk berhadapan secara oblique dengan lutut bersentuhan; cuci tangan juga belum dilakukan.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Duduk berhadapan lurus agak jauh, memakai headlamp di atas kepala tanpa mengatur fokus, dan langsung memulai.",
              "feedback": "Kurang tepat. Headlamp harus di tengah dahi dengan cahaya terfokus, dan posisi harus oblique dengan lutut bersentuhan. Cuci tangan terlewat.",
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
          "title": "Inspeksi dan palpasi telinga luar",
          "narration": "Daun telinga kanan dan kiri tampak simetris, kulit utuh, tidak merah atau bengkak.",
          "patient": "“Kalau terasa sakit, saya bilang ya, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Melihat sekilas bagian depan daun telinga, lalu langsung mengambil otoskop.",
              "feedback": "Kurang tepat. Belakang telinga dan daerah preaurikula belum dilihat, dan palpasi (item 10) terlewat.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menginspeksi dengan lengkap, tetapi hanya meraba daun telinga tanpa meraba mastoid, parotis, dan sendi temporomandibular.",
              "feedback": "Kurang lengkap. Checklist meminta palpasi pinna, tulang mastoid, tip mastoid, regio parotis, dan sendi temporomandibular.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Menginspeksi depan dan belakang kedua daun telinga untuk mencari scar, bekas operasi, peradangan, dan pits/sinus; lalu meraba pinna, mastoid, tip mastoid, regio parotis, dan sendi temporomandibular sambil menanyakan nyeri.",
              "feedback": "Tepat. Inspeksi mencakup daerah yang diminta checklist (item 9) dan palpasi lengkap pada lima lokasi (item 10). Hasil: tidak ada kelainan dan tidak nyeri tekan.",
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
          "title": "Otoskopi telinga kanan",
          "narration": "Dengan headlamp, lubang telinga luar tampak bersih. Anda akan memeriksa liang telinga kanan lebih dalam dengan otoskop.",
          "patient": "“Alatnya dimasukkan ke telinga ya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan bahwa hanya ujung alat yang masuk sedikit; memegang otoskop dengan tangan kanan seperti memegang pensil dengan kelingking menempel di pipi pasien, tangan kiri menarik pinna ke posterosuperior, lalu memasukkan spekulum perlahan.",
              "feedback": "Tepat. Tangan kanan untuk telinga kanan, pegangan pensil dengan tumpuan kelingking, dan tarikan posterosuperior pada pasien dewasa (item 11–13).",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Memegang otoskop dengan tangan kiri dan menarik pinna ke posteroinferior dengan tangan kanan.",
              "feedback": "Kurang tepat. Telinga kanan diperiksa dengan tangan kanan, dan pada pasien dewasa pinna ditarik ke posterosuperior. Tarikan posteroinferior untuk balita.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Memegang gagang otoskop dengan kepalan tangan kanan tanpa tumpuan di pipi, lalu mendorong spekulum cukup dalam agar membran timpani cepat terlihat.",
              "feedback": "Kurang tepat. Tanpa tumpuan kelingking, gerakan kepala pasien bisa membuat spekulum melukai liang telinga, dan mendorong terlalu dalam menimbulkan nyeri.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menilai liang telinga dan membran timpani",
          "narration": "Liang telinga kanan lapang, kulit tidak merah, ada sedikit serumen di dinding. Membran timpani utuh, abu-abu mengkilap, dengan refleks cahaya di sekitar jam 5. Telinga kiri kemudian diperiksa dengan tangan kiri dan hasilnya serupa, refleks cahaya di sekitar jam 7.",
          "patient": "“Ada kotorannya, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Menyatakan ada serumen sehingga liang telinga abnormal dan harus dibersihkan.",
              "feedback": "Kurang tepat. Serumen sedikit yang tidak menutupi liang telinga adalah normal dan berfungsi melindungi liang telinga.",
              "scores": {
                "interpretasi": 0,
                "teknik": 1
              },
              "next": "s7"
            },
            {
              "id": "a",
              "text": "Menyimpulkan liang telinga kedua sisi lapang dengan sedikit serumen yang normal, membran timpani utuh dengan refleks cahaya positif (kanan ±jam 5, kiri ±jam 7).",
              "feedback": "Tepat. Serumen sedikit adalah normal; membran timpani utuh, pearly grey, dengan refleks cahaya di kuadran anteroinferior sesuai sisinya (item 14).",
              "scores": {
                "interpretasi": 2,
                "teknik": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "c",
              "text": "Menyatakan refleks cahaya kiri di jam 7 abnormal karena berbeda dari telinga kanan.",
              "feedback": "Kurang tepat. Refleks cahaya normal di kuadran anteroinferior, sehingga posisinya sekitar jam 5 di kanan dan jam 7 di kiri.",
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
          "title": "Tes garpu tala",
          "narration": "Anda menyiapkan garpu tala 512 Hz. Hasil yang didapat: pada tes Rinne kedua telinga, bunyi masih terdengar di depan liang telinga setelah tidak terdengar di mastoid; pada tes Weber bunyi terdengar sama di kedua telinga; pada tes Schwabach bunyi pasien dan pemeriksa sama panjang di kedua telinga.",
          "patient": "“Nanti saya harus bilang apa, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Memukulkan garpu tala ke tepi meja agar bunyinya keras, lalu melakukan ketiga tes.",
              "feedback": "Kurang tepat. Memukul ke benda keras menimbulkan nada tambahan dan bunyi terlalu keras; pukulkan ringan ke benda kenyal.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s8"
            },
            {
              "id": "a",
              "text": "Menjelaskan apa yang harus dilaporkan pasien, menggetarkan garpu tala dengan memukulkannya ringan ke siku, melakukan Rinne, Weber, dan Schwabach dengan benar, lalu menginterpretasikan: Rinne (+) kedua telinga, Weber tanpa lateralisasi, Schwabach sama dengan pemeriksa.",
              "feedback": "Tepat. Teknik dan interpretasi ketiga tes sesuai item 15–17 dan glosarium checklist; hasilnya normal.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "c",
              "text": "Melakukan ketiga tes dengan benar, tetapi menyimpulkan Rinne (+) sebagai tanda gangguan pendengaran konduktif.",
              "feedback": "Kurang tepat. Menurut glosarium, Rinne (+) berarti konduksi udara lebih panjang daripada konduksi tulang, seperti pada telinga normal. Rinne (−) yang mengarah ke gangguan konduktif.",
              "scores": {
                "teknik": 2,
                "interpretasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pemeriksaan selesai. Pasien menunggu penjelasan.",
          "patient": "“Jadi bagaimana telinga saya, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "“Membran timpani intak, refleks cahaya positif, Rinne positif bilateral, Weber tidak ada lateralisasi, Schwabach sama dengan pemeriksa.” Lalu mempersilakan pasien pulang.",
              "feedback": "Kurang tepat. Kesimpulannya benar, tetapi istilah medis tidak dipahami pasien dan edukasi belum diberikan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 2
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Telinga Bapak normal, tapi sebaiknya berhenti total memakai earphone.”",
              "feedback": "Kurang tepat. Edukasi tidak realistis untuk pekerjaan pasien dan tidak menjelaskan hasil per bagian. Cukup anjurkan volume dan durasi yang aman.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“Telinga luar, saluran telinga, dan gendang telinga Bapak kanan dan kiri baik, dan tes pendengaran sederhana tadi hasilnya normal. Supaya tetap baik, pakai earphone dengan volume secukupnya dan sesekali istirahatkan telinga, jangan membersihkan dengan cotton bud, dan periksa lagi bila pendengaran terasa turun atau telinga berdenging. Ada yang ingin ditanyakan?” Lalu mencuci tangan.",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam (item 18), edukasi sesuai pola hidup pasien (item 19), memberi kesempatan bertanya, dan cuci tangan setelah pemeriksaan.",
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
    },
    {
      "id": "telinga-serumen-konduktif",
      "title": "Telinga kanan terasa buntu: serumen dan pola gangguan konduktif",
      "intro": "Pasien perempuan 30 tahun mengeluh telinga kanan terasa buntu dan pendengaran berkurang. Temukan kelainan pada otoskopi dan tes garpu tala, lalu sampaikan dengan bahasa awam.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan dan menggali keluhan",
          "narration": "Pasien duduk sambil sesekali menekan-nekan telinga kanannya.",
          "patient": "“Dok, telinga kanan saya rasanya buntu, suara jadi kurang jelas.”",
          "choices": [
            {
              "id": "a",
              "text": "Memberi salam, memperkenalkan diri, mengonfirmasi identitas, lalu menggali keluhan: sejak kapan, mendadak atau perlahan, ada nyeri, cairan, telinga berdenging, atau pusing berputar.",
              "feedback": "Tepat. Pasien menjawab buntu sejak 3 hari setelah berenang, tanpa nyeri, tanpa cairan, tanpa pusing berputar. Eksplorasi keluhan sesuai item 1–2.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung berkata, “Pasti kotoran telinga, saya lihat dulu ya.”",
              "feedback": "Kurang tepat. Menyimpulkan sebelum anamnesis dan pemeriksaan bisa menyesatkan; gali keluhan dulu.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memberi salam lalu hanya menanyakan, “Sudah berapa hari?”",
              "feedback": "Kurang lengkap. Keluhan penyerta penting (nyeri, cairan, berdenging, pusing berputar) belum digali.",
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
          "title": "Riwayat kesehatan, resume, dan tujuan pemeriksaan",
          "narration": "Pasien biasa membersihkan telinga dengan cotton bud setiap hari. Tidak ada riwayat infeksi atau operasi telinga, dan tidak ada keluarga dengan gangguan pendengaran.",
          "patient": "“Saya sudah coba korek pakai cotton bud, malah makin buntu.”",
          "choices": [
            {
              "id": "b",
              "text": "Menegur pasien, “Ibu salah, cotton bud itu berbahaya,” lalu langsung memeriksa.",
              "feedback": "Kurang tepat. Edukasi diberikan di akhir dengan cara yang menghargai pasien; resume dan penjelasan tujuan pemeriksaan terlewat.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Melengkapi riwayat penyakit, keluarga, dan pola hidup, meresume (“Jadi, telinga kanan terasa buntu sejak 3 hari setelah berenang, tanpa nyeri dan cairan, dan Ibu biasa memakai cotton bud…”), lalu menjelaskan pemeriksaan dan meminta izin.",
              "feedback": "Tepat. Item 3–5 dilakukan: riwayat lengkap, resume sistematis, dan penjelasan tujuan dengan persetujuan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "c",
              "text": "Langsung menyiapkan alat tanpa meresume dan tanpa meminta izin.",
              "feedback": "Kurang tepat. Resume anamnesis dan penjelasan tujuan pemeriksaan adalah item tersendiri di checklist.",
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
          "title": "Persiapan, inspeksi, dan palpasi",
          "narration": "Setelah headlamp terpasang, tangan dicuci, dan posisi oblique dengan lutut bersentuhan, Anda memeriksa telinga luar. Kedua daun telinga dan sekitarnya tampak normal.",
          "patient": "“Telinganya tidak sakit kok, Dok.”",
          "choices": [
            {
              "id": "b",
              "text": "Melewati palpasi karena pasien bilang tidak nyeri.",
              "feedback": "Kurang tepat. Palpasi tetap dinilai di checklist (item 10); nyeri tekan bisa ada walau pasien tidak merasa nyeri spontan.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Menginspeksi depan dan belakang kedua telinga, meraba pinna, mastoid, tip mastoid, parotis, dan sendi temporomandibular, dimulai dari telinga kiri lalu kanan, sambil menanyakan nyeri.",
              "feedback": "Tepat. Inspeksi dan palpasi lengkap (item 9–10); tidak ada nyeri tekan. Memulai dari sisi yang tidak dikeluhkan membantu membandingkan.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Menginspeksi hanya telinga kanan karena keluhan di kanan.",
              "feedback": "Kurang tepat. Kedua telinga diperiksa dan dibandingkan.",
              "scores": {
                "teknik": 1,
                "urutan": 0
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Otoskopi telinga kanan",
          "narration": "Dengan otoskop di tangan kanan dan pinna ditarik ke posterosuperior, tampak massa coklat tua yang padat menutupi seluruh lumen liang telinga kanan. Membran timpani tidak terlihat. Telinga kiri: liang lapang, membran timpani utuh dengan refleks cahaya sekitar jam 7.",
          "patient": "“Kelihatan apa, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Mendorong spekulum lebih dalam untuk menembus serumen agar membran timpani terlihat.",
              "feedback": "Kurang tepat. Tindakan ini menyakitkan, bisa melukai liang telinga, dan justru mendorong serumen lebih dalam.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Mencatat “membran timpani kanan intak” karena pasien tidak nyeri dan tidak ada cairan.",
              "feedback": "Kurang tepat. Membran timpani kanan tidak terlihat sehingga tidak dapat dinilai; menulis “intak” adalah temuan yang dikarang.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Tidak mendorong spekulum lebih dalam; mencatat liang telinga kanan tertutup serumen sehingga membran timpani kanan tidak dapat dinilai, dan telinga kiri dalam batas normal.",
              "feedback": "Tepat. Temuan dicatat apa adanya (item 14). Membran timpani yang tidak terlihat tidak boleh disebut normal, dan spekulum tidak dipakai untuk mendorong serumen.",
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
          "title": "Tes Rinne",
          "narration": "Garpu tala 512 Hz digetarkan ringan pada siku. Di telinga kanan, setelah bunyi di mastoid hilang, garpu tala dipindah ke depan liang telinga dan pasien tidak mendengarnya. Di telinga kiri, pasien masih mendengarnya.",
          "patient": "“Yang kanan sudah tidak terdengar, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menginterpretasikan Rinne kanan (−) dan Rinne kiri (+): di telinga kanan hantaran tulang lebih panjang daripada hantaran udara.",
              "feedback": "Tepat. Sesuai glosarium, Rinne (−) bila konduksi tulang lebih panjang daripada konduksi udara; ini mengarah ke gangguan tipe konduktif di telinga kanan (item 15).",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menginterpretasikan Rinne kanan (+) karena telinga kanan yang dikeluhkan.",
              "feedback": "Kurang tepat. Rinne (+) berarti bunyi masih terdengar di depan liang telinga; di kanan justru tidak terdengar, jadi Rinne kanan (−).",
              "scores": {
                "teknik": 2,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Tidak melakukan Rinne di telinga kanan karena liang telinga tertutup serumen.",
              "feedback": "Kurang tepat. Tes garpu tala tetap dilakukan dan justru membantu menilai jenis gangguan pendengaran akibat sumbatan.",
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
          "title": "Tes Weber dan Schwabach",
          "narration": "Pada tes Weber, pasien mendengar bunyi lebih keras di telinga kanan. Pada tes Schwabach telinga kanan, pemeriksa sudah tidak mendengar bunyi di mastoidnya, sedangkan saat diulang dengan urutan terbalik pasien masih mendengar bunyi di mastoid kanan. Schwabach kiri sama dengan pemeriksa.",
          "patient": "“Aneh, Dok, justru yang kanan yang lebih keras.”",
          "choices": [
            {
              "id": "b",
              "text": "Menginterpretasikan Weber lateralisasi ke kanan sebagai gangguan sensorineural telinga kanan.",
              "feedback": "Kurang tepat. Pada gangguan sensorineural, bunyi Weber terdengar lebih keras di telinga yang sehat. Lateralisasi ke kanan dengan Rinne kanan (−) dan Schwabach kanan memanjang mengarah ke tipe konduktif kanan.",
              "scores": {
                "teknik": 2,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Menyatakan Schwabach kanan memendek karena pemeriksa sudah tidak mendengar bunyi.",
              "feedback": "Kurang tepat. Pasien mendengar lebih lama daripada pemeriksa, jadi Schwabach kanan memanjang, sesuai dengan tipe konduktif.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "a",
              "text": "Menginterpretasikan Weber lateralisasi ke kanan dan Schwabach kanan memanjang; bersama Rinne kanan (−), pola ini sesuai dengan gangguan pendengaran tipe konduktif telinga kanan, sejalan dengan serumen yang menutup liang telinga.",
              "feedback": "Tepat. Ketiga tes saling mendukung (item 16–17). Kesimpulan disebut “sesuai dengan”, bukan diagnosis pasti, dan dikaitkan dengan temuan otoskopi.",
              "scores": {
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
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pemeriksaan selesai. Anda menyimpulkan temuan dan akan menjelaskannya kepada pasien.",
          "patient": "“Jadi telinga saya kenapa, Dok? Apa saya jadi tuli?”",
          "choices": [
            {
              "id": "b",
              "text": "“Telinga Ibu ada gangguan pendengaran konduktif kanan, Rinne negatif dan Weber lateralisasi ke kanan.” Lalu mempersilakan pasien pulang.",
              "feedback": "Kurang tepat. Istilah medis tidak dipahami pasien, kekhawatiran pasien tentang tuli tidak dijawab, dan edukasi serta rencana lanjutan tidak disampaikan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "a",
              "text": "“Saluran telinga kanan Ibu tertutup kotoran telinga yang mengeras, jadi gendang telinganya belum bisa dilihat. Tes garpu tala menunjukkan suara terhambat masuk lewat saluran telinga, lebih cocok dengan sumbatan itu daripada gangguan saraf pendengaran. Kotoran ini perlu dibersihkan oleh dokter dengan alat yang sesuai, lalu gendang telinga diperiksa ulang. Sementara itu jangan dikorek dengan cotton bud atau benda lain dan jaga telinga tetap kering. Segera periksa bila muncul nyeri atau keluar cairan. Ada yang ingin ditanyakan?” Lalu mencuci tangan.",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam dan menenangkan tanpa memastikan diagnosis (item 18), perlunya penanganan lanjutan oleh dokter disampaikan sesuai keterbatasan (item 20), dan edukasi sederhana relevan dengan kebiasaan pasien (item 19).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "“Ini cuma kotoran, nanti di rumah dikorek lebih dalam saja pakai cotton bud supaya keluar.”",
              "feedback": "Kurang tepat. Mengorek dengan cotton bud justru mendorong serumen lebih dalam dan bisa melukai liang telinga. Serumen yang menyumbat perlu dibersihkan oleh dokter.",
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
      "id": "osce-fase-1-telinga",
      "title": "OSCE FASE 1 Pemeriksaan Telinga",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi masalah pasien",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i3",
          "name": "Eksplorasi Riwayat Kesehatan pasien (Riwayat penyakit pasien, riwayat penyakit keluarga pasien, riwayat pola hidup pasien)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i4",
          "name": "Melakukan resume anamnesis dengan sistematis",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i5",
          "name": "Menjelaskan tujuan dilakukan pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i6",
          "name": "Persiapkan alat dan mengenakan headlamp dengan benar",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Posisi duduk sesuai (pasien dan pemeriksa duduk berhadapan dengan posisi oblique dimana lutut pasien dengan pemeriksa bersentuhan)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Inspeksi daun telinga dan sekitarnya (scar, bekas luka operasi, inflamasi, pits/ sinus)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Palpasi pinna, tulang mastoid, tip mastoid, regio parotis, sendi temporomandibular untuk mengetahui adanya nyeri dan tenderness.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Pemeriksaan telinga luar sampai membrane timpani menggunakan headlamp sedangkan liang telinga dalam sampai membrane timpani menggunakan otoskop.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Pada pemeriksaan otoskop, memegang otoskop seperti memegang pensil, jari kelingking menyentuh wajah/pipi.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Saat pemeriksaan kanalis auditorius eksternus dan membrane timpani, telinga kanan pasien diperiksa menggunakan tangan kanan pemeriksa dan telinga kiri diperiksa menggunakan tangan kiri pemeriksa sedangkan tangan lainnya menarik pinna kearah posterosuperior pada pasien dewasa atau menarik kearah posteroinferior pada pasien balita.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i14",
          "name": "Lakukan identifikasi kondisi canalis auditorius eksternus dan membrane timpani.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i15",
          "name": "Melakukan pemeriksaan Tes Rinne (menggunakan garpu tala 512 Hz) dan interpretasi hasil",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i16",
          "name": "Melakukan pemeriksaan Tes Weber (menggunakan garpu tala 512 Hz) dan interpretasi hasil",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i17",
          "name": "Melakukan pemeriksaan Tes Schwabach (menggunakan garpu tala 512 Hz) dan interpretasi hasil",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i18",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i19",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i20",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 3 (Pemeriksaan Telinga) untuk peserta .pdf",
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
      "title": "Checklist OSCE Fase I – Pemeriksaan Telinga (2024)",
      "url": "https://drive.google.com/file/d/1piuoA8wh999oeY-mRfcNVKKhy_zYsmmF/view"
    },
    {
      "title": "Pemeriksaan THT – Checklist Telinga (2022)",
      "url": "https://drive.google.com/file/d/1Wu7M5N1oZ9sKsenjbhweXfj_8qc4HElR/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 3 – IPM 3 – Pemeriksaan Telinga (2021), termasuk glosarium tes Rinne, Weber, dan Schwabach",
      "url": "https://drive.google.com/file/d/1G892N8giCZ3WPaojk82X52Y4CKi4hHOR/view"
    }
  ]
};

export default content;

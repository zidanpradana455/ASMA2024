// Konten skill radiologi-dasar. Pretest, materi, dan simulasi dari content-src/konten/radiologi-dasar.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Menurut prinsip “rule of two”, proyeksi standar foto polos ekstremitas adalah …",
      "options": [
        "Satu proyeksi AP saja, karena dosis radiasi lebih kecil",
        "Dua proyeksi oblik kanan dan kiri",
        "Dua proyeksi yang saling tegak lurus: AP dan lateral",
        "Proyeksi lateral saja bila pasien kesakitan"
      ],
      "answer": 2,
      "explanation": "Standarnya dua proyeksi, AP dan lateral. Proyeksi oblik dapat ditambahkan bila perlu. Satu proyeksi saja bisa melewatkan fraktur atau dislokasi yang hanya tampak pada proyeksi lain."
    },
    {
      "id": "q2",
      "question": "Mengapa foto tulang panjang sebaiknya mencakup sendi proksimal dan distal?",
      "options": [
        "Untuk melihat ada tidaknya dislokasi sendi",
        "Agar dosis radiasi tersebar merata",
        "Karena kaset film selalu berukuran besar",
        "Untuk membandingkan sisi kanan dan kiri"
      ],
      "answer": 0,
      "explanation": "Rule of two juga berarti dua sendi (proksimal dan distal), yang dianjurkan untuk melihat dislokasi. Perbandingan kanan dan kiri adalah bagian “dua sisi”."
    },
    {
      "id": "q3",
      "question": "Pada foto polos, densitas yang tampak paling hitam (hiperlusen) adalah …",
      "options": [
        "Tulang",
        "Logam",
        "Cairan",
        "Udara"
      ],
      "answer": 3,
      "explanation": "Urutan dari paling hitam ke paling putih: udara (hiperlusen), lemak (radiolusen), cairan/jaringan lunak (intermediate), tulang (radioopak), dan logam (hiperradioopak)."
    },
    {
      "id": "q4",
      "question": "Modalitas radiologi mana yang tidak memakai radiasi pengion?",
      "options": [
        "Foto polos (x-ray)",
        "CT scan",
        "MRI",
        "Fluoroskopi"
      ],
      "answer": 2,
      "explanation": "Modalitas non-pengion adalah USG dan MRI. Foto polos, fluoroskopi, CT scan, dan kedokteran nuklir memakai radiasi pengion."
    },
    {
      "id": "q5",
      "question": "Sebelum menilai gambar, apa yang wajib diperiksa pada foto rontgen?",
      "options": [
        "Merek alat rontgen dan nama radiografer",
        "Identitas (nama, umur/tanggal lahir, tanggal pemeriksaan), marker sisi, dan proyeksi",
        "Ukuran film dan jenis kasetnya",
        "Hanya nama pasien, karena tanggal tidak berpengaruh"
      ],
      "answer": 1,
      "explanation": "Identitas foto, marker sisi (R/L), dan proyeksi dicocokkan dengan pasien sebelum interpretasi. Ini langkah kritis: foto milik pasien lain atau sisi yang tertukar menghasilkan kesimpulan yang salah."
    },
    {
      "id": "q6",
      "question": "Tanda bahwa eksposur foto polos tulang cukup adalah …",
      "options": [
        "Trabekula tulang dan jaringan lunak sama-sama terlihat",
        "Seluruh foto tampak putih merata",
        "Tulang tampak hitam pekat",
        "Jaringan lunak tidak terlihat sama sekali"
      ],
      "answer": 0,
      "explanation": "Pada eksposur yang cukup, pola trabekula di dalam tulang dan bayangan jaringan lunak di sekitarnya dapat dinilai. Bila salah satunya tidak terlihat, foto kurang atau terlalu terekspos."
    },
    {
      "id": "q7",
      "question": "Gambaran radioopak (putih) tulang pada foto polos terutama disebabkan oleh …",
      "options": [
        "Kandungan air tulang",
        "Kandungan bahan anorganik, terutama kalsium fosfat",
        "Sumsum tulang yang berisi lemak",
        "Periosteum yang tebal"
      ],
      "answer": 1,
      "explanation": "Tulang tersusun dari ± 25% air, 30% bahan organik, dan 45% bahan anorganik (kalsium fosfat 85%, kalsium karbonat 15%). Bahan anorganik inilah yang membuat tulang radioopak."
    },
    {
      "id": "q8",
      "question": "Pada foto lutut anak 12 tahun tampak garis radiolusen di antara epifisis dan metafisis. Interpretasi yang tepat adalah …",
      "options": [
        "Garis fraktur epifisis",
        "Dislokasi sendi lutut",
        "Kualitas foto buruk karena gerak",
        "Lempeng epifisis (physis) yang masih terbuka, normal sesuai usia"
      ],
      "answer": 3,
      "explanation": "Pada anak, lempeng pertumbuhan (physis) tampak sebagai garis radiolusen antara epifisis dan metafisis. Inilah alasan checklist meminta struktur dinilai sesuai usia, agar physis tidak dikira fraktur."
    },
    {
      "id": "q9",
      "question": "Pasien jatuh dengan tangan terulur dan nyeri di tengah lengan bawah kanan. Foto yang paling tepat diminta adalah …",
      "options": [
        "Foto manus dextra AP saja",
        "Foto shoulder joint dextra AP dan lateral",
        "Foto antebrachii dextra AP dan lateral, mencakup sendi siku dan pergelangan tangan",
        "CT scan kepala"
      ],
      "answer": 2,
      "explanation": "Jenis, regio, dan sisi disesuaikan dengan temuan klinis: antebrachii kanan. Dua proyeksi tegak lurus dan dua sendi (siku dan pergelangan tangan) dimasukkan sesuai rule of two."
    },
    {
      "id": "q10",
      "question": "Cara menyampaikan hasil foto kepada pasien yang paling tepat adalah …",
      "options": [
        "“Tampak diskontinuitas korteks diafisis radius dekstra 1/3 tengah.”",
        "“Ada retakan di tulang lengan bawah kanan Bapak bagian tengah, tetapi posisinya masih lurus dan sendinya baik. Bisa Bapak ulangi apa yang saya sampaikan?”",
        "“Nanti dokter yang menjelaskan, saya hanya membaca fotonya.”",
        "“Fotonya jelek, jadi tidak bisa disimpulkan.”"
      ],
      "answer": 1,
      "explanation": "Kepada pasien, hasil disampaikan runtut dengan bahasa awam tanpa istilah teknis, lalu pemahamannya dicek. Istilah radiologis dipakai saat melapor kepada penguji."
    }
  ],
  "materi": {
    "alat": [
      "Foto rontgen yang ditampilkan penguji (dua proyeksi, AP dan lateral)",
      "Negatoskop atau layar penampil foto",
      "Cairan hand rub"
    ],
    "topics": [
      {
        "id": "membuka-keluhan",
        "title": "Tugas stase, membuka konsultasi, menggali keluhan, dan persetujuan",
        "body": "Stase ini berlangsung 10 menit, dengan instruksi dibaca 30 detik saat berpindah stase; targetkan selesai dalam 9 menit. Tugasnya: menggali keluhan pasien secara singkat, menentukan jenis pemeriksaan radiologi beserta regio dan proyeksinya, menginterpretasikan foto yang ditampilkan penguji, lalu menyampaikan hasilnya kepada pasien. Regio yang diujikan biasanya hanya satu dan diacak, bisa ekstremitas atas atau ekstremitas bawah, jadi latih keduanya.\n\nBuka dengan hand rub, salam, perkenalan diri, dan konfirmasi identitas (nama lengkap dan tanggal lahir atau usia). Gali keluhan secara singkat dengan pertanyaan terbuka lalu terarah: bagaimana mekanisme cederanya, kapan terjadi, di mana lokasi nyerinya, apakah masih bisa menggerakkan atau menumpu, dan apa yang sudah dilakukan.\n\nJelaskan dengan bahasa awam alasan foto rontgen (melihat apakah ada patah tulang atau pergeseran sendi) dan caranya (berbaring atau duduk, bagian yang sakit difoto dari dua arah, tidak nyeri, berlangsung singkat). Tanggapi kekhawatiran pasien, misalnya soal radiasi: foto polos memakai dosis kecil dan hanya bagian yang diperlukan yang difoto. Pada perempuan usia subur, tanyakan kemungkinan hamil. Akhiri dengan meminta persetujuan.",
        "steps": [
          "Melakukan hand rub sebelum kontak dengan pasien",
          "Memberi salam, memperkenalkan diri, dan mengonfirmasi nama lengkap serta tanggal lahir/usia",
          "Menanyakan mekanisme cedera dan waktu kejadian",
          "Menanyakan lokasi nyeri dan kemampuan menggerakkan/menumpu",
          "Menanyakan usaha yang sudah dilakukan",
          "Menjelaskan alasan dan cara foto rontgen dengan bahasa awam",
          "Menanggapi kekhawatiran pasien dan meminta persetujuan"
        ],
        "keyPoints": [
          "Identifikasi pasien (butir 1) dan penjelasan disertai persetujuan (butir 3) adalah langkah kritis.",
          "Nilai 3 di butir 2 membutuhkan minimal 4 unsur keluhan yang relevan.",
          "Komponen penunjang (menentukan dan membaca foto) berbobot paling besar, 55% dari blueprint."
        ]
      },
      {
        "id": "modalitas-densitas",
        "title": "Modalitas radiologi dan prinsip foto polos",
        "body": "Modalitas radiologi dibagi berdasarkan pemakaian radiasi pengion. Modalitas pengion: foto polos (x-ray), fluoroskopi, CT scan, dan kedokteran nuklir (termasuk SPECT dan PET). Modalitas non-pengion: USG dan MRI. Ada juga modalitas hibrid yang menggabungkan keduanya, misalnya PET/CT dan SPECT/CT.\n\nFoto polos memakai sinar-x yang menembus tubuh lalu mengenai kaset. Jaringan yang lebih tebal dan yang nomor atomnya lebih tinggi menyerap lebih banyak sinar-x, sehingga tampak lebih putih. Dari sini terbentuk lima densitas: udara (hiperlusen, paling hitam), lemak (radiolusen), cairan atau jaringan lunak (densitas intermediate), tulang (radioopak), dan logam (hiperradioopak, paling putih).\n\nTulang radioopak karena kandungan bahan anorganiknya. Tulang tersusun dari sekitar 25% air, 30% bahan organik, dan 45% bahan anorganik (kalsium fosfat 85% dan kalsium karbonat 15%).\n\nModalitas lain secara singkat. Fluoroskopi memakai sinar-x secara real-time untuk melihat gerakan dan kontras. CT scan menghasilkan irisan transversal yang bisa direkonstruksi ke bidang lain atau 3D; densitasnya diukur dalam Hounsfield unit (udara −1000, air 0). USG memakai gelombang suara frekuensi tinggi (2–10 MHz). MRI memakai medan magnet kuat (0,5–7 Tesla) dan pulsa radiofrekuensi, dan unggul untuk jaringan lunak seperti saraf, otot, tendon, dan ligamen.",
        "keyPoints": [
          "Pengion: foto polos, fluoroskopi, CT scan, kedokteran nuklir. Non-pengion: USG, MRI.",
          "Lima densitas foto polos, dari hitam ke putih: udara, lemak, cairan, tulang, logam.",
          "Foto polos tetap penting untuk fraktur dan dislokasi, lesi tulang, pemantauan penyakit, dan panduan biopsi.",
          "Dalam kegawatdaruratan, foto polos dan USG cepat dan tersedia luas; CT scan dipilih untuk trauma kepala atau trauma multipel."
        ],
        "images": [
          {
            "src": "/materi/radiologi-dasar/densitas-prinsip.webp",
            "alt": "Diagram dua bagian: kiri, jaringan makin tebal menyerap makin banyak sinar-x sehingga densitas di film makin putih; kanan, paru, jaringan lunak, dan tulang menghasilkan densitas hitam, abu-abu, dan putih",
            "caption": "Densitas di film dipengaruhi tebal jaringan dan nomor atom jaringan: paru tampak hitam, jaringan lunak abu-abu, tulang putih.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 142",
            "width": 1014,
            "height": 475
          },
          {
            "src": "/materi/radiologi-dasar/densitas-skala.webp",
            "alt": "Skala lima kotak dari hitam ke putih: udara hiperlusen, lemak radiolusen, cairan densitas intermediate, tulang radioopak, logam hiperradioopak",
            "caption": "Lima densitas foto polos: udara (hiperlusen), lemak (radiolusen), cairan (intermediate), tulang (radioopak), logam (hiperradioopak).",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 142",
            "width": 497,
            "height": 290
          }
        ]
      },
      {
        "id": "memilih-pemeriksaan",
        "title": "Menentukan jenis, regio, sisi, dan proyeksi (rule of two)",
        "body": "Pilihan pemeriksaan bergantung pada kasus, kondisi klinis, dan alat yang tersedia. Untuk cedera ekstremitas, pemeriksaan awal yang sesuai adalah foto polos. Sebutkan kepada penguji jenis pemeriksaan, regio, sisi, dan proyeksinya, misalnya “foto polos antebrachii dextra proyeksi AP dan lateral”.\n\nRegio dipilih dari lokasi nyeri dan temuan klinis: shoulder joint, humerus, elbow joint, antebrachii, wrist joint, atau manus untuk ekstremitas atas; pelvis, femur, genu, cruris, ankle joint, atau pedis untuk ekstremitas bawah. Selalu sebutkan sisinya (dextra atau sinistra).\n\nIkuti prinsip rule of two. Dua proyeksi: AP dan lateral yang saling tegak lurus, dengan proyeksi oblik sebagai tambahan bila perlu. Dua sendi: sendi proksimal dan distal ikut terfoto, terutama untuk melihat dislokasi. Dua sisi: kanan dan kiri untuk perbandingan bila diperlukan. Dua waktu: foto lama dan baru untuk evaluasi berkala.\n\nPermintaan pemeriksaan radiologi memuat identitas pasien (nama, nomor rekam medis, jenis kelamin, usia), identitas dokter pengirim (nama, alamat, nomor kontak), kondisi klinis pasien, dan jenis pemeriksaan yang diminta.",
        "steps": [
          "Menentukan jenis pemeriksaan sesuai kasus (foto polos untuk cedera ekstremitas)",
          "Menentukan regio sesuai lokasi nyeri dan temuan klinis",
          "Menyebutkan sisi (dextra/sinistra)",
          "Menyebutkan dua proyeksi tegak lurus (AP dan lateral) beserta alasannya"
        ],
        "keyPoints": [
          "Dua proyeksi: AP dan lateral (oblik sebagai tambahan).",
          "Dua sendi: proksimal dan distal, untuk melihat dislokasi.",
          "Dua sisi: kanan dan kiri, untuk perbandingan.",
          "Dua waktu: foto lama dan baru, untuk evaluasi berkala."
        ]
      },
      {
        "id": "identitas-kualitas",
        "title": "Identitas dan kualitas foto",
        "body": "Sebelum menilai gambar, periksa identitas foto: nama, umur atau tanggal lahir, dan tanggal pemeriksaan, lalu cocokkan dengan pasien. Periksa marker sisi (R atau L) dan proyeksinya. Bila identitas tidak cocok, jangan menginterpretasikan foto itu; minta foto yang sesuai. Ini langkah kritis (butir 6).\n\nKemudian nilai kualitas foto (butir 7, juga langkah kritis). Cakupan: seluruh tulang yang diperiksa terlihat beserta sendi proksimal dan distalnya. Eksposur: trabekula tulang dan jaringan lunak sama-sama terlihat. Posisi: tidak terotasi, sehingga proyeksi AP dan lateral benar-benar saling tegak lurus.\n\nSampaikan kepada penguji, misalnya “Foto antebrachii dextra proyeksi AP dan lateral atas nama Tn. B, 30 tahun, tanggal hari ini, marker R sesuai. Kedua sendi tercakup, eksposur cukup, tidak terotasi; foto layak dinilai.”",
        "steps": [
          "Mencocokkan nama, umur/tanggal lahir, dan tanggal pemeriksaan pada foto dengan pasien",
          "Memeriksa marker sisi (R/L) dan proyeksi",
          "Menilai cakupan: seluruh tulang beserta sendi proksimal dan distal",
          "Menilai eksposur: trabekula dan jaringan lunak terlihat",
          "Menilai posisi: tidak terotasi"
        ],
        "keyPoints": [
          "Identitas tidak cocok berarti foto tidak boleh diinterpretasikan.",
          "Marker sisi yang tertukar bisa membuat kesimpulan tertukar kanan–kiri.",
          "Foto yang tidak mencakup kedua sendi bisa melewatkan dislokasi."
        ]
      },
      {
        "id": "membaca-foto",
        "title": "Membaca foto: tulang, sendi, dan jaringan lunak",
        "body": "Biasakan urutan baca yang sama setiap kali: identitas, kualitas foto, tulang (korteks dan densitas), sendi, lalu jaringan lunak, pada kedua proyeksi.\n\nTulang. Telusuri korteks dan kontur setiap tulang dari proksimal ke distal, pada proyeksi AP lalu lateral. Korteks normal tampak sebagai garis putih yang utuh dan halus. Fraktur tampak sebagai diskontinuitas korteks atau garis fraktur. Nilai densitas tulang dan pola trabekula, serta struktur sesuai usia: pada anak, lempeng epifisis (physis) masih terbuka dan tampak sebagai garis radiolusen antara epifisis dan metafisis, jangan dikira fraktur. Kenali bagian tulang panjang: epifisis, physis atau garis epifisis, metafisis, dan diafisis dengan korteks dan kavitas medularisnya.\n\nSendi. Nilai celah sendi (lebar dan rata), permukaan sendi, kesegarisan (alignment), dan ada tidaknya dislokasi, pada sendi proksimal dan distal di kedua proyeksi. Beberapa garis bantu: pada siku lateral, anterior humeral line normalnya melewati capitulum, dan garis sumbu radius proksimal mengarah ke capitulum; pada pelvis, garis Shenton membentuk lengkung yang mulus; pada ankle, celah sendi di sekeliling talus (mortise) tampak rata.\n\nJaringan lunak. Nilai pembengkakan, benda asing radioopak, dan gambaran udara di jaringan lunak.",
        "steps": [
          "Menelusuri korteks dan kontur tiap tulang dari proksimal ke distal pada AP dan lateral",
          "Menilai densitas tulang dan pola trabekula",
          "Menilai struktur sesuai usia (lempeng epifisis terbuka atau menutup)",
          "Menilai celah sendi, permukaan sendi, alignment, dan dislokasi pada sendi proksimal dan distal",
          "Menilai jaringan lunak: pembengkakan, benda asing radioopak, gambaran udara"
        ],
        "keyPoints": [
          "Fraktur: diskontinuitas korteks atau garis fraktur.",
          "Physis yang terbuka pada anak adalah normal, bukan fraktur.",
          "Selalu nilai kedua proyeksi; fraktur bisa hanya tampak pada salah satunya.",
          "Jaringan lunak sering terlewat: cari bengkak, benda asing, dan udara."
        ],
        "images": [
          {
            "src": "/materi/radiologi-dasar/lokus-tulang.webp",
            "alt": "Dua foto rontgen berlabel: lutut dengan label epiphyseal line, epiphysis, subarticular, articular cartilage, metaphysis, diaphysis; dan tibia anak dengan label epiphysis, physis, metaphysis, diaphysis, medullary cavity, diaphyseal cortex, periosteum, articular cartilage",
            "caption": "Bagian tulang panjang: epifisis, physis/garis epifisis, metafisis, diafisis, korteks, dan kavitas medularis. Pada foto kanan (anak), physis masih terbuka.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 145",
            "width": 977,
            "height": 436
          }
        ]
      },
      {
        "id": "radioanatomi-atas",
        "title": "Radioanatomi ekstremitas atas",
        "body": "Regio yang diujikan diacak, jadi kenali radioanatomi normal tiap regio ekstremitas atas pada proyeksi AP dan lateral.\n\nShoulder joint: humerus proksimal (caput, collum anatomicum, collum chirurgicum, tuberculum majus dan minus), cavitas glenoidalis, processus coracoideus, acromion, dan clavicula. Elbow joint dan antebrachii: humerus distal (capitulum, trochlea, fossa olecrani), olecranon ulna, caput, collum, dan tuberositas radius; pada foto lateral, perhatikan anterior humeral line dan garis sumbu radius proksimal.\n\nWrist joint: radius dan ulna distal serta tulang karpal, yaitu scaphoid, lunate, triquetrum, pisiform di baris proksimal, dan trapezium, trapezoid, capitate, hamate (dengan hamulusnya) di baris distal. Manus: karpal, metakarpal, dan falang.",
        "keyPoints": [
          "Antebrachii: foto harus mencakup sendi siku dan pergelangan tangan.",
          "Siku lateral: anterior humeral line normalnya melewati capitulum.",
          "Karpal baris proksimal: scaphoid, lunate, triquetrum, pisiform. Baris distal: trapezium, trapezoid, capitate, hamate."
        ],
        "images": [
          {
            "src": "/materi/radiologi-dasar/bahu.webp",
            "alt": "Dua foto rontgen bahu berlabel: acromion, clavicle, coracoid process, greater dan lesser tubercle, glenoid cavity, infraglenoid tubercle, anatomical neck, surgical neck, humerus, scapula",
            "caption": "Shoulder joint.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 146",
            "width": 1013,
            "height": 479
          },
          {
            "src": "/materi/radiologi-dasar/siku.webp",
            "alt": "Foto rontgen lengan bawah dan siku proyeksi lateral dan AP berlabel ulna, radius, humerus, capitulum, trochlea, olecranon, olecranon fossa, tuberositas, collum dan caput radius; serta foto siku lateral dengan anterior humeral line dan proximal radial line",
            "caption": "Elbow joint dan antebrachii. Kanan: anterior humeral line dan garis sumbu radius proksimal pada foto siku lateral.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 146",
            "width": 1014,
            "height": 734
          },
          {
            "src": "/materi/radiologi-dasar/pergelangan-tangan.webp",
            "alt": "Foto rontgen pergelangan tangan AP berlabel metacarpal, hamulus of hamate, hamate, pisiform, triquetrum, lunate, ulna, trapezium, trapezoid, capitate, scaphoid, radius",
            "caption": "Wrist joint dan tulang karpal.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 147",
            "width": 976,
            "height": 508
          },
          {
            "src": "/materi/radiologi-dasar/manus.webp",
            "alt": "Foto rontgen tangan berlabel phalanges, metacarpals, carpals, radius dan ulna",
            "caption": "Manus: falang, metakarpal, karpal, radius dan ulna.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 147",
            "width": 521,
            "height": 508
          }
        ]
      },
      {
        "id": "radioanatomi-bawah",
        "title": "Radioanatomi pelvis dan ekstremitas bawah",
        "body": "Pelvis: ilium, sacrum dan sendi sakroiliaka, acetabulum, caput femur, ramus pubis superior dan inferior, ischium, foramen obturatum, dan simfisis pubis. Garis bantu yang perlu dikenali: garis iliopektinea, garis ilioiskia, garis arkuata sakrum, dan garis Shenton. Garis Shenton normalnya membentuk lengkung mulus dari sisi bawah collum femur ke tepi atas foramen obturatum.\n\nGenu: femur distal dengan kondilus dan fossa interkondilaris, plateau tibia medial dan lateral, spina tibia, tuberositas tibia, fibula, dan patella (paling jelas pada proyeksi lateral).\n\nAnkle joint: tibia dan fibula distal (malleolus medial dan lateral, plafond), talus, dan celah sendi di sekeliling talus (mortise) yang normalnya rata; pada proyeksi lateral tampak calcaneus, sendi talokalkaneal, dan sendi tarsal transversal. Pedis: talus, calcaneus, navicular, cuboid, cuneiforme, metatarsal, falang, dan tulang sesamoid.",
        "keyPoints": [
          "Cruris: foto harus mencakup sendi lutut dan pergelangan kaki.",
          "Ankle: celah sendi mortise normalnya rata di sekeliling talus.",
          "Pelvis: garis Shenton normalnya lengkung yang mulus."
        ],
        "images": [
          {
            "src": "/materi/radiologi-dasar/pelvis-anatomi.webp",
            "alt": "Foto rontgen pelvis AP berlabel ilium, sacrum, sacroiliac joint, sacral struts, acetabulum, femoral head, superior pubic ramus, ischium, inferior pubic ramus, obturator foramen, pubic symphysis",
            "caption": "Pelvis AP: struktur tulang.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 148",
            "width": 786,
            "height": 634
          },
          {
            "src": "/materi/radiologi-dasar/pelvis-garis.webp",
            "alt": "Foto rontgen pelvis AP dengan garis putus-putus merah: sacral arcuate lines, iliopectineal line, ilioischial line, dan Shenton's line",
            "caption": "Pelvis AP: garis arkuata sakrum, iliopektinea, ilioiskia, dan Shenton.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 148",
            "width": 788,
            "height": 634
          },
          {
            "src": "/materi/radiologi-dasar/genu.webp",
            "alt": "Foto rontgen lutut AP dan lateral berlabel femur, intercondylar notch, lateral dan medial tibial spine, medial dan lateral tibial plateau, tibia, fibula, patella, femoral condyle, tibial tuberosity",
            "caption": "Genu AP dan lateral.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 149",
            "width": 940,
            "height": 634
          },
          {
            "src": "/materi/radiologi-dasar/ankle-lateral.webp",
            "alt": "Foto rontgen pergelangan kaki lateral berlabel tibia, fibula, talus, calcaneus, talocalcaneal joint, transverse tarsal joint, navicular, cuboid",
            "caption": "Ankle joint lateral.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 149",
            "width": 628,
            "height": 634
          },
          {
            "src": "/materi/radiologi-dasar/ankle-ap.webp",
            "alt": "Dua foto rontgen pergelangan kaki AP berlabel lateral malleolus, medial malleolus, plafond, dan ankle mortise yang ditandai garis merah",
            "caption": "Ankle joint AP: malleolus, plafond, dan mortise.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 150",
            "width": 921,
            "height": 634
          },
          {
            "src": "/materi/radiologi-dasar/pedis.webp",
            "alt": "Foto rontgen kaki lateral dan AP berlabel talus, calcaneus, navicular, cuneiforms, cuboid, metatarsal, falang proksimal, tengah, dan distal, serta sesamoid",
            "caption": "Pedis lateral dan AP.",
            "credit": "Gambar: Basic Radiological Interpretation Skill, Blok I.1 (2026), hlm. 150",
            "width": 976,
            "height": 524
          }
        ]
      },
      {
        "id": "menyimpulkan-menyampaikan",
        "title": "Menyimpulkan ke penguji dan menyampaikan ke pasien",
        "body": "Simpulkan kepada penguji dengan deskripsi radiologis yang runtut: jenis pemeriksaan, regio, sisi, proyeksi, temuan (tulang, sendi, jaringan lunak), lalu kesan. Contoh normal: “Foto polos ankle joint sinistra proyeksi AP dan lateral. Korteks tibia, fibula, dan talus utuh, densitas dan trabekula normal, lempeng epifisis sudah menutup. Celah sendi rata, alignment baik, tidak ada dislokasi. Tampak pembengkakan jaringan lunak ringan di sisi lateral, tanpa benda asing atau udara. Kesan: tidak tampak fraktur maupun dislokasi.”\n\nContoh abnormal: “Foto polos antebrachii dextra proyeksi AP dan lateral. Tampak diskontinuitas korteks dengan garis fraktur transversal pada 1/3 tengah diafisis radius dextra, alignment baik. Ulna utuh. Sendi siku dan pergelangan tangan tidak tampak dislokasi. Pembengkakan jaringan lunak di sekitarnya. Kesan: fraktur transversal 1/3 tengah diafisis radius dextra.”\n\nKepada pasien, sampaikan dengan bahasa awam tanpa istilah teknis, misalnya “Tidak tampak tulang yang patah atau sendi yang bergeser; yang bengkak adalah jaringan lunaknya.” Bila ada patah tulang, sampaikan apa adanya dan sarankan penanganan lanjutan oleh dokter. Pastikan pasien memahami dengan memintanya mengulang inti hasil, beri kesempatan bertanya, lalu lakukan hand rub.",
        "steps": [
          "Menyebut jenis, regio, sisi, dan proyeksi",
          "Menyebut temuan tulang, sendi, dan jaringan lunak secara runtut",
          "Menyimpulkan kesan",
          "Menyampaikan hasil kepada pasien dengan bahasa awam",
          "Memastikan pemahaman pasien dan memberi kesempatan bertanya",
          "Melakukan hand rub setelah kontak"
        ],
        "keyPoints": [
          "Ke penguji: istilah radiologis, runtut, diakhiri kesan.",
          "Ke pasien: bahasa awam, cek pemahaman."
        ]
      },
      {
        "id": "kesalahan",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Kesalahan paling mahal adalah langkah kritis: tidak mengonfirmasi identitas pasien, tidak menjelaskan alasan dan cara foto atau tidak meminta persetujuan, langsung membaca gambar tanpa mencocokkan identitas, marker, dan proyeksi foto, tidak menilai kualitas foto, dan melewatkan kebersihan tangan.\n\nKesalahan lain yang sering terjadi: meminta satu proyeksi saja, lupa menyebut sisi, memilih regio yang tidak mencakup kedua sendi, hanya membaca satu proyeksi, mengira physis anak sebagai fraktur, melupakan jaringan lunak, dan menyampaikan hasil kepada pasien dengan istilah radiologis. Karena regio diacak, jangan hanya berlatih satu regio.",
        "redFlag": true,
        "keyPoints": [
          "Membaca foto tanpa mencocokkan identitas, marker sisi, dan proyeksi (langkah kritis).",
          "Tidak menilai cakupan, eksposur, dan rotasi (langkah kritis).",
          "Meminta satu proyeksi saja atau lupa menyebut sisi.",
          "Hanya membaca satu proyeksi atau tidak menilai sendi proksimal dan distal.",
          "Mengira lempeng epifisis yang terbuka sebagai garis fraktur.",
          "Lupa menilai jaringan lunak (bengkak, benda asing, udara).",
          "Berlatih hanya ekstremitas atas atau hanya ekstremitas bawah."
        ]
      }
    ]
  },
  "simulasi": [
    {
      "id": "ankle-normal",
      "title": "Ekstremitas bawah: terkilir pergelangan kaki, foto normal",
      "intro": "Seorang perempuan 22 tahun datang karena pergelangan kaki kirinya terkilir saat turun tangga. Tugas Anda: gali keluhan singkat, tentukan pemeriksaan radiologi yang diperlukan, interpretasikan foto yang ditampilkan penguji, dan sampaikan hasilnya kepada pasien.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka konsultasi",
          "narration": "Pasien duduk sambil memegangi pergelangan kaki kirinya.",
          "patient": "“Permisi, Dok. Kaki saya sakit sekali.”",
          "choices": [
            {
              "id": "a",
              "text": "Melakukan hand rub, memberi salam, memperkenalkan diri, lalu mengonfirmasi nama lengkap dan tanggal lahir pasien.",
              "feedback": "Tepat. Kebersihan tangan dan identifikasi dua penanda adalah langkah kritis di awal stase.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung menanyakan kaki mana yang sakit tanpa memperkenalkan diri.",
              "feedback": "Kurang tepat. Mulailah dengan hand rub, salam, perkenalan, dan konfirmasi nama lengkap serta tanggal lahir.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memberi salam dan memperkenalkan diri, tetapi hanya menanyakan nama panggilan.",
              "feedback": "Belum lengkap. Identitas dikonfirmasi dengan nama lengkap dan tanggal lahir/usia, dan hand rub dilakukan sebelum kontak.",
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
          "title": "Menggali keluhan",
          "narration": "Anda perlu menggali keluhan secara singkat.",
          "patient": "“Tadi pagi saya salah injak waktu turun tangga.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan bagaimana kakinya terpelintir, jam berapa kejadiannya, bagian mana yang paling nyeri, apakah masih bisa berjalan atau menumpu, dan apa yang sudah dilakukan.",
              "feedback": "Tepat. Mekanisme, waktu, lokasi nyeri, kemampuan menumpu, dan usaha yang sudah dilakukan tergali (≥ 4 unsur).",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "“Sakitnya sejak kapan?” lalu langsung menentukan foto.",
              "feedback": "Belum cukup. Gali juga mekanisme cedera, lokasi nyeri, kemampuan menumpu, dan usaha yang sudah dilakukan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan riwayat penyakit keluarga dan pola makan secara rinci.",
              "feedback": "Kurang relevan untuk stase ini. Fokus pada keluhan cedera: mekanisme, waktu, lokasi, kemampuan menumpu, dan usaha yang sudah dilakukan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Menjelaskan foto rontgen dan meminta persetujuan",
          "narration": "Pasien menjelaskan kakinya terpelintir ke dalam sekitar 2 jam lalu, nyeri di sisi luar pergelangan kaki kiri, masih bisa menumpu walau sakit, dan sudah dikompres es.",
          "patient": "“Harus difoto ya, Dok? Kenapa?”",
          "choices": [
            {
              "id": "a",
              "text": "“Kita foto rontgen untuk melihat apakah ada tulang yang patah atau sendi yang bergeser. Kaki Ibu difoto dari dua arah, tidak sakit, dan sebentar saja. Apakah ada kemungkinan Ibu sedang hamil? Apakah Ibu bersedia?”",
              "feedback": "Tepat. Alasan dan cara disampaikan dengan bahasa awam, kemungkinan hamil ditanyakan pada perempuan usia subur, dan persetujuan diminta (langkah kritis butir 3).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "“Itu prosedur rutin, Bu. Silakan langsung ke ruang rontgen.”",
              "feedback": "Kurang tepat. Alasan dan cara pemeriksaan perlu dijelaskan, kekhawatiran ditanggapi, dan persetujuan diminta.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "“Untuk memeriksa ada fraktur atau dislokasi pada articulatio talocruralis.”",
              "feedback": "Belum tepat. Istilah teknis sulit dipahami pasien, dan cara pemeriksaan serta persetujuan belum disampaikan.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Menentukan pemeriksaan",
          "narration": "Penguji meminta Anda menyebutkan pemeriksaan radiologi yang diperlukan.",
          "choices": [
            {
              "id": "a",
              "text": "“Foto polos ankle joint sinistra proyeksi AP dan lateral, sesuai rule of two agar fraktur atau dislokasi tidak terlewat.”",
              "feedback": "Tepat. Jenis, regio, sisi, dan dua proyeksi tegak lurus disebutkan beserta alasannya.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "“Foto polos ankle joint proyeksi AP.”",
              "feedback": "Belum lengkap. Sebutkan sisi (sinistra) dan dua proyeksi tegak lurus (AP dan lateral).",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "“MRI genu sinistra.”",
              "feedback": "Kurang tepat. Nyeri berada di pergelangan kaki, dan pemeriksaan awal cedera ekstremitas adalah foto polos dua proyeksi.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Identitas dan kualitas foto",
          "narration": "Penguji menampilkan foto ankle AP dan lateral. Identitas tertulis nama pasien, usia 22 tahun, tanggal hari ini, marker L.",
          "choices": [
            {
              "id": "a",
              "text": "Mencocokkan nama, usia, dan tanggal dengan pasien, memastikan marker L dan proyeksi AP–lateral, lalu menilai cakupan (tibia–fibula distal sampai tarsal), eksposur (trabekula dan jaringan lunak terlihat), dan posisi tidak terotasi.",
              "feedback": "Tepat. Identitas, marker, dan proyeksi dicek sebelum interpretasi, dan kualitas foto dinilai lengkap (langkah kritis butir 6 dan 7).",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung mencari garis fraktur di foto.",
              "feedback": "Kurang tepat. Identitas, marker sisi, proyeksi, dan kualitas foto harus dinilai lebih dulu; keduanya langkah kritis.",
              "scores": {
                "teknik": 0,
                "urutan": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mencocokkan identitas dan marker, lalu langsung menilai tulang.",
              "feedback": "Belum lengkap. Kualitas foto (cakupan, eksposur, rotasi) juga perlu dinilai sebelum membaca tulang.",
              "scores": {
                "teknik": 1,
                "urutan": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Membaca foto",
          "narration": "Pada kedua proyeksi, korteks tibia, fibula, dan talus tampak utuh. Lempeng epifisis sudah menutup. Celah sendi di sekeliling talus rata. Tampak bayangan jaringan lunak yang membengkak di sisi lateral.",
          "choices": [
            {
              "id": "a",
              "text": "Menelusuri korteks tiap tulang pada AP dan lateral, menilai densitas dan trabekula, menyebut epifisis sudah menutup sesuai usia, menilai celah sendi dan alignment, lalu menilai jaringan lunak: bengkak di lateral, tanpa benda asing atau udara.",
              "feedback": "Tepat. Tulang, sendi, dan jaringan lunak dibaca berurutan pada kedua proyeksi.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Hanya membaca proyeksi AP karena proyeksi lateral sulit dinilai.",
              "feedback": "Kurang tepat. Fraktur bisa hanya tampak pada salah satu proyeksi, jadi keduanya wajib dibaca.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Membaca tulang dan sendi dengan baik, tetapi tidak menilai jaringan lunak.",
              "feedback": "Belum lengkap. Pembengkakan, benda asing, dan udara di jaringan lunak juga dinilai (butir 11).",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyimpulkan ke penguji",
          "narration": "Penguji meminta kesimpulan.",
          "choices": [
            {
              "id": "a",
              "text": "“Foto polos ankle joint sinistra proyeksi AP dan lateral. Korteks tibia, fibula, dan talus utuh, densitas dan trabekula normal, epifisis sudah menutup. Celah sendi rata, alignment baik, tidak ada dislokasi. Pembengkakan jaringan lunak di lateral tanpa benda asing atau udara. Kesan: tidak tampak fraktur maupun dislokasi.”",
              "feedback": "Tepat. Deskripsi runtut dari jenis, regio, sisi, proyeksi, temuan, sampai kesan.",
              "scores": {
                "interpretasi": 2,
                "urutan": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "“Normal, Dok.”",
              "feedback": "Kurang tepat. Kesimpulan harus memuat jenis, regio, sisi, proyeksi, temuan tulang, sendi, dan jaringan lunak, lalu kesan.",
              "scores": {
                "interpretasi": 0,
                "urutan": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "“Tidak ada fraktur, ada bengkak jaringan lunak.”",
              "feedback": "Belum lengkap. Sebutkan juga identitas pemeriksaan (jenis, regio, sisi, proyeksi) dan temuan sendi secara runtut.",
              "scores": {
                "interpretasi": 1,
                "urutan": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil kepada pasien",
          "narration": "Pemeriksaan selesai.",
          "patient": "“Jadi kaki saya patah tidak, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Dari foto rontgen, tidak tampak tulang yang patah atau sendi yang bergeser. Yang bengkak adalah jaringan lunak di sisi luar pergelangan kaki Ibu. Bisa Ibu ulangi hasilnya? Ada yang ingin ditanyakan?” Lalu melakukan hand rub.",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam, pemahaman dicek, dan kebersihan tangan sesudah kontak dilakukan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Tidak tampak fraktur maupun dislokasi, ada soft tissue swelling di lateral.”",
              "feedback": "Kurang tepat. Istilah teknis sulit dipahami pasien. Gunakan bahasa awam, cek pemahaman, lalu lakukan hand rub.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tidak patah, Bu. Silakan pulang.”",
              "feedback": "Belum lengkap. Jelaskan juga bahwa bengkaknya berasal dari jaringan lunak, pastikan pasien paham, beri kesempatan bertanya, dan lakukan hand rub.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "antebrachii-fraktur",
      "title": "Ekstremitas atas: jatuh bertumpu tangan, fraktur radius",
      "intro": "Seorang laki-laki 30 tahun jatuh dari sepeda motor dengan tangan kanan menumpu ke jalan. Lengan bawah kanannya nyeri dan bengkak. Tugas Anda: gali keluhan singkat, tentukan pemeriksaan radiologi yang diperlukan, interpretasikan foto yang ditampilkan penguji, dan sampaikan hasilnya kepada pasien.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka konsultasi dan menggali keluhan",
          "narration": "Pasien menyangga lengan bawah kanannya dengan tangan kiri.",
          "patient": "“Dok, tangan kanan saya sakit sekali setelah jatuh dari motor.”",
          "choices": [
            {
              "id": "a",
              "text": "Hand rub, salam, perkenalan, konfirmasi nama lengkap dan tanggal lahir, lalu menanyakan bagaimana jatuhnya, kapan, bagian mana yang paling nyeri, apakah tangan masih bisa digerakkan, dan apa yang sudah dilakukan.",
              "feedback": "Tepat. Pembukaan lengkap dan keluhan tergali dengan minimal 4 unsur relevan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung meraba lengan pasien untuk mencari bagian yang patah.",
              "feedback": "Kurang tepat. Identitas belum dikonfirmasi, tangan belum dibersihkan, dan keluhan belum digali. Tugas stase ini adalah menentukan dan membaca foto, bukan pemeriksaan fisik.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Salam dan konfirmasi identitas, lalu hanya bertanya “Sakitnya di mana?”.",
              "feedback": "Belum lengkap. Lakukan hand rub, lalu gali juga mekanisme, waktu, kemampuan menggerakkan, dan usaha yang sudah dilakukan.",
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
          "title": "Menanggapi kekhawatiran dan meminta persetujuan",
          "narration": "Pasien jatuh 3 jam lalu dengan tangan kanan terulur, nyeri di tengah lengan bawah kanan, sulit memutar lengan, dan baru dibalut kain.",
          "patient": "“Kalau difoto rontgen, radiasinya bahaya tidak, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Foto rontgen ini untuk melihat apakah tulangnya patah. Dosis radiasinya kecil dan hanya lengan bawah Bapak yang difoto dari dua arah, sebentar dan tidak sakit. Manfaatnya lebih besar karena kita jadi tahu penanganan yang tepat. Apakah Bapak bersedia?”",
              "feedback": "Tepat. Kekhawatiran ditanggapi dengan empati, alasan dan cara dijelaskan dengan bahasa awam, lalu persetujuan diminta.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "“Tidak ada radiasinya sama sekali, Pak.”",
              "feedback": "Kurang tepat. Foto polos memakai radiasi pengion, walau dosisnya kecil. Sampaikan informasi yang jujur, jelaskan manfaatnya, dan minta persetujuan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "“Kalau Bapak takut, tidak usah difoto.”",
              "feedback": "Kurang tepat. Kekhawatiran perlu ditanggapi dengan penjelasan alasan, cara, dan manfaat pemeriksaan sebelum pasien memutuskan.",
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
          "title": "Menentukan pemeriksaan",
          "narration": "Penguji meminta Anda menyebutkan pemeriksaan radiologi yang diperlukan.",
          "choices": [
            {
              "id": "a",
              "text": "“Foto polos antebrachii dextra proyeksi AP dan lateral, mencakup sendi siku dan pergelangan tangan, sesuai rule of two.”",
              "feedback": "Tepat. Jenis, regio, sisi, dua proyeksi, dan dua sendi disebutkan beserta alasannya.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "“Foto polos wrist joint dextra AP dan lateral.”",
              "feedback": "Belum tepat. Nyeri berada di tengah lengan bawah. Antebrachii perlu difoto dengan kedua sendinya agar dislokasi di siku atau pergelangan tidak terlewat.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "“Foto polos antebrachii proyeksi AP saja.”",
              "feedback": "Belum lengkap. Sebutkan sisi (dextra) dan dua proyeksi tegak lurus (AP dan lateral).",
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
          "title": "Memeriksa identitas foto",
          "narration": "Penguji menampilkan foto pertama. Namanya sama dengan nama pasien, tetapi tanggal lahir yang tertulis berbeda.",
          "choices": [
            {
              "id": "a",
              "text": "Tidak menginterpretasikan foto itu, menyampaikan bahwa identitasnya tidak cocok, dan meminta foto yang sesuai.",
              "feedback": "Tepat. Foto dengan identitas yang tidak cocok tidak boleh dibaca. Identifikasi hasil penunjang adalah langkah kritis.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Tetap membaca foto karena namanya sudah sama.",
              "feedback": "Kurang tepat. Nama yang sama tidak cukup; tanggal lahir yang berbeda bisa berarti foto milik pasien lain. Minta foto yang sesuai.",
              "scores": {
                "teknik": 0,
                "urutan": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Membaca foto dulu, lalu mencatat bahwa tanggal lahirnya berbeda di akhir laporan.",
              "feedback": "Kurang tepat. Identitas dicocokkan sebelum interpretasi, bukan sesudahnya.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Kualitas foto dan membaca tulang",
          "narration": "Penguji menampilkan foto yang benar: identitas cocok, marker R, proyeksi AP dan lateral. Pada kedua proyeksi tampak garis fraktur melintang di tengah diafisis radius, ujung-ujungnya masih segaris. Ulna tampak utuh.",
          "choices": [
            {
              "id": "a",
              "text": "Menilai cakupan (siku sampai pergelangan tangan tercakup), eksposur, dan rotasi, lalu menelusuri korteks radius dan ulna dari proksimal ke distal pada kedua proyeksi: diskontinuitas korteks dengan garis fraktur transversal di 1/3 tengah diafisis radius, alignment baik, ulna utuh.",
              "feedback": "Tepat. Kualitas dinilai lebih dulu, lalu korteks ditelusuri sistematis pada kedua proyeksi.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung menyebut “fraktur radius” begitu melihat garisnya, tanpa menilai ulna dan kualitas foto.",
              "feedback": "Kurang tepat. Kualitas foto perlu dinilai dulu, dan seluruh tulang harus ditelusuri; fraktur kedua bisa terlewat.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menilai kualitas foto dan menemukan garis fraktur, tetapi hanya pada proyeksi AP.",
              "feedback": "Belum lengkap. Telusuri juga pada proyeksi lateral untuk menilai pergeseran fragmen.",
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
          "title": "Sendi dan jaringan lunak",
          "narration": "Sendi siku dan pergelangan tangan tampak dalam posisi normal. Jaringan lunak di sekitar fraktur tampak membengkak, tanpa benda asing atau udara.",
          "choices": [
            {
              "id": "a",
              "text": "Menilai celah sendi, permukaan sendi, dan alignment pada sendi siku dan pergelangan tangan di kedua proyeksi (tidak tampak dislokasi), lalu menilai jaringan lunak: bengkak, tanpa benda asing radioopak atau udara.",
              "feedback": "Tepat. Fraktur pada satu tulang lengan bawah bisa disertai dislokasi sendi di ujungnya, jadi kedua sendi harus dinilai. Jaringan lunak juga dinilai lengkap.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Tidak menilai sendi karena frakturnya sudah ditemukan.",
              "feedback": "Kurang tepat. Setelah menemukan fraktur, sendi proksimal dan distal tetap harus dinilai untuk mencari dislokasi.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Menilai sendi siku dan pergelangan tangan, tetapi tidak menilai jaringan lunak.",
              "feedback": "Belum lengkap. Pembengkakan, benda asing, dan udara di jaringan lunak juga dinilai.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyimpulkan ke penguji",
          "narration": "Penguji meminta kesimpulan.",
          "choices": [
            {
              "id": "a",
              "text": "“Foto polos antebrachii dextra proyeksi AP dan lateral. Tampak diskontinuitas korteks dengan garis fraktur transversal pada 1/3 tengah diafisis radius dextra, alignment baik. Ulna utuh. Sendi siku dan pergelangan tangan tidak tampak dislokasi. Pembengkakan jaringan lunak tanpa benda asing atau udara. Kesan: fraktur transversal 1/3 tengah diafisis radius dextra.”",
              "feedback": "Tepat. Deskripsi runtut dari jenis, regio, sisi, proyeksi, temuan, sampai kesan.",
              "scores": {
                "interpretasi": 2,
                "urutan": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "“Patah tulang lengan kanan, Dok.”",
              "feedback": "Kurang tepat. Gunakan deskripsi radiologis: tulang mana, lokasi pada tulang, jenis garis fraktur, alignment, keadaan sendi, dan jaringan lunak, lalu kesan.",
              "scores": {
                "interpretasi": 0,
                "urutan": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "“Fraktur radius dextra 1/3 tengah.”",
              "feedback": "Belum lengkap. Sebutkan juga proyeksi, jenis garis fraktur, alignment, keadaan ulna dan kedua sendi, serta jaringan lunak.",
              "scores": {
                "interpretasi": 1,
                "urutan": 1
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Menyampaikan hasil kepada pasien",
          "narration": "Pasien menunggu penjelasan.",
          "patient": "“Jadi bagaimana, Dok? Patah ya?”",
          "choices": [
            {
              "id": "a",
              "text": "“Dari foto rontgen, salah satu tulang lengan bawah kanan Bapak, yaitu tulang di sisi ibu jari, patah di bagian tengah. Posisinya masih lurus dan sendi siku serta pergelangan tangan baik. Lengan Bapak perlu ditangani lebih lanjut oleh dokter. Bisa Bapak ulangi yang saya sampaikan? Ada yang ingin ditanyakan?” Lalu melakukan hand rub.",
              "feedback": "Tepat. Hasil disampaikan jujur dengan bahasa awam, penanganan lanjut disarankan, pemahaman dicek, dan kebersihan tangan dilakukan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Ada fraktur transversal diafisis radius dextra, Pak.”",
              "feedback": "Kurang tepat. Istilah teknis sulit dipahami pasien. Jelaskan dengan bahasa awam dan pastikan pasien paham.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Tidak apa-apa, Pak, cuma memar.”",
              "feedback": "Kurang tepat. Hasil harus disampaikan apa adanya. Patah tulang perlu dijelaskan dan ditangani lebih lanjut.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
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
      "title": "Contoh checklist OSCE Semester 1 2026, Station 5: Komunikasi sederhana dan interpretasi radiologi dasar",
      "url": "/checklist/osce-kkd-1/stase-05.pdf"
    },
    {
      "title": "Basic Radiological Interpretation Skill, Skills Training Material Book Blok I.1 (2026), hlm. 141–150 (sumber gambar)",
      "url": "/materi/radiologi-dasar/basic-radiological-interpretation-blok-I1.pdf"
    }
  ]
};

export default content;

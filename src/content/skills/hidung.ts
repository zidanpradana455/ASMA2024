// Konten skill hidung. Pretest, materi, dan simulasi dari content-src/konten/hidung.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Menurut glosarium checklist, headlamp dianggap dikenakan dengan benar bila …",
      "options": [
        "Sumber cahaya berada di dahi sisi kanan agar tidak menghalangi pandangan mata kanan",
        "Headlamp dipakai terbalik supaya cahaya jatuh lebih ke bawah, ke arah lubang hidung",
        "Headlamp tidak terbalik dan sumber cahayanya berada di antara kedua bola mata dengan arah ke depan",
        "Sumber cahaya diarahkan ke langit-langit lalu dipantulkan ke hidung pasien"
      ],
      "answer": 2,
      "explanation": "Glosarium item 6 menyebut headlamp tidak boleh terbalik dan sumber cahaya berada di antara kedua bola mata, mengarah ke depan. Dengan begitu arah cahaya sejajar dengan arah pandang pemeriksa sehingga rongga hidung terlihat jelas."
    },
    {
      "id": "q2",
      "question": "Posisi duduk yang mendapat nilai penuh pada pemeriksaan hidung adalah …",
      "options": [
        "Pasien dan pemeriksa duduk berhadapan dengan posisi oblique, lutut pasien dan pemeriksa bersentuhan",
        "Pemeriksa berdiri dan membungkuk di depan pasien yang duduk",
        "Pasien berbaring telentang, pemeriksa berdiri di sisi kanan",
        "Pasien dan pemeriksa duduk berhadapan lurus dengan jarak satu lengan, lutut tidak bersentuhan"
      ],
      "answer": 0,
      "explanation": "Checklist item 8 memberi nilai 3 bila duduk berhadapan dalam posisi oblique dengan lutut bersentuhan. Berdiri dan membungkuk bernilai 0, sedangkan duduk berhadapan tanpa posisi oblique hanya bernilai 2."
    },
    {
      "id": "q3",
      "question": "Untuk memeriksa nyeri tekan di daerah sinus maksila, pemeriksa menekan …",
      "options": [
        "Daerah dahi di atas alis",
        "Daerah di antara kedua bola mata",
        "Puncak kepala",
        "Kedua pipi"
      ],
      "answer": 3,
      "explanation": "Sinus maksila terletak di dalam tulang pipi, jadi palpasinya di kedua pipi. Checklist item 10 meminta palpasi hidung, kedua pipi dan daerah antara kedua bola mata, serta kedua dahi; ketiganya harus dilakukan untuk nilai penuh."
    },
    {
      "id": "q4",
      "question": "Cara menggenggam spekulum hidung yang sesuai checklist adalah …",
      "options": [
        "Seluruh jari menggenggam kedua batang spekulum seperti memegang gunting",
        "Ibu jari pada joint spekulum, jari telunjuk diletakkan pada dorsum hidung, dan jari lainnya pada batang spekulum",
        "Ibu jari dan telunjuk memegang ujung bibir spekulum, jari lain bebas",
        "Spekulum dipegang di batangnya dengan ujung jari saja tanpa menyentuh wajah pasien"
      ],
      "answer": 1,
      "explanation": "Item 13 menggambarkan genggaman seperti menggenggam rem tangan: ibu jari pada joint, telunjuk bertumpu di dorsum hidung, jari lain di batang. Telunjuk di dorsum menjadi fiksasi sehingga spekulum stabil bila pasien bergerak."
    },
    {
      "id": "q5",
      "question": "Saat satu tangan memegang spekulum hidung, tangan yang lain sebaiknya …",
      "options": [
        "Menekan dagu pasien ke bawah",
        "Memegang bagian belakang kepala pasien untuk mengatur posisi kepala",
        "Memegang lampu senter tambahan",
        "Menutup lubang hidung sisi yang tidak diperiksa"
      ],
      "answer": 1,
      "explanation": "Checklist item 12 meminta tangan yang lain memegang bagian belakang kepala pasien. Tangan ini menstabilkan kepala dan dipakai untuk menegakkan atau menengadahkan kepala agar bagian rongga hidung yang berbeda terlihat."
    },
    {
      "id": "q6",
      "question": "Cara mengeluarkan spekulum hidung setelah pemeriksaan yang benar adalah …",
      "options": [
        "Bibir spekulum dirapatkan penuh dulu, baru ditarik cepat",
        "Spekulum diputar 180 derajat sambil ditarik",
        "Pasien diminta menarik napas dalam lalu spekulum dicabut tertutup",
        "Bibir spekulum tetap sedikit terbuka saat dikeluarkan"
      ],
      "answer": 3,
      "explanation": "Item 15 menilai bibir spekulum tetap terbuka saat dikeluarkan. Bila dirapatkan, bulu hidung bisa terjepit dan tercabut sehingga pasien kesakitan (nilai 1)."
    },
    {
      "id": "q7",
      "question": "Gambaran rinoskopi anterior yang sesuai dengan keadaan normal adalah …",
      "options": [
        "Mukosa merah muda dan basah, konka tidak membesar, septum di tengah, tidak tampak sekret",
        "Mukosa pucat kebiruan, konka inferior membesar hingga menempel septum",
        "Mukosa merah terang, tampak sekret kental kekuningan di meatus medius",
        "Septum menonjol ke satu sisi sehingga konka sisi itu sulit terlihat"
      ],
      "answer": 0,
      "explanation": "Mukosa normal berwarna merah muda dan lembap, konka berukuran normal (eutrofi), dan septum lurus di tengah tanpa sekret. Pilihan lain menggambarkan temuan abnormal: konka bengkak pucat, sekret mukopurulen, atau septum yang bengkok (deviasi)."
    },
    {
      "id": "q8",
      "question": "Pasien mengeluh bersin-bersin dan pilek encer setiap pagi saat terkena debu. Rinoskopi anterior: konka inferior kedua sisi membengkak dan pucat, sekret encer jernih, septum di tengah. Penyampaian yang paling tepat adalah …",
      "options": [
        "“Hidung Bapak normal, keluhannya hanya karena kurang tidur.”",
        "“Bapak pasti terkena infeksi bakteri berat dan harus segera minum antibiotik.”",
        "“Lapisan dalam hidung Bapak tampak bengkak dan pucat dengan cairan bening. Gambaran ini sesuai dengan reaksi hidung terhadap pemicu seperti debu, dan perlu pemeriksaan lanjutan untuk memastikan.”",
        "“Tulang tengah hidung Bapak bengkok sehingga perlu operasi.”"
      ],
      "answer": 2,
      "explanation": "Konka bengkak pucat dengan sekret encer jernih yang dipicu debu sesuai dengan pola reaksi alergi pada hidung, tetapi diagnosis pasti memerlukan pemeriksaan lanjutan. Temuan disampaikan dalam bahasa awam tanpa melebih-lebihkan dan tanpa memutuskan terapi."
    },
    {
      "id": "q9",
      "question": "Menurut glosarium checklist, inspeksi hidung dan wajah mencakup tiga hal, yaitu …",
      "options": [
        "Warna sklera, bentuk bibir, dan ukuran telinga",
        "Bernapas lewat mulut atau hidung, bentuk hidung (simetris atau bengkok), serta kulit hidung dan sekitarnya",
        "Suhu kulit dahi, nyeri tekan pipi, dan krepitasi hidung",
        "Warna mukosa, ukuran konka, dan posisi septum"
      ],
      "answer": 1,
      "explanation": "Glosarium item 9 menilai deskripsi mouth breathing atau nasal breathing, bentuk hidung, dan kulit hidung serta sekitarnya. Nyeri tekan dan krepitasi dinilai lewat palpasi, sedangkan mukosa, konka, dan septum dinilai lewat rinoskopi anterior."
    },
    {
      "id": "q10",
      "question": "Saat rinoskopi anterior, kepala pasien ditengadahkan (diekstensikan) sedikit dengan tujuan …",
      "options": [
        "Agar sekret mengalir ke tenggorok",
        "Agar pasien tidak bersin",
        "Agar bibir spekulum tidak menyentuh septum",
        "Agar bagian atas rongga hidung, seperti konka media dan meatus medius, terlihat"
      ],
      "answer": 3,
      "explanation": "Dengan kepala tegak, pemeriksa melihat dasar hidung, konka inferior, dan meatus inferior. Saat kepala ditengadahkan, arah pandang naik sehingga konka media, meatus medius, dan septum bagian atas dapat dinilai."
    }
  ],
  "materi": {
    "alat": [
      "Headlamp (lampu kepala)",
      "Spekulum hidung beberapa ukuran",
      "Nierbeken (bengkok) untuk spekulum bekas pakai",
      "Cairan cuci tangan berbasis alkohol (handrub)",
      "Dua kursi untuk pemeriksa dan pasien"
    ],
    "topics": [
      {
        "id": "tujuan-anatomi",
        "title": "Tujuan pemeriksaan dan anatomi singkat hidung",
        "body": "Pemeriksaan hidung bertujuan menilai bentuk luar hidung, nyeri tekan di daerah sinus paranasal, dan keadaan rongga hidung bagian depan (cavum nasi) melalui rinoskopi anterior. Pemeriksaan ini dipakai pada keluhan hidung tersumbat, pilek, bersin, mimisan, atau nyeri di wajah.\n\nRongga hidung dibagi dua oleh septum nasi. Pintu masuknya adalah vestibulum yang berkulit dan berbulu hidung. Di dinding lateral ada konka inferior (paling besar dan paling mudah terlihat), konka media di atasnya, dan celah di bawah masing-masing konka yang disebut meatus inferior dan meatus medius. Bagian depan septum kaya pembuluh darah, sehingga mudah berdarah bila tertekan bibir spekulum.\n\nSinus paranasal yang bisa diperiksa nyeri tekannya dari luar adalah sinus maksila (di pipi), sinus etmoid (di antara kedua bola mata), dan sinus frontal (di dahi).",
        "keyPoints": [
          "Rinoskopi anterior menilai vestibulum, mukosa cavum nasi, konka inferior dan media, meatus, septum, dan sekret.",
          "Konka inferior paling mudah terlihat; konka media dan meatus medius terlihat saat kepala pasien ditengadahkan.",
          "Septum bagian depan mudah berdarah, jadi bibir spekulum tidak boleh menekan septum.",
          "Palpasi sinus: pipi (maksila), antara kedua bola mata (etmoid), dahi (frontal)."
        ]
      },
      {
        "id": "anamnesis",
        "title": "Membuka interaksi, anamnesis, dan resume",
        "body": "Stase ini dimulai dengan anamnesis singkat. Item 1 menilai salam, menanyakan identitas, memakai pertanyaan terbuka, dan membuat resume. Item 2 meminta eksplorasi masalah: keluhan utama, sejak kapan, sisi mana, terus-menerus atau hilang timbul, pemicu, dan keluhan penyerta seperti bersin, sekret, mimisan, atau nyeri wajah.\n\nItem 3 dinilai dari tiga poin di glosarium: riwayat diet atau pola hidup pasien, riwayat penyakit serupa pada keluarga, dan riwayat penyakit pada lingkungan sekitar. Ketiganya harus ditanyakan untuk nilai penuh.\n\nItem 4 menilai resume anamnesis yang lengkap dan sistematis. Bacakan kembali identitas, keluhan utama, perjalanan keluhan, keluhan penyerta, dan faktor risiko dengan urutan yang runtut, lalu minta pasien mengoreksi bila ada yang keliru.",
        "steps": [
          "Memberi salam dan memperkenalkan diri",
          "Menanyakan identitas pasien (nama, usia, alamat, pekerjaan)",
          "Membuka anamnesis dengan pertanyaan terbuka tentang keluhan",
          "Menggali keluhan: lokasi/sisi, sejak kapan, pola, pemicu, keluhan penyerta",
          "Menanyakan riwayat diet atau pola/gaya hidup (mis. merokok, paparan debu atau asap di rumah dan tempat kerja)",
          "Menanyakan riwayat penyakit serupa pada keluarga",
          "Menanyakan riwayat penyakit serupa di lingkungan sekitar",
          "Menyampaikan resume anamnesis secara lengkap dan sistematis"
        ],
        "keyPoints": [
          "Faktor risiko (item 3) punya tiga poin: diet/pola hidup, keluarga, lingkungan sekitar.",
          "Resume dinilai lengkap dan sistematis (item 4), bukan sekadar mengulang keluhan utama."
        ]
      },
      {
        "id": "persiapan",
        "title": "Penjelasan tujuan, alat, headlamp, cuci tangan, dan posisi duduk",
        "body": "Sebelum menyentuh pasien, jelaskan tujuan pemeriksaan dengan bahasa awam dan minta persetujuan (item 5). Nilai penuh hanya bila tujuan dijelaskan lengkap dan jelas disertai permintaan consent. Beri tahu juga bahwa alat akan dimasukkan sedikit ke lubang hidung dan rasanya mungkin agak tidak nyaman tetapi tidak nyeri.\n\nItem 6: alat dianggap disiapkan bila Anda menyebutkan alat yang akan dipakai. Headlamp dipakai tidak terbalik, sumber cahaya berada di antara kedua bola mata dan mengarah ke depan, lalu cahaya difokuskan ke hidung pasien.\n\nCuci tangan dilakukan sebelum dan setelah pemeriksaan (item 7). Posisi (item 8): pemeriksa dan pasien duduk berhadapan dalam posisi oblique dengan lutut saling bersentuhan. Pemeriksa yang berdiri dan membungkuk mendapat nilai 0.",
        "steps": [
          "Menjelaskan tujuan dan prosedur pemeriksaan dengan bahasa awam",
          "Meminta persetujuan pasien",
          "Menyebutkan alat yang akan dipakai: headlamp, spekulum hidung, nierbeken",
          "Mengenakan headlamp tidak terbalik dengan sumber cahaya di antara kedua mata, mengarah ke depan",
          "Mencuci tangan sebelum pemeriksaan",
          "Duduk berhadapan dengan pasien dalam posisi oblique, lutut saling bersentuhan",
          "Mengarahkan dan memfokuskan cahaya headlamp ke hidung pasien"
        ],
        "keyPoints": [
          "Consent ikut menentukan nilai 3 pada item 5.",
          "Menyebutkan alat dengan lisan termasuk penilaian item 6.",
          "Headlamp terbalik atau cahaya tidak di antara kedua mata menurunkan nilai item 6."
        ]
      },
      {
        "id": "inspeksi-palpasi",
        "title": "Inspeksi hidung dan wajah, palpasi hidung dan sinus paranasal",
        "body": "Inspeksi (item 9) dinilai dari tiga deskripsi: apakah pasien bernapas lewat hidung atau lewat mulut, bentuk hidung (simetris atau bengkok), serta kulit hidung dan sekitarnya (warna, bengkak, luka). Sebutkan ketiganya dengan lisan agar penguji dapat menilai.\n\nPalpasi (item 10) mencakup tiga bagian: hidung (dorsum nasi), kedua pipi dan daerah di antara kedua bola mata, serta kedua dahi. Tekan dengan lembut sambil memperhatikan wajah pasien dan tanyakan apakah terasa nyeri. Bandingkan sisi kiri dan kanan. Bila pasien sudah mengeluh nyeri di salah satu sisi, periksa sisi itu paling akhir.",
        "steps": [
          "Mengamati apakah pasien bernapas lewat hidung atau lewat mulut",
          "Menilai bentuk hidung: simetris atau bengkok",
          "Menilai kulit hidung dan sekitarnya",
          "Meraba dorsum hidung untuk nyeri tekan atau krepitasi",
          "Menekan kedua pipi (daerah sinus maksila) dan membandingkan kiri–kanan",
          "Menekan daerah di antara kedua bola mata (daerah sinus etmoid)",
          "Menekan kedua dahi (daerah sinus frontal) dan membandingkan kiri–kanan"
        ],
        "keyPoints": [
          "Normal: bernapas lewat hidung, hidung simetris, kulit tenang, tidak ada nyeri tekan.",
          "Contoh abnormal dasar: bernapas lewat mulut karena hidung tersumbat, hidung bengkok, nyeri tekan di pipi atau dahi.",
          "Palpasi hanya satu atau dua dari tiga daerah menurunkan nilai item 10."
        ]
      },
      {
        "id": "rinoskopi-anterior",
        "title": "Rinoskopi anterior: memilih, menggenggam, dan memasukkan spekulum",
        "body": "Pilih spekulum hidung yang sesuai dengan ukuran lubang hidung pasien (item 11). Spekulum yang terlalu besar menimbulkan nyeri, sedangkan yang terlalu kecil membuat lapang pandang sempit.\n\nGenggam spekulum seperti menggenggam rem tangan (item 13): ibu jari pada joint spekulum, jari telunjuk bertumpu pada dorsum hidung pasien sebagai fiksasi, dan jari lainnya pada batang spekulum. Tangan yang lain memegang bagian belakang kepala pasien (item 12) untuk menstabilkan dan mengatur posisi kepala.\n\nMasukkan spekulum dalam keadaan tertutup ke vestibulum, tidak terlalu dalam, lalu buka bibirnya perlahan. Jangan menekan septum. Dengan kepala pasien tegak, nilai dasar hidung, konka inferior, dan meatus inferior. Lalu tengadahkan kepala sedikit untuk melihat konka media, meatus medius, dan septum bagian atas. Ulangi pada lubang hidung sisi lainnya.",
        "steps": [
          "Memilih spekulum hidung yang ukurannya sesuai lubang hidung pasien",
          "Menggenggam spekulum: ibu jari pada joint, telunjuk pada dorsum hidung, jari lain pada batang",
          "Memegang bagian belakang kepala pasien dengan tangan yang lain",
          "Memasukkan spekulum tertutup ke vestibulum, lalu membuka bibirnya perlahan tanpa menekan septum",
          "Menilai dasar hidung, konka inferior, dan meatus inferior dengan kepala pasien tegak",
          "Menengadahkan kepala pasien sedikit untuk menilai konka media, meatus medius, dan septum bagian atas",
          "Mengulangi pemeriksaan pada lubang hidung sisi lainnya"
        ],
        "keyPoints": [
          "Nilai 3 item 12 butuh dua hal sekaligus: genggaman rem tangan dengan telunjuk di dorsum nasi dan tangan lain di belakang kepala.",
          "Spekulum tidak sesuai ukuran hanya bernilai 2 pada item 11."
        ]
      },
      {
        "id": "temuan",
        "title": "Menilai dan mendeskripsikan mukosa, konka, dan septum",
        "body": "Item 14 menilai narasi tiga hal: mukosa cavum nasi, konka, dan septum. Ucapkan temuan Anda dengan jelas, misalnya: “Mukosa cavum nasi kanan merah muda, basah. Konka inferior eutrofi. Septum di tengah. Tidak tampak sekret maupun massa.”\n\nTemuan abnormal dasar yang sering dilatih: konka inferior membengkak dan pucat dengan sekret encer jernih, yang sesuai dengan pola reaksi alergi pada hidung; mukosa dan konka merah dengan sekret kental kekuningan di meatus medius, yang perlu dipikirkan peradangan sinus; serta septum yang bengkok ke satu sisi (deviasi septum). Semua temuan ini disampaikan sebagai temuan yang perlu pemeriksaan lanjutan, bukan diagnosis pasti.\n\nKonka inferior yang membengkak kadang dikira massa. Konka melekat di dinding lateral dan terasa bila disentuh, sedangkan massa lain seperti polip tampak bertangkai dan berwarna keabu-abuan. Bila ragu, deskripsikan apa yang terlihat dan sampaikan perlunya pemeriksaan lanjutan.",
        "keyPoints": [
          "Normal: mukosa merah muda dan basah, konka eutrofi, septum di tengah, tidak ada sekret atau massa.",
          "Konka bengkak dan pucat + sekret encer jernih: sesuai dengan pola reaksi alergi, perlu pemeriksaan lanjutan.",
          "Mukosa merah + sekret kental kekuningan di meatus medius: perlu dipikirkan peradangan sinus.",
          "Septum bengkok ke satu sisi: deviasi septum; nilai apakah lubang hidung sisi itu menyempit.",
          "Sebutkan ketiga unsur (mukosa, konka, septum) untuk nilai 3 item 14."
        ]
      },
      {
        "id": "mengakhiri",
        "title": "Mengeluarkan spekulum, menyampaikan hasil, edukasi, dan profesionalisme",
        "body": "Keluarkan spekulum dengan bibir tetap sedikit terbuka (item 15) supaya bulu hidung tidak terjepit dan tercabut. Letakkan spekulum bekas pakai di nierbeken (item 16), bukan kembali ke meja alat bersih. Cuci tangan setelah pemeriksaan (item 7).\n\nSimpulkan hasil pemeriksaan dan sampaikan kepada pasien dengan bahasa awam (item 17). Hindari istilah seperti konka atau septum tanpa penjelasan; misalnya “bagian dalam dinding hidung” atau “sekat tengah hidung”. Bila ada temuan abnormal, jelaskan apa yang terlihat dan bahwa diperlukan pemeriksaan lanjutan.\n\nEdukasi sederhana (item 18) disesuaikan dengan keluhan, misalnya menghindari pemicu seperti debu dan asap rokok, menjaga kebersihan rumah, memakai masker di tempat berdebu, tidak mengorek hidung, dan kembali kontrol bila keluhan memberat. Item 19 menilai kehati-hatian, kenyamanan pasien, prioritas, rasa hormat, dan kesediaan merujuk atau berkonsultasi bila perlu.",
        "steps": [
          "Mengeluarkan spekulum dengan bibir tetap sedikit terbuka",
          "Meletakkan spekulum bekas pakai di nierbeken",
          "Mencuci tangan setelah pemeriksaan",
          "Menyimpulkan hasil pemeriksaan dan menyampaikannya dengan bahasa awam",
          "Memberikan edukasi sederhana sesuai keluhan",
          "Menyampaikan perlunya pemeriksaan lanjutan atau rujukan bila ada temuan abnormal",
          "Mempersilakan pasien bertanya dan mengucapkan terima kasih"
        ],
        "keyPoints": [
          "Spekulum ditarik dalam keadaan tertutup dan pasien kesakitan = nilai 1 item 15.",
          "Spekulum tidak diletakkan di nierbeken = nilai 1 item 16.",
          "Sampaikan temuan, bukan diagnosis pasti; jangan memutuskan obat di stase ini."
        ]
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Banyak nilai hilang bukan karena tidak tahu, tetapi karena lupa mengucapkan atau melakukan detail kecil yang dinilai di glosarium. Periksa daftar berikut saat latihan.",
        "redFlag": true,
        "keyPoints": [
          "Lupa menanyakan salah satu dari tiga faktor risiko (pola hidup, keluarga, lingkungan sekitar).",
          "Menjelaskan tujuan tanpa meminta persetujuan pasien.",
          "Langsung memakai headlamp tanpa menyebutkan alat yang akan dipakai.",
          "Headlamp terbalik atau sumber cahaya tidak berada di antara kedua mata.",
          "Memeriksa sambil berdiri dan membungkuk, atau duduk berhadapan tanpa posisi oblique dan lutut bersentuhan.",
          "Inspeksi tanpa menyebutkan pola napas (hidung atau mulut), bentuk hidung, dan kulit hidung.",
          "Palpasi hanya di pipi, lupa daerah antara kedua bola mata, dahi, dan hidung.",
          "Tangan yang lain tidak memegang belakang kepala pasien, atau telunjuk tidak bertumpu di dorsum hidung.",
          "Bibir spekulum menekan septum sehingga pasien nyeri atau mimisan.",
          "Hanya menyebut “normal” tanpa mendeskripsikan mukosa, konka, dan septum.",
          "Menarik spekulum dalam keadaan tertutup sehingga bulu hidung tercabut.",
          "Meletakkan spekulum bekas di meja, bukan di nierbeken, atau lupa cuci tangan setelah pemeriksaan.",
          "Menyampaikan diagnosis pasti atau memakai istilah medis tanpa penjelasan kepada pasien."
        ]
      }
    ]
  },
  "simulasi": [
    {
      "id": "hidung-normal",
      "title": "Hidung kadang tersumbat setelah pilek",
      "intro": "Seorang laki-laki 24 tahun, pegawai kantor, datang karena hidungnya sempat tersumbat saat pilek seminggu lalu. Keluhan sudah jauh membaik dan ia ingin memastikan hidungnya baik-baik saja. Lakukan anamnesis singkat dan pemeriksaan hidung sesuai checklist.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Pasien masuk dan duduk di kursi di hadapan Anda.",
          "patient": "“Selamat pagi, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Membalas salam, memperkenalkan diri, menanyakan nama, usia, alamat, dan pekerjaan, lalu bertanya, “Ada yang bisa saya bantu, Pak?”",
              "feedback": "Tepat. Salam, identitas, dan pertanyaan terbuka adalah bagian item 1 checklist.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung memakai headlamp dan meminta pasien mendongak.",
              "feedback": "Kurang tepat. Pemeriksaan fisik dilakukan setelah salam, anamnesis, resume, dan persetujuan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Bertanya, “Hidungnya tersumbat, ya?” tanpa memperkenalkan diri.",
              "feedback": "Kurang lengkap. Perkenalan dan identitas tidak dilakukan, dan pertanyaan tertutup di awal membatasi cerita pasien.",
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
          "title": "Menggali keluhan dan faktor risiko",
          "narration": "Pasien bercerita hidungnya sempat tersumbat di kedua sisi saat pilek seminggu lalu, sekarang hampir tidak ada keluhan.",
          "patient": "“Sekarang sudah lega, Dok, cuma ingin dicek saja.”",
          "choices": [
            {
              "id": "b",
              "text": "Menanyakan keluhan penyerta saja, lalu beralih ke pemeriksaan.",
              "feedback": "Kurang lengkap. Faktor risiko (pola hidup, keluarga, lingkungan sekitar) tidak ditanyakan sehingga item 3 bernilai 0.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Menanyakan riwayat keluarga saja karena keluhan sudah membaik.",
              "feedback": "Kurang. Hanya satu dari tiga poin faktor risiko yang ditanyakan dan keluhan penyerta tidak digali.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 0
              },
              "next": "s3"
            },
            {
              "id": "a",
              "text": "Menanyakan bersin, sekret, mimisan, nyeri wajah, dan pemicu; lalu menanyakan pola hidup (merokok, paparan debu atau asap), keluhan serupa di keluarga, dan di lingkungan sekitar.",
              "feedback": "Tepat. Eksplorasi masalah (item 2) lengkap dan ketiga poin faktor risiko di glosarium item 3 ditanyakan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s3",
              "best": true
            }
          ]
        },
        {
          "id": "s3",
          "title": "Resume dan persetujuan",
          "narration": "Anamnesis selesai. Pasien tidak merokok, tidak ada keluhan serupa di keluarga maupun lingkungan.",
          "choices": [
            {
              "id": "b",
              "text": "Berkata, “Baik, sekarang saya periksa hidungnya, ya,” lalu langsung bersiap.",
              "feedback": "Kurang tepat. Resume tidak disampaikan dan tujuan tidak dijelaskan, sehingga item 4 dan 5 tidak mendapat nilai penuh.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Menyampaikan resume yang runtut (identitas, keluhan, perjalanan, keluhan penyerta, faktor risiko), lalu menjelaskan tujuan pemeriksaan hidung dan bertanya, “Apakah Bapak bersedia diperiksa?”",
              "feedback": "Tepat. Resume lengkap dan sistematis (item 4) serta penjelasan tujuan disertai consent (item 5).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Menyampaikan resume, lalu langsung memeriksa tanpa menjelaskan tujuan.",
              "feedback": "Kurang lengkap. Resume baik, tetapi tujuan dan persetujuan wajib sebelum pemeriksaan.",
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
          "title": "Persiapan alat, headlamp, dan posisi",
          "narration": "Pasien setuju. Di meja tersedia headlamp, beberapa spekulum hidung, dan nierbeken.",
          "patient": "“Silakan, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Menyebutkan alat yang akan dipakai, memakai headlamp tidak terbalik dengan sumber cahaya di antara kedua mata, cuci tangan, lalu duduk berhadapan posisi oblique dengan lutut saling bersentuhan.",
              "feedback": "Tepat. Item 6, 7, dan 8 terpenuhi sesuai glosarium.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Memakai headlamp dan cuci tangan, lalu berdiri membungkuk di depan pasien yang duduk.",
              "feedback": "Kurang tepat. Alat tidak disebutkan, dan berdiri membungkuk bernilai 0 pada item 8. Seharusnya duduk berhadapan oblique dengan lutut bersentuhan.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Menyebutkan alat dan cuci tangan, memakai headlamp dengan lampu di pelipis kanan, lalu duduk berhadapan lurus tanpa lutut bersentuhan.",
              "feedback": "Kurang tepat. Sumber cahaya seharusnya di antara kedua mata, dan posisi duduk tanpa oblique hanya bernilai 2 di item 8.",
              "scores": {
                "urutan": 2,
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Inspeksi dan palpasi",
          "narration": "Pasien bernapas tenang lewat hidung. Hidung tampak simetris, kulit hidung dan sekitarnya tidak tampak kemerahan atau bengkak.",
          "choices": [
            {
              "id": "b",
              "text": "Mengamati sebentar dalam diam, lalu menekan kedua pipi saja.",
              "feedback": "Kurang lengkap. Temuan inspeksi harus diucapkan, dan palpasi seharusnya juga di hidung, antara kedua bola mata, dan dahi.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Melewati inspeksi dan palpasi karena keluhannya di dalam hidung.",
              "feedback": "Kurang tepat. Item 9 dan 10 bernilai 0 bila tidak dilakukan; keduanya bagian dari pemeriksaan hidung.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Menyebutkan: bernapas lewat hidung, hidung simetris, kulit tenang. Lalu meraba dorsum hidung, menekan kedua pipi dan daerah antara kedua bola mata, serta kedua dahi sambil menanyakan nyeri.",
              "feedback": "Tepat. Ketiga poin inspeksi (item 9) dan ketiga daerah palpasi (item 10) dilakukan. Tidak ada nyeri tekan.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            }
          ]
        },
        {
          "id": "s6",
          "title": "Memasukkan spekulum hidung",
          "narration": "Anda mengambil spekulum hidung dari meja.",
          "choices": [
            {
              "id": "a",
              "text": "Memilih spekulum yang sesuai ukuran lubang hidung, menggenggamnya dengan ibu jari pada joint, telunjuk di dorsum hidung, jari lain di batang, tangan lain memegang belakang kepala pasien, lalu memasukkan spekulum tertutup dan membukanya perlahan tanpa menekan septum.",
              "feedback": "Tepat. Item 11, 12, dan 13 dilakukan sesuai glosarium.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Mengambil spekulum terbesar agar lapang pandang luas dan memegangnya seperti gunting tanpa memegang kepala pasien.",
              "feedback": "Kurang tepat. Spekulum terlalu besar menimbulkan nyeri, genggaman tidak sesuai, dan kepala pasien tidak distabilkan.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Menggenggam spekulum dengan benar, tetapi tangan yang lain memegang dagu pasien.",
              "feedback": "Kurang tepat. Checklist meminta tangan yang lain memegang bagian belakang kepala, sehingga item 12 hanya bernilai 2.",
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
          "title": "Menilai rongga hidung",
          "narration": "Dengan kepala tegak lalu sedikit ditengadahkan, Anda melihat di kedua sisi: mukosa merah muda dan basah, konka inferior dan media tidak membesar, septum lurus di tengah, tidak ada sekret maupun massa.",
          "choices": [
            {
              "id": "b",
              "text": "Menyebutkan: “Hidung normal.”",
              "feedback": "Kurang. Item 14 menilai narasi mukosa, konka, dan septum; menyebut “normal” saja tidak bisa dinilai.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s8"
            },
            {
              "id": "a",
              "text": "Menyebutkan: “Kanan dan kiri: mukosa cavum nasi merah muda, basah; konka eutrofi; septum di tengah; tidak tampak sekret maupun massa.”",
              "feedback": "Tepat. Ketiga unsur item 14 (mukosa, konka, septum) dinarasikan, ditambah sekret dan massa.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "c",
              "text": "Menyebutkan: “Konka membesar, mukosa pucat,” karena konka inferior tampak cukup besar.",
              "feedback": "Kurang tepat. Konka inferior memang tampak paling besar secara normal; temuan di sini sesuai ukuran normal (eutrofi) dengan mukosa merah muda.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s8"
            }
          ]
        },
        {
          "id": "s8",
          "title": "Mengakhiri pemeriksaan",
          "narration": "Pemeriksaan rongga hidung kedua sisi selesai.",
          "patient": "“Bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "b",
              "text": "Merapatkan spekulum lalu menariknya, meletakkannya di meja, dan berkata, “Konka eutrofi, septum di tengah.”",
              "feedback": "Kurang tepat. Spekulum yang ditarik tertutup dapat mencabut bulu hidung, spekulum bekas harus di nierbeken, dan hasil perlu disampaikan dengan bahasa awam disertai edukasi.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Mengeluarkan spekulum dengan bibir tetap sedikit terbuka, meletakkannya di nierbeken, cuci tangan, lalu menjelaskan bahwa hidung bagian luar dan dalam tampak baik, menyarankan menghindari asap rokok dan debu, serta kembali bila keluhan muncul lagi atau memberat.",
              "feedback": "Tepat. Item 15, 16, 7, 17, dan 18 dilakukan dengan urut, dan hasil disampaikan dengan bahasa awam.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "c",
              "text": "Mengeluarkan spekulum dengan benar dan meletakkannya di nierbeken, lalu mempersilakan pasien pulang tanpa menjelaskan hasil.",
              "feedback": "Kurang lengkap. Teknik akhir sudah benar, tetapi cuci tangan, penyampaian hasil, dan edukasi (item 7, 17, 18) terlewat.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 2
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "hidung-konka-pucat",
      "title": "Bersin dan pilek encer setiap pagi",
      "intro": "Seorang perempuan 30 tahun, penjaga toko kain, datang karena sering bersin-bersin, hidung tersumbat, dan pilek encer, terutama pagi hari dan saat membersihkan gudang yang berdebu. Lakukan anamnesis singkat, pemeriksaan hidung, dan sampaikan temuan Anda.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Menggali keluhan",
          "narration": "Setelah salam dan konfirmasi identitas, Anda bertanya tentang keluhannya.",
          "patient": "“Sudah sekitar tiga bulan, Dok. Bersin bisa berkali-kali kalau pagi, terus ingusnya encer, bening.”",
          "choices": [
            {
              "id": "b",
              "text": "Langsung bertanya, “Ibu alergi, ya?”",
              "feedback": "Kurang tepat. Pertanyaan menggiring dan tidak menggali keluhan; biarkan pasien bercerita lalu tanyakan detailnya.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan lama keluhan saja, lalu menyimpulkan keluhannya flu biasa.",
              "feedback": "Kurang. Keluhan belum tergali, dan menyimpulkan sebelum anamnesis dan pemeriksaan selesai tidak tepat.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": "s2"
            },
            {
              "id": "a",
              "text": "Menanyakan sisi hidung yang tersumbat, pola waktu, pemicu, warna dan kekentalan sekret, gatal hidung atau mata, mimisan, dan nyeri wajah.",
              "feedback": "Tepat. Eksplorasi keluhan yang lengkap membantu mengenali pola keluhan dan menentukan apa yang dicari saat pemeriksaan.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s2",
              "best": true
            }
          ]
        },
        {
          "id": "s2",
          "title": "Faktor risiko",
          "narration": "Pasien mengatakan kedua sisi hidung bergantian tersumbat, sekret selalu bening, tidak ada mimisan atau nyeri wajah.",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan pola hidup dan paparan (debu, asap rokok, hewan peliharaan), apakah ada anggota keluarga dengan keluhan serupa, dan apakah orang di sekitarnya mengalami hal yang sama.",
              "feedback": "Tepat. Ketiga poin faktor risiko di glosarium item 3 ditanyakan. Pasien menyebut ibunya juga sering bersin saat terkena debu.",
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
              "text": "Menanyakan riwayat keluarga saja.",
              "feedback": "Kurang lengkap. Pola hidup dan lingkungan sekitar juga harus ditanyakan; satu poin hanya bernilai 1.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "interpretasi": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Tidak menanyakan faktor risiko karena keluhan sudah jelas.",
              "feedback": "Kurang tepat. Item 3 bernilai 0, padahal paparan debu dan riwayat keluarga penting untuk keluhan seperti ini.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "interpretasi": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Resume, tujuan, dan persiapan",
          "narration": "Anamnesis dirasa cukup. Alat sudah tersedia di meja.",
          "choices": [
            {
              "id": "b",
              "text": "Memakai headlamp dan langsung memeriksa sambil berdiri, menjelaskan tujuan setelah spekulum masuk.",
              "feedback": "Kurang tepat. Resume dan consent harus sebelum pemeriksaan, dan berdiri membungkuk bernilai 0 untuk posisi.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "a",
              "text": "Menyampaikan resume yang runtut, menjelaskan tujuan pemeriksaan dan meminta persetujuan, menyebutkan alat, memakai headlamp dengan benar, cuci tangan, lalu duduk oblique dengan lutut bersentuhan.",
              "feedback": "Tepat. Item 4 sampai 8 dilakukan berurutan dan sesuai glosarium.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "c",
              "text": "Menyampaikan resume dan meminta persetujuan, tetapi lupa cuci tangan dan tidak menyebutkan alat.",
              "feedback": "Kurang lengkap. Cuci tangan sebelum pemeriksaan (item 7) dan menyebutkan alat (item 6) ikut dinilai.",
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
          "title": "Inspeksi dan palpasi",
          "narration": "Pasien sesekali bernapas lewat mulut. Hidung simetris, kulit di sekitar lubang hidung sedikit kemerahan karena sering diusap.",
          "patient": "“Maaf, Dok, hidung saya agak mampet.”",
          "choices": [
            {
              "id": "b",
              "text": "Menyebutkan “hidung simetris” lalu langsung ke spekulum tanpa palpasi.",
              "feedback": "Kurang lengkap. Pola napas dan kulit hidung tidak disebutkan, dan palpasi (item 10) terlewat.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s5"
            },
            {
              "id": "a",
              "text": "Menyebutkan: tampak sesekali bernapas lewat mulut, hidung simetris, kulit di sekitar lubang hidung sedikit kemerahan. Lalu meraba hidung, kedua pipi dan daerah antara kedua bola mata, serta kedua dahi sambil membandingkan kiri–kanan.",
              "feedback": "Tepat. Ketiga poin inspeksi dan ketiga daerah palpasi dilakukan. Tidak ditemukan nyeri tekan.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "c",
              "text": "Menekan kuat-kuat kedua pipi dan dahi agar nyeri tekan pasti terdeteksi.",
              "feedback": "Kurang tepat. Palpasi dilakukan lembut sambil memperhatikan wajah pasien; menekan kuat bisa menimbulkan nyeri palsu dan mengurangi kenyamanan.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Rinoskopi anterior",
          "narration": "Anda memilih spekulum hidung yang sesuai ukuran lubang hidung pasien.",
          "choices": [
            {
              "id": "b",
              "text": "Membuka spekulum lebar-lebar ke arah septum agar konka terlihat jelas.",
              "feedback": "Kurang tepat. Menekan septum menimbulkan nyeri dan dapat memicu mimisan; bibir spekulum dibuka perlahan secukupnya.",
              "scores": {
                "urutan": 1,
                "teknik": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Memeriksa hanya lubang hidung kanan karena pasien lebih sering mengeluh di kanan.",
              "feedback": "Kurang lengkap. Kedua sisi diperiksa dan dibandingkan; keluhan bergantian di kedua sisi.",
              "scores": {
                "urutan": 1,
                "teknik": 1
              },
              "next": "s6"
            },
            {
              "id": "a",
              "text": "Menggenggam spekulum seperti rem tangan dengan telunjuk di dorsum hidung, tangan lain di belakang kepala; memasukkan tertutup, membuka perlahan tanpa menekan septum, menilai dengan kepala tegak lalu sedikit ditengadahkan, kemudian sisi lainnya.",
              "feedback": "Tepat. Teknik item 12 dan 13 benar dan kedua posisi kepala dipakai sehingga konka inferior maupun media dapat dinilai.",
              "scores": {
                "urutan": 2,
                "teknik": 2
              },
              "next": "s6",
              "best": true
            }
          ]
        },
        {
          "id": "s6",
          "title": "Mendeskripsikan temuan",
          "narration": "Di kedua sisi tampak konka inferior membengkak dan berwarna pucat, hampir menyentuh septum. Ada sekret encer jernih di dasar hidung. Septum lurus di tengah, tidak tampak massa.",
          "choices": [
            {
              "id": "a",
              "text": "Menyebutkan: “Kanan dan kiri: mukosa pucat, konka inferior edema dan pucat, sekret serosa jernih, septum di tengah, tidak tampak massa. Temuan ini sesuai dengan pola reaksi alergi pada hidung dan perlu pemeriksaan lanjutan.”",
              "feedback": "Tepat. Mukosa, konka, dan septum dinarasikan (item 14), temuan dikenali polanya tanpa diagnosis pasti.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyebutkan: “Ada polip hidung di kedua sisi.”",
              "feedback": "Kurang tepat. Konka inferior yang bengkak bisa dikira massa, tetapi konka melekat di dinding lateral. Deskripsikan apa yang terlihat; jangan menyimpulkan massa tanpa dasar.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Menyebutkan: “Septum deviasi ke kanan, sekret kental kuning.”",
              "feedback": "Kurang tepat. Septum lurus di tengah dan sekret encer jernih; deskripsi harus sesuai yang terlihat.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Mengakhiri dan menyampaikan hasil",
          "narration": "Pemeriksaan selesai. Spekulum masih di tangan Anda.",
          "patient": "“Hidung saya kenapa, Dok? Bahaya tidak?”",
          "choices": [
            {
              "id": "b",
              "text": "Menjelaskan, “Ibu menderita rinitis alergi kronis dan harus minum obat alergi setiap hari,” setelah menaruh spekulum di nierbeken.",
              "feedback": "Kurang tepat. Temuan disampaikan sebagai diagnosis pasti dengan istilah medis dan keputusan obat, padahal stase ini hanya meminta menyampaikan temuan dan edukasi sederhana.",
              "scores": {
                "komunikasi": 0,
                "teknik": 2,
                "interpretasi": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Menarik spekulum dalam keadaan tertutup lalu berkata, “Tidak apa-apa, Bu, cuma pilek biasa.”",
              "feedback": "Kurang tepat. Spekulum yang ditarik tertutup bisa mencabut bulu hidung, dan temuan abnormal diremehkan sehingga pasien tidak mendapat penjelasan dan edukasi yang tepat.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "a",
              "text": "Mengeluarkan spekulum dengan bibir sedikit terbuka, menaruhnya di nierbeken, cuci tangan, lalu menjelaskan: “Bagian dalam dinding hidung Ibu tampak bengkak dan pucat dengan cairan bening. Gambaran ini sesuai dengan reaksi hidung terhadap pemicu seperti debu. Untuk memastikannya perlu pemeriksaan lanjutan. Sementara itu sebaiknya hindari debu dan asap rokok, pakai masker saat membersihkan gudang, dan jaga rumah tetap bersih.”",
              "feedback": "Tepat. Teknik akhir benar (item 15, 16, 7), hasil disampaikan dengan bahasa awam tanpa diagnosis pasti (item 17), edukasi sederhana sesuai pemicu (item 18), dan menyebut perlunya pemeriksaan lanjutan (item 19).",
              "scores": {
                "komunikasi": 2,
                "teknik": 2,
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
      "id": "osce-fase-1-hidung",
      "title": "OSCE FASE 1 Pemeriksaan Hidung",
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
          "name": "Eksplorasi faktor risiko (riwayat diet/ gaya hidup, riwayat penyakit serupa pada keluarga/ lingkungan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH",
          "guide": "(1.riwayat diet/ pola hidup pasien, 2.riwayat penyakit serupa pada keluarga, 3.riwayat penyakit pada lingkungan sekitar)",
          "descriptors": {
            "0": "bila tidak menanyakan",
            "1": "bila menanyakan 1 poin dari 3 poin diatas",
            "2": "bila menanyakan 2 poin dari 3 poin diatas",
            "3": "bila menanyakan semua poin"
          }
        },
        {
          "id": "i4",
          "name": "Melakukan resume anamnesis dengan sistematis",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH",
          "descriptors": {
            "0": "bila tidak meyampaikan",
            "1": "bila manyampaikan resume tidak lengkap",
            "2": "bila menyampaikan resume lengkap tidak dengan sistematis",
            "3": "bila menyampaikan resume lengkap dengan sistematis"
          }
        },
        {
          "id": "i5",
          "name": "Menjelaskan tujuan dilakukan pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH",
          "descriptors": {
            "0": "bila tidak menjelaskan",
            "1": "bila menjelaskan tujuan namun tidak lengkap dan tidak jelas",
            "2": "bila menjelaskan tujuan dengan lengkap dan jelas saja atau seperti poin 2 namun dengan meminta consent ke pasien",
            "3": "bila menjelaskan tujuan dengan lengkap dan jelas dengan meminta consent ke pasien"
          }
        },
        {
          "id": "i6",
          "name": "Mempersiapkan alat dan mengenakan headlamp dengan benar",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak mempersiapkan alat",
            "1": "tidak mempersiapkan alat namun memakai headlamp dengan benar atau tidak benar",
            "2": "mempersiapkan alat dan mengenakan headlamp tidak benar",
            "3": "mempersiapkan alat dan mengenakan headlamp dengan benar *mempersiapkan alat: dianggap mempersiapkan alat bila mahasiswa menyebutkan alat yang akan dipakai *mengenakan headlamp dengan benar: mengenakan headlamp tidak terbalik dan sumber cahaya berada diantara kedua bola mata dengan arah kedepan"
          }
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Posisi duduk sesuai (pasien dan pemeriksa duduk berhadapan dengan posisi oblique dimana lutut pasien dengan pemeriksa bersentuhan)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "bila posisi pemeriksa berdiri dan membungkuk saat memeriksa",
            "2": "bila posisi duduk berhadapan namun tidak dengan posisi oblique dimana lutut pasien dengan pemeriksa bersentuhan",
            "3": "bila posisi duduk berhadapan dengan posisi oblique dimana lutut pasien dengan pemeriksa bersentuhan Gambar 5. Posisi duduk pemeriksaan THT dokter-pasien (Sumber: Video pemeriksaan THTKL FKKMK UGM)"
          }
        },
        {
          "id": "i9",
          "name": "Inspeksi hidung dan wajah pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "guide": "(1.mendeskripsikan apakah mouth breathing atau nasal breathing dengan melihat bernafas lewat mulut atau hidung atau 2.mendeskripsikan bentuk hidung (apakah simetris/ bengkok) atau 3.mendeskripsikan kulit hidung dan sekitarnya)",
          "descriptors": {
            "0": "tidak melakukan inspeksi hidung",
            "1": "mendeskripsikan 1 poin dari 3 poin diatas",
            "2": "mendeskripsikan 2 poin dari 3 poin diatas",
            "3": "mendeskripsikan ke-3 poin diatas"
          }
        },
        {
          "id": "i10",
          "name": "Palpasi hidung dan sinus paranasal (kedua pipi, antara kedua bola mata, kedua dahi)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "guide": "(palpasi 1.hidung 2.kedua pipi dan antara kedua bola mata, 3.kedua dahi)",
          "descriptors": {
            "0": "tidak melakukan palpasi hidung dan area sinus paranasal",
            "1": "melakukan 1 poin dari 3 poin diatas",
            "2": "melakukan 2 poin dari 3 poin diatas",
            "3": "melakukan ke-3 poin diatas"
          }
        },
        {
          "id": "i11",
          "name": "Memilih speculum hidung yang sesuai",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak menggunakan spekulum hidung",
            "2": "menggunakan spekulum hidung tidak sesuai ukuran (terlalu kecil atau terlalu besar)",
            "3": "menggunakan spekulum hidung sesuai ukuran"
          }
        },
        {
          "id": "i12",
          "name": "Memasukkan spekulum dan memeriksa hidung dengan benar (tangan yang lain memegang bagian belakang kepala pasien)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak melakukan pemeriksaan rhinoskopi anterior",
            "1": "menggenggam spekulum hidung tidak seperti menggenggam rem tangan dan tangan lainnya tidak memegangi belakang kepala pasien",
            "2": "menggenggam spekulum hidung seperti menggenggam rem tangan dengan jari telunjuk fiksasi daerah dorsum nasi namun tangan lainnya tidak memegangi belakang kepala pasien atau menggenggam spekulum hidung tidak seperti menggenggam rem tangan namun tangan lainnya memegangi belakang kepala pasien",
            "3": "menggenggam spekulum hidung seperti menggenggam rem tangan dengan jari telunjuk fiksasi daerah dorsum nasi dan tangan lainnya memegangi belakang kepala pasien"
          }
        },
        {
          "id": "i13",
          "name": "Menggenggam spekulum hidung dengan cara ibu jari pada joint spekulum, jari telunjuk diletakkan pada dorsum hidung dan jari lainnya pada batang spekulum untuk memegang.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak melakukan pemeriksaan rhinoskopi anterior",
            "2": "menggenggam spekulum tidak sesuai deskripsi",
            "3": "menggenggam spekulum sesuai deskripsi"
          }
        },
        {
          "id": "i14",
          "name": "Evaluasi mukosa cavum nasi, konka, dan septum serta deskripsikan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "guide": "Menarasikan kondisi 1.mukosa cavum nasi, 2.konka, dan 3.septum.",
          "descriptors": {
            "0": "tidak menarasikan",
            "1": "menarasikan 1 dari 3 poin",
            "2": "menarasikan 2 dari 3 poin",
            "3": "menarasikan ke-3 poin tersebut"
          }
        },
        {
          "id": "i15",
          "name": "Mengangkat dan memposisikan speculum dengan benar (bibir spekulum tetap terbuka saat dikeluarkan)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak melakukan pemeriksaan rhinoskopi anterior",
            "1": "saat mengeluarkan spekulum, kondisi bibir spekulum tertutup sehingga menyebabkan rasa tidak nyaman pada pasien (bulu hidung tercabut)",
            "2": "saat mengeluarkan spekulum, kondisi bibir spekulum tertutup namun pasien tidak mengeluhkan rasa tidak nyaman",
            "3": "mengangkat spekulum dengan kondisi bibir spekulum tetap terbuka"
          }
        },
        {
          "id": "i16",
          "name": "Taruh spekulum hidung yang sudah digunakan pada Nierbeken (bengkok)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak melakukan pemeriksaan rhinoskopi anterior",
            "1": "meletakkan spekulum hidung tidak pada Nierbeken",
            "3": "meletakkan spekulum hidung pada Nierbeken"
          }
        },
        {
          "id": "i17",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i18",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i19",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 3 (Pemeriksaan Hidung) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – Pemeriksaan Hidung (2024), termasuk glosarium",
      "url": "https://drive.google.com/file/d/1pvQ_z3BkNWhBEQtF-yip3K240otlCyLJ/view"
    },
    {
      "title": "Checklist OSCE Fase 1 Station 3 – IPM 3 – Pemeriksaan Hidung (2021)",
      "url": "https://drive.google.com/file/d/18WCQIBrN_-OSnYrGRohuAvZI0VvZtNKU/view"
    },
    {
      "title": "Pemeriksaan THT – Checklist Hidung (2022)",
      "url": "https://drive.google.com/file/d/19J4cfDIDruP6zKYYOiR4CW2s4hSTBt7e/view"
    }
  ]
};

export default content;

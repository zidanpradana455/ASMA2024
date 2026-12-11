// Konten skill pemeriksaan-feses. Pretest, materi, dan simulasi dari content-src/konten/pemeriksaan-feses.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Apa yang perlu dilakukan pasien sesaat sebelum menampung feses agar sampel tidak tercampur?",
      "options": [
        "Minum air yang banyak supaya BAB lebih lancar",
        "Berkemih lebih dulu, baru kemudian BAB di atas alas penampung",
        "Menyiram kloset dengan air sabun lebih dulu",
        "Mencampur feses dengan sedikit air supaya mudah diambil"
      ],
      "answer": 1,
      "explanation": "Urin dapat mengganggu sampel feses, sehingga pasien diminta berkemih lebih dulu. Feses tidak boleh dicampur air atau sabun karena mengubah konsistensi dan dapat merusak parasit."
    },
    {
      "id": "q2",
      "question": "Berapa banyak feses yang dimasukkan ke wadah spesimen?",
      "options": [
        "Sampai wadah penuh agar bahan tidak kurang",
        "Seujung lidi saja",
        "Sekitar 1/3 volume wadah",
        "Setengah wadah lalu ditambah air"
      ],
      "answer": 2,
      "explanation": "Pasien diminta mengisi sekitar 1/3 volume wadah bertutup ulir lalu menutupnya rapat. Volume minimal ± 1/3 wadah juga menjadi salah satu syarat kelayakan spesimen di checklist."
    },
    {
      "id": "q3",
      "question": "Mengapa bentuk feses ditanyakan kepada pasien dan tidak dinilai dari isi wadah?",
      "options": [
        "Karena bentuk feses sudah berubah setelah diambil dengan sendok dan dimasukkan ke wadah",
        "Karena pemeriksa tidak boleh melihat feses secara langsung",
        "Karena bentuk feses tidak ada hubungannya dengan penyakit",
        "Karena skala Bristol hanya boleh diisi oleh pasien sendiri"
      ],
      "answer": 0,
      "explanation": "Saat dipindah ke wadah, bentuk asli feses sudah tidak terlihat. Karena itu pasien diminta memperhatikan bentuk feses saat BAB, lalu pemeriksa mencocokkan keterangannya dengan skala Bristol."
    },
    {
      "id": "q4",
      "question": "Bentuk feses fisiologis pada skala Bristol adalah …",
      "options": [
        "Tipe 1–2: gumpalan keras terpisah atau sosis bergumpal",
        "Tipe 5: gumpalan lunak bertepi tegas",
        "Tipe 6–7: lembek seperti bubur sampai cair",
        "Tipe 3–4: seperti sosis, dengan atau tanpa retakan di permukaan"
      ],
      "answer": 3,
      "explanation": "Bentuk fisiologis adalah seperti sosis, dengan atau tanpa retakan (Bristol tipe 3–4). Tipe 1–2 mengarah ke obstipasi, sedangkan tipe 6–7 mengarah ke diare."
    },
    {
      "id": "q5",
      "question": "Warna fisiologis feses (coklat muda) terutama dipengaruhi oleh …",
      "options": [
        "Hemoglobin dari sel darah merah yang rusak di usus",
        "Sterkobilin dan urobilin, hasil olahan pigmen empedu oleh bakteri usus",
        "Klorofil dari sayuran yang dimakan sehari sebelumnya",
        "Lemak yang tidak tercerna"
      ],
      "answer": 1,
      "explanation": "Sterkobilin dan urobilin yang dibentuk bakteri usus dari pigmen empedu memberi warna coklat muda. Makanan dan obat juga dapat mengubah warna, mis. diet susu membuat oranye dan sayuran membuat hijau."
    },
    {
      "id": "q6",
      "question": "Feses berwarna hitam pada pasien yang tidak minum obat zat besi paling perlu diwaspadai sebagai tanda …",
      "options": [
        "Perdarahan saluran cerna bagian atas",
        "Diet tinggi susu",
        "Infeksi cacing kremi",
        "Konsumsi sayuran hijau berlebih"
      ],
      "answer": 0,
      "explanation": "Feses berwarna gelap dapat menandakan perdarahan saluran cerna bagian atas. Obat yang mengandung zat besi juga membuat feses hitam, sehingga riwayat obat perlu ditanyakan."
    },
    {
      "id": "q7",
      "question": "Bagaimana cara menilai bau spesimen feses sesuai checklist?",
      "options": [
        "Membuka tutup lalu mendekatkan hidung ke mulut wadah",
        "Tidak perlu dinilai karena bau tidak ada artinya",
        "Mengibaskan udara dari arah spesimen ke hidung, tanpa menghirup langsung dari wadah",
        "Mencium ujung lidi setelah dipakai menusuk feses"
      ],
      "answer": 2,
      "explanation": "Bau dinilai dengan mengibaskan udara ke arah hidung, tidak dengan menghirup langsung dari wadah. Bau fisiologis berasal dari skatol, indol, dan H₂S."
    },
    {
      "id": "q8",
      "question": "Lidi aplikator ditusukkan ke feses. Lidi sempat tertahan berdiri, tetapi kemudian jatuh. Konsistensi feses ini digolongkan …",
      "options": [
        "Keras",
        "Padat",
        "Cair",
        "Lunak"
      ],
      "answer": 3,
      "explanation": "Pada feses lunak, lidi tertahan lalu jatuh. Pada feses padat lidi tetap tertahan, pada feses keras lidi sulit menembus, dan pada feses lembek/berair lidi tidak tertahan sama sekali."
    },
    {
      "id": "q9",
      "question": "Manakah yang termasuk langkah kritis (keselamatan) pada stase pemeriksaan feses?",
      "options": [
        "Menuliskan hasil dengan pulpen sambil masih memakai sarung tangan",
        "Memakai sarung tangan sebelum membuka wadah dan bekerja di atas underpad",
        "Membuang lidi bekas ke tempat sampah biasa agar tidak menumpuk",
        "Melepas sarung tangan lalu langsung memegang wajah"
      ],
      "answer": 1,
      "explanation": "Kewaspadaan standar adalah langkah kritis: sarung tangan dipakai sebelum membuka wadah, area kerja dilindungi underpad, dan sarung tangan yang terkontaminasi tidak menyentuh wajah atau alat tulis. Lidi bekas dibuang ke sampah medis (infeksius)."
    },
    {
      "id": "q10",
      "question": "Pada pemeriksaan mikroskopis langsung (pengayaan), larutan apa yang mewarnai latar belakang merah muda sehingga protozoa hidup tampak tidak berwarna?",
      "options": [
        "Eosin",
        "NaCl 0,9%",
        "Lugol (iodin)",
        "Formalin 10%"
      ],
      "answer": 0,
      "explanation": "Eosin mewarnai semua bahan kecuali protozoa hidup, sehingga protozoa tampak sebagai benda tak berwarna dengan latar merah muda. Lugol membunuh dan mewarnai protozoa kuning-coklat sehingga inti kista terlihat; NaCl tidak mewarnai."
    }
  ],
  "materi": {
    "alat": [
      "Wadah spesimen bertutup ulir berisi sampel feses, berlabel",
      "Sarung tangan sekali pakai",
      "Underpad (alas kerja)",
      "Lidi aplikator kayu",
      "Gambar skala Bristol",
      "Cairan hand rub",
      "Tisu",
      "Tempat sampah medis (infeksius)",
      "Pengayaan mikroskopis: mikroskop, object glass, kaca penutup, NaCl 0,9%, eosin 1–2%, larutan Lugol, pensil"
    ],
    "topics": [
      {
        "id": "persiapan",
        "title": "Tugas stase, persiapan, dan membuka konsultasi",
        "body": "Stase ini berlangsung 10 menit. Instruksi dibaca 30 detik saat berpindah stase, jadi targetkan selesai dalam 9 menit. Tugasnya empat: menjelaskan kepada pasien cara menampung sampel feses yang benar (termasuk memperhatikan bentuk feses saat BAB), memeriksa kelayakan spesimen dan melakukan pemeriksaan makroskopis, melaporkan hasil makroskopis kepada penguji, dan menyampaikan hasilnya kepada pasien.\n\nBuka dengan kebersihan tangan (hand rub 6 langkah WHO, ± 20–30 detik), salam, dan perkenalan diri. Konfirmasi identitas dengan dua penanda: nama lengkap dan tanggal lahir atau usia. Identitas ini nanti dicocokkan dengan label pada wadah spesimen.\n\nPemeriksaan feses rutin membantu dokter di layanan primer, misalnya untuk menilai apakah pasien diare perlu terapi tertentu atau perlu dicari parasit usus. Pemeriksaan makroskopis yang dinilai di stase ini mencakup warna, bau, konsistensi, bentuk, serta ada tidaknya darah, lendir, dan cacing.",
        "steps": [
          "Melakukan hand rub 6 langkah WHO sebelum kontak dengan pasien",
          "Memberi salam dan memperkenalkan diri",
          "Mengonfirmasi identitas pasien: nama lengkap dan tanggal lahir/usia",
          "Menjelaskan tujuan pertemuan: cara menampung sampel dan pemeriksaan feses"
        ],
        "keyPoints": [
          "Identifikasi pasien dengan dua penanda adalah langkah kritis (butir 1).",
          "Kebersihan tangan sebelum dan sesudah kontak juga langkah kritis (butir 14).",
          "Komponen penunjang (pemeriksaan spesimen) berbobot paling besar, 45% dari blueprint."
        ]
      },
      {
        "id": "menampung-sampel",
        "title": "Menjelaskan cara menampung sampel feses",
        "body": "Jelaskan dengan bahasa awam dan berurutan. Pasien berkemih lebih dulu karena urin dapat mengganggu sampel. Wadah yang dipakai bersih, bertutup ulir, dan sudah diberi identitas (nama dan tanggal lahir). Pasien sebaiknya memakai sarung tangan sekali pakai saat mengambil sampelnya sendiri.\n\nAlas penampung dipasang di kloset, misalnya plastik atau koran bersih. Alas harus cukup lebar sampai melewati tepi kloset, dengan bagian tengah dibuat cekung ke bawah supaya feses tertampung. Setelah BAB, feses diambil dari alas dengan sendok atau spatula sekali pakai yang bersih, dimasukkan sekitar 1/3 volume wadah, lalu wadah ditutup rapat.\n\nPasien menulis tanggal dan jam BAB pada wadah. Sarung tangan, sendok, dan alas dimasukkan ke kantong plastik lalu dibuang ke tempat sampah, kemudian cuci tangan dengan air dan sabun. Spesimen segera diantar ke laboratorium. Menurut tabel di buku sumber, spesimen tanpa pengawet sebaiknya diperiksa tidak lebih dari 24 jam; dengan pengawet (formalin 10% atau PVA) dapat bertahan sekitar 1 tahun.\n\nSelama BAB, pasien diminta memperhatikan dan mengingat bentuk fesesnya sebelum diambil ke wadah. Jelaskan alasannya: setelah masuk wadah, bentuk aslinya sudah tidak terlihat. Tunjukkan gambar skala Bristol agar pasien tahu apa yang perlu diingat. Akhiri dengan meminta pasien mengulang langkah penting (teach-back) dan tanggapi pertanyaan atau rasa canggungnya dengan empati.",
        "steps": [
          "Meminta pasien berkemih lebih dulu sebelum menampung feses",
          "Menjelaskan pemasangan alas plastik/koran bersih di kloset, cukup lebar dan cekung di tengah",
          "Menjelaskan pengambilan feses dengan sendok/spatula bersih, mengisi ± 1/3 wadah berulir, lalu menutup rapat",
          "Meminta pasien menulis tanggal dan jam BAB pada wadah",
          "Menjelaskan membuang alat bekas dalam kantong plastik dan mencuci tangan dengan sabun",
          "Meminta spesimen segera diantar ke laboratorium",
          "Meminta pasien memperhatikan bentuk feses saat BAB, menjelaskan alasannya, dan menunjukkan gambar skala Bristol",
          "Meminta pasien mengulang langkah penting (teach-back) dan menanggapi pertanyaannya"
        ],
        "keyPoints": [
          "Nilai 3 di butir 2 membutuhkan minimal 6 unsur cara menampung, runtut, dengan bahasa awam.",
          "Nilai 3 di butir 3 membutuhkan alasan (bentuk hilang setelah masuk wadah) dan gambar skala Bristol.",
          "Teach-back (pasien mengulang) adalah cara memastikan pemahaman di butir 4."
        ],
        "images": [
          {
            "src": "/materi/pemeriksaan-feses/apd-wadah.webp",
            "alt": "Sepasang tangan memakai sarung tangan lateks dan dua wadah spesimen feses bertutup ulir berwarna coklat dengan sendok kecil menempel di tutupnya",
            "caption": "Sarung tangan sekali pakai dan wadah spesimen bertutup ulir.",
            "credit": "Foto: Skills Lab Material Book Blok I.3 (2025), hlm. 61",
            "width": 762,
            "height": 348
          },
          {
            "src": "/materi/pemeriksaan-feses/alas-kloset.webp",
            "alt": "Kloset duduk dengan koran dibentangkan di atas dudukan sampai melewati tepinya, bagian tengah koran cekung ke bawah",
            "caption": "Alas koran bersih dipasang melewati tepi kloset, cekung di tengah.",
            "credit": "Foto: Skills Lab Material Book Blok I.3 (2025), hlm. 61",
            "width": 754,
            "height": 438
          },
          {
            "src": "/materi/pemeriksaan-feses/ambil-sampel.webp",
            "alt": "Tiga foto berurutan: tangan bersarung tangan mengambil feses tiruan dari alas koran dengan spatula, memasukkannya ke wadah bening, lalu wadah ditutup dengan tutup kuning",
            "caption": "Ambil feses dengan sendok/spatula, isi sekitar 1/3 wadah, lalu tutup rapat.",
            "credit": "Foto: Skills Lab Material Book Blok I.3 (2025), hlm. 61",
            "width": 970,
            "height": 376
          },
          {
            "src": "/materi/pemeriksaan-feses/buang-alat.webp",
            "alt": "Tangan memegang kantong plastik bening berisi sarung tangan biru dan koran bekas",
            "caption": "Sarung tangan, sendok, dan alas bekas dimasukkan ke kantong plastik lalu dibuang.",
            "credit": "Foto: Skills Lab Material Book Blok I.3 (2025), hlm. 62",
            "width": 344,
            "height": 456
          }
        ]
      },
      {
        "id": "kewaspadaan-kelayakan",
        "title": "Kewaspadaan standar dan kelayakan spesimen",
        "body": "Feses adalah bahan biologis yang dapat mengandung kuman, telur cacing, dan virus. Sebelum membuka wadah, pasang sarung tangan dan siapkan underpad sebagai alas kerja. Selama sarung tangan terkontaminasi, jangan menyentuh wajah, pulpen, kertas, atau benda bersih lain. Ini langkah kritis (butir 5).\n\nSebelum memeriksa isi wadah, nilai kelayakan spesimen. Cocokkan label dengan identitas pasien: nama, tanggal lahir atau usia, serta tanggal dan jam koleksi dan jam tiba di laboratorium. Periksa wadahnya: bersih, bertutup ulir, tidak bocor, dan tidak pecah. Nilai volumenya: minimal sekitar 1/3 wadah.\n\nSebutkan hasil penilaian kelayakan dengan jelas, misalnya “Spesimen layak: label sesuai identitas pasien, dikoleksi hari ini pukul 07.30, wadah bersih bertutup ulir, tidak bocor, volume cukup.”",
        "steps": [
          "Memakai sarung tangan sebelum membuka wadah",
          "Bekerja di atas underpad",
          "Mencocokkan label (nama, tanggal lahir/usia, tanggal–jam koleksi dan tiba di laboratorium) dengan identitas pasien",
          "Memeriksa wadah: bersih, bertutup ulir, tidak bocor, tidak pecah",
          "Menilai volume spesimen: minimal ± 1/3 wadah"
        ],
        "keyPoints": [
          "Menulis dengan sarung tangan yang terkontaminasi adalah contoh kontaminasi silang.",
          "Kelayakan spesimen dinilai sebelum pemeriksaan makroskopis dimulai.",
          "Label yang tidak cocok dengan identitas pasien berarti spesimen tidak boleh dianggap milik pasien itu."
        ]
      },
      {
        "id": "warna-bau",
        "title": "Warna dan bau",
        "body": "Warna fisiologis feses adalah coklat muda. Warna ini berasal dari sterkobilin dan urobilin yang dibentuk bakteri usus dari pigmen empedu. Makanan dan obat juga memengaruhi warna: diet susu membuat feses oranye, sayuran membuat hijau, obat yang mengandung kalomel membuat hijau, dan obat yang mengandung zat besi membuat hitam.\n\nWarna patologis yang perlu dikenali: kekuningan dan berbau busuk sering menandakan malabsorpsi lemak, yang khas pada infeksi Giardia duodenalis; feses berwarna gelap menandakan perdarahan saluran cerna atas; feses yang dilapisi darah merah segar menandakan perdarahan saluran cerna bawah atau rektum. Sebutkan warna yang terlihat dan maknanya.\n\nBau dinilai dengan mengibaskan udara dari arah spesimen ke hidung, tidak dengan menghirup langsung dari wadah. Bau fisiologis berasal dari skatol, indol, dan hidrogen sulfida (H₂S); pada diet susu feses hampir tidak berbau. Bau patologis menurut buku sumber: disentri amuba berbau busuk (putrid), disentri basiler berbau busuk karena pembusukan protein, dan kolera berbau amis.",
        "steps": [
          "Menilai warna spesimen secara visual",
          "Menyebutkan warna dan maknanya (fisiologis atau patologis)",
          "Mengibaskan udara dari arah spesimen ke hidung",
          "Melaporkan bau dengan istilah yang tepat (fisiologis: skatol, indol, H₂S)"
        ],
        "keyPoints": [
          "Normal: coklat muda (sterkobilin, urobilin).",
          "Hitam: perdarahan saluran cerna atas, atau obat zat besi. Tanyakan riwayat obat.",
          "Dilapisi darah merah segar: perdarahan saluran cerna bawah atau rektum.",
          "Kekuningan, berbau busuk: malabsorpsi lemak, mis. infeksi Giardia duodenalis."
        ]
      },
      {
        "id": "konsistensi-bentuk",
        "title": "Konsistensi dengan lidi dan bentuk dengan skala Bristol",
        "body": "Konsistensi dinilai dengan menusukkan lidi aplikator ke spesimen lalu mengamati perilaku lidi. Ada lima golongan. Keras: lidi sulit menembus; feses sangat keras seperti batu, kecil dan bulat (koprolit), ditemukan pada obstruksi. Padat: lidi tetap tertahan. Lunak: lidi tertahan, tetapi kemudian jatuh. Lembek/berair: lidi tidak tertahan dan jatuh. Cair: konsistensi seperti air.\n\nBentuk feses tidak dinilai dari isi wadah, karena bentuknya sudah berubah. Tanyakan kepada pasien bentuk feses saat BAB, bantu dengan gambar skala Bristol, lalu sebutkan tipenya. Bentuk fisiologis seperti sosis, dengan atau tanpa retakan (tipe 3–4).\n\nContoh bentuk patologis dari buku sumber: gumpalan keras pada obstipasi, feses kecil memanjang seperti pensil pada stenosis usus bagian distal, berbusa pada dispepsia, seperti bubur pada diare, dan seperti air cucian beras (rice-water stool) pada kolera. Jumlah feses normal sekitar 100 g/hari pada anak dan 80–170 g/hari pada dewasa; feses encer dalam jumlah banyak ditemukan pada kolera.",
        "steps": [
          "Menusukkan lidi aplikator ke spesimen dan mengamati lidi (tertahan, miring, jatuh)",
          "Menggolongkan konsistensi: keras, padat, lunak, lembek/berair, atau cair",
          "Menanyakan kepada pasien bentuk feses saat BAB sambil menunjukkan gambar skala Bristol",
          "Menyebutkan tipe Bristol yang sesuai"
        ],
        "keyPoints": [
          "Bristol tipe 1–2: gumpalan keras, mengarah ke obstipasi.",
          "Bristol tipe 3–4: bentuk fisiologis.",
          "Bristol tipe 5: gumpalan lunak bertepi tegas, mudah dikeluarkan.",
          "Bristol tipe 6–7: lembek seperti bubur sampai cair, mengarah ke diare."
        ],
        "images": [
          {
            "src": "/materi/pemeriksaan-feses/bristol.webp",
            "alt": "Bagan skala Bristol tipe 1 sampai 7: gumpalan keras terpisah, sosis bergumpal, sosis dengan retakan, sosis halus, gumpalan lunak bertepi tegas, potongan lembek bertepi kasar, dan cair tanpa bagian padat",
            "caption": "Skala Bristol: tipe 1 gumpalan keras terpisah seperti kacang, tipe 2 sosis bergumpal, tipe 3 sosis dengan retakan, tipe 4 sosis halus dan lunak, tipe 5 gumpalan lunak bertepi tegas, tipe 6 potongan lembek bertepi kasar, tipe 7 cair tanpa bagian padat.",
            "credit": "Gambar: Bristol Stool Chart (Hertfordshire Community NHS Trust), dikutip dari Skills Lab Material Book Blok I.3 (2025), hlm. 64",
            "width": 615,
            "height": 671
          }
        ]
      },
      {
        "id": "darah-lendir-laporan",
        "title": "Darah, lendir, cacing, dan melaporkan hasil ke penguji",
        "body": "Dalam keadaan normal, feses tidak mengandung darah atau lendir. Pada disentri akut, feses dapat mengandung lendir, darah, atau keduanya. Lendir selalu bermakna patologis, terutama bila mengandung leukosit dan sel epitel karena menandakan ulserasi usus.\n\nAmati darah, lendir, dan potongan atau tubuh cacing dengan membelah dan menyisir spesimen menggunakan lidi, tidak hanya melihat permukaannya. Ketiganya harus dinilai dan disebutkan, termasuk bila hasilnya negatif.\n\nLaporkan hasil makroskopis kepada penguji secara runtut dengan istilah yang tepat, mengikuti urutan: kelayakan spesimen, warna, bau, konsistensi, bentuk, darah, lendir, cacing. Contoh: “Spesimen layak. Warna coklat muda, bau khas feses, konsistensi padat, bentuk Bristol tipe 4 menurut keterangan pasien. Darah negatif, lendir negatif, cacing tidak ditemukan.”",
        "steps": [
          "Membelah dan menyisir spesimen dengan lidi",
          "Mengamati ada tidaknya darah",
          "Mengamati ada tidaknya lendir",
          "Mengamati ada tidaknya potongan atau tubuh cacing",
          "Melaporkan ke penguji secara runtut: kelayakan, warna, bau, konsistensi, bentuk, darah, lendir, cacing"
        ],
        "keyPoints": [
          "Temuan negatif tetap dilaporkan (mis. “lendir negatif”).",
          "Lendir dalam feses selalu bermakna patologis.",
          "Feses berdarah dan berlendir mengarah ke disentri."
        ]
      },
      {
        "id": "hasil-limbah",
        "title": "Menyampaikan hasil, kebersihan tangan, dan limbah",
        "body": "Sampaikan hasil kepada pasien dengan bahasa awam, tanpa istilah teknis seperti “konsistensi” atau “Bristol tipe 4”. Contoh: “Dari pemeriksaan dengan mata, warna dan bentuk BAB Bapak normal, tidak ada darah, lendir, atau cacing.” Bila ada temuan, sebutkan apa yang terlihat tanpa melebih-lebihkan, lalu sarankan evaluasi lanjutan oleh dokter. Pastikan pasien memahami dengan memintanya mengulang inti hasil dan memberi kesempatan bertanya.\n\nTangani limbah dengan aman. Lidi, sarung tangan, dan underpad dibuang ke tempat sampah medis (infeksius). Wadah spesimen ditutup rapat dan area kerja dirapikan. Setelah itu lakukan hand rub 6 langkah WHO, sebagai momen sesudah kontak dengan pasien dan spesimen.",
        "steps": [
          "Menyampaikan hasil dengan bahasa awam",
          "Memastikan pasien memahami dan memberi kesempatan bertanya",
          "Membuang lidi, sarung tangan, dan underpad ke sampah medis (infeksius)",
          "Menutup rapat wadah spesimen dan merapikan area kerja",
          "Melakukan hand rub 6 langkah WHO setelah kontak"
        ],
        "keyPoints": [
          "Hasil untuk penguji memakai istilah teknis; hasil untuk pasien memakai bahasa awam.",
          "Hand rub sesudah kontak adalah bagian dari langkah kritis butir 14."
        ]
      },
      {
        "id": "mikroskopis",
        "title": "Pengayaan: pemeriksaan mikroskopis langsung (sediaan basah)",
        "body": "Bagian ini tidak dinilai di stase 4 contoh checklist OSCE KKD 1 2026, tetapi dilatih di skills lab Blok I.3. Sediaan basah langsung adalah teknik paling sederhana untuk mencari trofozoit dan kista protozoa serta telur cacing usus.\n\nCara membuat: tulis identitas pasien pada object glass. Teteskan NaCl 0,9% di tengah separuh kiri dan eosin 1–2% atau Lugol di tengah separuh kanan. Bila dicurigai trofozoit amuba, pakai NaCl hangat (37 °C). Ambil feses sebesar kepala korek api dengan lidi dan campurkan pada tetesan NaCl; pada feses berbentuk, ambil dari bagian dalam dan luar. Bila ada lendir, buat sediaan terpisah dari lendirnya karena trofozoit lebih mudah ditemukan di lendir. Lakukan hal yang sama pada tetesan eosin atau Lugol, lalu tutup dengan kaca penutup yang diturunkan miring dari tepi tetesan agar tidak ada gelembung udara.\n\nCara memeriksa: fokuskan dengan objektif 10× dan atur cahaya dengan diafragma. Periksa seluruh area kaca penutup secara sistematis dari sudut kiri atas, maju mundur atau naik turun. Bila tampak organisme atau benda mencurigakan, pindah ke objektif 40× dan buka diafragma untuk melihat morfologinya.\n\nFungsi larutan: NaCl untuk melihat protozoa hidup yang bergerak, tetapi organisme dan latar sama-sama tidak berwarna. Eosin mewarnai semua bahan kecuali protozoa hidup, sehingga protozoa tampak sebagai benda tak berwarna dengan latar merah muda; berguna terutama untuk kista amuba. Lugol membunuh protozoa dan mewarnai semuanya kuning-coklat, sehingga struktur diagnostik seperti inti kista amuba terlihat.\n\nBanyak benda dalam feses mirip parasit: sel tumbuhan mirip telur cacing, rambut tumbuhan mirip larva, ragi mirip kista Giardia, serbuk sari mirip telur Ascaris, dan spora jamur mirip kista Entamoeba. Makrofag dan leukosit juga tidak boleh dikira Entamoeba histolytica.",
        "steps": [
          "Menulis identitas pasien pada object glass",
          "Meneteskan NaCl 0,9% di kiri dan eosin atau Lugol di kanan",
          "Mencampur feses sebesar kepala korek api pada tiap tetesan",
          "Menutup dengan kaca penutup secara miring agar tidak ada gelembung",
          "Memeriksa seluruh area dengan objektif 10×, lalu 40× untuk benda mencurigakan",
          "Mengidentifikasi trofozoit/kista protozoa dan telur cacing"
        ],
        "images": [
          {
            "src": "/materi/pemeriksaan-feses/parasit.webp",
            "alt": "Sembilan foto mikroskopis berlabel: Entamoeba histolytica, Entamoeba coli, Iodamoeba buetschlii, Cryptosporidium, Giardia duodenalis, Balantidium coli, telur Ascaris lumbricoides, telur Trichuris trichiura dengan panah merah di kedua ujungnya, dan telur cacing tambang",
            "caption": "Parasit yang dapat ditemukan dalam feses: protozoa (baris atas dan tengah) serta telur Ascaris lumbricoides, Trichuris trichiura, dan cacing tambang (baris bawah). Panah merah menunjuk sumbat di kedua ujung telur Trichuris.",
            "credit": "Gambar: Skills Lab Material Book Blok I.3 (2025), hlm. 68",
            "width": 1200,
            "height": 1374
          },
          {
            "src": "/materi/pemeriksaan-feses/artefak.webp",
            "alt": "Sembilan foto mikroskopis berlabel: sel darah putih, makrofag, epitel, ragi mirip kista Giardia, serbuk sari mirip telur Ascaris, spora jamur mirip kista Entamoeba, sel tumbuhan mirip telur cacing, rambut tumbuhan mirip larva cacing, dan bahan jamur mirip Cryptosporidium",
            "caption": "Sel dan artefak yang sering dikira parasit.",
            "credit": "Gambar: CDC (2016), dikutip dari Skills Lab Material Book Blok I.3 (2025), hlm. 67",
            "width": 1200,
            "height": 1430
          }
        ]
      },
      {
        "id": "kesalahan",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Kesalahan paling mahal adalah langkah kritis: lupa mengonfirmasi dua penanda identitas, membuka wadah sebelum memakai sarung tangan, menulis atau menyentuh wajah dengan sarung tangan yang terkontaminasi, dan melewatkan kebersihan tangan sebelum atau sesudah kontak.\n\nKesalahan lain yang sering terjadi: menilai bentuk dari isi wadah, lupa memeriksa label dan volume, menghirup bau langsung dari wadah, hanya melihat permukaan feses saat mencari darah, lendir, dan cacing, serta tidak melaporkan temuan negatif. Hasil untuk pasien juga sering disampaikan dengan istilah teknis tanpa memastikan pasien paham.",
        "redFlag": true,
        "keyPoints": [
          "Tidak mengonfirmasi nama lengkap dan tanggal lahir/usia di awal (langkah kritis).",
          "Membuka wadah sebelum memakai sarung tangan atau bekerja tanpa underpad (langkah kritis).",
          "Menulis hasil dengan pulpen sambil masih memakai sarung tangan bekas.",
          "Menilai bentuk feses dari isi wadah, bukan menanyakan kepada pasien dengan skala Bristol.",
          "Menghirup bau langsung dari mulut wadah.",
          "Tidak menyisir spesimen, sehingga lendir atau cacing di dalamnya terlewat.",
          "Tidak melaporkan temuan negatif (darah, lendir, cacing).",
          "Membuang lidi dan sarung tangan ke sampah biasa."
        ]
      }
    ]
  },
  "simulasi": [
    {
      "id": "feses-rutin",
      "title": "Pemeriksaan feses rutin dengan hasil normal",
      "intro": "Seorang laki-laki 35 tahun diminta memeriksakan feses rutin sebagai syarat pemeriksaan kesehatan untuk bekerja di dapur katering. Ia tidak punya keluhan. Tugas Anda: jelaskan cara menampung sampel, periksa spesimen yang sudah ia bawa secara makroskopis, laporkan ke penguji, dan sampaikan hasilnya kepada pasien.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka konsultasi",
          "narration": "Pasien duduk di depan meja kerja Anda. Di meja ada underpad, sarung tangan, lidi aplikator, dan wadah spesimen miliknya.",
          "patient": "“Selamat pagi, Dok. Saya disuruh periksa feses untuk syarat kerja.”",
          "choices": [
            {
              "id": "a",
              "text": "Melakukan hand rub, memberi salam, memperkenalkan diri, lalu menanyakan nama lengkap dan tanggal lahir pasien.",
              "feedback": "Tepat. Kebersihan tangan dan identifikasi dengan dua penanda adalah langkah kritis di awal stase.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Memberi salam dan langsung membuka wadah supaya waktu cukup.",
              "feedback": "Kurang tepat. Identitas belum dikonfirmasi, tangan belum dibersihkan, dan wadah dibuka tanpa sarung tangan. Mulailah dengan hand rub, salam, perkenalan, dan konfirmasi nama lengkap serta tanggal lahir.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memberi salam, memperkenalkan diri, dan menanyakan nama panggilan pasien.",
              "feedback": "Belum lengkap. Nama panggilan tidak cukup sebagai penanda identitas. Konfirmasi nama lengkap dan tanggal lahir/usia, dan lakukan hand rub sebelum kontak.",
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
          "title": "Menjelaskan cara menampung sampel",
          "narration": "Pasien bertanya bagaimana cara menampung feses dengan benar untuk pemeriksaan berikutnya.",
          "patient": "“Sebenarnya tadi saya bingung, Dok. Caranya yang benar bagaimana?”",
          "choices": [
            {
              "id": "a",
              "text": "“Buang air kecil dulu. Pasang plastik atau koran bersih di kloset sampai melewati tepinya. Setelah BAB, ambil fesesnya dengan sendok bersih, isi kira-kira sepertiga wadah ini, tutup rapat, tulis tanggal dan jamnya, buang sarung tangan dan alasnya dalam kantong plastik, cuci tangan pakai sabun, lalu segera bawa ke laboratorium.”",
              "feedback": "Tepat. Lebih dari enam unsur disampaikan berurutan dengan bahasa awam, sesuai deskriptor nilai 3 butir 2.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "“Ambil saja fesesnya dari kloset, isi penuh wadahnya supaya cukup.”",
              "feedback": "Kurang tepat. Feses dari air kloset tercampur air dan urin, dan wadah cukup diisi sekitar 1/3. Jelaskan berkemih lebih dulu, alas penampung, sendok bersih, label tanggal–jam, cuci tangan, dan segera mengantar ke laboratorium.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "“Tampung fesesnya di wadah, nanti petugas laboratorium yang mengurus sisanya.”",
              "feedback": "Belum cukup. Pasien perlu tahu langkahnya sendiri: berkemih dulu, alas penampung, mengisi ± 1/3 wadah, menutup rapat, menulis tanggal–jam, mencuci tangan, dan segera mengantar.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Bentuk feses dan memastikan pemahaman",
          "narration": "Penjelasan cara menampung sudah selesai.",
          "patient": "“Baik, Dok. Ada lagi yang perlu saya perhatikan?”",
          "choices": [
            {
              "id": "a",
              "text": "Meminta pasien memperhatikan bentuk feses sebelum diambil, menjelaskan bahwa bentuknya tidak terlihat lagi setelah masuk wadah, menunjukkan gambar skala Bristol, lalu meminta pasien mengulang langkah pentingnya.",
              "feedback": "Tepat. Butir 3 (bentuk dan alasannya, dengan skala Bristol) dan butir 4 (teach-back) terpenuhi.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "“Tidak ada, Pak. Nanti bentuknya saya lihat sendiri dari wadah.”",
              "feedback": "Kurang tepat. Bentuk sudah berubah setelah feses masuk wadah, sehingga harus ditanyakan kepada pasien dan dicocokkan dengan skala Bristol. Pemahaman pasien juga belum dipastikan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Meminta pasien memperhatikan bentuk feses, lalu langsung beralih ke pemeriksaan spesimen.",
              "feedback": "Belum lengkap. Jelaskan alasannya, tunjukkan gambar skala Bristol, dan minta pasien mengulang langkah penting (teach-back).",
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
          "title": "Kewaspadaan standar dan kelayakan spesimen",
          "narration": "Anda akan memeriksa wadah spesimen yang dibawa pasien. Labelnya tertulis nama, tanggal lahir, dan tanggal serta jam BAB pagi ini.",
          "choices": [
            {
              "id": "a",
              "text": "Memasang underpad dan sarung tangan, lalu mencocokkan label dengan identitas pasien, memeriksa wadah (bersih, berulir, tidak bocor/pecah), dan menilai volume (± 1/3 wadah).",
              "feedback": "Tepat. Kewaspadaan standar (langkah kritis butir 5) dilakukan sebelum membuka wadah, dan kelayakan dinilai lengkap (butir 6).",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Membuka tutup wadah untuk melihat isinya, baru memakai sarung tangan.",
              "feedback": "Kurang tepat. Wadah dibuka tanpa perlindungan, ini langkah kritis. Pakai sarung tangan dan underpad lebih dulu, lalu nilai kelayakan spesimen.",
              "scores": {
                "teknik": 0,
                "urutan": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Memakai sarung tangan, lalu hanya memastikan nama di label sama dengan nama pasien.",
              "feedback": "Belum lengkap. Label juga harus memuat tanggal lahir/usia dan tanggal–jam koleksi; wadah dan volume juga dinilai. Bekerjalah di atas underpad.",
              "scores": {
                "teknik": 1,
                "urutan": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Warna dan bau",
          "narration": "Spesimen berwarna coklat muda. Pasien mengatakan tidak minum obat apa pun.",
          "choices": [
            {
              "id": "a",
              "text": "Menyebut warna coklat muda sebagai fisiologis (sterkobilin, urobilin), lalu mengibaskan udara ke arah hidung dan menyebut baunya khas feses (skatol, indol, H₂S).",
              "feedback": "Tepat. Warna dan maknanya disebutkan, dan bau dinilai dengan cara yang benar.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Mendekatkan hidung ke mulut wadah untuk mencium baunya.",
              "feedback": "Kurang tepat. Bau dinilai dengan mengibaskan udara ke arah hidung, bukan menghirup langsung dari wadah.",
              "scores": {
                "teknik": 0,
                "interpretasi": 1
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menyebut warnanya coklat tanpa menjelaskan makna, dan tidak menilai bau.",
              "feedback": "Belum lengkap. Sebutkan makna warna (fisiologis atau patologis) dan nilai bau dengan cara dikibaskan.",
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
          "title": "Konsistensi dan bentuk",
          "narration": "Anda menusukkan lidi aplikator. Lidi tetap tertahan berdiri. Saat ditanya, pasien menunjuk gambar sosis halus pada skala Bristol.",
          "choices": [
            {
              "id": "a",
              "text": "Menggolongkan konsistensi padat karena lidi tertahan, dan bentuk Bristol tipe 4 menurut keterangan pasien (fisiologis).",
              "feedback": "Tepat. Konsistensi dinilai dari perilaku lidi, dan bentuk dari keterangan pasien yang dicocokkan dengan skala Bristol.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Menggolongkan konsistensi lunak dan menilai bentuk dari isi wadah.",
              "feedback": "Kurang tepat. Lidi yang tetap tertahan berarti padat; lunak bila lidi tertahan lalu jatuh. Bentuk tidak dinilai dari isi wadah.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Menggolongkan konsistensi padat, tetapi menyebut bentuk Bristol tipe 1.",
              "feedback": "Belum tepat. Konsistensi sudah benar, tetapi sosis halus adalah tipe 4. Tipe 1 adalah gumpalan keras terpisah seperti kacang.",
              "scores": {
                "teknik": 2,
                "interpretasi": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Darah, lendir, cacing, dan laporan ke penguji",
          "narration": "Anda membelah dan menyisir spesimen dengan lidi. Tidak tampak darah, lendir, maupun cacing. Penguji meminta laporan.",
          "choices": [
            {
              "id": "a",
              "text": "“Spesimen layak. Warna coklat muda, bau khas feses, konsistensi padat, bentuk Bristol tipe 4 menurut keterangan pasien. Darah negatif, lendir negatif, cacing tidak ditemukan.”",
              "feedback": "Tepat. Semua unsur dilaporkan runtut dengan istilah tepat, termasuk temuan negatif.",
              "scores": {
                "interpretasi": 2,
                "urutan": 2
              },
              "next": "s8",
              "best": true
            },
            {
              "id": "b",
              "text": "“Fesesnya normal, Dok.”",
              "feedback": "Kurang tepat. Laporan harus menyebut setiap unsur: kelayakan, warna, bau, konsistensi, bentuk, darah, lendir, dan cacing.",
              "scores": {
                "interpretasi": 0,
                "urutan": 0
              },
              "next": "s8"
            },
            {
              "id": "c",
              "text": "“Warna coklat muda, konsistensi padat, bentuk tipe 4.”",
              "feedback": "Belum lengkap. Kelayakan, bau, serta darah, lendir, dan cacing yang negatif juga perlu dilaporkan.",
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
          "title": "Menyampaikan hasil dan menutup",
          "narration": "Pemeriksaan makroskopis selesai.",
          "patient": "“Jadi bagaimana hasilnya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "“Dari pemeriksaan dengan mata, warna, bau, dan bentuk BAB Bapak normal, tidak ada darah, lendir, atau cacing. Bisa Bapak ulangi hasilnya?” Lalu membuang lidi, sarung tangan, dan underpad ke sampah medis, menutup wadah, merapikan meja, dan melakukan hand rub.",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam, pemahaman dipastikan, limbah ditangani aman, dan kebersihan tangan sesudah kontak dilakukan.",
              "scores": {
                "komunikasi": 2,
                "teknik": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Konsistensi padat, Bristol tipe 4, darah dan lendir negatif.” Lalu membuang sarung tangan ke tempat sampah biasa.",
              "feedback": "Kurang tepat. Istilah teknis sulit dipahami pasien, dan sarung tangan bekas harus dibuang ke sampah medis (infeksius). Jangan lupa hand rub sesudah kontak.",
              "scores": {
                "komunikasi": 0,
                "teknik": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Menyampaikan hasil dengan bahasa awam, lalu langsung mempersilakan pasien keluar sambil masih memakai sarung tangan.",
              "feedback": "Belum lengkap. Pastikan pasien memahami hasilnya, buang limbah ke sampah medis, tutup wadah, rapikan area, dan lakukan hand rub.",
              "scores": {
                "komunikasi": 1,
                "teknik": 0
              },
              "next": null
            }
          ]
        }
      ]
    },
    {
      "id": "feses-berlendir",
      "title": "Anak diare dengan feses berdarah dan berlendir",
      "intro": "Seorang anak laki-laki 10 tahun diantar ibunya karena diare. Menurut ibunya, BAB anak berdarah dengan sedikit lendir. Spesimen sudah ditampung pagi ini. Tugas Anda: periksa spesimen secara makroskopis, laporkan ke penguji, dan sampaikan hasilnya kepada ibu pasien.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka konsultasi",
          "narration": "Anak duduk di samping ibunya. Ia tampak tidak nyaman, tetapi sadar dan mau menjawab.",
          "patient": "“Dok, anak saya mencret dari kemarin, ada darahnya.”",
          "choices": [
            {
              "id": "a",
              "text": "Melakukan hand rub, memberi salam, memperkenalkan diri, lalu mengonfirmasi nama lengkap dan tanggal lahir anak kepada ibu dan anak.",
              "feedback": "Tepat. Identitas pasien (anak) dikonfirmasi dengan dua penanda, dan kebersihan tangan dilakukan sebelum kontak.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Menanyakan nama ibu, lalu langsung mengambil wadah spesimen.",
              "feedback": "Kurang tepat. Pasiennya adalah anak, jadi identitas anak yang dikonfirmasi (nama lengkap dan tanggal lahir). Hand rub juga perlu dilakukan lebih dulu.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Memberi salam dan menenangkan ibu, lalu memeriksa spesimen tanpa konfirmasi identitas.",
              "feedback": "Belum lengkap. Empati sudah baik, tetapi identifikasi dua penanda adalah langkah kritis sebelum memeriksa spesimen.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": "s2"
            }
          ]
        },
        {
          "id": "s2",
          "title": "Kewaspadaan standar dan kelayakan spesimen",
          "narration": "Label wadah memuat nama lengkap anak, tanggal lahir, dan tanggal serta jam BAB pagi ini. Wadah bersih, bertutup ulir, tidak bocor, terisi sekitar 1/3.",
          "choices": [
            {
              "id": "a",
              "text": "Memasang underpad dan sarung tangan, mencocokkan label dengan identitas anak, lalu menyatakan spesimen layak.",
              "feedback": "Tepat. Kewaspadaan standar dilakukan sebelum membuka wadah, dan semua unsur kelayakan dinilai.",
              "scores": {
                "teknik": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Memakai sarung tangan, lalu mencatat identitas di formulir dengan pulpen sebelum membuka wadah.",
              "feedback": "Kurang tepat. Setelah sarung tangan dipakai untuk spesimen, jangan menyentuh alat tulis agar tidak terjadi kontaminasi silang. Bekerjalah di atas underpad dan catat setelah sarung tangan dilepas.",
              "scores": {
                "teknik": 0,
                "urutan": 1
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Langsung membuka wadah karena spesimen tampak masih segar.",
              "feedback": "Kurang tepat. Pakai sarung tangan dan underpad lebih dulu, lalu cocokkan label dengan identitas pasien sebelum memeriksa isinya.",
              "scores": {
                "teknik": 0,
                "urutan": 0
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Warna, bau, dan konsistensi",
          "narration": "Spesimen berwarna coklat. Saat udara dikibaskan ke arah hidung, tercium bau busuk. Anda menusukkan lidi aplikator; lidi tidak tertahan dan langsung jatuh.",
          "choices": [
            {
              "id": "a",
              "text": "Menyebut warna coklat, melaporkan bau busuk yang dinilai dengan mengibaskan udara ke arah hidung, dan menggolongkan konsistensi lembek/berair karena lidi tidak tertahan.",
              "feedback": "Tepat. Warna dan bau dinilai dengan benar, dan lidi yang langsung jatuh menunjukkan konsistensi lembek/berair.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menggolongkan konsistensi padat karena feses masih berwarna coklat.",
              "feedback": "Kurang tepat. Konsistensi dinilai dari perilaku lidi, bukan dari warna. Lidi yang langsung jatuh berarti lembek/berair.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Menggolongkan konsistensi lembek/berair, tetapi melewatkan penilaian bau.",
              "feedback": "Belum lengkap. Konsistensi sudah tepat. Bau tetap perlu dinilai dengan mengibaskan udara ke arah hidung dan dilaporkan.",
              "scores": {
                "teknik": 1,
                "interpretasi": 2
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Bentuk feses",
          "narration": "Anda perlu menilai bentuk feses.",
          "patient": "“Tadi pagi BAB-nya lembek sekali, Dok, seperti bubur, tidak ada bentuknya.”",
          "choices": [
            {
              "id": "a",
              "text": "Menunjukkan gambar skala Bristol kepada ibu dan anak, lalu mencocokkan keterangan “seperti bubur, potongan lembek bertepi kasar” dengan Bristol tipe 6.",
              "feedback": "Tepat. Bentuk dinilai dari keterangan pasien dengan bantuan skala Bristol. Feses seperti bubur sesuai tipe 6 dan mengarah ke diare.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Menilai bentuk dari isi wadah dan menyebut Bristol tipe 3.",
              "feedback": "Kurang tepat. Bentuk di wadah sudah berubah. Tanyakan kepada pasien dan cocokkan dengan skala Bristol; seperti bubur adalah tipe 6.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Mencatat “bentuk tidak dapat dinilai” karena feses lembek.",
              "feedback": "Belum tepat. Bentuk tetap bisa dinilai dari keterangan pasien. Gunakan gambar skala Bristol untuk menentukan tipenya.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Darah, lendir, dan cacing",
          "narration": "Di permukaan spesimen tidak tampak apa-apa yang mencolok.",
          "choices": [
            {
              "id": "a",
              "text": "Membelah dan menyisir spesimen dengan lidi, lalu menemukan lendir bening bercampur darah merah di bagian dalam; tidak tampak cacing.",
              "feedback": "Tepat. Darah, lendir, dan cacing dicari dengan menyisir spesimen, sehingga temuan di bagian dalam tidak terlewat.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan darah dan lendir negatif karena permukaannya tampak bersih.",
              "feedback": "Kurang tepat. Darah dan lendir bisa berada di dalam spesimen. Belah dan sisir dengan lidi sebelum menyimpulkan.",
              "scores": {
                "teknik": 0,
                "interpretasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Menyisir spesimen dan mencari darah serta lendir, tetapi tidak menilai ada tidaknya cacing.",
              "feedback": "Belum lengkap. Checklist meminta ketiganya diamati: darah, lendir, dan potongan/tubuh cacing.",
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
          "title": "Laporan ke penguji",
          "narration": "Penguji meminta laporan hasil makroskopis.",
          "choices": [
            {
              "id": "a",
              "text": "“Spesimen layak. Warna coklat, bau busuk, konsistensi lembek/berair, bentuk Bristol tipe 6 menurut keterangan pasien. Lendir positif, darah positif, cacing tidak ditemukan. Temuan darah dan lendir ini mengarah ke disentri.”",
              "feedback": "Tepat. Semua unsur dilaporkan runtut, temuan abnormal dikenali, dan kemungkinan disentri disebutkan tanpa memastikan penyebabnya.",
              "scores": {
                "interpretasi": 2,
                "urutan": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "“Ini pasti infeksi Entamoeba histolytica, Dok.”",
              "feedback": "Kurang tepat. Pemeriksaan makroskopis tidak dapat memastikan penyebab. Laporkan temuan per unsur; penyebab disentri baru dicari dengan pemeriksaan lanjutan, misalnya mikroskopis.",
              "scores": {
                "interpretasi": 0,
                "urutan": 0
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "“Konsistensi lembek, ada lendir dan darah.”",
              "feedback": "Belum lengkap. Laporkan juga kelayakan, warna, bau, bentuk, dan cacing secara runtut.",
              "scores": {
                "interpretasi": 1,
                "urutan": 1
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyampaikan hasil kepada ibu dan menutup",
          "narration": "Ibu pasien tampak cemas.",
          "patient": "“Bahaya tidak, Dok? Anak saya kenapa?”",
          "choices": [
            {
              "id": "a",
              "text": "“Dari pemeriksaan dengan mata, BAB adik lembek dan ada lendir bercampur darah. Ini tanda radang di usus yang perlu diperiksa lebih lanjut, termasuk dengan mikroskop, dan dinilai dokter hari ini. Sambil menunggu, adik perlu banyak minum. Segera kembali bila adik lemas, tidak mau minum, jarang buang air kecil, atau darahnya bertambah banyak. Ada yang ingin Ibu tanyakan?” Lalu menangani limbah dan melakukan hand rub.",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam tanpa melebih-lebihkan, evaluasi lanjutan disarankan, tanda bahaya diberikan, pemahaman dicek, serta limbah dan kebersihan tangan ditangani.",
              "scores": {
                "komunikasi": 2,
                "interpretasi": 2
              },
              "next": null,
              "best": true
            },
            {
              "id": "b",
              "text": "“Tidak apa-apa, Bu, nanti juga sembuh sendiri.”",
              "feedback": "Kurang tepat. Feses berdarah dan berlendir pada anak tidak boleh dianggap remeh. Sampaikan temuan apa adanya, sarankan evaluasi lanjutan, dan beri tanda bahaya.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Lendir positif, darah positif, Bristol tipe 6. Nanti ke dokter saja, Bu.”",
              "feedback": "Belum tepat. Istilah teknis sulit dipahami ibu pasien. Jelaskan dengan bahasa awam, sarankan pemeriksaan lanjutan, beri tanda bahaya, dan pastikan ibu memahami.",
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
  "references": [
    {
      "title": "Contoh checklist OSCE Semester 1 2026, Station 4: Komunikasi sederhana dan pemeriksaan feses rutin",
      "url": "/checklist/osce-kkd-1/stase-04.pdf"
    },
    {
      "title": "Skills Lab Material Book Blok I.3 (2025): Stool Examination to Diagnose Intestinal Protozoa and Helminthic Infection, hlm. 55–74 (sumber foto)",
      "url": "/materi/pemeriksaan-feses/skills-lab-blok-I3-pemeriksaan-feses.pdf"
    }
  ]
};

export default content;

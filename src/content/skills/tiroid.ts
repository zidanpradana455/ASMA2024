// Konten skill tiroid. Pretest, materi, dan simulasi dari content-src/konten/tiroid.json (scripts/import-konten.mjs);
// rubrik dari importer checklist. Jangan edit manual: perbaiki sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "pretest": [
    {
      "id": "q1",
      "question": "Ismus kelenjar tiroid pada orang dewasa normal terletak …",
      "options": [
        "Di atas kartilago tiroid (jakun)",
        "Tepat di atas tulang hioid",
        "Tepat di bawah kartilago krikoid, melintang di depan cincin trakea bagian atas",
        "Di belakang otot sternokleidomastoideus, setinggi sudut rahang"
      ],
      "answer": 2,
      "explanation": "Ismus melintang di depan trakea tepat di bawah kartilago krikoid, dan kedua lobusnya melengkung ke lateral di samping trakea. Karena itu checklist meminta jari pemeriksa diletakkan di bawah kartilago krikoid saat palpasi."
    },
    {
      "id": "q2",
      "question": "Mengapa pasien diminta menelan saat inspeksi dan palpasi tiroid?",
      "options": [
        "Kelenjar tiroid melekat pada laring dan trakea sehingga ikut bergerak naik saat menelan, dan gerakan ini membantu mengenali tiroid",
        "Menelan membuat kelenjar tiroid mengecil sehingga nodul lebih mudah teraba",
        "Menelan mengurangi rasa nyeri saat leher ditekan",
        "Menelan diperlukan agar bruit tiroid terdengar lebih keras"
      ],
      "answer": 0,
      "explanation": "Tiroid terbungkus fasia yang melekat pada laring dan trakea, sehingga ikut naik saat menelan. Benjolan di leher depan yang ikut bergerak saat menelan mengarah ke kelenjar tiroid."
    },
    {
      "id": "q3",
      "question": "Menurut checklist, palpasi kelenjar tiroid dilakukan dengan cara …",
      "options": [
        "Dari depan pasien dengan satu tangan mencengkeram seluruh leher",
        "Dari samping pasien dengan stetoskop di atas kartilago tiroid",
        "Dari depan pasien sambil pasien berbaring telentang",
        "Dari belakang pasien, jari-jari meraba di bawah kartilago krikoid saat istirahat dan saat pasien menelan"
      ],
      "answer": 3,
      "explanation": "Checklist meminta palpasi dari belakang pasien, dengan tangan meraba di bawah kartilago krikoid saat istirahat atau menelan. Palpasi dari depan juga ada di buku teks, tetapi yang dinilai di checklist adalah dari belakang."
    },
    {
      "id": "q4",
      "question": "Pada stase tiroid, kapan mahasiswa perlu mengukur nodul dengan pita ukur dan mengauskultasi kedua lobus?",
      "options": [
        "Selalu, sebelum melakukan inspeksi",
        "Bila penguji menyatakan ada pembesaran setelah mahasiswa menanyakannya",
        "Hanya bila pasien mengeluh nyeri saat menelan",
        "Tidak pernah, karena auskultasi tidak termasuk pemeriksaan tiroid"
      ],
      "answer": 1,
      "explanation": "Item 11 checklist: mahasiswa menjawab perintah penguji; bila ada pembesaran, nodul diukur dengan pita ukur lalu kedua lobus diauskultasi untuk mencari bruit. Tetap tanyakan kepada penguji walaupun hasil palpasi tampak normal."
    },
    {
      "id": "q5",
      "question": "Instruksi yang perlu disampaikan kepada pasien sebelum pemeriksaan fisik tiroid menurut checklist adalah …",
      "options": [
        "Menahan napas selama inspeksi dan menjulurkan lidah",
        "Berbaring telentang dan menoleh ke kiri",
        "Menelan ludah, menyebutkan bila terasa nyeri, dan menengadahkan kepala",
        "Batuk keras dan mengucapkan “tujuh puluh tujuh”"
      ],
      "answer": 2,
      "explanation": "Item 8 checklist menyebut tiga instruksi: menelan ludah, menyebutkan bila terasa nyeri, dan menengadahkan kepala. Menengadah membuat landmark leher (kartilago tiroid, krikoid, area tiroid) lebih jelas terlihat."
    },
    {
      "id": "q6",
      "question": "Bagian tubuh yang diminta dibebaskan dari pakaian pada pemeriksaan tiroid menurut checklist adalah …",
      "options": [
        "Leher saja",
        "Leher, daerah supraklavikula, dan daerah retroaurikular",
        "Seluruh dada dan punggung",
        "Leher dan kedua lengan atas"
      ],
      "answer": 1,
      "explanation": "Item 6 checklist meminta pasien duduk di bed pemeriksaan dengan leher, supraklavikula, dan retroaurikular bebas dari pakaian agar seluruh daerah leher bisa diamati."
    },
    {
      "id": "q7",
      "question": "Manakah gambaran yang sesuai dengan kelenjar tiroid normal pada pemeriksaan fisik?",
      "options": [
        "Tampak menonjol jelas saat istirahat dan tidak bergerak saat menelan",
        "Teraba keras seperti batu dan nyeri saat ditekan",
        "Teraba satu benjolan berbatas tegas di lobus kanan",
        "Tidak tampak membesar, bila teraba kenyal dan rata, tidak nyeri, tanpa nodul, dan bergerak naik saat menelan"
      ],
      "answer": 3,
      "explanation": "Tiroid normal umumnya tidak tampak dan kadang sulit teraba; bila teraba konsistensinya kenyal, permukaan rata, tidak nyeri, tanpa nodul, dan ikut naik saat menelan. Benjolan, nyeri, atau konsistensi keras adalah temuan yang perlu dilaporkan."
    },
    {
      "id": "q8",
      "question": "Bruit yang dicari saat auskultasi kelenjar tiroid yang membesar adalah …",
      "options": [
        "Bunyi bising pembuluh darah di atas lobus tiroid, yang dapat menandakan aliran darah ke kelenjar meningkat",
        "Bunyi napas trakea yang normal terdengar di leher",
        "Bunyi jantung pertama yang menjalar ke leher",
        "Bunyi gesekan kulit dengan stetoskop"
      ],
      "answer": 0,
      "explanation": "Bruit tiroid adalah bunyi bising vaskular di atas lobus tiroid. Dengarkan dengan sisi bell stetoskop yang sudah dihangatkan; agar tidak tertukar dengan bunyi napas trakea, pasien dapat diminta menahan napas sebentar. Kedua lobus didengarkan dan dibandingkan."
    },
    {
      "id": "q9",
      "question": "Pada pasien, teraba satu nodul di lobus kanan tiroid yang ikut bergerak saat menelan. Cara menyampaikan hasil yang paling tepat adalah …",
      "options": [
        "“Ibu menderita kanker tiroid dan harus segera dioperasi.”",
        "“Tidak ada apa-apa, Bu, benjolan seperti ini biasa saja dan tidak perlu diperiksa.”",
        "“Ada benjolan kecil di kelenjar gondok sebelah kanan. Dari pemeriksaan ini belum bisa dipastikan penyebabnya, jadi perlu pemeriksaan lanjutan dan konsultasi ke dokter.”",
        "“Ini pasti gondok karena kurang yodium, cukup makan garam beryodium lebih banyak.”"
      ],
      "answer": 2,
      "explanation": "Pemeriksaan fisik hanya menggambarkan temuan; penyebab nodul tidak bisa dipastikan tanpa pemeriksaan lanjutan. Sampaikan dengan bahasa awam, jangan menakut-nakuti atau meremehkan, dan sarankan evaluasi lanjutan."
    },
    {
      "id": "q10",
      "question": "Saat palpasi dari belakang pasien, cara meraba lobus kanan tiroid adalah …",
      "options": [
        "Jari tangan kanan menggeser trakea ke kiri, lalu jari tangan kiri meraba lobus kanan",
        "Jari tangan kiri menggeser trakea sedikit ke kanan, lalu jari tangan kanan meraba lobus kanan di antara trakea dan otot sternokleidomastoideus",
        "Kedua ibu jari menekan kuat tepat di atas kartilago tiroid",
        "Seluruh telapak tangan kanan menekan sisi kanan leher tanpa menggeser trakea"
      ],
      "answer": 1,
      "explanation": "Dari belakang, sisi kanan pemeriksa sama dengan sisi kanan pasien. Jari tangan kiri mendorong trakea sedikit ke kanan, lalu jari tangan kanan meraba lobus kanan di antara trakea dan sternokleidomastoideus; untuk lobus kiri dilakukan sebaliknya."
    }
  ],
  "materi": {
    "topics": [
      {
        "id": "pembuka-anamnesis",
        "title": "Membuka interaksi, anamnesis, dan resume",
        "body": "Stase ini menilai pemeriksaan kelenjar tiroid secara utuh: dimulai dari komunikasi dan anamnesis singkat, lalu pemeriksaan fisik leher, dan diakhiri penyampaian hasil serta edukasi. Tujuan pemeriksaan fisik tiroid adalah menilai apakah kelenjar membesar, apakah ada benjolan (nodul), dan bagaimana sifat-sifatnya.\n\nAnamnesis mengikuti item 2–3 checklist. Gali keluhan utama (biasanya benjolan atau rasa mengganjal di leher depan): sejak kapan, di sisi mana, apakah membesar, nyeri atau tidak, dan apakah muncul tiba-tiba atau perlahan. Tanyakan gejala penyerta yang berkaitan dengan leher dan fungsi tiroid, misalnya sulit menelan, suara serak, sesak, demam, perubahan berat badan, berdebar, mudah berkeringat atau mudah lelah, perubahan kulit/rambut, dan keluhan mata. Lengkapi dengan riwayat pengobatan serta hal yang memperberat dan memperingan.\n\nFaktor risiko dan riwayat pribadi: pola makan (penggunaan garam beryodium, makanan laut), riwayat keluhan serupa pada keluarga atau lingkungan, riwayat penyakit dahulu, serta gaya hidup (merokok, alkohol, aktivitas fisik, tidur, stres). Tutup anamnesis dengan resume singkat sesuai ucapan pasien, tanpa menambah atau mengurangi, lalu tanyakan apakah ada yang ingin ditambahkan.",
        "keyPoints": [
          "Item 1: salam, perkenalan diri, dan konfirmasi identitas pasien",
          "Item 2: keluhan utama, onset, karakteristik, gejala penyerta, riwayat pengobatan, faktor memperberat/memperingan",
          "Item 3: faktor risiko (diet/gaya hidup, keluhan serupa di keluarga/lingkungan) dan riwayat pribadi",
          "Item 4: resume masalah singkat, diakhiri “Apakah ada yang ingin ditambahkan?”"
        ],
        "steps": [
          "Memberi salam, memperkenalkan diri, dan menanyakan identitas pasien",
          "Menanyakan keluhan utama dan onset",
          "Menanyakan karakteristik keluhan (lokasi, satu/dua sisi, nyeri, perkembangan ukuran)",
          "Menanyakan gejala penyerta (sulit menelan, suara serak, sesak, demam, perubahan berat badan, berdebar, berkeringat/mudah lelah, keluhan mata)",
          "Menanyakan riwayat pengobatan serta faktor yang memperberat dan memperingan",
          "Menanyakan pola makan/asupan garam beryodium dan gaya hidup",
          "Menanyakan riwayat penyakit dahulu dan keluhan serupa pada keluarga/lingkungan",
          "Menyampaikan resume masalah dan menanyakan apakah ada tambahan"
        ],
        "redFlag": false
      },
      {
        "id": "persetujuan-persiapan",
        "title": "Persetujuan, posisi pasien, dan cuci tangan",
        "body": "Sebelum menyentuh pasien, jelaskan tujuan dan cara pemeriksaan dengan bahasa sederhana: leher akan diamati, diraba dengan lembut dari belakang, dan bila ada pembesaran akan diukur dengan pita ukur serta didengarkan dengan stetoskop. Sampaikan bahwa pemeriksaan mungkin sedikit tidak nyaman, lalu minta persetujuan lisan (item 5).\n\nMinta pasien duduk di bed pemeriksaan dan membebaskan leher, daerah supraklavikula, dan retroaurikular dari pakaian, kerah, kerudung, atau perhiasan (item 6). Posisi duduk memudahkan pemeriksa berdiri di depan untuk inspeksi lalu berpindah ke belakang untuk palpasi.\n\nCuci tangan dengan cairan berbasis alkohol (alcuta) metode WHO sebelum pemeriksaan dan setelah pemeriksaan (item 7). Hangatkan tangan dan stetoskop (sisi bell) sebelum menyentuh leher.",
        "keyPoints": [
          "Consent mencakup tujuan, cara (inspeksi, palpasi, pengukuran dan auskultasi bila perlu), dan kemungkinan rasa tidak nyaman",
          "Daerah yang dibebaskan: leher, supraklavikula, retroaurikular",
          "Cuci tangan dua kali: sebelum dan setelah pemeriksaan",
          "Tangan dan stetoskop dihangatkan"
        ],
        "steps": [
          "Menyampaikan tujuan dan cara pemeriksaan",
          "Meminta persetujuan pasien secara lisan",
          "Meminta pasien duduk di bed pemeriksaan",
          "Meminta pasien membebaskan leher, supraklavikula, dan retroaurikular dari pakaian",
          "Mencuci tangan dengan alcuta metode WHO sebelum pemeriksaan"
        ],
        "redFlag": false
      },
      {
        "id": "instruksi-landmark",
        "title": "Instruksi kepada pasien dan landmark leher",
        "body": "Item 8 checklist meminta pemeriksa menyampaikan instruksi sebelum pemeriksaan: pasien akan diminta menelan ludah, diminta menyebutkan bila ada rasa nyeri saat leher ditekan, dan diminta menengadahkan kepala. Menyampaikan instruksi di awal membuat pasien siap dan pemeriksaan berjalan lancar.\n\nKenali landmark dari atas ke bawah di garis tengah leher: kartilago tiroid (jakun), lalu kartilago krikoid tepat di bawahnya. Ismus tiroid melintang di depan trakea tepat di bawah kartilago krikoid, dan dua lobus melengkung ke lateral di samping trakea, sebagian tertutup otot sternokleidomastoideus.\n\nKelenjar tiroid terbungkus fasia yang melekat pada laring dan trakea, sehingga ikut bergerak naik saat pasien menelan. Gerakan inilah yang dimanfaatkan saat inspeksi dan palpasi untuk mengenali jaringan tiroid.",
        "keyPoints": [
          "Tiga instruksi checklist: menelan ludah, menyebutkan bila nyeri, menengadahkan kepala",
          "Ismus: tepat di bawah kartilago krikoid, di depan trakea",
          "Lobus: di kanan-kiri trakea, di sebelah medial otot sternokleidomastoideus",
          "Tiroid ikut naik saat menelan karena melekat pada laring dan trakea"
        ],
        "steps": [
          "Menjelaskan bahwa pasien akan diminta menelan ludah",
          "Meminta pasien menyebutkan bila terasa nyeri saat diperiksa",
          "Meminta pasien menengadahkan kepala",
          "Menentukan kartilago tiroid, kartilago krikoid, dan daerah ismus di bawahnya"
        ],
        "redFlag": false
      },
      {
        "id": "inspeksi",
        "title": "Inspeksi kelenjar tiroid dari depan",
        "body": "Inspeksi dilakukan dari depan pasien dengan pencahayaan yang baik (item 9). Minta pasien menengadahkan kepala sedikit, lalu amati leher dari garis tengah sampai daerah supraklavikula dan retroaurikular. Perhatikan apakah tampak pembesaran di daerah sekitar dan di bawah kartilago krikoid, apakah pembesarannya merata (difus) atau berupa benjolan, serta apakah mengenai satu atau kedua sisi.\n\nNilai empat hal yang disebut checklist: gerakan tiroid saat menelan, simetrisitas struktur leher kanan dan kiri, pulsasi pembuluh darah leher yang abnormal, dan tanda inflamasi (kemerahan, bengkak, luka). Untuk menilai gerakan, minta pasien menelan ludah sambil kepala tetap sedikit tengadah, lalu amati apakah ada struktur yang naik lalu turun kembali.\n\nPada orang normal kelenjar tiroid biasanya tidak tampak jelas, baik saat istirahat maupun saat menelan; yang terlihat naik-turun terutama laring dan trakea (pada leher yang kurus, ismus kadang terlihat ikut naik). Bila saat menelan tampak tonjolan yang ikut bergerak, hal itu mengarah pada pembesaran atau benjolan tiroid.",
        "keyPoints": [
          "Normal: leher simetris, tiroid tidak tampak, tidak ada pulsasi abnormal, tidak ada tanda radang",
          "Abnormal dasar: pembesaran difus atau benjolan yang tampak dan ikut naik saat menelan",
          "Tanda inflamasi yang dapat dilihat: kemerahan, bengkak, kulit tampak mengkilap, luka (rasa hangat dinilai saat palpasi)",
          "Catat apakah pembesaran satu sisi atau kedua sisi"
        ],
        "steps": [
          "Berdiri di depan pasien dengan pencahayaan cukup",
          "Meminta pasien menengadahkan kepala sedikit",
          "Mengamati simetrisitas struktur leher kanan dan kiri",
          "Mengamati adanya pulsasi pembuluh darah leher yang abnormal",
          "Mengamati tanda inflamasi pada kulit leher",
          "Meminta pasien menelan ludah dan mengamati gerakan tiroid"
        ],
        "redFlag": false
      },
      {
        "id": "palpasi",
        "title": "Palpasi tiroid dari belakang pasien",
        "body": "Checklist menilai palpasi dari belakang pasien (item 10). Setelah inspeksi, pindah ke belakang pasien yang duduk. Kembalikan posisi kepala pasien ke posisi rileks; menekuk leher sedikit ke depan membantu otot sternokleidomastoideus mengendur. Letakkan jari-jari kedua tangan di leher dengan jari telunjuk tepat di bawah kartilago krikoid, lalu raba daerah ismus saat istirahat dan saat pasien menelan untuk merasakan ismus bergerak naik.\n\nUntuk lobus kanan, jari tangan kiri menggeser trakea sedikit ke kanan, lalu jari tangan kanan meraba lobus kanan di antara trakea dan otot sternokleidomastoideus; minta pasien menelan lagi. Lakukan sebaliknya untuk lobus kiri. Tekan dengan lembut, bandingkan kanan dan kiri, dan tanyakan “Apakah terasa nyeri?”. Bila pasien sudah menyebut satu sisi terasa nyeri, raba sisi tersebut paling akhir dan paling lembut.\n\nNilai dan laporkan: ukuran (membesar atau tidak, difus atau setempat), bentuk dan simetrisitas, konsistensi (lunak, kenyal, atau keras), permukaan (rata atau berbenjol), ada tidaknya nodul (jumlah, letak, batas), nyeri tekan, dan apakah benjolan ikut bergerak saat menelan atau terfiksasi.",
        "keyPoints": [
          "Normal: tidak membesar, bila teraba kenyal dan rata, tidak ada nodul, tidak nyeri, bergerak naik saat menelan",
          "Karakteristik yang dilaporkan: ukuran, bentuk/simetri, konsistensi, permukaan, nodul, nyeri tekan, mobilitas saat menelan",
          "Lobus lebih sulit teraba dibanding ismus; pada sebagian orang normal tiroid hampir tidak teraba",
          "Benjolan yang terfiksasi (tidak ikut bergerak) atau nyeri adalah temuan yang harus disebutkan"
        ],
        "steps": [
          "Berpindah ke belakang pasien",
          "Meminta pasien merilekskan leher (kepala sedikit menunduk)",
          "Meletakkan jari telunjuk kedua tangan tepat di bawah kartilago krikoid",
          "Meraba ismus saat istirahat dan saat pasien menelan",
          "Menggeser trakea ke kanan dengan jari tangan kiri dan meraba lobus kanan dengan jari tangan kanan sambil pasien menelan",
          "Menggeser trakea ke kiri dengan jari tangan kanan dan meraba lobus kiri dengan jari tangan kiri sambil pasien menelan",
          "Menanyakan nyeri saat menekan dan membandingkan kanan-kiri",
          "Menilai ukuran, bentuk, konsistensi, permukaan, nodul, nyeri, dan mobilitas saat menelan"
        ],
        "redFlag": false
      },
      {
        "id": "pengukuran-auskultasi",
        "title": "Bila ada pembesaran: pengukuran dan auskultasi bruit",
        "body": "Item 11 checklist berbunyi: mahasiswa menjawab perintah penguji, artinya mengikuti arahan penguji. Setelah palpasi, tanyakan kepada penguji apakah terdapat pembesaran. Bila penguji menyatakan tidak ada pembesaran, lanjutkan ke penyampaian hasil. Bila ada pembesaran, dua tindakan wajib dilakukan.\n\nPertama, ukur nodul atau pembesaran dengan pita ukur dan sebutkan hasilnya dalam sentimeter; bila pembesaran di kedua sisi, ukur masing-masing lobus. Kedua, auskultasi kedua lobus tiroid dengan sisi bell stetoskop yang sudah dihangatkan untuk mencari bruit, yaitu bunyi bising pembuluh darah di atas kelenjar. Pasien dapat diminta menahan napas sebentar agar bunyi napas trakea tidak dikira bruit. Dengarkan satu lobus lalu bandingkan dengan lobus lainnya.\n\nBruit pada tiroid yang membesar dapat menandakan aliran darah ke kelenjar meningkat. Temuan ini cukup dilaporkan sebagai temuan dan alasan pemeriksaan lanjutan; pada tahap ini tidak perlu menentukan diagnosis penyakit tiroid tertentu.",
        "keyPoints": [
          "Selalu tanyakan kepada penguji apakah ada pembesaran, walaupun palpasi terasa normal",
          "Ada pembesaran: ukur dengan pita ukur, lalu auskultasi kedua lobus",
          "Bruit = bunyi bising vaskular di atas lobus; minta pasien menahan napas sebentar saat mendengarkan",
          "Pakai sisi bell yang sudah dihangatkan (notulensi asisten 2024; tentir 2021 menyebut diafragma), dan dengarkan kedua lobus"
        ],
        "steps": [
          "Menanyakan kepada penguji apakah terdapat pembesaran",
          "Bila ada pembesaran: mengukur nodul/pembesaran dengan pita ukur dan menyebutkan ukurannya",
          "Menghangatkan stetoskop (sisi bell)",
          "Mengauskultasi lobus kanan untuk mencari bruit (pasien menahan napas sebentar)",
          "Mengauskultasi lobus kiri dan membandingkan kedua sisi"
        ],
        "redFlag": false
      },
      {
        "id": "hasil-edukasi",
        "title": "Menyampaikan hasil, edukasi, dan sikap profesional",
        "body": "Setelah pemeriksaan selesai, cuci tangan kembali, lalu sampaikan hasil inspeksi, palpasi, dan auskultasi (bila dilakukan) kepada pasien dengan bahasa yang mudah dipahami, kemudian simpulkan (item 12). Kelenjar tiroid dapat disebut dengan istilah awam “kelenjar gondok”. Contoh hasil normal: leher tampak simetris, tidak tampak benjolan atau tanda radang, kelenjar tidak membesar dan tidak nyeri, sehingga kelenjar tiroid dalam batas normal.\n\nBila ada temuan abnormal, sebutkan apa yang ditemukan (misalnya satu benjolan di sisi kanan, ukurannya, ikut bergerak saat menelan, tidak nyeri) dan jelaskan bahwa pemeriksaan fisik saja belum bisa memastikan penyebabnya sehingga perlu pemeriksaan lanjutan dan konsultasi ke dokter. Jangan menyebut diagnosis yang menakutkan atau meremehkan temuan.\n\nEdukasi sederhana (item 13) dapat memakai pesan CERDIK: Cek kesehatan secara berkala, Enyahkan asap rokok, Rajin aktivitas fisik, Diet seimbang, Istirahat cukup, dan Kelola stres. Untuk kesehatan tiroid, sarankan memakai garam beryodium secukupnya, tidak kurang dan tidak berlebihan, serta segera kembali bila benjolan cepat membesar, timbul sulit menelan, sesak, atau suara serak. Item 14 menilai profesionalisme: berhati-hati, memperhatikan kenyamanan pasien, sesuai prioritas, menghormati pasien, dan mengetahui keterbatasan dengan merujuk atau berkonsultasi bila diperlukan.",
        "keyPoints": [
          "Urutan menyampaikan: inspeksi → palpasi → auskultasi (bila dilakukan) → kesimpulan",
          "Temuan abnormal dijelaskan sebagai temuan, bukan diagnosis pasti; sarankan pemeriksaan lanjutan",
          "Edukasi: CERDIK dan garam beryodium secukupnya",
          "Profesionalisme: hati-hati, kenyamanan pasien, rujuk/konsultasi bila perlu"
        ],
        "steps": [
          "Mencuci tangan dengan alcuta metode WHO setelah pemeriksaan",
          "Menyampaikan hasil inspeksi dengan bahasa awam",
          "Menyampaikan hasil palpasi (dan pengukuran/auskultasi bila dilakukan)",
          "Menyimpulkan hasil pemeriksaan",
          "Memberi edukasi sederhana (CERDIK, garam beryodium secukupnya)",
          "Menyarankan pemeriksaan lanjutan atau konsultasi bila ada temuan abnormal",
          "Memberi kesempatan pasien bertanya"
        ],
        "redFlag": false
      },
      {
        "id": "kesalahan-umum",
        "title": "Kesalahan yang sering menurunkan nilai",
        "body": "Banyak nilai hilang bukan karena teknik yang sulit, tetapi karena langkah sederhana terlewat. Instruksi kepada pasien (menelan, menyebutkan nyeri, menengadah) sering lupa disampaikan sebelum pemeriksaan, padahal itu item tersendiri di checklist.\n\nKesalahan teknik yang sering terjadi: meraba terlalu tinggi (di atas kartilago krikoid atau di kartilago tiroid), lupa meminta pasien menelan saat palpasi, menekan terlalu keras sehingga pasien tersedak atau nyeri, tidak membandingkan kanan dan kiri, dan melakukan palpasi dari depan padahal checklist menilai palpasi dari belakang.\n\nKesalahan lain: tidak bertanya kepada penguji apakah ada pembesaran, lupa mengukur dengan pita ukur atau mengauskultasi hanya satu lobus, lupa cuci tangan setelah pemeriksaan, serta menyampaikan hasil dengan istilah medis atau langsung menyebut diagnosis seperti kanker.",
        "keyPoints": [
          "Lupa menyampaikan tiga instruksi item 8",
          "Jari tidak tepat di bawah kartilago krikoid",
          "Tidak meminta pasien menelan saat inspeksi dan palpasi",
          "Palpasi dari depan, padahal checklist meminta dari belakang",
          "Tidak bertanya ke penguji, tidak mengukur, atau hanya mengauskultasi satu lobus",
          "Tangan atau stetoskop dingin; lupa cuci tangan setelah pemeriksaan",
          "Menyebut diagnosis pasti dari pemeriksaan fisik saja"
        ],
        "redFlag": true
      }
    ],
    "alat": [
      "Stetoskop",
      "Pita ukur (meteran kain)",
      "Cairan cuci tangan berbasis alkohol (alcuta/handrub)",
      "Bed pemeriksaan",
      "Sumber cahaya yang cukup"
    ]
  },
  "simulasi": [
    {
      "id": "tiroid-normal",
      "title": "Pemeriksaan tiroid dengan hasil normal",
      "intro": "Seorang perempuan 32 tahun datang ke puskesmas karena khawatir lehernya membesar setelah ibunya didiagnosis gondok. Ia tidak merasakan benjolan. Penguji meminta Anda melakukan anamnesis singkat, pemeriksaan kelenjar tiroid sesuai checklist, lalu menyampaikan hasil dan edukasi.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Membuka pertemuan",
          "narration": "Pasien masuk dan duduk di kursi di depan meja Anda.",
          "patient": "“Selamat pagi, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Membalas salam, memperkenalkan diri sebagai dokter muda, lalu menanyakan nama, usia, alamat, dan pekerjaan pasien.",
              "feedback": "Tepat. Salam, perkenalan, dan konfirmasi identitas adalah item 1 checklist dan membangun rasa percaya sejak awal.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung meminta pasien membuka kerah dan menengadah karena keluhannya di leher.",
              "feedback": "Kurang tepat. Pemeriksaan fisik belum boleh dimulai sebelum salam, identitas, anamnesis, dan persetujuan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Menanyakan keluhan utama tanpa memperkenalkan diri.",
              "feedback": "Kurang lengkap. Anamnesis memang penting, tetapi perkenalan diri dan konfirmasi identitas tetap dinilai di item 1.",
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
          "title": "Anamnesis",
          "narration": "Pasien menyampaikan bahwa ia takut terkena gondok seperti ibunya.",
          "patient": "“Saya belum merasa ada benjolan, Dok, tapi ibu saya baru ketahuan ada gondok. Saya jadi takut.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan apakah pernah merasa ada benjolan atau rasa mengganjal, sejak kapan, nyeri atau tidak, gejala penyerta (sulit menelan, serak, berdebar, perubahan berat badan, mudah lelah), riwayat pengobatan, lalu pola makan dan garam beryodium, riwayat keluarga, dan gaya hidup.",
              "feedback": "Tepat. Anamnesis mencakup keluhan dan gejala penyerta (item 2) serta faktor risiko, riwayat keluarga, dan gaya hidup (item 3).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s3",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung menenangkan pasien bahwa gondok tidak menurun, jadi tidak perlu ditanya lebih lanjut.",
              "feedback": "Kurang tepat. Menenangkan pasien tanpa data tidak tepat, dan pernyataannya keliru: penyakit tiroid bisa ditemukan pada beberapa anggota keluarga, sehingga riwayat keluarga justru salah satu hal yang harus digali.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Hanya menanyakan riwayat penyakit ibunya secara rinci.",
              "feedback": "Kurang lengkap. Riwayat keluarga penting, tetapi keluhan pasien sendiri, gejala penyerta, pola makan, dan gaya hidup juga dinilai.",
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
          "title": "Resume, persetujuan, dan persiapan",
          "narration": "Pasien tidak merasakan benjolan, tidak ada sulit menelan, berdebar, atau perubahan berat badan, memakai garam beryodium, dan tidak merokok.",
          "patient": "“Itu saja, Dok. Jadi leher saya mau diperiksa?”",
          "choices": [
            {
              "id": "a",
              "text": "Merangkum hasil anamnesis dan menanyakan apakah ada tambahan, menjelaskan bahwa leher akan diamati, diraba dari belakang, dan bila perlu diukur serta didengarkan dengan stetoskop, lalu meminta izin, meminta pasien duduk di bed dengan leher, supraklavikula, dan belakang telinga terbuka, lalu mencuci tangan dengan alcuta.",
              "feedback": "Tepat. Langkah ini mencakup resume (item 4), tujuan dan persetujuan (item 5), posisi dan paparan (item 6), serta cuci tangan sebelum pemeriksaan (item 7).",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Mencuci tangan lalu langsung memeriksa leher sambil pasien tetap duduk di kursi berkerudung.",
              "feedback": "Kurang tepat. Resume dan persetujuan terlewat, dan leher tidak dibebaskan sehingga inspeksi tidak bisa dinilai dengan baik.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 0
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Meminta izin dan memposisikan pasien di bed, tetapi lupa merangkum anamnesis dan tidak mencuci tangan.",
              "feedback": "Kurang lengkap. Resume masalah dan cuci tangan sebelum pemeriksaan adalah item tersendiri di checklist.",
              "scores": {
                "komunikasi": 1,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Instruksi dan inspeksi",
          "narration": "Pasien sudah duduk di bed dengan leher terbuka. Anda berdiri di depannya.",
          "patient": "“Saya harus bagaimana, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan bahwa nanti ia diminta menelan ludah, diminta bilang bila terasa nyeri, dan diminta menengadah; lalu meminta pasien menengadah sedikit, mengamati simetri leher, pulsasi pembuluh darah, dan tanda radang, kemudian meminta pasien menelan sambil mengamati gerakan di bawah kartilago krikoid.",
              "feedback": "Tepat. Tiga instruksi item 8 disampaikan, dan keempat aspek inspeksi item 9 (gerakan saat menelan, simetri, pulsasi, tanda inflamasi) dinilai dari depan.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2,
                "teknik": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung berpindah ke belakang pasien untuk palpasi karena tiroid normal biasanya tidak tampak.",
              "feedback": "Kurang tepat. Inspeksi tetap wajib walaupun tiroid normal sering tidak tampak; simetri, pulsasi, tanda radang, dan gerakan saat menelan harus dinilai lebih dulu.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Mengamati leher dari depan dengan kepala pasien menunduk tanpa memintanya menelan.",
              "feedback": "Kurang tepat. Kepala yang menunduk menutupi landmark, dan tanpa menelan gerakan tiroid tidak bisa dinilai. Instruksi item 8 juga tidak disampaikan.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Palpasi dari belakang",
          "narration": "Inspeksi: leher simetris, tidak tampak benjolan maupun tanda radang, tidak tampak pulsasi abnormal; saat menelan hanya laring yang tampak naik-turun.",
          "patient": "“Sekarang diraba ya, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menghangatkan tangan, berdiri di belakang pasien, meminta kepala sedikit menunduk dan rileks, meletakkan jari telunjuk tepat di bawah kartilago krikoid dan meraba ismus saat pasien menelan, lalu menggeser trakea untuk meraba lobus kanan dan kiri bergantian sambil pasien menelan dan menanyakan nyeri.",
              "feedback": "Tepat. Ini teknik palpasi dari belakang sesuai item 10: jari di bawah krikoid, dinilai saat istirahat dan menelan, kedua lobus dibandingkan, dan nyeri ditanyakan.",
              "scores": {
                "teknik": 2,
                "urutan": 2,
                "komunikasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Meraba dari depan dengan ibu jari menekan kuat di atas kartilago tiroid.",
              "feedback": "Kurang tepat. Checklist menilai palpasi dari belakang, letak jari seharusnya di bawah kartilago krikoid, dan tekanan kuat membuat pasien tidak nyaman.",
              "scores": {
                "teknik": 0,
                "urutan": 1,
                "komunikasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Meraba dari belakang di bawah kartilago krikoid saat pasien diam saja, tanpa memintanya menelan.",
              "feedback": "Kurang lengkap. Posisi sudah benar, tetapi gerakan tiroid saat menelan membantu mengenali kelenjar dan merupakan bagian dari item 10.",
              "scores": {
                "teknik": 1,
                "urutan": 2,
                "komunikasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Menjawab perintah penguji",
          "narration": "Palpasi: ismus teraba tipis, kenyal, rata, bergerak naik saat menelan; lobus tidak teraba membesar, tidak ada nodul, tidak nyeri.",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan kepada penguji apakah terdapat pembesaran. Penguji menjawab tidak ada, sehingga pengukuran dan auskultasi tidak dilanjutkan.",
              "feedback": "Tepat. Item 11 meminta mahasiswa menjawab perintah penguji; pengukuran dengan pita ukur dan auskultasi bruit dilakukan bila ada pembesaran.",
              "scores": {
                "urutan": 2,
                "interpretasi": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "Tidak bertanya kepada penguji dan langsung menyampaikan hasil kepada pasien.",
              "feedback": "Kurang tepat. Walaupun palpasi terasa normal, tanyakan kepada penguji; bagian ini adalah item 11 checklist.",
              "scores": {
                "urutan": 0,
                "interpretasi": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "Mengukur leher dengan pita ukur dan mengauskultasi satu lobus tanpa bertanya kepada penguji.",
              "feedback": "Kurang tepat. Pengukuran dan auskultasi dilakukan bila penguji menyatakan ada pembesaran, dan bila dilakukan, kedua lobus harus didengarkan.",
              "scores": {
                "urutan": 1,
                "interpretasi": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Pemeriksaan fisik selesai.",
          "patient": "“Jadi bagaimana, Dok? Saya ada gondok atau tidak?”",
          "choices": [
            {
              "id": "a",
              "text": "Mencuci tangan, lalu menjelaskan: “Leher Ibu tampak simetris, tidak ada benjolan atau tanda radang, dan kelenjar gondok tidak membesar maupun nyeri. Jadi dari pemeriksaan ini kelenjar gondok Ibu normal.” Lalu memberi edukasi CERDIK, memakai garam beryodium secukupnya, dan kembali bila muncul benjolan, sulit menelan, atau suara serak.",
              "feedback": "Tepat. Cuci tangan setelah pemeriksaan (item 7), hasil dan kesimpulan disampaikan dengan bahasa awam (item 12), dan edukasi sederhana diberikan (item 13).",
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
              "text": "Mengatakan “Tiroid tidak teraba, ismus normal, tidak ada nodul” lalu mempersilakan pasien pulang.",
              "feedback": "Kurang tepat. Istilah medis sulit dipahami pasien, tidak ada kesimpulan yang jelas, dan edukasi tidak diberikan.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 1,
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "Mengatakan hasilnya normal, tetapi menyarankan pasien makan garam sebanyak-banyaknya agar tidak tertular gondok dari ibunya.",
              "feedback": "Kurang tepat. Gondok tidak menular, dan asupan garam beryodium dianjurkan secukupnya, tidak berlebihan.",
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
      "id": "tiroid-nodul",
      "title": "Benjolan tunggal di leher kanan depan",
      "intro": "Seorang laki-laki 41 tahun mengeluh benjolan di leher kanan depan sejak sekitar 3 bulan, tidak nyeri. Penguji meminta Anda melakukan pemeriksaan kelenjar tiroid sesuai checklist, menyampaikan temuan kepada pasien, dan memberi edukasi. Fokus Anda: menggambarkan karakteristik temuan dan menyarankan evaluasi lanjutan, bukan menentukan diagnosis penyakit tiroid tertentu.",
      "start": "s1",
      "steps": [
        {
          "id": "s1",
          "title": "Pembukaan dan anamnesis",
          "narration": "Anda sudah memberi salam, memperkenalkan diri, dan mengonfirmasi identitas pasien.",
          "patient": "“Dok, ada benjolan di leher kanan saya. Tidak sakit, tapi saya khawatir.”",
          "choices": [
            {
              "id": "a",
              "text": "Menanyakan sejak kapan benjolan disadari, apakah membesar, letak dan jumlahnya, nyeri atau tidak, gejala penyerta (sulit menelan, suara serak, sesak, demam, berdebar, berat badan turun, mudah lelah), pengobatan yang sudah dicoba, hal yang memperberat atau memperingan, lalu pola makan dan garam beryodium, keluhan serupa di keluarga, dan gaya hidup.",
              "feedback": "Tepat. Karakteristik benjolan, gejala penyerta, riwayat pengobatan, dan faktor memperberat/memperingan (item 2) serta faktor risiko dan gaya hidup (item 3) digali secara sistematis.",
              "scores": {
                "komunikasi": 2,
                "urutan": 2
              },
              "next": "s2",
              "best": true
            },
            {
              "id": "b",
              "text": "Langsung mengatakan benjolan tidak nyeri biasanya bukan masalah, lalu memulai pemeriksaan.",
              "feedback": "Kurang tepat. Kesimpulan terlalu dini dan anamnesis terlewat; sifat benjolan dan gejala penyerta harus digali lebih dulu.",
              "scores": {
                "komunikasi": 0,
                "urutan": 0
              },
              "next": "s2"
            },
            {
              "id": "c",
              "text": "Hanya menanyakan ukuran benjolan dan sejak kapan muncul.",
              "feedback": "Kurang lengkap. Gejala penyerta, pengobatan, faktor memperberat/memperingan, riwayat keluarga, dan gaya hidup juga dinilai.",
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
          "title": "Resume, persetujuan, dan persiapan",
          "narration": "Benjolan perlahan membesar, tidak nyeri. Tidak ada sulit menelan, sesak, suara serak, demam, berdebar, atau penurunan berat badan. Tidak ada keluhan serupa di keluarga.",
          "patient": "“Benjolannya mau diperiksa sekarang, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Merangkum anamnesis dan menanyakan tambahan, menjelaskan bahwa leher akan diamati, diraba dari belakang, dan bila perlu diukur dan didengarkan dengan stetoskop, meminta izin, meminta pasien duduk di bed dengan leher, supraklavikula, dan belakang telinga terbuka, lalu mencuci tangan dengan alcuta.",
              "feedback": "Tepat. Resume (item 4), tujuan, cara, dan persetujuan (item 5), posisi dan paparan (item 6), serta cuci tangan (item 7) dilakukan berurutan.",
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
              "text": "Meminta izin lalu langsung meraba benjolan dari depan saat pasien masih memakai kemeja berkerah tertutup.",
              "feedback": "Kurang tepat. Resume dan cuci tangan terlewat, leher tidak dibebaskan, dan inspeksi dilompati.",
              "scores": {
                "komunikasi": 1,
                "urutan": 0,
                "teknik": 0
              },
              "next": "s3"
            },
            {
              "id": "c",
              "text": "Merangkum anamnesis dan mencuci tangan, lalu memeriksa tanpa menjelaskan apa yang akan dilakukan.",
              "feedback": "Kurang lengkap. Tujuan dan cara pemeriksaan harus dijelaskan dan persetujuan lisan diminta sebelum menyentuh pasien.",
              "scores": {
                "komunikasi": 0,
                "urutan": 1,
                "teknik": 1
              },
              "next": "s3"
            }
          ]
        },
        {
          "id": "s3",
          "title": "Instruksi dan inspeksi",
          "narration": "Anda sudah menyampaikan instruksi menelan, menyebutkan nyeri, dan menengadah. Pasien menengadah sedikit. Tampak tonjolan di sebelah kanan garis tengah, di bawah kartilago krikoid. Kulit di atasnya tidak merah dan tidak ada luka. Saat pasien menelan, tonjolan itu ikut naik lalu turun kembali.",
          "patient": "“Kelihatan ya, Dok, benjolannya?”",
          "choices": [
            {
              "id": "a",
              "text": "Mencatat: leher tidak simetris karena tonjolan di sisi kanan bawah krikoid, ikut bergerak naik saat menelan, tidak ada tanda radang, dan tidak tampak pulsasi abnormal; lalu menjawab pasien dengan tenang bahwa benjolan akan diraba untuk dinilai lebih jelas.",
              "feedback": "Tepat. Keempat aspek inspeksi item 9 dinilai. Benjolan di leher depan yang ikut naik saat menelan mengarah ke jaringan tiroid.",
              "scores": {
                "teknik": 2,
                "interpretasi": 2,
                "komunikasi": 2
              },
              "next": "s4",
              "best": true
            },
            {
              "id": "b",
              "text": "Menyimpulkan bahwa benjolan adalah kelenjar getah bening yang membesar karena letaknya di samping.",
              "feedback": "Kurang tepat. Benjolan yang ikut bergerak saat menelan dan letaknya di bawah krikoid di samping garis tengah lebih mengarah ke tiroid. Jangan menyimpulkan sebelum palpasi.",
              "scores": {
                "teknik": 1,
                "interpretasi": 0,
                "komunikasi": 1
              },
              "next": "s4"
            },
            {
              "id": "c",
              "text": "Hanya mencatat ada benjolan di kanan tanpa menilai gerakan saat menelan, pulsasi, dan tanda radang.",
              "feedback": "Kurang lengkap. Gerakan saat menelan, pulsasi pembuluh darah, dan tanda inflamasi adalah bagian inspeksi yang dinilai checklist.",
              "scores": {
                "teknik": 1,
                "interpretasi": 1,
                "komunikasi": 1
              },
              "next": "s4"
            }
          ]
        },
        {
          "id": "s4",
          "title": "Palpasi dari belakang",
          "narration": "Anda berdiri di belakang pasien dengan tangan yang sudah dihangatkan. Pasien sudah diminta merilekskan leher.",
          "patient": "“Pelan-pelan ya, Dok.”",
          "choices": [
            {
              "id": "a",
              "text": "Meletakkan jari telunjuk di bawah kartilago krikoid dan meraba ismus saat pasien menelan, menggeser trakea ke kiri dan meraba lobus kiri, lalu menggeser trakea ke kanan dan meraba lobus kanan, masing-masing sambil pasien menelan; menanyakan nyeri dan menilai ukuran, bentuk, konsistensi, permukaan, batas, nyeri, dan mobilitas benjolan.",
              "feedback": "Tepat. Kedua lobus diperiksa dengan teknik dari belakang, sisi yang dikeluhkan juga dibandingkan dengan sisi lain, dan semua karakteristik item 10 dinilai.",
              "scores": {
                "teknik": 2,
                "urutan": 2,
                "komunikasi": 2
              },
              "next": "s5",
              "best": true
            },
            {
              "id": "b",
              "text": "Hanya meraba benjolan di sisi kanan dengan menekan kuat, tanpa meraba ismus dan lobus kiri.",
              "feedback": "Kurang tepat. Seluruh kelenjar (ismus dan kedua lobus) harus diraba dan dibandingkan, dengan tekanan lembut.",
              "scores": {
                "teknik": 0,
                "urutan": 1,
                "komunikasi": 0
              },
              "next": "s5"
            },
            {
              "id": "c",
              "text": "Meraba kedua lobus dari belakang tetapi tidak meminta pasien menelan dan tidak menanyakan nyeri.",
              "feedback": "Kurang lengkap. Mobilitas saat menelan dan nyeri tekan adalah karakteristik yang harus dinilai.",
              "scores": {
                "teknik": 1,
                "urutan": 2,
                "komunikasi": 1
              },
              "next": "s5"
            }
          ]
        },
        {
          "id": "s5",
          "title": "Penguji: ada pembesaran",
          "narration": "Teraba satu benjolan di lobus kanan, kenyal padat, permukaan rata, batas tegas, tidak nyeri tekan, ikut bergerak naik saat menelan, dan tidak melekat pada kulit. Lobus kiri dan ismus tidak teraba membesar. Anda bertanya kepada penguji; penguji menyatakan terdapat pembesaran.",
          "patient": "“Masih ada yang diperiksa lagi, Dok?”",
          "choices": [
            {
              "id": "a",
              "text": "Menjelaskan kepada pasien bahwa benjolan akan diukur dan didengarkan; mengukur benjolan dengan pita ukur (sekitar 2 × 2 cm), menghangatkan stetoskop, lalu dengan sisi bell mendengarkan lobus kanan dan lobus kiri bergantian sambil pasien menahan napas sebentar. Tidak terdengar bruit.",
              "feedback": "Tepat. Sesuai item 11: bila ada pembesaran, ukur dengan pita ukur dan auskultasi kedua lobus untuk mencari bruit.",
              "scores": {
                "teknik": 2,
                "urutan": 2,
                "komunikasi": 2
              },
              "next": "s6",
              "best": true
            },
            {
              "id": "b",
              "text": "Mendengarkan lobus kanan saja dengan stetoskop dingin, tanpa mengukur benjolan.",
              "feedback": "Kurang tepat. Pengukuran dengan pita ukur terlewat, auskultasi harus pada kedua lobus, dan stetoskop dihangatkan dulu.",
              "scores": {
                "teknik": 0,
                "urutan": 1,
                "komunikasi": 0
              },
              "next": "s6"
            },
            {
              "id": "c",
              "text": "Mengukur benjolan dengan pita ukur lalu langsung menyampaikan hasil tanpa auskultasi.",
              "feedback": "Kurang lengkap. Item 11 meminta auskultasi kedua lobus untuk mencari bruit bila ada pembesaran.",
              "scores": {
                "teknik": 1,
                "urutan": 1,
                "komunikasi": 1
              },
              "next": "s6"
            }
          ]
        },
        {
          "id": "s6",
          "title": "Merangkum temuan",
          "narration": "Penguji meminta Anda menyebutkan temuan pemeriksaan sebelum menjelaskannya kepada pasien.",
          "choices": [
            {
              "id": "a",
              "text": "“Inspeksi: tonjolan di kanan bawah kartilago krikoid, ikut bergerak saat menelan, tanpa tanda radang. Palpasi: nodul tunggal di lobus kanan sekitar 2 × 2 cm, kenyal padat, permukaan rata, batas tegas, tidak nyeri, mobil saat menelan. Auskultasi: tidak ada bruit. Kesimpulan: sesuai dengan nodul tunggal tiroid lobus kanan; perlu pemeriksaan lanjutan untuk mencari penyebabnya.”",
              "feedback": "Tepat. Temuan dilaporkan berurutan dengan karakteristik lengkap, dan kesimpulan berupa pola temuan disertai saran pemeriksaan lanjutan, bukan diagnosis penyakit tertentu.",
              "scores": {
                "interpretasi": 2,
                "urutan": 2
              },
              "next": "s7",
              "best": true
            },
            {
              "id": "b",
              "text": "“Ini kanker tiroid karena benjolannya tunggal dan padat.”",
              "feedback": "Kurang tepat. Pemeriksaan fisik tidak bisa memastikan jenis atau sifat benjolan; laporkan karakteristiknya dan sarankan pemeriksaan lanjutan.",
              "scores": {
                "interpretasi": 0,
                "urutan": 1
              },
              "next": "s7"
            },
            {
              "id": "c",
              "text": "“Ini gondok karena kurang yodium.”",
              "feedback": "Kurang tepat. Penyebab tidak bisa dipastikan dari pemeriksaan fisik, dan karakteristik temuan (ukuran, konsistensi, nyeri, mobilitas, bruit) tidak disebutkan.",
              "scores": {
                "interpretasi": 0,
                "urutan": 0
              },
              "next": "s7"
            }
          ]
        },
        {
          "id": "s7",
          "title": "Menyampaikan hasil dan edukasi",
          "narration": "Anda sudah mencuci tangan setelah pemeriksaan. Pasien tampak cemas.",
          "patient": "“Dok, benjolan saya ini bahaya atau tidak?”",
          "choices": [
            {
              "id": "a",
              "text": "“Bapak, ada satu benjolan kira-kira 2 cm di kelenjar gondok sebelah kanan. Benjolannya tidak nyeri, ikut bergerak saat menelan, dan tidak ada tanda radang. Dari pemeriksaan ini saja belum bisa dipastikan penyebabnya, jadi Bapak perlu pemeriksaan lanjutan dan konsultasi ke dokter spesialis.” Lalu memberi edukasi CERDIK, garam beryodium secukupnya, dan meminta pasien segera kembali bila benjolan cepat membesar, sulit menelan, sesak, atau suara serak.",
              "feedback": "Tepat. Hasil disampaikan dengan bahasa awam (item 12), tidak menakut-nakuti atau meremehkan, disertai edukasi (item 13) dan saran rujukan/konsultasi sebagai bentuk mengetahui keterbatasan (item 14).",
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
              "text": "“Tenang saja, Pak, benjolan yang tidak sakit pasti jinak. Tidak perlu diperiksa lagi.”",
              "feedback": "Kurang tepat. Tidak nyeri tidak berarti pasti jinak; meremehkan temuan bisa menunda evaluasi yang diperlukan.",
              "scores": {
                "komunikasi": 1,
                "interpretasi": 0,
                "urutan": 1
              },
              "next": null
            },
            {
              "id": "c",
              "text": "“Kemungkinan besar ini tumor ganas, Pak, jadi Bapak harus segera dioperasi.”",
              "feedback": "Kurang tepat. Diagnosis dan keputusan terapi tidak bisa diambil dari pemeriksaan fisik saja, dan penyampaian seperti ini membuat pasien takut tanpa dasar.",
              "scores": {
                "komunikasi": 0,
                "interpretasi": 0,
                "urutan": 1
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
      "id": "osce-fase-1-tiroid",
      "title": "OSCE Fase 1 IPM Pemeriksaan Kelenjar Tiroid",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, mengenalkan diri, menanyakan identitas",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan keluhan utama dan riwayat penyakit sekarang (onset penyakit, karakteristik keluhan utama, gejala penyerta, riwayat pengobatan) dan faktor yang memperberat dan memperingan",
          "competency": "MENGUMPULKAN INFORMASI DAN RESUME"
        },
        {
          "id": "i3",
          "name": "Menanyakan faktor risiko (riwayat diet/gaya hidup, riwayat penyakit serupa pada keluarga/ lingkungan) dan riwayat pribadi (life style)",
          "competency": "MENGUMPULKAN INFORMASI DAN RESUME"
        },
        {
          "id": "i4",
          "name": "Melakukan resume masalah ((Keluhan utama, riwayat penyakit sekarang, dahulu, keluarga dan sosial dan pribadi (lifestyle))",
          "competency": "MENGUMPULKAN INFORMASI DAN RESUME"
        },
        {
          "id": "i5",
          "name": "Menyampaikan tujuan dan cara pemeriksaan serta meminta persetujuan pasien secara lisan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Meminta pasien untuk duduk di bed pemeriksaan dan membebaskan bagian leher dan supraclavicula dan retroauricular dari pakaian.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan dengan alcuta metode WHO",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Meminta pasien mengikuti instruksi pemeriksaan fisik (meminta pasien menelan ludah, menyebutkan bila terasa nyeri, meminta pasien menengadahkan kepala)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Melakukan inspeksi kelenjar tiroid dengan tepat dari depan (gerakan tiroid saat menelan, menilai simetrisitas struktur kanan kiri leher, mengamati adanya pulsasi vasa leher, dan tanda inflamasi)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Melakukan palpasi tiroid dengan tepat dari belakang pasien yaitu tangan pemeriksa meraba di bawah kartilago cricoid saat istirahat atau menelan (menilai ukuran, bentuk, konsistensi, adanya nodul atau nyeri)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Mahasiswa menjawab perintah penguji. Bila ada pembesaran,yaitu mengukur nodul pada tiroid dengan pita ukur dan auskultasi dengan stetoskop untuk mendengarkan bruit pada kedua lobus.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Menyampaikan kepada pasien hasil inspeksi, palpasi dan auskultasi, dan menyimpulkan hasil.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i14",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 1 (Endokrin) untuk peserta.pdf",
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
      "title": "Checklist OSCE Fase I – OSCE Fase 1 IPM Pemeriksaan Kelenjar Tiroid (2024)",
      "url": "https://drive.google.com/file/d/1L1lonw4u1TW3mcc84nP7tmilu8sKFrB6/view"
    },
    {
      "title": "Tentir OSCE 1 Stase 1 – Kelenjar Tiroid (slide asisten, Station 1C IPM 1 2021)",
      "url": "https://drive.google.com/file/d/1BQK4fTQkwNHmsOVRmcKffDFRAckShJXk/view"
    },
    {
      "title": "Notulensi Thyroid Examination (pembahasan checklist 2024 oleh asisten)",
      "url": "https://docs.google.com/document/d/142KhES9jEmMe-klosLGAEMnnjeLfg5bx7y6IxY9D_sY/edit"
    }
  ]
};

export default content;

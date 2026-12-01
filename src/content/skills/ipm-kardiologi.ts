// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "cardio",
      "title": "Cardiology Examination",
      "scenario": "Anda adalah seorang dokter jaga di klinik. Seorang pasien datang dengan keluhan nyeri dada.",
      "tasks": [
        "Lakukan anamnesis untuk kasus ini!",
        "Lakukan pemeriksaan fisik kardiovaskular yang relevan!",
        "Usulkan pemeriksaan penunjang dan interpretasikan hasilnya!",
        "Tentukan diagnosis dan diagnosis banding!",
        "Tentukan tatalaksana farmakoterapi!",
        "Sampaikan edukasi kepada pasien!"
      ],
      "items": [
        {
          "id": "i1",
          "name": "Anamnesis",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak memfasilitasi pasien untuk menceritakn kesakitannya.",
            "1": "Peserta ujian:\nMemfasilitasi pasien untuk menceritakan kesakitannya namun sebagian besar pertanyaan tidak mengarah pada informasi yang relevan, akurat dan adekuat, hanya 3-4 hal berikut yang relevan:\n• keluhan utama\n• onset, durasi, frekuensi\n• lokasi\n• karakteristik nyeri dan skala nyeri,\n• keluhan\n• hal yang memperberat keluhan\n• hal yang memperingan keluhan\n• faktor risiko seperti hipertensi, dislipidemia, diabetes, merokok, riwayat keluarga.\n• riwayat pengobatan\n• riwayat pribadi seperti pekerjaan , hobi olahraga, makanan kesukaan",
            "2": "Peserta ujian:\nMemfasilitasi pasien untuk menceritakan kesakitannya, namun sebagian kecil pertanyaan tidak mengarah pada informasi yang relevan, akurat dan adekuat, setidaknya 5-6 hal berikut yang relevan:\n• keluhan utama\n• onset, durasi, frekuensi\n• lokasi\n• karakteristik nyeri dan skala nyeri,\n• keluhan\n• hal yang memperberat keluhan\n• hal yang memperingan keluhan\n• faktor risiko seperti hipertensi, dislipidemia, diabetes, merokok, riwayat keluarga.\n• riwayat pengobatan\n• riwayat pribadi seperti pekerjaan , hobi olahraga, makanan kesukaan",
            "3": "Peserta ujian:\nMemfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang sesuai untuk mendapatkan informasi yang relevan, akurat dan adekuat, minimal 7 hal berikut yang relevan:\n• keluhan utama\n• onset, durasi, frekuensi\n• lokasi\n• karakteristik nyeri dan skala nyeri,\n• keluhan\n• hal yang memperberat keluhan\n• hal yang memperingan keluhan\n• faktor risiko seperti hipertensi, dislipidemia, diabetes, merokok, riwayat keluarga.\n• riwayat pengobatan\n• riwayat pribadi seperti pekerjaan , hobi olahraga, makanan kesukaan"
          }
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Fisik",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan pemeriksaan fisik yang sesuai dengan masalah klinik pasien",
            "1": "Peserta tidak melakukan cuci tangan sebelum dan setelah pemeriksaan\nATAU\nPeserta ujian hanya melakukan salah satu hal berikut:\n• Pengukuran tanda vital\n• Pemeriksaan jantung\n• Pemeriksaan paru-paru",
            "2": "Peserta ujian melakukan cuci tangan sebelum dan setelah pemeriksaan, DAN\nPeserta melakukan pemeriksaan fisik sesuai masalah klinik pasien yaitu:\n• Pengukuran tanda vital\n• Pemeriksaan thorax: jantung dan paru-paru, dengan menerapkan prinsip menggunakan teknik pemeriksaan yang benar namun tidak sistematik/runut, atau tidak lengkap.",
            "3": "Peserta ujian melakukan cuci tangan sebelum dan setelah pemeriksaan\nPeserta melakukan pemeriksaan fisik sesuai masalah klinik pasien yaitu:\n• Pengukuran tanda vital\n• Pemeriksaan thorax: jantung dan paru-paru, dengan menerapkan prinsip menggunakan teknik pemeriksaan yang benar dan sistematik/runut: Inspeksi, Palpasi, Pekusi, Auskultasi"
          }
        },
        {
          "id": "i3",
          "name": "Melakukan tes/prosedur klinik atau interpretasi data untuk menunjang diagnosis banding/diagnosis",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak mengusulkan atau melakukan tes/prosedur yang tidak sesuai masalah klinik pasien",
            "1": "Peserta ujian hanya melakukan salah satu tes/prosedur yaitu EKG atau rontgen thorax, dan tidak menginterpretasi hasil pemeriksaan penunjang dengan lengkap atau salah menginterpretasi atau tidak menjelaskan kepada pasien dengan tepat",
            "2": "Peserta ujian melakukan salah satu tes/prosedur yaitu EKG atau rontgen thorax, NAMUN menginterpretasi hasil pemeriksaan penunjang dengan lengkap dan menjelaskan kepada pasien dengan tepat, atau\nPeserta ujian melakukan tes/prosedur EKG dan rontgen thorax sesuai masalah klinik pasien secara lengkap, NAMUN tanpa menyampaikan prosedur atau hasilnya\nAtau\nmenginterpretasi data hasil pemeriksaan penunjang secara lengkap NAMUN tidak menjelaskan kepada pasien atau menjelaskan dengan tidak tepat",
            "3": "Peserta ujian melakukan tes/prosedur yaitu EKG dan rontgen thorax, dan Lab darah serta menginterpretasi hasil pemeriksaan penunjang dengan lengkap dan menjelaskan kepada pasien dengan tepat"
          }
        },
        {
          "id": "i4",
          "name": "Menentukan diagnosis dan diagnosis banding",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak dapat menentukan diagnosis dengan tepat.",
            "1": "Peserta ujian dapat menetapkan diagnosis dan satu diagnosis banding\nAtau\nTidak menyebutkan diagnosis banding.",
            "2": "Peserta ujian dapat menetapkan diagnosis dan hanya 2 diagnosis banding",
            "3": "Peserta ujian dapat menetapkan diagnosis dan minimal 3 diagnosis"
          }
        },
        {
          "id": "i5",
          "name": "Tatalaksana farmakoterapi",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian memilih obat yang tidak tepat",
            "1": "Peserta ujian memberikan salah satu terapi farmakologis, namun belum menerapkan beberapa prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian",
            "2": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga\nTETAPI tidak menuliskan resep dengan lengkap\nAtau hanya memberikan salah satu obat",
            "3": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga\nDAN\nmenuliskan resep dengan lengkap dan benar.\nTerapi farmakologis"
          }
        },
        {
          "id": "i6",
          "name": "Komunikasi dan atau edukasi pasien",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian sama sekali tidak melakukan 4 prinsip komunikasi",
            "1": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan salah satu prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien",
            "2": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan 2-3 dari 4 prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien",
            "3": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan seluruh prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien"
          }
        },
        {
          "id": "i7",
          "name": "Perilaku profesional",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak meminta izin secara lisan dan sama sekali tidak melakukan poin berikut:\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "1": "Meminta izin secara lisan dan 1-2 poin berikut :\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "2": "Meminta izin secara lisan dan 3-4 poin berikut:\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "3": "Meminta izin secara lisan dan melakukan di bawah ini secara lengkap:\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          }
        }
      ],
      "cases": [
        {
          "id": "heart-failure",
          "title": "Sesak, orthopnea, dan edema tungkai",
          "prompt": "Pasien 58 tahun mengalami sesak progresif, sulit tidur telentang, dan kedua tungkai bengkak.",
          "diagnosis": "Gagal jantung kongestif",
          "patient": {
            "Identitas dan pembuka": "Tn. Surya, 58 tahun. \"Saya harus tidur pakai tiga bantal karena sesak.\"",
            "Riwayat penyakit sekarang": [
              "Sesak aktivitas, orthopnea, PND, batuk malam.",
              "Cepat lelah dan edema kedua tungkai.",
              "Tidak ada demam atau nyeri pleuritik."
            ],
            "Faktor risiko": [
              "Hipertensi, diabetes, merokok, riwayat infark.",
              "Obat tidak diminum teratur."
            ],
            "Sikap aktor": "Tampak sesak ringan."
          },
          "itemNotes": {
            "i1": "Keluhan Khas = sesak napas\n-  Sesak pada saat beraktifitas (dyspnea d'effort)\n-  Gangguan napas pada perubahan posisi (orthopnea)\n-  Sesak napas malam hari (paroxysmal nocturnal dyspnea) Keluhan lain : lemas, mual, muntah dan gangguan mental pada orangtua\nDiagnosis Klinis Diagnosis ditegakkan berdasarkan kriteria Framingham yaitu minimal 1 kriteria mayor dan 2 kriteria minor. Kriteria Mayor:\n1. Sesak napas tiba-tiba pada malam hari (paroxysmal nocturnal dyspneu)\n2. Distensi vena-vena leher\n3. Peningkatan tekanan vena jugularis\n4. Ronki basah basal\n5. Kardiomegali\n6. Edema paru akut\n7. Gallop (S3)\n8. Refluks hepatojugular positif Kriteria Minor:\n1. Edema ekstremitas\n2. Batuk malam\n3. Depatemegator (sesak ketika beraktifitas Hepatomegali\n4. Efusi pleura\n5. Penurunan kapasitas vital paru sepertiga dari normal\n6. Takikardi >120 kali per menit\nFaktor Resiko\n-  Hipertensi\n-  Dislipidemia\n-  Obesitas\n-  Merokok\n-  Diabetes melitus\n-  Riwayat gangguan jantung sebelumnya\n-  Riwayat infark miokard",
            "i2": "TTV\n-  Takipnea\n-  Tachycardia\n-  Hipertensi\nKondisi Umum & GCS\n-  Tampak sesak\n-  Compos mentis\nP. Thorax Jantung - Paru Inspeksi\n-  Peningkatan tekanan vena jugular\n-  Frekuensi pernapasan meningkat Perkusi\n-  Kardiomegali Auskultasi\n-  Gangguan bunyi jantung (gallop)\n-  Ronki pada pemeriksaan paru\nP. Abdomen Inspeksi\n-  Asites Perkusi & Palpasi\n-  Hepatomegali\nP. Ekstremitas Look\n-  Edema perifer",
            "i3": "CXR Kardiomegali :\n-  Pembesaran jantung  ->  adanya hipertrofi ventrikel / dilatasi akibat gagal jantung.\n-  Rasio kardiotoraks (CTR) >50% pada PA view. Cairan di Paru-paru  ->  edema paru\n-  Peningkatan marking vaskular paru, batwing pattern, atau kerudung alveolar.\n-  Edema Interstitial: Garis Kerley B\n-  Edema Alveolar: Infiltrat perihiler yang sering terlihat sebagai \"batwing\" atau pola kupu-kupu.\nEKG\n-  FEV1/FVC < 70%\n-  FVC <80%\n-  Perbaikan post bronkodilator tidak ada / minim\nAnalisis Gas Darah (AGD)\n-  PaO2 rendah (<75 mmHg): Hipoksemia, ventilasi / perfusi paru yang buruk.\n-  PaCO2 tinggi (>45 mmHg): Hiperkapnia, retensi CO2 yang bisa terjadi pada PPOK berat.\n-  pH darah rendah (<7,35): Asidosis respiratorik, sering terjadi pada hiperkapnia kronis.\n-  HCO3- tinggi (>26 mEq/L): kompensasi metabolik terhadap asidosis respiratorik kronis.",
            "i4": "KARDIOVASKULAR Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nGagal Jantung Akut (3B) & Kronik (3A)\n-  Gagal jantung adalah kondisi kronis di mana jantung tidak dapat memompa darah secara efektif untuk memenuhi kebutuhan tubuh.\n-  Akibat kelemahan otot jantung atau kekakuan dinding jantung. Diagnosis Banding\n-  Penyakit paru: obstruktif kronik (PPOK), asma, pneumonia, infeksi paru berat (ARDS), emboli paru\n-  Penyakit ginjal : gagal ginjal kronis, sindrom nefrotik\n-  Sirosis hepatis\n-  Diabetes ketoasidosis Komplikasi\n-  Syok Kardiogenik\n-  Gangguan Keseimbangan elektrolit",
            "i5": "Non Emergency ACE - I\n-  Captopril 12,5 mg 2 tablet x 2/ hari\n-  Mekanisme : menghambat pembentukan angiotensin II R/ tab Captopril 12,5 mg No XLII S 2.d.d. Tab II a.c. Beta-1-Selective\n-  Bisoprolol 5 mg, 1 tablet per hari\n-  Mekanisme : memblokir reseptor beta blocker R/ tab Bisoprolol 5 mg No XIV S.1.d.d. Tab I Diuretik\n-  Spironolactone 25 mg, 1 tablet per hari di pagi hari R/ tab Spironolactone 25 mg No. XIV S.1.d.d. tab.I. o.m. *om = on morning = diminum di pagi hari Tambahan Oksigenasi\n-  Jika pasien sesak napas\n-  Terapi oksigen 22-4 L/menit\nDiuretik\n-  Jika pasien ada edema\n-  Furosemid tablet 40 mg, 1 tablet per hari diminum di pagi hari R/ Tab Furosemide 40 mg No. XIV S.1.d.d.tab.I.o.m.\n-  Dengan Iv line sebagai acces, furosemid injeksi 20 - 40 mg bolus, diulang tiap jam sampai, dosis maksimal 600 mg/hari.\nDigoksin\n-  Indikasi : jika takikardi utk jaga denyut jantung\n-  Digoksin berfungsi meningkatkan kekuatan kontraksi jantung dan mengatur ritme jantung\nNon Farmakologi Modifikasi gaya hidup\n-  Batasi asupan cairan max 1,5 liter (ringan), max 1 liter (berat)\n-  Berhenti merokok & konsumsi alkohol Aktivitas fisik\n-  Akut berat: tirah baring\n-  Sedang - ringan : batasi beban sampai 60% - 80% dari denyut nadi maksimal (220-umur)",
            "i6": "Edukasi\n-  Edukasi penyebab dan faktor risiko penyakit gagal jantung kronik : tidak terkontrolnya tekanan darah, kadar lemak atau kadar gula darah.\n-  Tanda-tanda kegawatan kardiovaskular\n-  Harus kontrol kembali setelah pengobatan di rumah sakit.\n-  Patuh dalam pengobatan\n-  Menjaga lingkungan sekitar kondusif untuk pasien beraktivitas & berinteraksi.\nKriteria Rujuk\n-  Pasien dengan gagal jantung harus dirujuk ke Sp. JP utk ekokardiografi.\nPrognosis Tergantung dari berat ringannya penyakit, komorbid dan respon pengobatan",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik Cardio FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;

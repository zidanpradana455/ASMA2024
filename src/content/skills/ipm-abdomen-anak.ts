// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "abdomen-anak",
      "title": "Abdomen Anak",
      "scenario": "Anda adalah seorang dokter jaga di klinik dokter keluarga. Seorang anak datang ke klinik Anda dengan keluhan nyeri perut.",
      "tasks": [
        "Lakukan anamnesis untuk kasus ini!",
        "Lakukan pemeriksaan tanda vital dan pemeriksaan fisik yang relevan untuk kasus ini pada manikin!",
        "Usulkan pemeriksaan penunjang yang relevan, sampaikan kepada penguji, dan interpretasikan hasilnya!",
        "Tentukan diagnosis dan dua diagnosis banding untuk kasus ini, sampaikan kepada penguji!",
        "Tentukan tatalaksana farmakoterapi dalam bentuk resep, dan sampaikan kepada penguji!",
        "Sampaikan edukasi kepada pasien!"
      ],
      "items": [
        {
          "id": "i1",
          "name": "Anamnesis",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan anamnesis.",
            "1": "Peserta ujian bisa menanyakan 2-4 poin di bawah ini:\n1. Onset gejala\n2. Karakteristik\n3. Durasi dan intensitas\n4. Gejala lain\n5. Faktor yang memperberat/ meringankan\n6. Faktor risiko\n7. Terapi yang sudah diberikan sebelumnya\n8. Riwayat penyakit keluarga dan lingkungan\n9. Riwayat imunisasi\n10. Riwayat tumbuh kembang anak",
            "2": "Peserta ujian bisa menanyakan 5-7 poin di bawah ini:\n1. Onset gejala\n2. Karakteristik\n3. Durasi dan intensitas\n4. Gejala lain\n5. Faktor yang memperberat/ meringankan\n6. Faktor risiko\n7. Terapi yang sudah diberikan sebelumnya\n8. Riwayat penyakit keluarga dan lingkungan\n9. Riwayat imunisasi\n10. Riwayat tumbuh kembang anak",
            "3": "Peserta ujian bisa menanyakan 8-10 poin di bawah ini:\n1. Onset gejala\n2. Karakteristik\n3. Durasi dan intensitas\n4. Gejala lain\n5. Faktor yang memperberat/ meringankan\n6. Faktor risiko\n7. Terapi yang sudah diberikan sebelumnya\n8. Riwayat penyakit keluarga dan lingkungan\n9. Riwayat imunisasi\n10. Riwayat tumbuh kembang anak"
          }
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Fisik",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan pemeriksaan fisik.",
            "1": "Peserta ujian hanya melakukan 1 poin pemeriksaan fisik:\n1. Pemeriksaan vital sign lengkap (TD, suhu tubuh, laju nadi, laju napas)\n2. Pemeriksaan abdomen lengkap\n3. Pemeriksaan tanda dehidrasi:\n• Kesadaran/rewel\n• Mata cowong\n• Kemampuan minum\n• Turgor kulit\n4. Pemeriksaan fisik skrining:\n• Kepala\n• Leher\n• Ekstremitas",
            "2": "Peserta ujian melakukan 2-3 poin pemeriksaan fisik dengan teknik yang kurang tepat/benar:\n1. Pemeriksaan vital sign lengkap (TD, suhu tubuh, laju nadi, laju napas)\n2. Pemeriksaan abdomen lengkap\n3. Pemeriksaan tanda dehidrasi:\n• Kesadaran/rewel\n• Mata cowong\n• Kemampuan minum\n• Turgor kulit\n4. Pemeriksaan fisik skrining:\n• Kepala\n• Leher\n• Ekstremitas",
            "3": "Peserta ujian melakukan seluruh pemeriksaan fisik dengan teknik yang tepat/benar:\n1. Pemeriksaan vital sign lengkap (TD, suhu tubuh, laju nadi, laju napas)\n2. Pemeriksaan abdomen lengkap\n3. Pemeriksaan tanda dehidrasi:\n• Kesadaran/rewel\n• Mata cowong\n• Kemampuan minum\n• Turgor kulit\n4. Pemeriksaan fisik skrining:\n• Kepala\n• Leher\n• Ekstremitas"
          }
        },
        {
          "id": "i3",
          "name": "Pemeriksaan Penunjang",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak mengusulkan pemeriksaan penunjang",
            "1": "Peserta ujian mengusulkan 1-2 pemeriksaan penunjang",
            "2": "Peserta ujian mengusulkan 3-5 pemeriksaan penunjang",
            "3": "Peserta ujian mengusulkan 6-7 pemeriksaan penunjang"
          }
        },
        {
          "id": "i4",
          "name": "Mengusulkan diagnosis dan diagnosis banding",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak dapat mengusulkan diagnosis kerja",
            "1": "Peserta ujian dapat menentukan diagnosis kerja\nTetapi tidak menyebutkan diagnosis banding",
            "2": "Peserta ujian dapat menentukan diagnosis kerja\nPeserta hanya menyampaikan minimal 2 diagnosis banding",
            "3": "Peserta ujian dapat menentukan diagnosis kerja\nPeserta menyampaikan minimal 2 diagnosis banding"
          }
        },
        {
          "id": "i5",
          "name": "Tatalaksana Farmakoterapi",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian memilih obat yang tidak tepat",
            "1": "Peserta ujian memilih obat dengan menerapkan beberapa prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\nTETAPI tidak menulis resep",
            "2": "Peserta ujian memilih obat dengan menerapkan beberapa prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\nTETAPI penulisan resep kurang tepat dan lengkap",
            "3": "Peserta ujian memilih obat dengan menerapkan beberapa prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\nDAN menuliskan resep dengan tepat dan lengkap"
          }
        },
        {
          "id": "i6",
          "name": "Komunikasi dan atau edukasi pasien",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian sama sekali tidak melakukan 4 prinsip komunikasi",
            "1": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan salah satu prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien:\n• Edukasi mengenai tanda kegawatan/ komplikasi yang mungkin terjadi",
            "2": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan 2-3 dari 4 prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien:\n• Edukasi mengenai tanda kegawatan/ komplikasi yang mungkin terjadi",
            "3": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan seluruh prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien:\n• Edukasi mengenai tanda kegawatan/ komplikasi yang mungkin terjadi"
          }
        },
        {
          "id": "i7",
          "name": "Perilaku profesional",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak meminta izin secara lisan dan sama sekali tidak melakukan poin berikut:\n1. Mencuci tangan sebelum dan setelah melakukan pemeriksaan\n2. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n3. memperhatikan kenyamanan pasien\n4. melakukan tindakan sesuai prioritas\n5. menunjukan rasa hormat kepada pasien\n6. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "1": "Meminta izin secara lisan dan 1-2 poinberikut:\n1. Mencuci tangan sebelum dan setelah melakukan pemeriksaan\n2. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n3. memperhatikan kenyamanan pasien\n4. melakukan tindakan sesuai prioritas\n5. menunjukan rasa hormat kepada pasien\n6. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "2": "Meminta izin secara lisan dan 3-4 poin berikut:\n1. Mencuci tangan sebelum dan setelah melakukan pemeriksaan\n2. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n3. memperhatikan kenyamanan pasien\n4. melakukan tindakan sesuai prioritas\n5. menunjukan rasa hormat kepada pasien\n6. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "3": "Meminta izin secara lisan dan melakukan di bawah ini secara lengkap:\n1. Mencuci tangan sebelum dan setelah melakukan pemeriksaan\n2. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n3. memperhatikan kenyamanan pasien\n4. melakukan tindakan sesuai prioritas\n5. menunjukan rasa hormat kepada pasien\n6. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          }
        }
      ],
      "cases": [
        {
          "id": "dengue-child",
          "title": "Anak demam hari ke-4 dengan petekie",
          "prompt": "Anak 9 tahun dibawa ibunya karena demam tinggi mendadak selama 4 hari, nyeri kepala, mual, dan bintik merah.",
          "diagnosis": "Demam dengue / DBD tanpa syok",
          "patient": {
            "Identitas dan pembuka": "An. Bima, 9 tahun, BB 28 kg. Ibu berkata, \"Demamnya empat hari dan tadi pagi muncul bintik merah.\"",
            "Riwayat penyakit sekarang": [
              "Demam terus-menerus, nyeri belakang mata, pegal, mual.",
              "Petekie dan gusi sedikit berdarah.",
              "Masih bisa minum dan BAK; tidak ada muntah persisten atau penurunan kesadaran."
            ],
            "Faktor risiko": [
              "Ada genangan air di sekitar rumah.",
              "Tetangga baru dirawat karena DBD."
            ],
            "Sikap aktor": "Anak lemas; ibu cemas dan menjadi sumber anamnesis."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Demam tinggi (saddle fever), mendadak, terus menerus, 2-7 hari, bifasik atau saddleback fever (demam dapat ↓ satu hari kemudian ↑ lagi) Gejala lain\n-  Manifestasi perdarahan: bintik merah di kulit, mimisan, gusi berdarah, muntah berdarah, atau buang air besar berdarah.\n-  Nyeri kepala, nyeri retro orbital, Mialgia, artralgia\n-  Gejala gastrointestinal, seperti: mual, muntah, nyeri perut (biasanya di ulu hati) atau di bawah tulang iga)\n-  Nyeri menelan, batuk, pilek.\n-  Pada kondisi syok, anak merasa lemah, gelisah, atau mengalami penurunan kesadaran.\n-  Pada bayi, demam tinggi dapat menimbulkan kejang.\nFaktor Resiko\n-  Sanitasi lingkungan yang kurang baik: timbunan sampah, timbunan barang bekas, genangan air yang seringkali disertai di tempat tinggal pasien sehari-hari.\n-  Jentik nyamuk Aedes aegypti pada genangan air di tempat tinggal pasien sehari-hari.\n-  Adanya penderita demam berdarah dengue (DBD) di sekitar pasien.\nTanda Patognomonik Demam Dengue\n-  Suhu > 37,5 derajat celcius\n-  Petechiae, ekimosis, purpura\n-  Perdarahan mukosa\n-  Rumple Leed (+)\nTanda Patognomonik Demam Berdarah Dengue\n-  Suhu > 37,5 derajat celcius\n-  Petechiae, ekimosis, purpura\n-  Perdarahan mukosa",
            "i2": "TTV\n-  Demam\n-  Rumple leed Test (sekalian dilakukan)\n  -  tandai daerah 2 cm dibawah siku\n  -  ukur tekanan darah\n  -  hitung tekanan rumple leed = Sistol + Diastol : 2 (misal TD = 120/80; tekanannya = 100 mmHg)\n  -  Pompa manset dengan tekanan rumple leed dan tahan selama 5 menit\n  -  Lepaskan manset\n  -  Hitung jumlah petechiae yang muncul di daerah yang sudah ditandai Interpretasi petechiae :\n  -  <10 = normal\n  -  10-20 = ragu-ragu\n  -  >20 = positif\nKondisi Umum\n-  Compos mentis\n-  Tampak lemas\n-  Lemah, gelisah, penurunan kesadaran (kondisi syok)\nP. Pendarahan Mucosa\n-  Bintik merah di kulit, mimisan, gusi berdarah, muntah berdarah, atau buang air besar berdarah.\nP. Abdomen Inspeksi: Batas normal Auskultasi: Batas normal Perkusi: Hepatosplenomegaly Palpasi: Hepatosplenomegaly\n\n-  Rumple Leed (+)\n-  Hepatomegali\n-  Splenomegali\n-  Untuk mengetahui terjadi kebocoran plasma, diperiksa tanda- tanda efusi pleura dan asites.\n-  Hematemesis dan melena Tanda bahaya Syok Demam Berdarah Dengue\n1. Demam turun tetapi keadaan anak memburuk\n2. Nyeri perut dan nyeri tekan abdomen\n3. Muntah persistent\n4. Letargi, gelisah\n5. Pendarahan Mucosa\n6. Pembesaran Hati\n7. Akumulasi cairan\n8. Oliguria\n9. Peningkatan kadar hematokrit bersamaan dengan penurunan cepat trombosit\n10. Hematokrit awal tinggi",
            "i3": "CBC\n-  Trombositopenia (≤ 100.000)\n-  Kebocoran plasma\n  -  Hct ↑ ≥ 20% dari standar populasi menurut umur\n  -  Efusi pleura asite\n  -  Hipoalbuminemia dan hipoproteinemia\n-  Leukopenia <4000\n-  Neutropenia\n-  Lymphocytosis\nSerologi\n-  IgM dan IgG anti-dengue (setelah hari ke-5)\n-  NS-1 Antigen (hari ke-1 sampai 9, tidak terdeteksi ketika anti NS1 IGG antibodi sudah diproduksi)\nRT-PCR\n-  hari ke 1-5\n-  sampel: jaringan, whole blood, serum, plasma\nIsolasi virus\n-  hari ke 1-5\n-  spesimen: jaringan, whole blood, serum",
            "i4": "GASTROINTESTINAL Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nDEMAM DENGUE (4A)\n-  Demam tifoid Diagnosis Banding\n-  Demam karena infeksi virus (influenza, chikungunya, dan lain-lan)\n-  Idiopathic thrombocytopenic purpura\n-  Demam tifoid\nKomplikasi\n-  Dengue Shock Syndrome (DSS)\n-  Encephalopathy\n-  Gagal ginjal\n-  Gagal hati",
            "i5": "DEWASA.... Antipiretik\n-  Terapi simptomatik dengan Parasetamol 3 x 500 mg R/ Paracetamol 500mg No. X S.p.r.n. 3.d.d. Tab I. p.c IV Line\n-  Untuk memelihara volume cairan sirkulasi\n-  Sembari memeriksa Kadar Trombosit dan Hematokrit secara serial R/ Plabot Ringer Lactate 500cc No. X S.i.m.m R/ Infusion set dewasa No. I S.i.m.m R/ Abbocath 20G No. I S.i.m.m (a) Demam berdarah dengue (DBD) tanpa syok IV line 5-7 ml/kg BB per jam\n-  Apabila membaik diturunkan menjadi 3-5 ml/kg BB per jam\n-  Apabila tidak membaik dinaikkan menjadi 10 ml/kgBB per jam (b) Demam berdarah dengue (DBD) syok terkompensasi IV line 5-10 ml/kg BB dalam 1 jam (c) Demam berdarah dengue (DBD) syok tidak terkompensasi IV line 20 ml/kg BB dalam 15 menit ANAK… (a) Demam berdarah dengue (DBD) tanpa syok\n-  Bila anak dapat minum\n  -  Berikan anak banyak minum\n  -  Dosis larutan PO: 1-2 liter/hari atau 1 sdm tiap 5 menit.\n  -  Jenis larutan per oral: air putih, teh manis, oralit, jus buah, air sirup, atau susu.\n-  Berikan cairan intravena (infus) sesuai dengan kebutuhan untuk dehidrasi sedang. Berikan hanya larutan kristaloid isotonik, seperti Ringer Laktat (RL) atau Ringer Asetat (RA), dengan dosis sesuai berat badan sebagai berikut:\n  -  Berat Badan<15kg:7 ml/kg BB/jam\n  -  Berat Badan 15-40 kg:5 ml/kg BB/jam\n  -  Berat Badan>40 kg:3 ml/kg BB/jam\n-  Bila anak tidak dapat minum, berikan cairan infus kristaloid isotonik sesuai kebutuhan untuk dehidrasi sedang sesuai dengan dosis yang telah dijelaskan di atas.\n-  Pemantauan: tanda vital dan diuresis setiap jam, laboratorium (DPL) per 4-6 jam.\n  -  Bila terjadi penurunan hematokrit dan perbaikan klinis ,\n\nturunkan jumlah cairan secara bertahap sampai keadaan klinis stabil.\n  -  Bila terjadi perburukan klinis , lakukan penatalaksanaan DBD dengan syok.\n-  Bila anak demam, berikan antipiretik (Parasetamol 10-15 mg/kgBB/kali) per oral. Hindari Ibuprofen dan Asetosal. R/Syr. Paracetamol 120mg/5mL. Lag. No. I S.p.r.n.3.d.d cth II p.c. (jika demam) ATAU R/ Inf. Paracetamol 1g/100mL vial No. I S.i.m.m\n-  Pengobatan suportif lain sesuai indikasi. (b) Demam berdarah dengue (DBD) dengan syok tidak terkompensasi\n-  Kondisi ini merupakan gawat darurat dan mengharuskan rujukan segera ke RS.\n-  Penatalaksanaan awal:\n  -  Berikan oksigen 2-4 liter/menit melalui kanul hidung / sungkup.\n  -  Pasang akses iv sambil melakukan pungsi vena untuk pemeriksaan DPL.\n  -  Berikan infus larutan kristaloid (RL atau RA) 20 ml/kg secepatnya.\n  -  Lakukan pemantauan klinis (tanda vital, perfusi perifer, dan diuresis) setiap 30 menit.\n  -  Jika setelah pemberian cairan inisial tidak terjadi perbaikan klinis, ulangi pemberian infus larutan kristaloid 20 ml/kgBB secepatnya (maksimal 30 menit) atau pertimbangkan pemberian larutan koloid 10-20 ml/kgBB/jam (maksimal 30 ml/kg BB/24 jam).\n  -  Jika nilai Ht dan Hb menurun namun tidak terjadi perbaikan klinis, pertimbangkan terjadinya perdarahan tersembunyi. Berikan transfusi darah bila fasilitas tersedia dan larutan koloid. Segera rujuk.\n  -  Jika terdapat perbaikan klinis, kurangi jumlah cairan hingga 10 ml/kgBB/ jam dalam 2-4 jam. Secara bertahap diturunkan tiap 4-6 jam sesuai kondisi klinis dan laboratorium.\n  -  Dalam banyak kasus, cairan intravena dapat dihentikan setelah 36-48 jam. Hindari pemberian cairan secara berlebihan.\n-  Pengobatan suportif lain sesuai indikasi. Rencana Tindak Lanjut R/ Plabot Ringer Lactate 500cc No. II S.i.m.m R/ Infusion set anak No. I S.i.m.m",
            "i6": "Edukasi\n-  Memberikan pengertian kepada pasien dan keluarganya tentang perjalanan penyakit dan tata laksananya, sehingga pasien dapat mengerti bahwa tidak ada obat/medikamentosa untuk penanganan DBD, terapi hanya bersifat suportif dan mencegah perburukan penyakit. Penyakit akan sembuh sesuai dengan perjalanan alamiah penyakit.\n-\n2. Modifikasi gaya hidup\n  -  Melakukan kegiatan 3M: menguras, mengubur, menutup.\n  -  Meningkatkan daya tahan tubuh dengan mengkonsumsi makanan bergizi dan melakukan olahraga secara rutin.\nKriteria Rujuk\n-  Terjadi perdarahan masif (hematemesis, melena).\n-  Dengan pemberian cairan kristaloid sampai dosis 15 ml/kg/jam kondisi belum membaik.\n-  Terjadi komplikasi atau keadaan klinis yang tidak lazim, seperti kejang, penurunan kesadaran, dan lainnya.\nPrognosis Ad bonam jika tanpa komplikasi",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "typhoid-child",
          "title": "Anak demam bertahap dan gangguan cerna",
          "prompt": "Anak 10 tahun mengalami demam yang makin tinggi terutama sore-malam selama 7 hari, mual, dan konstipasi.",
          "diagnosis": "Demam tifoid",
          "patient": {
            "Identitas dan pembuka": "An. Sari, 10 tahun, BB 30 kg. \"Demamnya makin tinggi tiap sore, Dok.\"",
            "Riwayat penyakit sekarang": [
              "Demam bertahap 7 hari, sakit kepala frontal dan pegal.",
              "Mual, konstipasi, nyeri ulu hati, nafsu makan turun.",
              "Tidak ada petekie, nyeri betis, atau menggigil periodik."
            ],
            "Faktor risiko": [
              "Sering jajan dan jarang cuci tangan sebelum makan."
            ],
            "Sikap aktor": "Lemas; ibu membantu menjawab."
          },
          "itemNotes": {
            "i1": "Keluhan Gejala\n-  Demam step ladder ( ↑ saat sore-malam)\n-  gangguan GIT (konstipasi/ diare, mual, muntah, nyeri, BAB berdarah)\n-  lidah kotor\n-  sakit kepala/ pusing di area frontal\n-  nyeri otot\nFaktor Resiko\n-  higiene kurang baik\n  -  jarang cuci tangan\n  -  makanan dan minuman terkontaminasi\n  -  sanitasi lingkungan kurang baik\n-  outbreak di lingkungan sekitar\n-  kondisi imun turun",
            "i2": "TTV\n-  Demam\n-  Bradikardi relatif\nKondisi Umum\n-  Tampak sakit mild-moderate\nP. Abdomen (I-A-P E-PA) Inspeksi\n-  Normal Auskultasi\n-  Bising usus meningkat atau menurun (tergantung frekuensi BAB) Perkusi\n-  Hepatosplenomegaly Palpasi\n-  Nyeri tekan epigastrium\n-  Hepatosplenomegaly\nP. Mulut Inspeksi\n-  Coated tongue (lidah kotor)\n-  Halitosis (bau mulut)\n-  Tremor lidah\n-  Bibir pucat, kering, pecah-pecah\n-  Ikterus",
            "i3": "Kultur Salmonella typhi Gold Standard\n-  Darah : 1-2 minggu ATAU saat demam tinggi\n-  Feses : minggu ke-2\n-  Urin : minggu ke-2 ATAU ke-3\n-  Cairan empedu : stadium lanjut (utk deteksi carrier typhoid)\nCBC - Complete Blood Count\n-  Limfositosis relatif\n-  Monositosis\n-  Trombositopenia (ringan)\n-  Anemia\nSerologi\n(1) Tubex-TF\n-  deteksi antibody IgM Salmonella typhi\n-  4-5 hari pertama demam\n(2) Typhidot (Enzyme Immunoassay test)\n-  deteksi IgM dan IgG Salmonella typhi\n-  4-5 hari pertama demam Pemeriksaan penunjang lain sesuai indikasi klinis, misalnya: SGOT/SGPT, kadar lipase dan amilase",
            "i4": "STATION 2 - IPM\n\nGASTROINTESTINAL Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Edukasi\nDEMAM TIFOID (4A)\n-  Penyakit infeksi sistemik yang disebabkan oleh bakteri Salmonella enterica serotype Typhi .\n-  Penularan: Melalui konsumsi makanan atau air yang terkontaminasi dengan feses/ urine dari individu yang terinfeksi.\n-  Kontaminasi terjadi akibat hygiene yang buruk. Diagnosis Banding\n-  Demam berdarah dengue\n-  Malaria\n-  Leptospirosi\n-  infeksi saluran kemih\n-  Hepatitis A\n-  sepsis\n-  Tuberkulosis milier\n-  endokarditis infektif\n-  demam rematik akut\n-  abses dalam\n-  demam yang berhubungan dengan infeksi HIV\nKomplikasi\n-  Perdarahan dan perforasi intestinal (peritonitis)\n-  Syok septik\n-  Ensefalopati\n-  Hepatitis tifosa\n-  Pankreatitis tifosa\n-  Pneumonia",
            "i5": "Dosis dewasa… Antibiotik\n-  Chloramphenicol 500 mg, 1 tablet tiap 6 jam, diminum sampai habis R/Caps. Chloramphenicol 500 mg No. XL S.o. 6 h caps I p.c. (habiskan)\nAntipiretik\n-  Paracetamol 500 mg, 1 tablet x 3 / hari, diminum jika demam R/Tab. Paracetamol 500 mg No. X S.p.r.n.3.d.d tab I p.c. (jika demam) Dosis Anak.. Antibiotik\n-  Chloramphenicol 100 mg/kgBB/hari dibagi 4 dosis selama 10-14 hari\n-  ex: bayi 20kg R/Syr. Chloramphenicol 125 mg/ 5 mL lag No. I S.o.6.h. cth IV. p.c. (habiskan) Antipiretik\n-  ex: bayi 20kg R/Syr. Paracetamol 120mg/5mL. Lag. No. I S.p.r.n.3.d.d cth II p.c. (jika demam)",
            "i6": "Edukasi\n-  Titah baring biasanya 5 hari\n-  Diet konsistensi lunak, rendah serat, cukup kalori dan protein, gizi seimbang\n-  Menjaga higienitas\n-  Menjaga asupan cairan\nKriteria Rujuk\n1. Keadaan umum yang berat (toxic typhoid).\n2. Komplikasi\n3. Komorbid berat\n4. Telah mendapat terapi selama 5 hari, tetapi belum tampak perbaikan.\nPrognosis bonam/ baik",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik Abdomen Anak FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;

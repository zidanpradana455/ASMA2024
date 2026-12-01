// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "lung-exam",
      "title": "Lung Examination",
      "scenario": "Anda adalah seorang dokter jaga. Seorang pasien datang dengan keluhan sesak napas dan/atau batuk.",
      "tasks": [
        "Lakukan anamnesis!",
        "Lakukan pemeriksaan fisik paru yang relevan!",
        "Usulkan pemeriksaan penunjang dan interpretasikan!",
        "Tentukan diagnosis dan diagnosis banding!",
        "Tentukan tatalaksana farmakoterapi!",
        "Sampaikan edukasi!"
      ],
      "items": [
        {
          "id": "i1",
          "name": "Anamnesis",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak memfasilitasi pasien untuk menceritakan kesakitannya.",
            "1": "Peserta ujian:\n• Memfasilitasi pasien untuk menceritakan kesakitannya namun sebagian besar pertanyaan tidak mengarah pada informasi yang relevan, akurat dan adekuat\n• Melakukan 1-2 item pertanyaan di bawah ini:\n1. Memperkenalkan diri\n2. Menanyakan identitas pasien\n3. Mengeksplorasi keluhan nyeri dada (onset, lokasi, durasi, sifat nyeri, hal yang memperberat dan meringankan nyeri, terapi)\n4. Mengeksplorasi keluhan penyerta : batuk, demam, sesak napas\n5. Membuat ringkasan/menyimpulkan anamnesis",
            "2": "Peserta ujian:\n• Memfasilitasi pasien untuk menceritakan kesakitannya, namun sebagian kecil pertanyaan tidak mengarah pada informasi yang relevan, akurat dan adekuat.\n• Melakukan 3-5 item pertanyaan di bawah ini:\n1. Memperkenalkan diri\n2. Menanyakan identitas pasien\n3. Mengeksplorasi keluhan nyeri dada (onset, lokasi, durasi, sifat nyeri, hal yang memperberat dan meringankan nyeri, terapi)\n4. Mengeksplorasi keluhan penyerta : batuk, demam, sesak napas\n5. Membuat ringkasan/menyimpulkan anamnesis",
            "3": "Peserta ujian:\n• Memfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang sesuai untuk mendapatkan informasi yang relevan, akurat dan adekuat.\n• Melakukan semua pertanyaan di bawah ini:\n1. Memperkenalkan diri\n2. Menanyakan identitas pasien\n3. Mengeksplorasi keluhan nyeri dada (onset, lokasi, durasi, sifat nyeri, hal yang memperberat dan meringankan nyeri, terapi)\n4. Mengeksplorasi keluhan penyerta : batuk, demam, sesak napas\n5. Membuat ringkasan/menyimpulkan anamnesis"
          }
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Fisik",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan pemeriksaan fisik yang sesuai dengan masalah klinik pasien",
            "1": "Peserta ujian melakukan pemeriksaan fisik sesuai masalah klinik pasien\nMelakukan satu (1) pemeriksaan di bawah ini:\nATAU\nPeserta tidak melakukan cuci tangan sebelum dan setelah memeriksa dengan teknik yang benar\nMeskipun peserta ujian telah melakukan pemeriksaan fisik dengan benar, tetapi bila peserta ujian lupa mencuci tangan dengan benar saat sebelum dan setelah memeriksa pasien, maka nilai yang didapatkan hanya 1 (SATU)",
            "2": "Peserta ujian melakukan cuci tangan sebelum dan setelah pemeriksaan dengan teknik yang benar\nDAN\nPeserta ujian melakukan dua (2) pemeriksaan fisik sesuai masalah klinik pasien dengan menggunakan teknik pemeriksaan yang benar:\nTetapi tidak secara sistematik dan ada kesalahan pemeriksaan",
            "3": "Peserta ujian melakukan cuci tangan sebelum dan setelah pemeriksaan dengan teknik yang benar\nDAN\nPeserta ujian melakukan tiga (3) pemeriksaan fisik sesuai masalah klinik pasien dengan menerapkan prinsip teknik pemeriksaan yang benar dan secara sistematik/runut"
          }
        },
        {
          "id": "i3",
          "name": "Melakukan tes/prosedur klinik atau interpretasi data untuk menunjang diagnosis banding/diagnosis",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian mengusulkan pemeriksaan penunjang yang tidak sesuai masalah klinik pasien,\nATAU\nsalah menginterpretasikan data hasil pemeriksaan penunjang",
            "1": "Peserta ujian mengusulkan 1-2 pemeriksaan penunjang\nTETAPI\nTidak dapat menginterpretasi hasil pemeriksaan penunjang dengan lengkap dan menjelaskan kepada pasien dengan tepat",
            "2": "Peserta ujian mengusulkan 1 (satu) pemeriksaan penunjang\nDAN\nMenginterpretasi hasil pemeriksaan penunjang dengan lengkap",
            "3": "Peserta ujian mengusulkan 2 (dua) pemeriksaan penunjang\nDAN\nMenginterpretasi hasil pemeriksaan penunjang dengan tepat dan lengkap"
          }
        },
        {
          "id": "i4",
          "name": "Menentukan diagnosis dan diagnosis banding",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak dapat menentukan diagnosis dan diagnosis banding",
            "1": "Peserta ujian hanya dapat menetapkan satu diagnosis banding\nDiagnosis kerja\nDiagnosis Banding :",
            "2": "Peserta ujian dapat menetapkan diagnosis kerja dengan tepat tanpa diagnosis banding\nDiagnosis kerja\nDiagnosis Banding :",
            "3": "Peserta ujian menetapkan 1 diagnosis dan 1 diagnosis banding, sesuai dengan masalah klinik pasien\nDiagnosis kerja :\nDiagnosis Banding :\na."
          }
        },
        {
          "id": "i5",
          "name": "Tatalaksana farmakoterapi",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian memilih obat yang tidak tepat",
            "1": "Peserta ujian memilih obat dengan menerapkan beberapa prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\nPeserta ujian memilih obat-obat simtomatik",
            "2": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\na. Tepat indikasi\nb. Tepat dosis\nc. Tepat sediaan\nd. Tepat cara pemberian\ne. Tepat harga\nTETAPI tidak menuliskan resep dengan lengkap",
            "3": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\na. Tepat indikasi\nb. Tepat dosis\nc. Tepat sediaan\nd. Tepat cara pemberian\ne. Tepat harga\nDAN menuliskan resep dengan lengkap dan benar."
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
          "id": "pneumonia",
          "title": "Batuk purulen, demam, dan konsolidasi",
          "prompt": "Pasien 46 tahun mengalami batuk berdahak kuning, demam, sesak, dan nyeri dada kanan saat inspirasi.",
          "diagnosis": "Pneumonia komunitas",
          "patient": {
            "Identitas dan pembuka": "Ny. Wati, 46 tahun. \"Batuk berdahak dan sesak sejak tiga hari.\"",
            "Riwayat penyakit sekarang": [
              "Demam, dahak purulen, nyeri pleuritik kanan.",
              "Tidak ada batuk lebih 2 minggu, keringat malam, orthopnea, atau edema."
            ],
            "Sikap aktor": "Tampak sakit sedang dan batuk sesekali."
          },
          "itemNotes": {
            "i1": "Keluhan TRIAS\n-  Batuk dahak mukoid/ purulen\n-  Sesak nafas\n-  Demam ringan Gejala lain\n-  Nyeri dada\n-  Pernapasan cuping hidung\nFaktor Resiko\n-  Riwayat hospitalisasi 90 hari terakhir\n-  Riwayat kontak dengan penderita\n-  Poor hygiene\nKondisi Umum\n-  Batuk Produktif & sesak napas\n-  Pasien tampak sakit sedang,\n-  Kesadaran: Compos mentis",
            "i2": "TTV\n-  Demam ringan\n-  Takipnea : > 24x/menit\n-  Takikardi : >100x/menit\nP. Kepala & Leher\n-  Mata : dbn : Konjungtiva anemis (-), ikterus (-).\n-  THT : Faring hiperemis (+), tonsil tidak membesar.\n-  Leher: Pembesaran kelenjar getah bening (-)\nP. Paru Inspeksi\n-  Asimetris pergerakan dada : Dada yang sakit tertinggal\n-  Retraksi interkostal (+) Palpasi\n-  Nyeri tekan (-)\n-  Taktil fremitus naik di lobus bawah\n-  Pengembangan dada asimetris Perkusi\n-  Dull/ Pekak di lobus bawah Auskultasi\n-  Ronki basah (+) lobus kanan\n-  Suara napas vesikuler menurun\nP. Jantung\n-  Dbn, Bunyi jantung I & II murni, bising (-)\nP. Abdomen\n-  Dbn, Abdomen datar, tidak ada nyeri tekan, bising usus normal.\nP. Ekstremitas\n-  CRT < 2 detik.\n-  Sianosis (-)\n-  Clubbing finger (-)",
            "i3": "CXR PA-Lateral/ top Lordotik\n-  Infiltrat lobus bawah kanan\n-  Konsolidasi\n\nLab\n-  WBC naik\n  -  Leukosit: > 15,000/mm³ (meningkat, menunjukkan infeksi bakteri)\n  -  Jika virus : naik dikit/ normal\n-  LED: meningkat  ->  menunjukkan inflamasi\n  -  Pria <50 tahun: 0–15 mm/jam.\n  -  Pria > 50 tahun: 0–20 mm/jam.\n  -  Wanita < 50 tahun: 0–20 mm/jam.\n  -  Wanita > 50 tahun: 0–30 mm/jam.\n-  CRP naik >10 mg/L = inflamasi\nGram\n-  Menentukan bakteri penyebab pneumonia\n-  Gram Stain: Gram (+) kokus  ->  infeksi bakteri, cth : Streptococcus pneumoniae\n-  Kultur Sputum: Pertumbuhan Streptococcus pneumoniae\nPulse Oksimetri\n-  Hipoksia\nKultur Dahak/ darah\n-  Menentukan antibiotik yang sesuai",
            "i4": "RESPIRASI Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nPNEUMONIA (4A)\n-  peradangan/ inflamasi parenkim paru\n-  Penyebab : mikroorganisme (bakteri/ virus)\n-  Penyebab mortalitas tertinggi pada anak dibawah 5 tahun Diagnosis Banding\n-  TB\n-  Bronkitis\n-  PPOK\n-  Asma",
            "i5": "Menentukan rawat inap/ jalan Nilai CURB65\n Intepretasi\n-  Rawat jalan jika skor 0-1\n-  Rawat inap jika spor >1 Antibiotik Rawat Jalan (CURB 65 0-1)\n-  Dosis awal : Azithromycin 500 mg sekali minum R/ tab Azithromycin 500 mg No. I S. haust\n-  Dosis lanjutan : azithromycin 250 mg diminum 1 tablet per 24 jam (dihari esok) R/ tab Azithromycin 250 mg No. II S. 0. 24.h. Tab I Rawat Inap (CURB 65 > 1)\n-  Injeksi levofloxacin 750 mg R/ inj. Levofloxacin 750 mg No. I S. i.m.m Paracetamol\n-  Paracetamol 500 mg 2 tablet x 3/ hari, hanya jika nyeri R/ tab Paracetamol 500 mg No. X S. 3 d.d. Tab I p.c. p.r.n (jika demam) Obat Batuk Batuk dahak R/ tab Ambroxol 30 mg No. X S. 3 d.d. Tab I d.c p.r.n. (jika batuk) Batuk kering R/ tab Dextromethorphan 15mg No. X S. 2 d.d. Tab II p.c p.r.n. (jika batuk) *dc = saat makan",
            "i6": "Edukasi Tentang penyakit\n-  Pneumonia adalah infeksi pada paru-paru yang bisa disebabkan oleh bakteri, virus, atau jamur. Pengobatan\n-  Antibiotik: pneumonia bakteri, harus menghabiskan seluruh antibiotik meskipun merasa sembuh.\n-  Obat Lain: obat penurun demam, obat batuk, dan obat pereda nyeri\n-  Istirahat dan Cairan Cegah Penularan\n-  Kebersihan: mencuci tangan secara teratur dan menjaga kebersihan diri.\n-  Etika Batuk: menutup mulut dan hidung dengan tisu atau lengan saat batuk atau bersin.\n-  Hindari Kontak Dekat: menghindari kontak dekat dengan orang lain, terutama kel rentan seperti anak-anak dan orang tua. Cegah Kekambuhan\n-  Vaksinasi: vaksin pneumokokus & influenza untuk mencegah infeksi di masa depan.\n-  Gaya Hidup Sehat: pola makan sehat, olahraga teratur, dan berhenti merokok untuk menjaga kesehatan paru-paru. Tanda bahaya\n-  Kesulitan bernapas parah, nyeri dada hebat, bingung, gejala semakin parah\n-  Informasi mengenai penyakit pneumonia Kontrol rutin\nKriteria Rujuk\n-  Jika ada tanda bahaya\nPrognosis bonam/ baik",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "tb",
          "title": "Batuk lebih dari 2 minggu dan BB turun",
          "prompt": "Pasien 39 tahun mengalami batuk produktif 4 minggu, keringat malam, dan berat badan turun.",
          "diagnosis": "Tuberkulosis paru",
          "patient": {
            "Identitas dan pembuka": "Tn. Fajar, 39 tahun. \"Batuk hampir sebulan dan berat badan turun.\"",
            "Riwayat penyakit sekarang": [
              "Batuk 4 minggu, sesekali bercak darah.",
              "Demam sore, keringat malam, nafsu makan turun.",
              "Tanyakan terapi TB sebelumnya dan komorbid HIV/DM."
            ],
            "Faktor risiko": [
              "Kontak serumah TB dan ventilasi rumah buruk."
            ],
            "Sikap aktor": "Kurus dan lemah."
          },
          "itemNotes": {
            "i1": "Keluhan Gejala Pernapasan\n-  Batuk produktif > 2 minggu\n-  Nyeri dada\n-  Sesak nafas\n-  Hemoptisis / batuk darah Gejala Sistemik\n-  Demam\n-  Penurunan BB\n-  Keringat malam\n-  Mudah lelah\n-  Tidak nafsu makan\nFaktor Resiko\n-  Orang sekitar gejala serupa\n-  Belum vaksin BCG\n-  Riwayat ke area endemis TB\nKondisi Umum\n-  Batuk Produktif\n-  Tampak kurus & lemah\n-  Compos mentis",
            "i2": "TTV\n-  Demam\n-  Takipnea> 24x/menit\n-  Takikardi : >100x/menit\nP. Kepala & Leher\n-  Mata : Konjungtiva anemis, ikterus (-)\n-  THT : dbn\n-  Leher: Pembesaran kelenjar getah bening (+) > 1 cm\nP. Paru Inspeksi\n-  Menggunakan otot bantu pernafasan\n-  Retraksi interkostal Palpasi\n-  Nyeri tekan (-)\n-  Taktil fremitus naik\n-  Pengembangan dada asimetris Perkusi\n-  Dull di konsolidasi\n-  Hipersonor di paru atas Auskultasi\n-  Ronki basah\n-  Suara vesikuler menurun di paru atas\nP. Jantung\n-  Dbn, Bunyi jantung I & II murni, bising (-)\nP. Abdomen\n-  Dbn, Abdomen datar, tidak ada nyeri tekan, bising usus normal.\nP. Ekstremitas\n-  CRT < 2 detik.\n-  Sianosis (-)\n-  Clubbing finger (-)",
            "i3": "Tes Sputum Dahak - Mikroskopis BTA Gold Standard\n-  Mikroskopi Dahak: (+) bakteri tahan asam (BTA).\n-  Tes Kultur Dahak: (+) Mycobacterium tuberculosis.\nTCM - Tes Cepat Molekular Digunakan pada dewasa\n-  Metode : Gen X-pert\n-  Hasil : (+) Mycobacterium tuberculosis dan tidak ada resistensi terhadap rifampisin.\nTes Mantoux Tuberculin skin Test Digunakan pada anak\n-  Dengan suntik PDD Intradermal, hasil 48-72 jam\n-  Hasil (+)\n  -  ≥ 10 mm, anak normal, tidak ada kontak\n  -  ≥ 5 mm, anak HIV/ riwayat kontak TB\nCXR PA-Lateral/ top Lordotik\n\n-  Infiltrat pada paru atas\n-  Bercak2 awan (tuberkuloma) di apex paru dengan batas tidak jelas / jelas\n-  Kavitas (rongga) di lobus superior  ->  kerusakan jaringan paru.\n-  Konsolidasi\n-  Locus ghon\n-  Efusi pleura : sudut costophrenicus tumpul\n-  Pleuritis : penebalan pleura Darah\n-  Leukositosis ringan\n-  limfositosis/ monositosis\n-  LED meningkat  ->  inflamasi\n-  Hb turun  ->  anemia",
            "i4": "RESPIRASI Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nTB (4A) (Tuberkulosis)\n-  Infeksi atau penyakit menular yang disebabkan bakteri Mycobacterium tuberculosis.\n-  Kuman TB mostly menyerang paru, namun bisa juga organ lainnya. Indonesia termasuk 5 besar TB di dunia.) Diagnosis Banding\n-  Pneumonia\n-  PPOK",
            "i5": "Dewasa\n Fase Intensif (2 bulan) R/ tab KDT RHZE (150/75/400/275) No CXX S.o.24h tab IV a.c. Fase Lanjutan (4 bulan) R/ tab KDT RH (150/75) No CXX S.o.24h tab IV a.c. R/ tab Pyridoxine 10 mg No XXX S.o.24h tab I a.c. Anak\n Fase Intensif (2 bulan) R/ tab KDT RHZ (75/50/150) No XC S.o.24h tab III a.c. Fase Lanjutan (4 bulan) R/ tab KDT RH (75/50) No XLII S.o.24h tab III a.c. R/ tab Pyridoxine 10 mg No XIV S.o.24h tab I a.c. Panduan Pengendalian TB di Indonesia - Kategori 1\n-  Pengobatan tahap awal 2 bulan diberikan tiap hari\n-  Pengobatan Tahap lanjutan selama 4 bulan diberikan 3x dalam seminggu\n-  Total = 6 bulan",
            "i6": "Edukasi Tentang penyakit\n-  TB : infeksi bakteri Mycobacterium tuberculosis, biasanya menyerang paru-paru\n-  Gejala: batuk > 2 minggu, batuk darah, demam, berkeringat di malam hari, dan penurunan berat badan. Pengobatan\n-  Obat: Durasi 6-9 bulan & terdiri dari beberapa jenis, harus diminum teratur.\n-  Kepatuhan pengobatan penting untuk menyembuhkan TB & mencegah resistensi obat. Jangan hentikan obat tanpa izin dokter. Cegah Penularan\n-  Kebersihan: menutup mulut saat batuk/ bersin, menggunakan tisu/ lengan baju bagian dalam, & membuang tisu ke tempat sampah.\n-  Isolasi: hindari kontak dengan orang lain, terutama beberapa minggu pertama karena risiko penularan masih tinggi.\n-  Ventilasi: membuka jendela untuk mengalirkan udara segar. Tindak Lanjut\n-  Kontrol Rutin: untuk memantau perkembangan pengobatan dan menyesuaikan dosis obat.\n-  Tes Ulang: untuk memastikan bakteri TB telah hilang dari paru-paru.\nKriteria Rujuk\n-  Pasien sputum BTA (-), klinis (+) tapi tidak membaik dalam pengobatan\n-  Pasien sputum BTA (-), klinis (-/ ragu)\n-  Pasien sputum BTA (+) setelah pengobatan jangka waktu\n-  TB dengan komplikasi/ komorbid khusus\n-  Suspek TB - MDR\nPrognosis bonam/ baik",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "copd",
          "title": "Sesak kronik pada perokok",
          "prompt": "Perokok 62 tahun mengalami sesak progresif dan batuk berdahak kronik.",
          "diagnosis": "PPOK",
          "patient": {
            "Identitas dan pembuka": "Tn. Hasan, 62 tahun. \"Saya makin gampang sesak dan batuk sudah bertahun-tahun.\"",
            "Riwayat penyakit sekarang": [
              "Sesak aktivitas dan batuk berdahak kronik.",
              "Dahak sedikit bertambah tetapi tidak purulen; tidak demam.",
              "Tanyakan eksaserbasi, rawat inap, inhaler, mMRC/CAT."
            ],
            "Faktor risiko": [
              "Merokok 40 pack-years dan paparan asap biomassa."
            ],
            "Sikap aktor": "Tripod ringan dan pursed-lip breathing."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Sesak nafas\n-  Napas mengi, terutama di malam hari\n-  Batuk kering / dahak yang produktif\n-  Rasa berat di dada\n-  Demam (-), mungkin bisa demam jika eksaserbasi akut\n2 Kubu PPOK Bronkitis Kronis\n-  dominan batuk, minimal 3 bulan dlm 2 tahun berturut2 Emfisema\n-  dominan sesak\nFaktor Resiko\n-  Genetik\n-  Pajanan partikel\n  -  Polusi udara : Asap rokok, debu\n  -  Stres oksidatif\n  -  Jenis kelamin : laki > wanita\n  -  Umur : tua > muda\n  -  Infeksi paru: bronkitis\n  -  Sosial-ekonomi : rendah > tinggi\n  -  Nutrisi : undernutrisi\n-  Genetik : defisiensi A1 antitrypsin\nALGORITMA PPOK EKSASERBASI AKUT\n-  Eksaserbasi akut : timbulnya perburukan dibandingkan dengan kondisi sebelumnya. Gejala eksaserbasi :\n1. Sesak bertambah\n2. Produksi sputum meningkat\n3. Perubahan warna sputum Eksaserbasi akut akan dibagi menjadi tiga : a. Tipe I - berat : 3 gejala di atas b. Tipe II - sedang : 2 gejala di atas c. Tipe III - ringan : 1 gejala di atas +\n  -  ISPA > 5 hari,\n  -  demam tanpa sebab lain,\n  -  peningkatan batuk,\n  -  peningkatan mengi / peningkatan RR > 20% baseline / Nadi > 20% baseline\nKondisi Umum\n-  Tampak sesak dan batuk\n-  Compos mentis",
            "i2": "TTV\n-  Takipnea & nafas dangkal\n-  Tachycardia\nP. Kepala & Leher\n-  Mata : dbn, Konjungtiva anemis (-), ikterus (-).\n-  THT : dbn\n-  Leher: dbn\n  -  Pembesaran kelenjar getah bening (-)\n  -  Distensi vena jugularis (-)\nP. Paru Inspeksi\n-  Barrel chest (+)\n-  Retraksi interkostal (+)\n-  Penggunaan otot bantu nafas / Nasal flare\n-  Chronic Bronchitis : Blue Bloaters : cyanosis, obese\n-  Emfisema : pink puffers, tripod position, Pursed - lips (mulut setengah mencucu) Palpasi\n-  Nyeri tekan (-)\n-  Taktil fremitus turun Perkusi\n-  Hipersonor (emfisema) Auskultasi\n-  Penurunan suara vesikuler\n-  Ronki basah (+) halus/kasar\n-  Wheezing (+) karena penyempitan airway\n-  Bronkhial : bronkitis kronis\nP. Jantung\n-  Dbn, Bunyi jantung I & II murni, bising (-)\nP. Abdomen\n-  Dbn, Abdomen datar, nyeri tekan (-), bising usus normal.\nP. Ekstremitas\n-  Dbn, CRT < 2s, Sianosis (-), Clubbing finger (-)",
            "i3": "CXR\n\n-  Hiperinflasi paru : Peningkatan ruang udara retrosternal.\n-  Hyperlucent\n-  Diafragma mendatar\n-  Costae melebar\n-  Mediastinum lebih ramping\n-  Jantung pendulum\n-  Penurunan marking vaskular: penurunan aliran darah ke paru (emfisema)\n-  Infiltrat: adanya infeksi / komplikasi seperti pneumonia.\nSpirometri\n-  FEV1/FVC < 70%\n-  FVC <80%\n-  Perbaikan post bronkodilator tidak ada / minim\nAnalisis Gas Darah (AGD)\n-  PaO2 rendah (<75 mmHg): Hipoksemia, ventilasi / perfusi paru buruk.\n-  PaCO2 tinggi (>45 mmHg): Hiperkapnia, retensi CO2 yang bisa terjadi pada PPOK berat.\n-  pH darah rendah (<7,35): Asidosis respiratorik, sering terjadi pada hiperkapnia kronis.\n-  HCO3- tinggi (>26 mEq/L): kompensasi metabolik terhadap asidosis respiratorik kronis.",
            "i4": "RESPIRASI Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nPPOK (4A) (Penyakit Paru Obstruktif Kronis)\n-  PPOK adalah penyakit paru kronik yang dapat dicegah dan diobati,\n-  Terjadi akibat adanya hambatan aliran udara yang persisten, progresif dan berhubungan dengan peningkatan respons inflamasi kronis di paru terhadap partikel dan gas berbahaya. Diagnosis Banding\n-  Pneumonia\n-  CHF\n-  PE\n-  TB\n-  Pneumothorax",
            "i5": "PPOK STABIL Gejala terkendali, tidak ada eksaserbasi, aktivitas harian normal, fungsi paru stabil Cek mMRC + Grouping GOLD\n Grup A  ->  BRONKODILATOR kambuh <2x / tidak pernah hospitalisasi/ mMRC 0-1 R/ tab. Salbutamol 2 mg No. X S. 2.d.d. tab 1/2. a.c. R/ tab. Aminofilin 150 mg No. X S. 2.d.d. tab I. a.c. Grup BCD  ->  LAMA kambuh ≥2x / min 1x hospitalisasi / mMRC > 2 R/ inh. Tiotropium 5 mcg/puff lag No. 1 S. 1.d.d. puff II\nEKSASERBASI AKUT RINGAN Ada 1 dari 3 gejala eksaserbasi\n(1) Bronkodilator : SABA +antikolinergik R/ Nebul. Salbutamol 2.5mg amp No. 1 S.i.m.m R/ Nebul. Ipratropium bromide 0.5mg amp No. 1 S.i.m.m\n(2) Antibiotik : jika volume & purulensi sputum meningkat R/ tab. Amoxicillin 500mg No. IX S. 0.8.h. tab I. p.c.\n(3) Oksigenasi : 1-21 menit R/ nasal cannula No. 1 S.i.m.m.\n(4) Kortikosteroid : maksimal 2 minggu R/ tab. Prednisone 5 mg No. XXX S. 1.d.d. tab VI. p.c.",
            "i6": "Edukasi Tentang penyakit\n-  PPOK : penyakit paru kronis yang meliputi bronkitis kronis dan emfisema, sering disebabkan oleh merokok atau paparan asap rokok atau polusi udara lainnya.\n-  Gejala : batuk kronis dengan / tanpa dahak, sesak napas saat beraktivitas, produksi dahak berlebihan, dan kelelahan yang persisten. Pengobatan\n-  Obat\n  -  Bronkodilator (inhaler) : melebarkan saluran napas & mengurangi gejala.\n  -  Antibiotik : patogen bakteri\n  -  Kortikosteroid : anti inflamasi, mengurangi peradangan\n-  Teknik Pernapasan: napas dalam & lambat utk mengurangi sesak napas.\n-  Olahraga Teratur: untuk memperkuat otot pernapasan.\n-  Terapi Rehabilitasi Paru: Latihan bernafas dengan pursed lip breathing, Latihan ekspektorasi, Latihan otot pernapasan dan ekstremitas Cegah Kekambuhan\n-  Menghindari Pemicu: menghindari asap rokok dan polusi udara. Tanda bahaya\n-  Kesulitan bernapas parah, nyeri dada hebat, bingung, gejala parah\n\nKriteria Rujuk\n-  PPOK eksaserbasi sedang - berat\nPrognosis bonam/ baik",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "pneumothorax",
          "title": "Nyeri dada mendadak pada pria tinggi kurus",
          "prompt": "Laki-laki 22 tahun mengalami nyeri dada kanan tajam dan sesak mendadak saat istirahat.",
          "diagnosis": "Pneumotoraks spontan primer",
          "patient": {
            "Identitas dan pembuka": "Tn. Reza, 22 tahun. \"Tiba-tiba dada kanan sakit dan saya sesak.\"",
            "Riwayat penyakit sekarang": [
              "Onset mendadak, nyeri pleuritik, sesak.",
              "Tidak ada demam, dahak purulen, atau edema."
            ],
            "Faktor risiko": [
              "Tinggi, kurus, dan perokok."
            ],
            "Sikap aktor": "Cemas dan bernapas cepat."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Sesak nafas\n-  Nyeri dada pada sisi yang sakit\n-  Nyeri dada tajam, timbul tiba- tiba\n-  Semakin nyeri jika menarik napas dalam atau terbatuk.\n-  Keluhan timbul mendadak ketika tidak sedang aktivitas.\nFaktor Resiko\n-  riwayat Infeksi : tuberkulosis, pneumonia, COPD\n-  Riwayat Trauma di dada\n-  Riwayat pleural/ liver biopsi\n-  Merokok",
            "i2": "TTV\n-  Hiperkapnia\n-  Hipotensi\n-  Takikardi\n-  Takipnea , nafas dangkal\nKondisi Umum\n-  Tampak sesak dan nyeri dada\n-  Compos mentis\nP. Paru Inspeksi\n-  sisi yang sakit lebih menonjol dan tertinggal pada pernapasan\n-  jejas di dada\n-  subcutaneous emphysema Palpasi\n-  taktil fremitus menurun di sisi yang sakit\n-  nyeri tekan (+)\n-  tracheal shift Perkusi\n-  hipersonor\n-  pergeseran mediastinum ke arah yang sehat Auskultasi\n-  suara napas yang melemah dan jauh\n-  displaced heart sound",
            "i3": "CXR\n\n-  boleh tapi jgn menunda tindakan\nPulse Oksimetri\n-  Hipoksia",
            "i4": "RESPIRASI Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nPNEUMOTHORAX (4A)\n-  Pneumotoraks adalah kondisi dimana terdapat udara bebas dalam rongga pleura.\n-  Umumnya pria lebih banyak dari wanita. 2 jenis Pneumotoraks\n-  Pneumotoraks spontan primer adalah\n  -  pneumotoraks yang terjadi tanpa riwayat penyakit/ trauma paru sebelumnya, dapat terjadi pada individu sehat.\n  -  lebih sering pada laki, tinggi dan kurus, dan perokok.\n-  Pneumotoraks spontan sekunder\n  -  pneumotoraks yang terjadi pada penderita yang memiliki riwayat penyakit paru sebelumnya\n  -  seperti PPOK, TB paru dll Diagnosis Banding\n-  Pneumonia\n-  TB\n-  PPOK\n-  asma\n-  Pleuritis\n-  PE Komplikasi\n-  Kegagalan respirasi\n-  Kegagalan sirkulasi\n-  Kematian",
            "i5": "Non Emergency Pneumothorax\n-  Oksigenasi\n-  iv line kristaloid Emergency Tension Pneumothorax\n-  needle decompression (no 28 - 36) di SIC 2 linea mid clavicula Open Pneumothorax\n-  3 side plester",
            "i6": "Edukasi\n-  Bahaya dan komplikasi pneumotoraks\n-  Pertolongan kegawatdaruratan pada pneumotoraks\n-  Perlunya rujukan segera ke RS Kriteria\nKriteria Rujuk\n-  Segera rujuk pasien yang terdiagnosis pneumotoraks, setelah dilakukan penanggulangan awal.\nPrognosis bonam/ baik",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik Lung Exam FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;

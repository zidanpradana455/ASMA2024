// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "abdomen-dewasa",
      "title": "Abdomen Dewasa",
      "scenario": "Anda adalah seorang dokter jaga di klinik dokter keluarga. Seorang pasien dewasa datang ke klinik Anda dengan keluhan nyeri perut.",
      "tasks": [
        "Lakukan anamnesis untuk kasus ini!",
        "Lakukan pemeriksaan tanda vital dan pemeriksaan fisik yang relevan!",
        "Usulkan pemeriksaan penunjang yang relevan, sampaikan kepada penguji, dan interpretasikan hasilnya!",
        "Tentukan diagnosis dan dua diagnosis banding!",
        "Tentukan tatalaksana farmakoterapi dalam bentuk resep!",
        "Sampaikan edukasi kepada pasien!"
      ],
      "items": [
        {
          "id": "i1",
          "name": "Anamnesis",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak memfasilitasi pasien untuk menceritakn kesakitannya.",
            "1": "Peserta ujian memfasilitasi pasien untuk menceritakan kesakitannya namun sebagian besar pertanyaan tidak mengarah pada informasi yang relevan, akurat dan adekuat.",
            "2": "Peserta ujian memfasilitasi pasien untuk menceritakan kesakitannya dan mengarah pada informasi yang relevan, akurat dan adekuat dengan menanyakan 1-5 poin di bawah ini.\n● Keluhan Utama\n● Onset/durasi\n● Karakteristik\n● Faktor yang memperberat dan memperingan\n● Pengobatan yang diberikan\n● Gejala penyerta\n● Faktor risiko",
            "3": "Peserta ujian memfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang sesuai untuk mendapatkan informasi yang relevan, akurat dan adekuat (memenuhi menanyakan 6-7 poin di bawah ini):\n● Keluhan Utama\n● Onset/durasi\n● Karakteristik\n● Faktor yang memperberat dan memperingan\n● Pengobatan yang diberikan\n● Gejala penyerta\n● Faktor risiko"
          }
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Fisik",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan pemeriksaan fisik yang sesuai dengan masalah klinik pasien",
            "1": "Peserta ujian tidak melakukan cuci tangan dengan teknik yang benar saat sebelum dan setelah memeriksa pasien.\nMeskipun peserta ujian telah melakukan pemeriksaan fisik dengan benar, tetapi bila peserta ujian lupa mencuci tangan dengan benar saat sebelum dan setelah memeriksa pasien, maka nilai yang didapatkan hanya 1 (SATU)",
            "2": "Peserta ujian\n• Melakukan cuci tangan sebelum dan setelah pemeriksaan dengan teknik yang benar,\n• Melakukan pemeriksaan fisik\n✓ Pemeriksaan tanda vital\n✓ Pemeriksaan abdomen\n✓ Pemeriksaan typhoid tongue\nPEMERIKSAAN FISIK DILAKUKAN SECARA TIDAK LENGKAP DAN/ATAU TEKNIK PEMERIKSAAN TIDAK SISTEMATIK DAN/ATAU ADA KESALAHAN",
            "3": "Peserta ujian\n• Melakukan cuci tangan sebelum dan setelah pemeriksaan dengan teknik yang benar,\n• Melakukan pemeriksaan fisik\n✓ Pemeriksaan tanda vital\n✓ Pemeriksaan abdomen\n✓ Pemeriksaan typhoid tongue\nPEMERIKSAAN FISIK DILAKUKAN SECARA LENGKAP, TEKNIK PEMERIKSAAN SISTEMATIK TANPA ADANYA KESALAHAN"
          }
        },
        {
          "id": "i3",
          "name": "Melakukan tes/prosedur klinik atau interpretasi data untuk menunjang diagnosis banding/diagnosis",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak mengusulkan tes/prosedur apapun",
            "1": "Peserta ujian mengusulkan tes/prosedur yang tidak relevan dengan kasus, misalnya HbaAg, dll",
            "2": "Peserta ujian mengusulkan 1-2 tes/prosedur yang relevan dengan kasus,",
            "3": "Peserta ujian mengusulkan 3 - 4tes/prosedur yang relevan dengan kasus,"
          }
        },
        {
          "id": "i4",
          "name": "Menentukan diagnosis kerja dan diagnosis banding",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak dapat menentukan diagnosis kerja dan diagnosis banding",
            "1": "Peserta ujian dapat menetapkan satu atau lebih diagnosis banding TETAPI tidak dapat menetapkan diagnosis kerja dengan tepat\nDiagnosis kerja",
            "2": "Peserta ujian dapat menetapkan diagnosis kerja dengan tepat tanpa disertai diagnosis banding yang tepat\nDiagnosis kerja",
            "3": "Peserta ujian dapat menetapkan diagnosis kerja dengan SERTA minimal 1 diagnosis banding yang tepat\nDiagnosis kerja"
          }
        },
        {
          "id": "i5",
          "name": "Tatalaksana farmakoterapi",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian memilih obat yang tidak tepat",
            "1": "Peserta ujian menyebutkan terapi antipiretik dengan tepat tetapi tidak dapat menyebutkan terapi dengan tepat",
            "2": "Peserta ujian memilih obat antibiotic dengan tepat DENGAN ATAU TANPA terapi antipiretik\nPemilihan obat memenuhi seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga\nTETAPI tidak menuliskan resep dengan lengkap",
            "3": "Peserta ujian memilih obat antibiotik dengan tepat DENGAN ATAU TANPA terapi antipiretik\nPemilihan obat memenuhi seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga\nDAN menuliskan resep dengan lengkap dan benar."
          }
        },
        {
          "id": "i6",
          "name": "Komunikasi dan atau edukasi pasien",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian sama sekali tidak melakukan 4 prinsip komunikasi",
            "1": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan salah satu prinsip/edukasi berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien:",
            "2": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan 2-3 dari 4 prinsip/edukasi berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien:",
            "3": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan seluruh prinsip/edukasi berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien:"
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
          "id": "typhoid-adult",
          "title": "Demam tifoid pada dewasa",
          "prompt": "Pasien dewasa mengalami demam bertahap selama 8 hari, sakit kepala, nyeri epigastrium, dan konstipasi.",
          "diagnosis": "Demam tifoid",
          "patient": {
            "Identitas dan pembuka": "Tn. Damar, 24 tahun. \"Demam lebih tinggi sore dan malam sudah delapan hari.\"",
            "Riwayat penyakit sekarang": [
              "Demam step-ladder, sakit kepala frontal, pegal.",
              "Mual, konstipasi, nyeri epigastrium.",
              "Tidak ada petekie, nyeri betis, atau menggigil periodik."
            ],
            "Faktor risiko": [
              "Sering makan di warung dengan higiene kurang baik."
            ],
            "Sikap aktor": "Tampak sakit sedang dan lemah."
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
        },
        {
          "id": "malaria-adult",
          "title": "Demam periodik setelah perjalanan endemis",
          "prompt": "Pasien mengalami demam periodik, menggigil, berkeringat, dan baru kembali dari NTT.",
          "diagnosis": "Malaria",
          "patient": {
            "Identitas dan pembuka": "Ny. Maya, 31 tahun. \"Demam datang seperti serangan, menggigil lalu berkeringat.\"",
            "Riwayat penyakit sekarang": [
              "Demam 5 hari, sakit kepala, nyeri otot, mual.",
              "Tidak ada perdarahan atau batuk lama.",
              "Tanyakan kejang, sesak, urine gelap, dan penurunan kesadaran."
            ],
            "Faktor risiko": [
              "Pulang dari NTT 2 minggu lalu tanpa kelambu."
            ],
            "Sikap aktor": "Pucat dan lemah."
          },
          "itemNotes": {
            "i1": "Keluhan Trias malaria:\n-  Paroxysmal fever (demam - menggigil - berkeringat)\n-  Anemia\n-  Splenomegaly Gejala\n-  Demam hilang timbul (paroxysmal fever), saat demam hilang disertai menggigil dan berkeringat\n-  Sakit kepala\n-  Nyeri otot dan sendi\n-  Nafsu makan ↓\n-  Sakit perut, mual dan muntah, diare\nFaktor Resiko\n-  RIwayat malaria sebelumnya\n-  Tinggal atau berkunjung 1-4 minggu di daerah endemis (Papua, NTT, Kulon progo, Purworejo)\n-  Riwayat transfusi darah\nTanda Patognomonik Pada periode demam:\n-  Kulit merah, panas, kering, demam >40°C\n-  Pucat\n-  Nadi cepat\n-  Takipneu Pada periode dingin dan berkeringat:\n-  Kulit dingin dan berkeringat\n-  Nadi cepat dan lemah\n-  Penurunan kesadaran",
            "i2": "TTV\n-  Demam\n-  Takikardi\n-  Takipneu (pada periode demam)\nKondisi Umum\n-  Pucat (pada periode demam)\nP. Kepala\n-  Conjunctiva anemia\n-  Sklera ikterik\n-  Bibir cianosis\n-  kaku kuduk (pada malaria cerebral)\nP. Thorax\n-  Pernafasan cepat\nP. Abdomen\n-  Hepatosplenomegaly\n-  Asites\nP. Ginjal\n-  Urine coklat kehitaman\n-  Oliguria atau anuria\nP. Ekstremitas\n-  Akral dingin (tanda-tanda menuju syok)",
            "i3": "Mikroskopis - Apusan darah tebal dan tipis Gold Standard\n-  Ditemukan adanya Plasmodium sp.\nRDT - Rapid Diagnostic Test\n-  Reliable, cepat, murah, banyak digunakan di daerah endemis\nPCR\n-  Sensitif dan spesifik\nMalaria Berat Tahap aseksual P. falciparum/vivax DAN > 1 manifestasi klinis/laboratorium Manifestasi klinis:\n1. Penurunan kesadaran (GCS <11, Blantyre <3)\n2. Kelemahan otot (tidak mampu duduk/berjalan)\n3. Kejang berulang > 2 episode dalam 24 jam\n4. Gangguan pernapasan\n5. Kegagalan sirkulasi atau syok: pengisian kapiler >3 detik, tekanan darah sistolik <80 mm Hg (pada anak: <70 mm Hg)\n6. Ikterus (bilirubin >3 mg/dL dan kepadatan parasit >100.000)\n7. Hemoglobinuria\n8. Perdarahan spontan abnormal\n9. Edema paru (radiologi, saturasi oksigen <92%) Temuan laboratorium:\n1. Hipoglikemia (gula darah <40 mg%)\n2. Asidosis metabolik (bikarbonat plasma <15 mmol/L)\n3. Anemia berat: (Hb <5 gr% untuk daerah endemik tinggi), <7 gr% untuk daerah endemik sedang-rendah), dewasa: Hb <7 gr% atau hct <15%)\n4. Hyperparasitemia (parasit >2% sel darah merah atau 100.000 parasit/ μ L di daerah endemik rendah atau >5% sel darah merah atau 1.000.000 parasit/ μ L di daerah endemik tinggi)\n5. Hiperlactatemia (asam laktat >5 mmol/L)\n6. Hemoglobinuria\n7. Gangguan fungsi ginjal (kreatinin serum >3 mg%)",
            "i4": "GASTROINTESTINAL Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nMALARIA (4A)\n-  Penyakit infeksi akut/ kronik yang disebabkan parasit plasmodium yang menyerang eritrosit\nDiagnosis Banding\n-  Demam Dengue\n-  Demam Tifoid\n-  Leptospirosis\n-  Infeksi virus akut lainnya\nKomplikasi\n-  Malaria serebral\n-  Anemia berat\n-  Gagal ginjal akut\n-  Edema paru atau ARDS (Acute Respiratory Distress Syndrome)\n-  Hipoglikemia\n-  Gagal sirkulasi atau syok\n-  Perdarahan spontan dari hidung, gusi, alat pencernaan dan atau disertai kelainan laboratorik adanya gangguan koagulasi intravaskular\n-  Kejang berulang >2 kali per 24 jam pendingin pada hipertermia.\n-  Asidemia (pH darah <7.25)atau asidosis (biknat plasma < 15 mmol/L).\n-  Makroskopik hemoglobinuria karena infeksi malaria akut.\n-  Kejang berulang >2 kali per 24 jam Asidemia (pH darah <7.25)atau asidosis (biknat plasma < 15 mmol/L).\n-  Makroskopik hemoglobinuria karena infeksi malaria akut.",
            "i5": "Dewasa… Malaria Falciparum BB<60kg R/ Tab KDT DHA/DHP No. IX S.o.24h tab III p.c R/ Tab Primaquine 15 mg No. II S.o.24h tab II p.c BB≥60kg R/ Tab KDT DHA/DHP No. XII S.o.24h tab IV p.c R/ Tab Primaquine 15 mg No. III S.o.24h tab III p.c Malaria Vivax dan Ovale R/ Tab KDT DHA/DHP No. IX S.o.24.h. tab III. p.c R/ Tab Primakuin 15mg No. XIV S.o.24.h. tab I. p.c Malaria Malariae R/ Tab KDT DHA/DHP No. IX S.o.24.h. tab III. p.c Anak Malaria Falcifarum/ Knowlesi/ Mix DHP (3 hari) + primakuin (1 hari, dosis 0,25mg /kgBB) R/ Tab KDT DHA/DHP No. V S.o.24h tab 1½ p.c R/ Tab Primakuin No. I S.o.haust. tab ½ p.c Malaria Vivax dan Ovale DHP (3 hari) + primakuin (14 hari, dosis 0,25mg /kgBB) R/ Tab KDT DHA/DHP No. V S.o.24.h. tab 1½ . p.c R/ Tab Primakuin 15mg No. VII S.o.24.h. tab ½. p.c Malaria Malariae DHP (3 hari) tanpa primakuin R/ Tab KDT DHA/DHP No. V S.o.24.h. tab 1½ . p.c",
            "i6": "Edukasi\n-  Pada kasus malaria berat disampaikan kepada keluarga mengenai prognosis penyakitnya.\n-  Menghindari gigitan nyamuk dengan kelambu atau repellent.\n-  Menghindari aktivitas di luar rumah pada malam hari.\n-  Pengawasan minum obat hingga sembuh\nKriteria Rujuk\n-  Malaria dengan komplikasi\n-  Malaria berat, namun pasien harus terlebih dahulu diberi dosis awal Artemisinin atau Artesunat per Intramuskular atau Intravena dengan dosis awal 3,2 mg /kg BB.\nPrognosis dubia ad bonam",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "leptospirosis",
          "title": "Demam dan nyeri betis setelah banjir",
          "prompt": "Petani 42 tahun mengalami demam, mata merah, dan nyeri betis setelah bekerja di sawah tergenang.",
          "diagnosis": "Leptospirosis",
          "patient": {
            "Identitas dan pembuka": "Tn. Joko, 42 tahun. \"Sejak membersihkan sawah banjir saya demam dan betis sakit.\"",
            "Riwayat penyakit sekarang": [
              "Demam menggigil 5 hari, sakit kepala, mual.",
              "Nyeri betis/paha, mata merah, urine berkurang.",
              "Tanyakan ikterus, sesak, perdarahan, dan kesadaran."
            ],
            "Faktor risiko": [
              "Kontak air banjir tanpa alas kaki dan banyak tikus."
            ],
            "Sikap aktor": "Mengeluh saat betis ditekan."
          },
          "itemNotes": {
            "i1": "Keluhan Gejala\n-  Demam + menggigil\n-  Myalgia dan nyeri tekan pada betis, paha, pinggang\n-  Jaundice\n-  Mata merah\n-  Sakit kepala\n-  Anoreksia\n-  Mual, muntah\n-  Diare, nyeri abdomen\n-  Fotofobia\n-  Penurunan kesadaran\nFaktor Resiko\n-  AIr atau tanah yang terkontaminasi urine, darah, jaringan hewan yg terinfeksi (tikus)\n-  Musim hujan\n-  Kontak dengan sungai, danau, tanaman, sawah\n-  Kontak dengan dewan terinfeksi (tikus, sapi, kambing, dll)\n-  Bekerja sebagai petani tanpa mengenakan alas kaki, peternak",
            "i2": "TTV\n-  Demam febris\n-  Bradikardi relatif\nKondisi Umum\n-  Normal hingga penurunan kesadaran\nP. Kepala Inspeksi\n-  Mata Ikterus, konjungtiva suffusion (merah)\n-  Perdarahan gusi\n-  Ruam kulit (petekie, purpura)\nP. Abdomen Inspeksi, Auskultasi\n-  Normal Perkusi\n-  Hepatosplenomegaly Palpasi\n-  Hepatosplenomegaly\nP. Ekstremitas Look\n-  Jaundice/ kuning\n-  Edema Feel\n-  Nyeri tekan otot betis, paha, pinggang (Gastrocnemius squeeze pain) Move\n-  Keterbatasan ROM\nP. Limfonodi\n-  Limfadenopati\nP. Saraf Meningeal sign\n-  Kaku kuduk + (tambahan)",
            "i3": "CBC\n-  Leukositosis : 3000-26000/ mikroL\n-  Shift to the left\n-  Trombositopenia ringan\nUrine Rutin\n-  Sedimen urin : leukosit, eritrosit, dan hyaline atau granular\n-  Proteinuria\n-  Eritrosit naik\nSerologis - IGM Leptospira Macroscopic Slide Agglutination Test (MAT) Gold standar untuk cek IgM\n-  Minggu ke-2 sampai berbulan bulan\nPCR\n-  RNA ribosomal 16S, berbagai gen tipe liar patogen, dan gen yang bermutasi\n(MALDI-TOF) mass spectrometry",
            "i4": "GASTROINTESTINAL Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nLEPTOSPIROSIS (4A)\n-  Leptospirosis adalah penyakit infeksi yang disebabkan oleh Bakteri Leptospira interrogans\n-  Tikus adalah reservoir yang utama\n-  Kejadian leptospirosis lebih banyak ditemukan pada musim hujan. Diagnosis Banding\n-  Demam dengue\n-  Malaria\n-  Hepatitis virus\n-  Penyakit rickettsia\nKomplikasi\n-  Meningitis\n-  Distress respirasi\n-  Gagal ginjal karena renal interstitial tubular necrosis\n-  Gagal hati\n-  Gagal jantung",
            "i5": "Dewasa Antibiotik\n-  Doksisiklin 100 mg 1 kapsul tiap 12 jam, setelah makan, sampai habis R/ Caps. Doxycycline 100 mg No XIV S.o.12.h. Caps I. p.c (habiskan)\nParacetamol\n-  Paracetamol 500 mg 1 tablet x 3/ hari, hanya jika nyeri R/ tab Paracetamol 500 mg No. XX S. 3 d.d. Tab I p.c. p.r.n (jika demam)\nAntimual\n-  Domperidone 10 mg 3x sehari jika mual saja R/ tab. Domperidone 10 mg No. XX S.3.d.d tab I p.r.n. a.c. (jika mual)",
            "i6": "Edukasi\n-  Bagi kelompok berisiko tinggi tertular leptospirosis harus diberikan perlindungan berupa pakaian khusus yang melindungi dari kontak dengan bahan-bahan yang telah terkontaminasi dengan kemih binatang reservoir.\n-  Menyimpan makanan dan minuman dengan baik agar terhindar dari tikus\n-  Mencuci tangan dengan sabun sebelum makan\n-  Mencuci tangan, kaki serta bagian tubuh lainnya dengan sabun setelah bekerja di sawah/ kebun/ sampah/ tanah/ selokan dan tempat tempat yang tercemar lainnya.\nKriteria Rujuk\n-  Setelah penegakan diagnosis dan terapi awal, Pasien segera dirujuk ke pelayanan sekunder (spesialis penyakit dalam) yang memiliki fasilitas hemodialisa\nPROGNOSIS dubia ad bonam",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "gerd",
          "title": "Heartburn dan regurgitasi malam hari",
          "prompt": "Pasien mengalami panas retrosternal dan rasa asam di mulut yang memburuk setelah makan serta saat berbaring.",
          "diagnosis": "GERD",
          "patient": {
            "Identitas dan pembuka": "Ny. Lestari, 38 tahun. \"Dada terasa panas dan asam naik ke mulut kalau berbaring.\"",
            "Riwayat penyakit sekarang": [
              "Heartburn dan regurgitasi 2 bulan, terutama malam.",
              "Memburuk setelah makanan berlemak/pedas dan langsung tidur.",
              "Tidak ada nyeri saat aktivitas, keringat dingin, disfagia, melena, atau BB turun."
            ],
            "Faktor risiko": [
              "IMT berlebih, kopi, makan malam larut."
            ],
            "Sikap aktor": "Khawatir sakit jantung."
          },
          "itemNotes": {
            "i1": "Keluhan\n-  Rasa panas/ terbakar (heartburn) di retrosternal /epigastric, menjalar ke leher/ tenggorokan (laring-faring)\n-  sering di malam hari  ->  posisi berbaring\n-  Rasa mual & muntah\n-  Sesak nafas\n-  Rasa asam di mulut akibat regurgitasi\n-  Bau mulut (halitosis)\n-  Nyeri dada\n-  Membaik = makan\n-  Memburuk =\n  -  Diet faktor resiko (bawah)\n  -  posisi berbaring terlentang\nFaktor Resiko\n-  Kondisi = Obesitas, Usia > 40 tahun, Kehamilan\n-  Kebiasaan = Merokok, alkoholisme, pakaian ketat, pekerja angkat beban berat\n-  Diet = makanan berlemak, pedas, coklat, kopi, saos tomat, peppermint\n-  Obat = nitrat, teofilin, verapamil\n-  Penyakit = Hiatal hernia",
            "i2": "TTV - dalam batas normal\nKondisi Umum\n-  tampak kesakitan / nyeri epigastrium\nP. Abdomen (IAPEPA)\n-  Perkusi = bising usus\n-  Palpasi = nyeri tekan epigastrium",
            "i3": "PPI Test\n-  Dilakukan 7-14 hari\n-  Tujuan = Menegakkan diagnosis GERD\n-  jika PPI efektif  ->  (+) GERD\nEndoskopi Upper GI (GS)\n-  (+) = ditemukan mucosal break di esofagus\n\nKuesioner GERD-Q\n-  (+) GERD jika skor ≥8\n\nEKG\n-  Eksklusi angina pectoris",
            "i4": "Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Edukasi\nGERD (4A) (refluks ke esofagus karena tonus LES menurun) Diagnosis Banding\n-  Akalasia\n-  Ulkus peptikum\n-  Ulkus duodenum\n-  Pankreatitis\n-  Angina pektoris\n-  ACS (lansia)\n-  Dispepsia\nKomplikasi\n-  Esophagus = Esophagitis, ulkus, pendarahan, striktur, barrett's esophagus, adenokarsinoma,\n-  inflamasi faring & laring,\n-  aspirasi paru",
            "i5": "Dosis dewasa… PPI (GS)\n-  Omeprazole 2 x 20 mg / Lansoprazol 2 x 30 mg\n-  Durasi terapi = 4 minggu\n-  Lakukan PPI test di 1-2 minggu pertama, jika terbukti GERD (+)  ->  lanjutkan PPI hingga 4 w\n-  Diminum 1 jam sebelum makan\n-  Mekanisme = menghambat enzim H+/K+ ATPase (pompa proton) di sel parietal lambung  ->  mengurangi produksi asam lambung. R/ caps. Omeprazole 20 mg No. XIV S.2.d.d caps I a.c.\nProkinetik - Menguatkan LES dan motilitas GIT -\n-  Domperidone 10 mg 3x sehari jika mual saja\n-  Mekanisme : meningkatkan kontraksi otot lambung & mempercepat pengosongan lambung. R/ tab. Domperidone 10 mg No. XX S.3.d.d tab I p.r.n. a.c. (jika mual)\nH2 Blocker\n-  Indikasi = Jika tidak ada PPI\n-  H2 Blocker 2x / hari\n-  Cimetidine 2 x 400-800 mg / Ranitidine 2 x 150 mg / Famotidine 20 mg\nDosis anak PPI\n-  Omeprazole\n-  Anak < 12 tahun = dosis 1.2 dewasa\n-  Anak > 12 tahun = dewasa R/ caps. Omeprazole 10 mg No. XIV S.2.d.d caps I a.c.",
            "i6": "Edukasi\n-  ❌ stress\n-  ✅ Makan tepat waktu\n-  ❌ makan pedas, kopi, alkohol (lipofilik --> menghancurkan dinding lambung)\n-  ❌ makanan berlemak\n-  ✅ Makan porsi kecil\n-  ❌ obat aspirin\n-  ❌ merokok\n-  ✅ Turunkan BB (jika obesitas)\n-  ✅ Tidur min 2 - 4 jam setelah makan\nWarning Sign\n-  BB turun\n-  hematemesis/ melena\n-  Disfagia (sulit menelan)\n-  Odinofagia (sakit menelan)\n-  Anemia\nPrognosis Bonam (baik), tergantung kondisi pasien saat datang & pengobatan",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "gastritis",
          "title": "Nyeri epigastrium terkait NSAID",
          "prompt": "Pasien mengalami nyeri terbakar di epigastrium, mual, dan sering memakai ibuprofen.",
          "diagnosis": "Gastritis / dispepsia",
          "patient": {
            "Identitas dan pembuka": "Tn. Arif, 45 tahun. \"Ulu hati terasa perih, terutama setelah makan.\"",
            "Riwayat penyakit sekarang": [
              "Nyeri dan mual 1 minggu.",
              "Sering telat makan, minum kopi, dan memakai ibuprofen.",
              "Tidak ada hematemesis, melena, disfagia, atau BB turun."
            ],
            "Sikap aktor": "Tampak tidak nyaman tetapi stabil."
          },
          "itemNotes": {
            "i1": "Keluhan\n-  Nyeri & rasa panas/ terbakar di perut bagian atas/ epigastrik\n-  Memburuk jika makan (makan  ->  memicu HCL & Tripsin keluar)\n-  Rasa mual, muntah, & kembung\n-  Jika berat = hematemesis & melena\nFaktor Resiko\n-  Pola makan tidak baik = makan telat, makan pedas, porsi makan besar\n-  Sering minum kopi & teh\n-  Infeksi bakteri (H. pylori) atau parasit\n-  Obat analgesik & steroid (NSAID)\n-  Usia lanjut\n-  Alkoholisme\n-  Stress\n-  Penyakit = refluks empedu, autoimun, HIV/ AIDS, crohn's disease",
            "i2": "TTV - dalam batas normal\nKondisi Umum\n-  tampak kesakitan / nyeri epigastrium\nP. Kepala\n-  Konjungtiva anemis - pucat (jika gastritis kronis)\nP. Abdomen (IAPEPA)\n-  Auskultasi = bising usus naik\n-  Palpasi = nyeri tekan epigastrium",
            "i3": "Penunjang perlu jika gastritis kronis.. Darah rutin\n-  Mendeteksi anemia (Hb < 12)\n-  Mendeteksi antibodi H.Pylori\n-  Peradangan = CRP naik\nPPI Test\n-  Dilakukan 7-14 hari\n-  Menyingkirkan diagnosis GERD\nEndoskopi (GS)\n-  Melihat dinding gaster\n (kiri-gastritis, kanan-normal)\nInfeksi H.Pylori… Urea breath TesT\n\nStool PCR\n-  H. Pylori Stool Antigen (+)  ->  Infeksi H.Pylori\nRontgen Barium Enema\n-  Manilai erosi dinding lambung",
            "i4": "Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Edukasi\nGASTRITIS (4A)\n\n-  inflamasi lapisan mukosa & submukosa lambung akibat bakteri/ bahan iritan.\n-  Bersifat akut, kronik, difus dan lokal Diagnosis Banding\n-  Ulkus Gaster\n-  Ulkus duodenum\n-  GERD\n-  Kanker lambung\n-  Gastroenteritis\n-  Limfoma\n-  Kolesistitis\n-  Kolelitiasis\n-  Sarkoidosis\nKomplikasi\n-  Perdarahan saluran cerna atas\n-  Ulkus peptikum\n-  Perforasi lambung\n-  Anemia",
            "i5": "Non H.pylori - kombinasi ORA selama 7 hari, sebelum makan PPI\n-  Omeprazole 2 x20 mg / Lansoprazol 2 x30 mg\n-  Diminum 1 jam sebelum makan R/ caps. Omeprazole 20 mg No. XIV S.2.d.d caps I a.c.\nH2 Blocker\n-  H2 Blocker 2x / hari selama\n-  Cimetidine 2 x 400-800 mg / Ranitidine 2 x 150 mg / Famotidine 20 mg\n-  Diminum 1 jam sebelum makan R/ tab. Ranitidine 150 mg No. XIV S.2.d.d tab I a.c.\nAntasida\n-  Antasida 3 x 500 mg\n-  Diminum 1 jam sebelum makan R/ tab. Antasida 500 mg No. XXI S.3.d.d tab I a.c.\nInfeksi H.Pylori = kombinasi OCA - 1 PPI + 2 AB selama 14 hari PPI\n-  Omeprazole 2 x 20 mg / Lansoprazol 2 x 30 mg\n-  Diminum 1 jam sebelum makan R/ caps. Omeprazole 20 mg No. XXVIII S.2.d.d caps I a.c.\nAntibiotik\n-  Clarithromycin 2 x 500 mg\n-  Amoxicillin 2 x 1000 mg (sediaan 500)\n-  Diminum setelah makan agar tidak perih R/tab. Clarithromycin 500 mg No. XXVIII S.o. 12 h tab I p.c. (habiskan) R/tab. Amoxicillin 500 mg No. LVI S.o. 12 h tab II p.c. (habiskan)",
            "i6": "Edukasi\n-  ❌ makanan pemicu peningkatan asam lambung/ perut kembung = kopi, teh, pedas, kol\n-  ✅ Makan tepat waktu\n-  ✅ Makan sering dengan porsi kecil\nKriteria Rujuk\n-  5 hari pengobatan belum membaik\n-  Ada komplikasi\n-  Ada warning sign\nPrognosis Bonam (baik), tergantung kondisi pasien saat datang & pengobatan",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik Abdomen dewasa_FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;

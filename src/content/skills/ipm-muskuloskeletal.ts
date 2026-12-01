// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "muskuloskeletal",
      "title": "Muskuloskeletal",
      "scenario": "Anda adalah seorang dokter jaga di klinik. Seorang pasien datang dengan keluhan nyeri pada sendi/otot/tulang.",
      "tasks": [
        "Lakukan anamnesis!",
        "Lakukan pemeriksaan fisik muskuloskeletal yang relevan!",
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
            "0": "Peserta ujian TIDAK memfasilitasi pasien untuk menceritakan kesakitannya.",
            "1": "Peserta ujian memfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang TIDAK relevan\nATAU\nPertanyaan yang diajukan meliputi 1-2 jenis pertanyaan dibawah ini :\n1. Keluhan utama dan onset penyakit\n2. Gejala penyerta\n3. Riwayat penyakit dahulu\n4. Riwayat pengobatan\n5. Faktor risiko\n6. Faktor yang memperberat dan mengurangi keluhan\n7. Riwayat penyakit keluarga dan kondisi lingkungan\n8. Gaya hidup",
            "2": "Peserta ujian memfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang relevan\nPertanyaan yang diajukan meliputi 3-4 jenis pertanyaan dibawah ini :\n1. Keluhan utama dan onset penyakit\n2. Gejala penyerta\n3. Riwayat penyakit dahulu\n4. Riwayat pengobatan\n5. Faktor risiko\n6. Faktor yang memperberat dan mengurangi keluhan\n7. Riwayat penyakit keluarga dan kondisi lingkungan\n8. Gaya hidup",
            "3": "Peserta ujian memfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang relevan\nPertanyaan yang diajukan meliputi 5-8 jenis pertanyaan dibawah ini :\n1. Keluhan utama dan onset penyakit\n2. Gejala penyerta\n3. Riwayat penyakit dahulu\n4. Riwayat pengobatan\n5. Faktor risiko\n6. Faktor yang memperberat dan mengurangi keluhan\n7. Riwayat penyakit keluarga dan kondisi lingkungan\n8. Gaya hidup"
          }
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Fisik",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan pemeriksaan fisik yang sesuai dengan masalah klinik pasien",
            "1": "Peserta ujian TIDAK melakukan pemeriksaan fisik yang relevan dengan masalah klinik pasien\nATAU\nTIDAK melakukan dengan benar seluruh pemeriksaan fisik berikut:\n1. Kesan Umum\n2. Px St lokalis Inspeksi\n3. Px St lokalis Palpalsi\n4. Px St lokalis Movement\n5. Px St lokalis Measurement\n6. Membandingkan kaki kanan dan kiri",
            "2": "Peserta ujian melakukan dengan benar 1-2 pemeriksaan fisik yang relevan berikut:\n1. Kesan Umum\n2. Px St lokalis Inspeksi\n3. Px St lokalis Palpalsi\n4. Px St lokalis Movement\n5. Px St lokalis Measurement\n6. Membandingkan kaki kanan dan kiri",
            "3": "Peserta ujian melakukan dengan benar 3-4 pemeriksaan fisik yang relevan berikut:\n1. Kesan Umum\n2. Px St lokalis Inspeksi\n3. Px St lokalis Palpalsi\n4. Px St lokalis Movement\n5. Px St lokalis Measurement\n6. Membandingkan kaki kanan dan kiri"
          }
        },
        {
          "id": "i3",
          "name": "Mengusulkan diagnosis dan diagnosis banding",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian salah/tidak dapat menentukan diagnosis utama dan diagnosis banding",
            "1": "Peserta ujian meyebutkan salah satu penyakit berikut sebagai kemungkinan diagnosis",
            "2": "Peserta ujian meyebutkan dua penyakit dibawah ini sebagai kemungkinan diagnosis",
            "3": "Peserta ujian meyebutkan tiga penyakit dibawah ini sebagai kemungkinan diagnosis"
          }
        },
        {
          "id": "i4",
          "name": "Mengusulkan Pemeriksaan Penunjang",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian TIDAK meminta pemeriksaan penunjang",
            "1": "Peserta mengajukan salah satu pemeriksaan penunjang",
            "2": "Peserta mengajukan 2 pemeriksaan penunjang",
            "3": "Peserta mengajukan 3 pemeriksaan penunjang"
          }
        },
        {
          "id": "i5",
          "name": "Tatalaksana farmakoterapi",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian memilih obat yang tidak tepat",
            "1": "Peserta ujian memilih obat dengan menerapkan beberapa prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga",
            "2": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga\nTETAPI tidak menuliskan resep dengan lengkap",
            "3": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga\nDAN\nmenuliskan resep dengan lengkap dan benar."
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
          "id": "oa-knee",
          "title": "Nyeri lutut mekanik pada usia lanjut",
          "prompt": "Perempuan 64 tahun mengalami nyeri lutut saat berjalan yang membaik dengan istirahat.",
          "diagnosis": "Osteoartritis lutut",
          "patient": {
            "Identitas dan pembuka": "Ny. Sri, 64 tahun. \"Lutut sakit kalau jalan atau naik tangga.\"",
            "Riwayat penyakit sekarang": [
              "Nyeri 1 tahun, kaku pagi kurang 30 menit.",
              "Krepitasi dan gerak terbatas.",
              "Tidak ada serangan merah-panas mendadak atau demam."
            ],
            "Faktor risiko": [
              "Obesitas dan pekerjaan banyak berdiri."
            ],
            "Sikap aktor": "Berjalan perlahan dengan antalgic gait."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Nyeri sendi\n-  Hambatan gerakan sendi\n-  Kaku pagi hari (morning stiffness)\n-  Krepitasi\n-  Pembesaran sendi\n-  Perubahan gaya berjalan\n-  Makin nyeri saat aktivitas\n-  Nyeri reda saat istirahat\n-  Predileksi : lutut, pinggul, tangan\nFaktor Resiko\n-  Usia > 60 tahun\n-  Wanita usia > 50 tahun/ menopause\n-  kegemukan/ obesitas\n-  Pekerjaan berat, menggunakan satu sendi terus menerus",
            "i2": "TTV - dalam batas normal -\nKondisi Umum\n-  Tampak Nyeri dan bengkak pada sendi\nP. Muskuloskeletal Look\n-  Akut : ada tanda inflamasi : rubor, tumor, calor\n-  Kronik\n  -  Deformitas sendi i. Knee joint = genu varum ii. Hand = heberden node, bouchard node\n Feel\n-  Akut : ada tanda inflamasi : rubor, tumor, calor\n-  Kronik\n  -  Krepitasi\n  -  Teraba osteofit Move\n-  Nyeri\n-  Keterbatasan gerak, ROM turun",
            "i3": "MUSKULOSKELETAL Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nOA (4A) (Osteoarthritis)\n-  Kerusakan kartilago sendi\n-  Deformitas sendi bersifat permanen\n-  Penyakit degeneratif\nDiagnosis Banding\n-  GA\n-  RA\nKomplikasi\n-  Deformitas Permanen",
            "i4": "X-Ray\n-  Penyempitan celah sendi\n-  Osteofit\n-  Kista subkondral\n-  Sklerosis subkondral\n\nLaboratorium - dalam batas normal - Eksklusi kemungkinan lain\nArthrocentesis - dalam batas normal - Eksklusi kemungkinan lain",
            "i5": "NSAID\n-  Natrium diklofenak 50 mg 1 tablet x 2 / hari, setelah makan, jika nyeri R/ tab Natrium Diclofenac 50 mg No X S. 2 d.d. Tab I p.c. p.r.n. (jika nyeri)",
            "i6": "Edukasi Modifikasi gaya hidup\n-  Menurunkan BB\n-  Melatih pasien menggunakan sendi yang sakit\nKriteria Rujuk\n-  Jika ada efusi sendi\n-  Nyeri tidak teratasi\n-  Komplikasi terapi COX 1\n-  Ada Komorbiditas\nPrognosis Tidak mengancam jiwa namun mengganggu fungsi sehari2 dan sering kambuh",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "acute-gout",
          "title": "Podagra akut setelah makanan tinggi purin",
          "prompt": "Laki-laki 51 tahun mengalami nyeri sangat hebat, merah, dan bengkak pada pangkal ibu jari kaki sejak malam.",
          "diagnosis": "Gout arthritis akut",
          "patient": {
            "Identitas dan pembuka": "Tn. Eko, 51 tahun. \"Selimut menyentuh kaki saja sakit sekali.\"",
            "Riwayat penyakit sekarang": [
              "Onset mendadak malam, monoartritis MTP-1.",
              "Merah, panas, bengkak, pernah serangan serupa."
            ],
            "Faktor risiko": [
              "Obesitas, hipertensi, jeroan/alkohol, diuretik tiazid."
            ],
            "Sikap aktor": "Meringis dan menolak sendi digerakkan."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Sendi bengkak\n-  Nyeri sendi mendadak, malam hari\n-  Bengkak disertai panas dan kemerahan\n-  Demam, menggigil, nyeri badan\n-  Jika serangan pertama, hanya pada 1 sendi dan membaik dlm 3-10 hari\nFaktor Resiko\n-  Usia tua\n-  Obesitas\n-  Alkohol\n-  Hipertensi\n-  Gangguan fungsi ginjal\n-  Penyakit metabolik\n-  Diet BENJOL : Bayam, Emping, Nangka, Jeroan, Otak, Lemak\n-  Obat : aspirin dosis rendah, diuretik, obat TBC (Pyrazinamid)",
            "i2": "TTV - dalam batas normal -\nKondisi Umum\n-  Tampak Nyeri dan bengkak pada sendi\nP. Muskuloskeletal Look\n-  Akut : ada tanda inflamasi : rubor, tumor, calor, nyeri\n-  Kronik\n\n  -  Tofus\n  -  Sekret putih kapur\n  -  Deformitas sendi Feel\n-  Akut : ada tanda inflamasi : rubor, tumor, calor\n-  Kronik\n  -  Tophus\n  -  Nodul teraba Move\n-  Nyeri\n-  Keterbatasan gerak",
            "i3": "MUSKULOSKELETAL Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nGA (4A) (Gout Arthritis)\n-  Radang sendi akibat deposisi kristal monosodium urat pada jaringan sekitar sendi\n-  Kadar asam urat darah tinggi pria >7mg/dl dan wanita >6 mg/ dl\n-  Akibat peningkatan produksi atau penurunan pembuangan / kombinasi\nDiagnosis Banding\n-  Sepsis arthritis\n-  RA\n-  OA\nKomplikasi\n-  Batu ginjal\n-  Gagal ginjal",
            "i4": "X-Ray\n-  Akut : pembengkakan asimetris pada sendi\n-  Kronik\n  -  Kista subkortikal tanpa erosi\n  -  Tofus soft tissue\n  -  Punched out lytic bone lesion\n  -  Intra osseous bone lesion\n\nLaboratorium\n-  Asam urat serum dan urin\n  -  Laki : > 7 mg/dl\n  -  Wanita > 6 mg/dl\nArthrocentesis\n\n  -  kristal monosodium urat\n  -  berbentuk jarum birefringent negatif\n  -  Warna kuning\n-  Analisis cairan sendi\n  -  Leukosit 5000-80.000",
            "i5": "NSAID\n-  Natrium diklofenak 50 mg 1 tablet x 2 / hari, setelah makan, jika nyeri R/ tab Natrium Diclofenac 50 mg No X S. 2 d.d. Tab I p.c. p.r.n. (jika nyeri)\nKolkisin\n-  Dosis awal Kolkisin 1 tablet 1 mg\n-  Setelah 1 jam, dosis lanjutan kolkisin 1 tablet 0,5 mg\n-  Jika masih nyeri, lanjutkan kolkisin 0,5 mg 1 tablet setelah 8 jam R/ tab Kolkisin 1 mg No. I S. haust R/ tab Kolkisin 0,5 mg No. X S. 0.8.h. Tab I p.c. p.r.n. (jika nyeri) diminum setelah 1 jam minum pertama, lalu jika masih nyeri minum lagi setelah 8 jam\nAllopurinol\n-  Obat penurun asam urat\n-  Allopurinol 100 mg 1 tablet x 1/ hari, setelah makan R/ tab Allopurinol 100 mg No. X S. 1 d.d. Tab I p.c.",
            "i6": "Edukasi Modifikasi Gaya hidup\n-  Minum 8-10 gelas/ hari\n-  Jaga BMI ideal\n-  Hindari alkohol\n-  Diet rendah purin, hindari BENJOL\nKriteria Rujuk\n-  Komplikasi / Penyakit Komorbid\n-  Nyeri tidak teratasi\n-  Rujuk ke PD\nPrognosis bonam/ baik",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik Muskuloskeletal FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;

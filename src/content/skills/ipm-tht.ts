// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "tht",
      "title": "THT (Telinga Hidung Tenggorok)",
      "scenario": "Anda adalah seorang dokter jaga di klinik. Seorang pasien datang dengan keluhan pada telinga/hidung/tenggorokan.",
      "tasks": [
        "Lakukan anamnesis!",
        "Lakukan pemeriksaan fisik THT yang relevan!",
        "Tentukan diagnosis dan diagnosis banding!",
        "Tentukan tatalaksana non-farmakoterapi!",
        "Tentukan tatalaksana farmakoterapi!",
        "Sampaikan edukasi!"
      ],
      "items": [
        {
          "id": "i1",
          "name": "Anamnesis",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak menanyakan keluhan utama",
            "1": "Peserta ujian menanyakan keluhan utama dan 1-2 POIN dari pernyataan di bawah ini:\n1. Riwayat penyakit sekarang\n2. Riwayat pengobatan sebelumnya\n3. Riwayat penyakit dahulu\n4. Riwayat keluarga\n5. Faktor-faktor sosial, ekonomi dan budaya yang berhubungan",
            "2": "Peserta ujian menanyakan keluhan utama dan 3-4 POIN dari pernyataan di bawah ini:\n1. Riwayat penyakit sekarang\n2. Riwayat pengobatan sebelumnya\n3. Riwayat penyakit dahulu\n4. Riwayat keluarga\n5. Faktor-faktor sosial, ekonomi dan budaya yang berhubungan",
            "3": "Peserta ujian menanyakan keluhan utama dan di bawah ini secara lengkap:\n1. Riwayat penyakit sekarang\n2. Riwayat pengobatan sebelumnya\n3. Riwayat penyakit dahulu\n4. Riwayat keluarga\n5. Faktor-faktor sosial, ekonomi dan budaya yang berhubungan"
          }
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Fisik",
          "weight": 1,
          "descriptors": {
            "0": "Peserta tidak melakukan pemeriksaan fisik sesuai masalah klinik pasien",
            "1": "Peserta melakukan pemeriksaan fisik sesuai masalah klinik pasien dengan menerapkan salah satu prinsip sebagai berikut :\n1. Tidak menggunakan teknik dan peralatan yang benar.\n2. Tidak sistematis/runut\n3. Melakukan pemeriksaan THT dengan lengkap meliputi :\n• Posisi duduk oblik dengan pasien\n• Hidung: Inspeksi, palpasi hidung dan sinus, rhinoskopi anterior,\n• Telinga: inspeksi, palpasi telinga dan otoskopi\n• Tenggorok: inspeksi dan pemeriksaan orofaring",
            "2": "Peserta melakukan pemeriksaan fisik sesuai masalah klinik pasien dengan menerapkan 2 dari 3 prinsip sebagai berikut dengan baik dan benar:\n1. Menggunakan teknik dan peralatan yang benar.\n2. Tidak sistematis/runut atau tidak lengkap\n3. Melakukan pemeriksaan THT dengan lengkap meliputi :\n• Posisi duduk oblik dengan pasien\n• Hidung: Inspeksi, palpasi hidung dan sinus, rhinoskopi anterior,\n• Telinga: inspeksi, palpasi telinga dan otoskopi\n• Tenggorok: inspeksi dan pemeriksaan orofaring",
            "3": "Peserta melakukan pemeriksaan fisik sesuai masalah klinik pasien dengan menerapkan seluruh prinsip sebagai berikut :\n1. Menggunakan teknik dan peralatan yang benar\n2. Sistematis/runut\n3. Melakukan pemeriksaan THT dengan lengkap meliputi :\n• Posisi duduk oblik dengan pasien\n• Hidung: Inspeksi, palpasi hidung dan sinus, rhinoskopi anterior,\n• Telinga: inspeksi, palpasi telinga dan otoskopi\n• Tenggorok: inspeksi dan pemeriksaan orofaring"
          }
        },
        {
          "id": "i3",
          "name": "Menentukan diagnosis dan diagnosis banding",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak dapat menentukan diagnosis dan diagnosis banding",
            "1": "Peserta dapat menetapkan DIAGNOSIS KLINIS TIDAK LENGKAP (Tidak menyebutkan hidung kanan/kiri).\n1. Diagnosis Klinis\n2. Diagnosis Banding (Minimal 2)",
            "2": "Peserta HANYA dapat menetapkan:\nDIAGNOSIS KLINIS dan SALAH SATU DIAGNOSIS BANDING dengan benar.\n1. Diagnosis Klinis\n2. Diagnosis Banding (Minimal 2)",
            "3": "Peserta ujian menetapkan diagnosis dan diagnosis banding yang lengkap, sesuai dengan masalah klinik pasien\n1. Diagnosis Klinis\n2. Diagnosis Banding (Minimal 2)"
          }
        },
        {
          "id": "i4",
          "name": "Tatalaksana non farmakoterapi",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan tatalaksana nonfarmakoterapi",
            "1": "Peserta ujian MAMPU MEMILIH TATALAKSANA TETAPI DENGAN TEKNIK TIDAK TEPAT",
            "2": "Peserta ujian MEMILIH TATALAKSANA DENGAN TEPAT dan SALAH SATU di bawah in tetapi tekniknya salah/tidak lengkap/runut:",
            "3": "Peserta ujian MEMILIH TATALAKSANA DENGAN TEPAT, TEKNIK BENAR, LENGKAP DAN RUNUT:\n• Menyiapkan alat dan bahan:\n✓ Headlamp\n✓ Sarung tangan/alcuta\n✓ Pinset bayonet/tang tampon\n✓ Spekulum hidung\n✓ Spatel tongue\n✓ Vasokonstriktor lokal seperti adrenalin 1:10.000/Oxymetazoline spray\n✓ Agen kaustik kemikal seperti AgNO3/TCA/Albotil\n✓ Kassa gulung yang telah dilumuri salep antibiotik/vaselin\n✓ Kassa dan plaster\n✓ Kidney Basin\n✓ Folley cateter (disiapkan jika diperlukan tampon posterior)\n• Posisi pasien duduk\n• Menggunakan spekulum hidung untuk identifikasi pendarahan\n• Setelah pendarahan teridentifikasi, melakukan pemberian lokal vasokonstriktor /kaustik menggunakan lidi kapas/cotton bud dengan AgNo3/TCA/albotil\n• Melakukan pemasangan tampon anterior padat ketika masih belum berhenti setelah penanganan dengan vasokonstriktor lokal dan agen kaustik kemikal\n• Melakukan evaluasi orofaring dengan spatel tongue apakah masih terdapat perdarahan aktif dan apakah kassa tidak menjuntai"
          }
        },
        {
          "id": "i5",
          "name": "Tatalaksana farmakoterapi",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian sama sekali tidak memberikan tatalaksana farmakoterapi",
            "1": "Peserta ujian memberikan salah satu tatalaksana farmakoterapi dengan dosis tidak benar",
            "2": "Peserta ujian memberikan salah satu tatalaksana farmakoterapi dengan dosis yang benar",
            "3": "Peserta ujian memberikan tatalaksana farmakoterapi secara lengkap dan dosis yang benar"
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
            "3": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan seluruh prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien\n• Hindari mengorek-ngorek hidung\n• Tindakan pertama saat terjadi mimisan dirumah (posisi duduk, hidung dipencet selama 5-10 menit)\n• Segera berobat jika mimisan masih berlanjut"
          }
        },
        {
          "id": "i7",
          "name": "Perilaku profesional",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak meminta izin secara lisan dan sama sekali tidak melakukan poin berikut:\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "1": "Meminta izin secara lisan dan 1-2 poin berikut :\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan",
            "2": "Meminta izin secara lisan dan 3 poin berikut:\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan",
            "3": "Meminta izin secara lisan dan melakukan di bawah ini secara lengkap:\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan"
          }
        }
      ],
      "cases": [
        {
          "id": "aom",
          "title": "Anak demam dan nyeri telinga setelah ISPA",
          "prompt": "Anak 7 tahun mengalami demam dan nyeri telinga kanan hebat setelah lima hari batuk pilek.",
          "diagnosis": "Otitis media akut stadium supurasi",
          "patient": {
            "Identitas dan pembuka": "An. Raka, 7 tahun. \"Telinga kanan sakit sekali.\" Ibu membantu menjawab.",
            "Riwayat penyakit sekarang": [
              "ISPA 5 hari, lalu otalgia, demam, pendengaran turun.",
              "Belum ada otore, bengkak mastoid, vertigo, atau wajah mencong."
            ],
            "Faktor risiko": [
              "Paparan asap rokok dan ISPA berulang."
            ],
            "Sikap aktor": "Rewel dan memegang telinga."
          },
          "itemNotes": {
            "i1": "Keluhan (Sesuai stadium) Oklusi Tuba\n\n-  Telinga terasa penuh,\n-  otalgia (nyeri),\n-  pendengaran berkurang\n-  (-) demam\nHiperemis & Supurasi\n\n-  Telinga terasa penuh,\n-  otalgia parah (nyeri intens),\n-  pendengaran berkurang,\n-  demam,\n-  Anak = rewel, gelisah (bayi/anak), muntah, nafsu makan hilang,\nPerforasi\n-  Otorrhea (Keluar sekret dari liang telinga),\n-  demam turun,\n-  nyeri berkurang\nResolusi Setelah sekret keluar,\n-  intensitas keluhan berkurang (suhu turun, nyeri reda/ bayi tenang). Jika perforasi permanen,\n-  pendengaran tetap berkurang\nFaktor Resiko\n-  Bayi & anak\n-  Riwayat ISPA/ ISPA berulang\n-  Menyusu dari botol posisi berbaring terlentang\n-  Kelainan kongenital : sumbing langit2, sindrom down\n-  Paparan asap rokok\n-  Alergi\n-  Tingkat sosio ekonomi rendah",
            "i2": "TTV\n-  Suhu naik - demam\nKondisi Umum\n-  Pasien tampak memegang telinga - nyeri\nPem. Telinga Umum\n-  Inspeksi : kemerahan, bengkak, ada discharge keluar telinga\n-  Palpasi : nyeri tekan, pembengkakan\nPem. Otoskopi (melihat MT - Membran Timpani) Oklusi Tuba\nMT pucat/ suram, retraksi, dan refleks cahaya (cone of lights) hilang\n\nHiperemis\nMT hiperemis & edema\n\nSupurasi MT menonjol (bulging) ke arah luar (bulging), edema hebat pada mukosa telinga, secret purulen berwarna kekuningan\n\nPerforasi Perforasi membran timpani Liang telinga luar basah/ dipenuhi sekret\nResolusi Membran timpani perforasi/ ruptus/ utuh Sekret di liang telinga sudah berkurang/ kering\n\nPem. Penala/ Garpu tala Tuli konduktif\n-  tes rinne (-)\n-  tes schwabach memendek pd telinga yg sakit\n-  Tes weber lateralisasi ke telinga yg sakit",
            "i3": "THT\nKarakteristik & Anamnesis\nPemeriksaan Fisik\nPemeriksaan Penunjang\nTatalaksana\nFarmakologi Non Farmakologi\nOTITIS MEDIA AKUT (OMA) - 4A (infeksi akibat penumpukan cairan / peradangan di sebagian atau seluruh mukosa telinga tengah, tuba eustachius, antrum mastoid, & sel2 mastoid yang terjadi kurang dari 3 minggu) Diagnosis Banding\n-  Otitis media serosa akut\n-  Otitis eksterna\nKomplikasi\n-  Komplikasi intra-temporal : labrinitis, paresis nervus fascialis, petrositis, hydrocephalus otik\n-  Komplikasi ekstra-temporal/ intrakranial : abses subperiosteal, abscess epidural, abses perisinus, abscess subdural, abses otak, meningitis, trombosis sinus lateral, sereberitis",
            "i4": "Sesuai stadium.. Oklusi Tuba\nAntibiotik - Amoksisilin R/tab Amoksisilin 500 mg No X S.o.8.h tab I p.c.\nTetes Hidung HCL Efedrin 1%\n-  Tetes hidung 3x 2 tetes tiap lubang hidung / hari\n-  Gtt (guttae= tetes)\n-  nd/ns = nasal dextra & sinistra R/nasal drop HCL Ephedrine 1% fl No I S.3.d.d gtt II nd/ns\nParasetamol R/tab Paracetamol 500 mg No X S.3 d.d tab 1 p.c. p.r.n. (jika demam)\nHiperemis\nSupurasi\nPerforasi Cuci Telinga H2O2 3%\n-  Larutan untuk mencuci telinga\n-  Cara = tetes telinga 3 x 4 tetes tiap lubang telinga/ hari\n-  Gtt (guttae= tetes)\n-  as/ad = auris dextra & sinistra R/solutio Hydrogen peroxide 3% lag No. I S.3 d.d gtt IV. as/ad\nAntibiotik - Tetes Telinga Ofloxacin 3%\n-  Antibiotik berupa tetes telinga\n-  Cara = tetes telinga 5 tetes tiap lubang telinga, diteteskan tiap 12 jam\n-  as/ad = auris dextra & sinistram R/ear drop Ofloxacin 3% lag No I S. o.12.h gtt V as/ad (10 hari)\nResolusi Antibiotik - Amoksisilin R/tab Amoksisilin 500 mg No XX S.o.8.h tab I p.c (1 minggu)",
            "i5": "Sesuai stadium.. Oklusi Tuba\nAntibiotik - Amoksisilin R/tab Amoksisilin 500 mg No X S.o.8.h tab I p.c.\nTetes Hidung HCL Efedrin 1%\n-  Tetes hidung 3x 2 tetes tiap lubang hidung / hari\n-  Gtt (guttae= tetes)\n-  nd/ns = nasal dextra & sinistra R/nasal drop HCL Ephedrine 1% fl No I S.3.d.d gtt II nd/ns\nParasetamol R/tab Paracetamol 500 mg No X S.3 d.d tab 1 p.c. p.r.n. (jika demam)\nHiperemis\nSupurasi\nPerforasi Cuci Telinga H2O2 3%\n-  Larutan untuk mencuci telinga\n-  Cara = tetes telinga 3 x 4 tetes tiap lubang telinga/ hari\n-  Gtt (guttae= tetes)\n-  as/ad = auris dextra & sinistra R/solutio Hydrogen peroxide 3% lag No. I S.3 d.d gtt IV. as/ad\nAntibiotik - Tetes Telinga Ofloxacin 3%\n-  Antibiotik berupa tetes telinga\n-  Cara = tetes telinga 5 tetes tiap lubang telinga, diteteskan tiap 12 jam\n-  as/ad = auris dextra & sinistram R/ear drop Ofloxacin 3% lag No I S. o.12.h gtt V as/ad (10 hari)\nResolusi Antibiotik - Amoksisilin R/tab Amoksisilin 500 mg No XX S.o.8.h tab I p.c (1 minggu)",
            "i6": "Edukasi\n-  Obatnya rutin digunakan/ diminum\n-  Jangan mengorek kuping dengan besi (resiko melukai telinga) , cotton bud (kotorannya masuk lebih dalam)\n-  Jangan menggunakan headset/ earphone dahulu\nKriteria Rujuk\n-  Jika indikasi miringotomi\n-  Jika ada komplikasi OMA\nPrognosis Baik\n-  Ad vitam (bonam)\n-  ad functionam (bonam)\n-  ad sanationam (bonam)",
            "i7": "Menilai informed consent, kenyamanan pasien, kehati-hatian penggunaan alat THT, prioritas tindakan, dan pengenalan keterbatasan."
          }
        },
        {
          "id": "epistaxis",
          "title": "Mimisan anterior setelah mengorek hidung",
          "prompt": "Remaja 16 tahun mengalami perdarahan dari lubang hidung kiri setelah mengorek hidung.",
          "diagnosis": "Epistaksis anterior",
          "patient": {
            "Identitas dan pembuka": "An. Aldi, 16 tahun. \"Hidung berdarah setelah saya korek.\"",
            "Riwayat penyakit sekarang": [
              "Darah keluar dari depan selama 10 menit.",
              "Tidak dominan ke tenggorok dan tanpa trauma kepala.",
              "Tidak ada antikoagulan, mudah memar, atau hipertensi."
            ],
            "Faktor risiko": [
              "Udara kering dan kebiasaan mengorek hidung."
            ],
            "Sikap aktor": "Cemas sambil memegang hidung."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Keluar darah dari hidung / riwayat keluar darah dri hidung Khas\n-  Lokasi keluar : depan rongga hidung/ tenggorokan\n-  Volume darah\n-  Frekuensi\n-  durasi/ lama perdarahan\nFaktor Resiko\n-  Trauma\n-  Penyakit di hidung : rinosinusitis, rinitis alergi\n-  Penyakit sistemik : kelainan pembuluh darah, nefritis kronis, demam berdarah dengue\n-  Riwayat obat : NSAID, aspirin, warfarin, heparin, ticlopidine, semprot hidung kortikosteroid\n-  Tumor di hidung, sinus paranasal, nasofaring\n-  Kelainan kongenital \" hereditary hemorrhagic telangiectasia/ osler's disease\n-  Deviasi septum\n-  Lingkungan : tinggal di area tinggi, tekanan udara rendah, udara kering\n-  Kebiasaan mengupil terlalu dalam",
            "i2": "TTV - dalam batas normal - Eksklusi hipertensi\nKondisi Umum\n-  Perdarahan di hidung, pasien memegangi hidung\nP. Hidung Rinoskopi Anterior\n\n-  Alat : spekulum hidung\n-  Lihat dari anterior - posterior\n-  Vestibulum  ->  mukosa hidung  ->  septum nasi  ->  dinding lateral hidung  ->  konka inferior Rinoskopi Posterior\n\n-  Alat : cermin rinoskopi posterior\n-  Periksa nasofaring\n-  utk menyingkirkan kemungkinan neoplasma",
            "i3": "THT Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Komprehensif Edukasi\nEPISTAKSIS (4A)\n-  Pendarahan Mengalir keluar dari hidung dari rongga hidung/ nasofaring\n-  Bukan penyakit, namun gejala\nKlasifikasi Epistaksis anterior\n-  Dari plexus kiesselbach  ->  Sering pada anak2\n-  Dari arteria ethmoidalis anterior\n-  Perdarahan spontan, bisa berhenti sendiri dengan tindakan sederhana Epistaksis posterior\n-  Dari arteri sphenopalatina/ a. Ethmoidalis posterior\n-  Sering pada orang dewasa hipertensi, arteriosklerosis, penyakit kardiovaskular\n-  Pendarahan hebat, jarang berhenti spontan\nDiagnosis Banding\n-  Hemoptisis\n-  Varises esofagus yg berdarah\n-  Pendarahan basis cranii\n-  Karsinoma nasofaring\n-  Angiofibroma hidung\nKomplikasi\n-  Pemasangan tampon anterior  ->  Sinusitis karena ostium sinus tersumbat dan sumbatan duktus lakrimal\n-  Pemasangan tampon posterior  ->  Otitis media, hemotympanum, laserasi palatum mole\n-  Syok dan anemia akibat pendarahan hebat",
            "i4": "Hentikan Perdarahan\n-  Perbaiki posisi ke duduk, kepala ditegakkan, cuping hidung ditekan ke septum 3-5 menit (metode trotter) Jika sudah berhenti\n-  bersihkan/ suction cairan/sekret dengan spekulum hidung Jika tidak berhenti\n-  Kapas dibasahi anestesi lokal dimasukkan ke hidung\n-  Larutan anestesi lokal : 2 cc lidocaine 2% + 0,2 cc larutan adrenalin 1/1000\n-  Tujuan : menghilangkan rasa sakit + vasokontriksi pembuluh darah\n-  Durasi : 10 -15 menit lalu evaluasi dan keluarkan Epistaksis Anterior\n-  Lidi kapas dibasahi larutan nitras argenti (AgNO3) 15-25% atau asam trikloroasetat (TCA) 10%\n-  Lalu, Salep antibiotik Jika kaustik perdarahan anterior\n-  Tampon anterior dengan kapas/ kasa atau atau Tampon rol dibuat kasa menyerupai pita dengan lebar <0,5\n-  Diberi vaselin + betadine + antibiotik\n-  Durasi tampon = 2x 24 jam Epistaksis Posterior\n-  Tampon Bellocq harus menutupi koana",
            "i5": "Hentikan Perdarahan\n-  Perbaiki posisi ke duduk, kepala ditegakkan, cuping hidung ditekan ke septum 3-5 menit (metode trotter) Jika sudah berhenti\n-  bersihkan/ suction cairan/sekret dengan spekulum hidung Jika tidak berhenti\n-  Kapas dibasahi anestesi lokal dimasukkan ke hidung\n-  Larutan anestesi lokal : 2 cc lidocaine 2% + 0,2 cc larutan adrenalin 1/1000\n-  Tujuan : menghilangkan rasa sakit + vasokontriksi pembuluh darah\n-  Durasi : 10 -15 menit lalu evaluasi dan keluarkan Epistaksis Anterior\n-  Lidi kapas dibasahi larutan nitras argenti (AgNO3) 15-25% atau asam trikloroasetat (TCA) 10%\n-  Lalu, Salep antibiotik Jika kaustik perdarahan anterior\n-  Tampon anterior dengan kapas/ kasa atau atau Tampon rol dibuat kasa menyerupai pita dengan lebar <0,5\n-  Diberi vaselin + betadine + antibiotik\n-  Durasi tampon = 2x 24 jam Epistaksis Posterior\n-  Tampon Bellocq harus menutupi koana",
            "i6": "Edukasi\n-  Identifikasi penyebab ~ mencegah berulang\n-  Kontrol tekanan darah jika hipertensi\n-  Hindari membuang lendir dari hidung terlalu keras\n-  Hindari memasukkam benda keras ke hidung (anak)\n-  Batasi penggunaan obat2 yang meningkatkan perdarahan : aspirin/ ibuprofen\n-  Hindari mengorek hidung\n-  Tatalaksana awal jika mimisan di rumah : duduk, pencet hidung 5-10 menit\n-  Segera ke dokter jika mimisan belum berhenti\nKriteria Rujuk\n-  Jika curiga sinusitis perlu pemeriksaan radiologi\n-  Perlu endoskopi\n-  Curiga tumor\n-  Epistaksis berulang/ masif\nPrognosis bonam/ baik",
            "i7": "Menilai informed consent, kenyamanan pasien, kehati-hatian penggunaan alat THT, prioritas tindakan, dan pengenalan keterbatasan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik THT FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;

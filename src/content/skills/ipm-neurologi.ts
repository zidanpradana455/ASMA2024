// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "neuro",
      "title": "Neurology",
      "scenario": "Anda adalah seorang dokter jaga. Seorang pasien datang dengan keluhan neurologis.",
      "tasks": [
        "Lakukan anamnesis!",
        "Lakukan pemeriksaan fisik neurologis yang relevan!",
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
            "0": "Mahasiswa tidak melakukan anamnesis",
            "1": "Peserta ujian melakukan anamnesis hanya mengenai keluhan utama dan riwayat penyakit sekarang.",
            "2": "Peserta ujian melakukan anamnesis terinci minimal 2 (dua) poin di bawah:\n1. Keluhan utama dan riwayat penyakit sekarang\n2. Perjalanan penyakit\n3. Riwayat penyakit dahulu\n4. Riwayat penyakit keluarga\n5. Faktor risiko dan pola hidup",
            "3": "Peserta ujian melakukan anamnesis minimal 4 (empat) dari 5 (lima) poin di bawah:\n1. Keluhan utama dan riwayat penyakit sekarang\n2. Perjalanan penyakit\n3. Riwayat penyakit dahulu\n4. Riwayat penyakit keluarga\n5. Faktor risiko dan pola hidup"
          }
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Fisik (disesuaikan dengan kasus)",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan pemeriksaan fisik yang relevan.",
            "1": "Peserta ujian melakukan minimal 5 pemeriksaan berikut dengan benar:\n1. Pemeriksaan saraf kranialis I\n2. Pemeriksaan saraf kranialis II\n3. Pemeriksaan saraf kranialis III,IV,VI\n4. Pemeriksaan saraf kranialis V\n5. Pemeriksaan saraf kranialis VII\n6. Pemeriksaan saraf kranialis VIII\n7. Pemeriksaan saraf kranialis IX\n8. Pemeriksaan saraf kranialis X\n9. Pemeriksaan saraf kranialis XI\n10. Pemeriksaan saraf kranialis XII\nATAU\n1. Pemeriksaan nistagmus\n2. Tes Romberg\n3. Tes tandem gait\n4. Tes fukuda\n5. Tes past pointing\n6. Test finger – nose test\n7. Rapid alternating movement\n8. Finger to finger",
            "2": "Peserta ujian mencuci tangan sebelum atau setelah pemeriksaan dan melakukan minimal 5-8 pemeriksaan berikut dengan benar:\n1. Pemeriksaan saraf kranialis I\n2. Pemeriksaan saraf kranialis II\n3. Pemeriksaan saraf kranialis III,IV,VI\n4. Pemeriksaan saraf kranialis V\n5. Pemeriksaan saraf kranialis VII\n6. Pemeriksaan saraf kranialis VIII\n7. Pemeriksaan saraf kranialis IX\n8. Pemeriksaan saraf kranialis X\n9. Pemeriksaan saraf kranialis XI\n10. Pemeriksaan saraf kranialis XII\nATAU\n1. Pemeriksaan nistagmus\n2. Tes Romberg\n3. Tes tandem gait\n4. Tes Fukuda\n5. Tes past pointing\n6. Test finger – nose test\n7. Rapid alternating movement\n8. Finger to finger",
            "3": "Peserta ujian mencuci tangan sebelum dan setelah pemeriksaan dan melakukan 8-10 pemeriksaan berikut dengan benar:\n1. Pemeriksaan saraf kranialis I\n2. Pemeriksaan saraf kranialis II\n3. Pemeriksaan saraf kranialis III,IV,VI\n4. Pemeriksaan saraf kranialis V\n5. Pemeriksaan saraf kranialis VII\n6. Pemeriksaan saraf kranialis VIII\n7. Pemeriksaan saraf kranialis IX\n8. Pemeriksaan saraf kranialis X\n9. Pemeriksaan saraf kranialis XI\n10. Pemeriksaan saraf kranialis XII\nATAU\n1. Pemeriksaan nistagmus\n2. Tes Romberg\n3. Tes tandem gait\n4. Tes fukuda\n5. Tes past pointing\n6. Test finger – nose test\n7. Rapid alternating movement\n8. Finger to finger"
          }
        },
        {
          "id": "i3",
          "name": "Menentukan diagnosis dan diagnosis banding",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak dapat menentukan diagnosis kerja dengan tepat.",
            "1": "Peserta ujian hanya dapat menetapkan diagnosis kerja atau menetapkan 1 poin diagnosis",
            "2": "Peserta ujian menetapkan diagnosis kerja dan 1 dari diagnosis banding",
            "3": "Peserta ujian menetapkan diagnosis kerja dan 2 dari diagnosis banding"
          }
        },
        {
          "id": "i4",
          "name": "Tatalaksana farmakoterapi",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak dapat menulis resep atau pilihan obat tidak tepat",
            "1": "Peserta ujian memilih obat dengan menerapkan beberapa prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis.\n3. Tepat sediaan\n4. Tepat cara pemberian",
            "2": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga\nTETAPI tidak menuliskan resep dengan lengkap",
            "3": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga DAN menuliskan resep dengan lengkap dan benar."
          }
        },
        {
          "id": "i5",
          "name": "Komunikasi dan atau edukasi pasien",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian sama sekali tidak melakukan 4 prinsip komunikasi",
            "1": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan salah satu prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien (minimal 3)\n5. Menjelaskan diagnosis\n6. Menjelaskan pengobatan yang diberikan\n7. Beristirahat dan mengatur pola tidur\n8. Manajemen stress dan rasa cemas\n9. Mengatur aktivitas fisik agar tidak terlalu lelah",
            "2": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan 2-3 dari 4 prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien (minimal 3)\n5. Menjelaskan diagnosis\n6. Menjelaskan pengobatan yang diberikan\n7. Beristirahat dan mengatur pola tidur\n8. Manajemen stress dan rasa cemas\n9. Mengatur aktivitas fisik agar tidak terlalu lelah",
            "3": "Peserta ujian menunjukkan kemampuan berkomunikasi dengan menerapkan seluruh prinsip berikut:\n1. mampu membina hubungan baik dengan pasien secara verbal non verbal (ramah, terbuka, kontak mata, salam, empati dan hubungan komunikasi dua arah, respon)\n2. mampu memberikan kesempatan pasien untuk bercerita dan mengarahkan cerita\n3. mampu untuk melibatkan pasien dalam membuat keputusan klinik, pemeriksaan klinik.\n4. mampu memberikan penyuluhan yang isinya sesuai dengan masalah pasien (minimal 3)\n5. Menjelaskan diagnosis\n6. Menjelaskan pengobatan yang diberikan\n7. Beristirahat dan mengatur pola tidur\n8. Manajemen stress dan rasa cemas\n9. Mengatur aktivitas fisik agar tidak terlalu lelah"
          }
        },
        {
          "id": "i6",
          "name": "Perilaku profesional",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak meminta izin secara lisan dan sama sekali tidak melakukan poin berikut:\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "1": "Meminta izin secara lisan dan 1-2 poin berikut :\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "2": "Meminta izin secara lisan dan 3 poin berikut:\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan",
            "3": "Meminta izin secara lisan dan melakukan di bawah ini secara lengkap:\n1. melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri\n2. memperhatikan kenyamanan pasien\n3. melakukan tindakan sesuai prioritas\n4. menunjukan rasa hormat kepada pasien\n5. mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          }
        }
      ],
      "cases": [
        {
          "id": "tth",
          "title": "Nyeri kepala seperti diikat saat stres",
          "prompt": "Pasien mengalami nyeri kepala bilateral seperti diikat setelah beberapa minggu banyak pekerjaan.",
          "diagnosis": "Tension-type headache",
          "patient": {
            "Identitas dan pembuka": "Ny. Dina, 30 tahun. \"Kepala terasa kencang seperti diikat.\"",
            "Riwayat penyakit sekarang": [
              "Bilateral, menekan, ringan-sedang.",
              "Tidak memburuk dengan aktivitas dan tanpa mual muntah.",
              "Terkait stres dan kurang tidur."
            ],
            "Red flags": [
              "Tidak ada thunderclap, demam, trauma, defisit neurologis, kanker, atau kehamilan."
            ],
            "Sikap aktor": "Lelah tetapi kooperatif."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Nyeri kepala kencang/ tegang, seperti diikat\n-  Nyeri kepala menjalar\n-  Regio\n  -  Leher belakang ke depan\n  -  Bahu\n  -  Kepala bitemporal & bioccipital\n-  Bilateral\n-  Sifatnya ringan - sedang\n-  Durasi : 30 menit - 1 minggu penuh\n-  Muncul kadang/ terus menerus\n-  Tidak disertai mual & muntah (-) Gejala lain\n-  Anoreksia (mungkin)\n-  Insomnia (terbangun dini hari)\n-  Nafas pendek\n-  Konstipasi\n-  BB menurun\n-  Palpitasi\n-  Gangguan haid\nFaktor Resiko\n-  Stress\n-  Depresi",
            "i2": "TTV - dalam batas normal -\nKondisi Umum & GCS\n-  Tampak kesakitan\n-  Compos mentis\nNervus Cranialis Hanya nervus yg berhubungan dgn kepala, namun apabila di checklist diminta melakukan semua, lakukan yaa… CN I Tes penghidu\n-  Perkenalan aroma : teh, kopi, tembakau\n-  Pasien menutup mata & salah satu lubang hidung\n-  Pasien diminta menebak aroma CN II Visus\n-  Snellen chart (lama) atau\n-  Finger counting (cepat) hingga 3/60  ->  laporan : \"visus diatas 3/60\" Warna\n-  Terdapat 4 kotak warna : merah, kuning, hijau, biru\n-  Pasien diminta menebak warna Lapang pandang 8 arah mata angin dengan menutup mata bergantian Refleks pupil\n-  Direct & indirect CN III, IV, VI Gerakan Bola Mata\n-  Buat huruf H\n-  Dekatkan-jauhkan jari di 25 cm didepan hidung CN V - Trigeminal Sensoris\n-  Pasien diberi rangsang sentuhan di area wajah dgn mata terbuka\n-  Lalu mengulanginya dengan mata tertutup\n-  Pasien dapat menunjukkan lokasi sentuhan di wajah Motoris\n-  Pasien diminta menggigit\n-  Pemeriksa merasakan kontraksi M. Masseter CN VII\n-  Mengangkat alis\n-  Mengerutkan dahi\n-  Memejamkan mata - dokter memaksa membuka\n-  Menggembungkan pipi - dokter memaksa mengempeskan\n\n-  Meringis - melihat simetrisitas mulut CN VIII Tes pendengaran\n-  Tes rinne (lama) atau\n-  Tes lokalisasi suara\n  -  Buat suara jentikan jari di salah satu telinga, pasien membuka mata\n  -  Lakukan hal yang sama namun pasien menutup mata\n  -  Minta pasien menunjukkan arah suara CN IX, X Refleks Muntah:\n-  Sentuh bagian belakang tenggorokan dengan spatula lidah atau kapas untuk memeriksa refleks muntah.\n-  Respon normal adalah adanya refleks muntah. Respon Menelan:\n-  Minta pasien untuk menelan dan amati apakah ada kesulitan atau rasa nyeri. CN XI M. Sternocleidomastoideus:\n-  Minta pasien memutar kepala melawan tahanan pemeriksa\n-  Perhatikan kekuatan dan simetri. M. Trapezius\n-  Minta pasien mengangkat bahu melawan tahanan pemeriksa\n-  Perhatikan kekuatan dan simetri. CN XII\n-  Minta pasien menjulurkan lidah\n-  Interpretasi : normal, tidak ada deviasi lidah\nSaraf Motorik - dalam batas normal -\nSaraf Sensorik - dalam batas normal -\nMeningeal Sign - dalam batas normal -\nTes Keseimbangan - dalam batas normal -",
            "i3": "SARAF Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nTTH (4A) (Tension Type Headache)\n-  Nama lain : Tension Headache/ Tension Type Headache\n-  Nyeri tegang/ mengencang akibat otot kepala, leher, dan bahu yang menegang serta vaskularisasi kepala yang terhambat\n-  Etiologi : stres, kurang percaya diri, rendah diri, depresi\n-  Epidemiologi :\n  -  Wanita : laki = 3 : 1\n  -  Usia 20-40an Diagnosis Banding\n-  Migraine\n-  CTH\n\nTidak perlu, TTH di diagnosis dengan anamnesis dan pemfis saja CT Scan/ MRI - dalam batas normal -",
            "i4": "Pengobatan Abortif Non-Spesifik ; hanya menghentikan/ mengurangi gejala pada tahap awal serangan. Ibuprofen\n-  Ibuprofen 400 mg 1 tablet x 4 / hari, hanya jika nyeri R/ tab Ibuprofen 400 mg No. X S. 4 d.d. Tab I p.r.n (jika nyeri) Atau.. (jika tidak membaik..) Paracetamol\n-  Paracetamol 500 mg 2 tablet x 3/ hari, hanya jika nyeri R/ tab Paracetamol 500 mg No. XX S. 3 d.d. Tab II p.c. p.r.n (jika nyeri) Atau.. (jika tidak membaik..) Aspirin\n-  Aspirin 100 mg 6 tablet x 4/ hari, jika nyeri, setelah makan R/ tab Aspirin 100 mg No XXIV S. o.6.h p.r.n. Tab VI p.c.",
            "i5": "Edukasi\n-  Hasilnya normal tidak ada kelainan fisik maupun otak\n-  Berusaha mengontrol serangan\n-  Istirahat teratur\n-  Menghindari faktor pemicu : stress, depresi\n-  Jika merokok, dihentikan, memicu bertambah parah\nKriteria Rujuk\n-  Rujuk ke Sp S. jika tidak membaik dan terus berulang setelah pengobatan\nPrognosis bonam/ baik",
            "i6": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "migraine",
          "title": "Nyeri kepala berdenyut dengan aura",
          "prompt": "Perempuan 26 tahun mengalami nyeri unilateral berdenyut, mual, fotofobia, dan kilatan cahaya sebelum serangan.",
          "diagnosis": "Migrain dengan aura",
          "patient": {
            "Identitas dan pembuka": "Ny. Ayu, 26 tahun. \"Kepala kiri berdenyut dan cahaya membuat tambah sakit.\"",
            "Riwayat penyakit sekarang": [
              "Sedang-berat, memburuk dengan aktivitas, 12 jam.",
              "Mual, fotofobia, fonofobia.",
              "Aura zig-zag 20 menit sebelum nyeri; 2-3 serangan/bulan."
            ],
            "Faktor pemicu": [
              "Kurang tidur, telat makan, menstruasi."
            ],
            "Sikap aktor": "Meminta ruangan redup."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Nyeri kepala berulang/episodik\n-  Nyeri berdenyut spt ditusuk2\n-  Sifat : sedang - berat\n-  Unilateral : satu sisi kepala\n-  Makin parah jika aktivitas fisik  ->  tidak dapat aktivitas\n-  Mereda pada siang hari & setelah tidur\n-  Durasi = 4-72 jam (bila tidak diterapi) Gejala lain\n-  Mual - Muntah\n-  Fotofobia : sensitivitas berlebihan thd cahaya\n-  Fonofobia : sensitivitas berlebihan thd suara 4 Fase\n-  Fase prodromal : perubahan mood, tingkah laku\n-  Fase aura :\n  -  Visual : kilatan cahaya, bintik kecil\n  -  Sensorik : kesemutan, mati rasa/ hemiparesthesia\n  -  Motorik : hemiparesis\n  -  Afasia motorik : sulit bicara\n-  Fase nyeri kepala\n-  Fase postdrome\nFaktor Resiko\n-  Menstruasi hari pertama (perubahan hormon)\n-  Puasa / telat makan\n-  Diet : alkohol, coklat, susu, keju\n-  Cahaya kilat / petir\n-  Kurang tidur/ terlalu lama tidur\n-  Keturunan\n-  Kepribadian",
            "i2": "TTV - dalam batas normal -\nKondisi Umum & GCS\n-  Tampak kesakitan\n-  Compos mentis\nNervus Cranialis Hanya nervus yg berhubungan dgn kepala, namun apabila di checklist diminta melakukan semua, lakukan yaa… CN I Tes penghidu\n-  Perkenalan aroma : teh, kopi, tembakau\n-  Pasien menutup mata & salah satu lubang hidung\n-  Pasien diminta menebak aroma CN II Visus\n-  Snellen chart (lama) atau\n-  Finger counting (cepat) hingga 3/60  ->  laporan : \"visus diatas 3/60\" Warna\n-  Terdapat 4 kotak warna : merah, kuning, hijau, biru\n-  Pasien diminta menebak warna Lapang pandang 8 arah mata angin dengan menutup mata bergantian Refleks pupil\n-  Direct & indirect CN III, IV, VI Gerakan Bola Mata\n-  Buat huruf H\n-  Dekatkan-jauhkan jari di 25 cm didepan hidung CN V - Trigeminal Sensoris\n-  Pasien diberi rangsang sentuhan di area wajah dgn mata terbuka\n-  Lalu mengulanginya dengan mata tertutup\n-  Pasien dapat menunjukkan lokasi sentuhan di wajah Motoris\n-  Pasien diminta menggigit\n-  Pemeriksa merasakan kontraksi M. Masseter CN VII\n-  Mengangkat alis\n-  Mengerutkan dahi\n-  Memejamkan mata - dokter memaksa membuka\n-  Menggembungkan pipi - dokter memaksa mengempeskan\n-  Meringis - melihat simetrisitas mulut\n\nCN VIII Tes pendengaran\n-  Tes rinne (lama) atau\n-  Tes lokalisasi suara\n  -  Buat suara jentikan jari di salah satu telinga, pasien membuka mata\n  -  Lakukan hal yang sama namun pasien menutup mata\n  -  Minta pasien menunjukkan arah suara CN IX, X Refleks Muntah:\n-  Sentuh bagian belakang tenggorokan dengan spatula lidah atau kapas untuk memeriksa refleks muntah.\n-  Respon normal adalah adanya refleks muntah. Respon Menelan:\n-  Minta pasien untuk menelan dan amati apakah ada kesulitan atau rasa nyeri. CN XI M. Sternocleidomastoideus:\n-  Minta pasien memutar kepala melawan tahanan pemeriksa\n-  Perhatikan kekuatan dan simetri. M. Trapezius\n-  Minta pasien mengangkat bahu melawan tahanan pemeriksa\n-  Perhatikan kekuatan dan simetri. CN XII\n-  Minta pasien menjulurkan lidah\n-  Interpretasi : normal, tidak ada deviasi lidah\nSaraf Motorik - dalam batas normal -\nSaraf Sensorik - dalam batas normal -\nMeningeal Sign - dalam batas normal -\nTes Keseimbangan - dalam batas normal -",
            "i3": "SARAF Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nMIGRAINE (4A)\n-  Nyeri kepala primer vaskular/ berdenyut\nDiagnosis Banding\n-  Arteriovenous malformation\n-  Atypical facial pain\n-  Cerebral aneurysm\n-  Childhood migraine variants\n-  Chronic paroxysmal hemicrania\n-  CTH (Cluster Type Headache)\nKomplikasi\n-  Stroke iskemik\n-  Hemiparesis\n-  Obat NSAID jangka lama : Ibuprofen dan aspirin menyebabkan ESO nyeri abdominal, perdarahan ulkus\n-  Obat abortif > 2-3x/minggu dlm jumlah besar  ->  rebound\n\nTidak perlu, Migraine di diagnosis dengan anamnesis dan pemfis saja CT Scan/ MRI - dalam batas normal -",
            "i4": "Pengobatan Abortif Non-Spesifik ; hanya menghentikan/ mengurangi gejala pada tahap awal serangan. Ibuprofen\n-  Ibuprofen 400 mg 1 tablet x 4 / hari, hanya jika nyeri R/ tab Ibuprofen 400 mg No. X S. 4 d.d. Tab I p.r.n (jika nyeri) Atau.. (jika tidak membaik..) Paracetamol\n-  Paracetamol 500 mg 2 tablet x 3/ hari, hanya jika nyeri, diminum setelah makan R/ tab Paracetamol 500 mg No. XX S. 3 d.d. Tab II p.c. p.r.n (jika nyeri) Atau.. (jika tidak membaik..) Aspirin\n-  Aspirin 100 mg 6 tablet x 4/ hari, jika nyeri, setelah makan R/ tab Aspirin 100 mg No XXIV S. o.6.h p.r.n. Tab VI p.c. Pengobatan Abortif Spesifik ; mengatasi & menghentikan gejala awal dari penyakit Analgesik Non Spesifik - Ergotamine\n-  Ergotamine 1mg jika nyeri setelah makan R/ tab Ergotamine 1 mg No VI S. Tab I p.c. p.r.n (jika nyeri) Preventif : harus diminum, jika ada faktor resiko yang sudah dikenali. Cth : menstruasi Propranolol\n-  Propranolol 40 mg jika nyeri setelah makan R/ tab Propranolol 40 mg No X S. Tab I p.c. p.r.n (jika nyeri)",
            "i5": "Edukasi\n-  Hasilnya normal tidak ada kelainan fisik maupun otak\n-  Berusaha mengontrol serangan\n-  Istirahat teratur\n-  Menghindari faktor pemicu\n-  Jika merokok, dihentikan, memicu bertambah parah\nKriteria Rujuk\n-  Rujuk ke Sp S. jika tidak membaik dan terus berulang setelah pengobatan\nPrognosis bonam/ baik",
            "i6": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "cluster",
          "title": "Nyeri orbital malam dengan lakrimasi",
          "prompt": "Laki-laki 35 tahun mengalami nyeri orbital kiri sangat hebat pada waktu yang sama setiap malam dengan mata berair.",
          "diagnosis": "Cluster headache",
          "patient": {
            "Identitas dan pembuka": "Tn. Rio, 35 tahun. \"Setiap tengah malam mata kiri seperti ditusuk.\"",
            "Riwayat penyakit sekarang": [
              "Unilateral orbital/temporal, 45-90 menit.",
              "Tiap malam 2 minggu, lakrimasi, hidung tersumbat, ptosis ringan.",
              "Tidak ingin berbaring diam."
            ],
            "Faktor risiko": [
              "Merokok dan alkohol."
            ],
            "Sikap aktor": "Gelisah dan mondar-mandir."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Nyeri kepala stab-like pain\n-  Regio : supraorbital, temporal\n-  Nyeri berulang di waktu yang sama\n-  Unilateral\n-  Biasanya di malam hari Gejala lain\n-  Mata berair/ lakrimasi\n-  Kongesti nasal/ ingus\n-  Keringat di wajah\n-  Miosis\n-  Ptosis unilateral : mata menonjol\nFaktor Resiko\n-  Pria\n-  Usia 20-50 tahun\n-  Merokok - alkoholik\n-  Genetik",
            "i2": "TTV - dalam batas normal -\nKondisi Umum & GCS\n-  Tampak kesakitan\n-  Compos mentis\nNervus Cranialis Hanya nervus yg berhubungan dgn kepala, namun apabila di checklist diminta melakukan semua, lakukan yaa… CN I Tes penghidu\n-  Perkenalan aroma : teh, kopi, tembakau\n-  Pasien menutup mata & salah satu lubang hidung\n-  Pasien diminta menebak aroma CN II Visus\n-  Snellen chart (lama) atau\n-  Finger counting (cepat) hingga 3/60  ->  laporan : \"visus diatas 3/60\" Warna\n-  Terdapat 4 kotak warna : merah, kuning, hijau, biru\n-  Pasien diminta menebak warna Lapang pandang 8 arah mata angin dengan menutup mata bergantian Refleks pupil\n-  Direct & indirect CN III, IV, VI Gerakan Bola Mata\n-  Buat huruf H\n-  Dekatkan-jauhkan jari di 25 cm didepan hidung CN V - Trigeminal Sensoris\n-  Pasien diberi rangsang sentuhan di area wajah dgn mata terbuka\n-  Lalu mengulanginya dengan mata tertutup\n-  Pasien dapat menunjukkan lokasi sentuhan di wajah Motoris\n-  Pasien diminta menggigit\n-  Pemeriksa merasakan kontraksi M. Masseter CN VII\n-  Mengangkat alis\n-  Mengerutkan dahi\n-  Memejamkan mata - dokter memaksa membuka\n-  Menggembungkan pipi - dokter memaksa mengempeskan\n\n-  Meringis - melihat simetrisitas mulut CN VIII Tes pendengaran\n-  Tes rinne (lama) atau\n-  Tes lokalisasi suara\n  -  Buat suara jentikan jari di salah satu telinga, pasien membuka mata\n  -  Lakukan hal yang sama namun pasien menutup mata\n  -  Minta pasien menunjukkan arah suara CN IX, X Refleks Muntah:\n-  Sentuh bagian belakang tenggorokan dengan spatula lidah atau kapas untuk memeriksa refleks muntah.\n-  Respon normal adalah adanya refleks muntah. Respon Menelan:\n-  Minta pasien untuk menelan dan amati apakah ada kesulitan atau rasa nyeri. CN XI M. Sternocleidomastoideus:\n-  Minta pasien memutar kepala melawan tahanan pemeriksa\n-  Perhatikan kekuatan dan simetri. M. Trapezius\n-  Minta pasien mengangkat bahu melawan tahanan pemeriksa\n-  Perhatikan kekuatan dan simetri. CN XII\n-  Minta pasien menjulurkan lidah\n-  Interpretasi : normal, tidak ada deviasi lidah\nSaraf Motorik - dalam batas normal -\nSaraf Sensorik - dalam batas normal -\nMeningeal Sign - dalam batas normal -\nTes Keseimbangan - dalam batas normal -",
            "i3": "SARAF Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Non Farmakologi + Edukasi\nCTH (4A) (Cluster Type Headache)\n-  disebut \"cluster\" karena serangan terjadi dalam kelompok atau cluster waktu tertentu, selama beberapa minggu hingga beberapa bulan, diikuti oleh periode remisi di mana sakit kepala tidak terjadi sama sekali.\n\nDiagnosis Banding\n-  TTH\n-  Migren\n\nTidak perlu, CTH di diagnosis dengan anamnesis + pemfis normal CT Scan/ MRI - dalam batas normal -",
            "i4": "Oksigenasi\n-  Oksigenasi 100% 7L per menit selama 15 menit Sumatriptan\n-  Sumatriptan injeksi 1x\n-  Cara kerja :\n  -  mempersempit pembuluh darah di otak yang membesar selama serangan.\n  -  Mempengaruhi reseptor serotonin untuk mengurangi peradangan dan transmisi sinyal nyeri  ->  mengurangi gejala. R/ inj. Sumatriptan 6L/0,5 ml No I S.i.m.m",
            "i5": "-  Hasilnya normal tidak ada kelainan fisik maupun otak\n-  Berusaha mengontrol serangan\n-  Istirahat teratur\n-  Menghindari faktor pemicu : stress, cemas\n-  Jika merokok, dihentikan, memicu bertambah parah\nKriteria Rujuk\n-  Rujuk ke Sp S. jika tidak membaik dan terus berulang setelah pengobatan\nPrognosis bonam/ baik",
            "i6": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        },
        {
          "id": "bppv",
          "title": "Vertigo singkat dipicu posisi",
          "prompt": "Perempuan 52 tahun mengalami sensasi berputar 10-30 detik saat bangun atau menoleh ke kanan.",
          "diagnosis": "BPPV kanal posterior",
          "patient": {
            "Identitas dan pembuka": "Ny. Ratna, 52 tahun. \"Kalau bangun atau menoleh, kamar berputar sebentar.\"",
            "Riwayat penyakit sekarang": [
              "Vertigo singkat berulang dipicu posisi, mual ringan.",
              "Tidak ada gangguan dengar, diplopia, disartria, kelemahan, atau sakit kepala baru."
            ],
            "Faktor risiko": [
              "Benturan kepala ringan sebulan lalu."
            ],
            "Sikap aktor": "Bergerak hati-hati dan takut jatuh."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Pusing berputar - melayang\n-  Durasi 10-30 detik\n-  Berulang\n-  Makin parah saat perubahan posisi kepala (memutar kepala, bangun-tidur)\n-  Mual & muntah\nFaktor Resiko\n-  Trauma Kepala\n-  Operasi Kepala\n-  Penuaan",
            "i2": "TTV - dalam batas normal -\nKondisi Umum & GCS\n-  Tampak kesakitan dan bergoyang\n-  Compos mentis\nTes Keseimbangan\n(1) Finger to Finger Cara\n-  Pasien diminta untuk menempelkan ujung jari telunjuknya ke ujung jari telunjuk dokter yang digerakkan naik-turun atau ke samping.\n-  Latihan dilakukan dengan mata terbuka.\n-  Setelah beberapa kali dilakukan, latihan ini diulang dengan mata tertutup. Interpretasi\n-  Normal: Pasien dapat menyentuh jari dokter dengan tepat baik dengan mata terbuka maupun tertutup.\n-  Abnormal: Kesulitan menyentuh jari dokter  ->  disfungsi koordinasi motorik / masalah cerebellar.\n(2) Finger to Nose Cara :\n-  Pasien diminta menyentuh ujung hidungnya sendiri dengan ujung jari telunjuknya.\n-  Gerakan ini dilakukan dengan tangan terentang sepenuhnya dan kemudian menekuk siku untuk menyentuh hidung.\n-  Latihan dilakukan dengan mata terbuka dan kemudian diulang dengan mata tertutup. Interpretasi :\n-  Normal: Pasien dapat menyentuh hidung dengan tepat.\n-  Abnormal: Gerakan tidak tepat/ bergetar (intention tremor)  ->  : disfungsi cerebellar.\n(3) Past Pointing Cara :\n-  Pasien diminta untuk menunjuk pada objek yang ditentukan oleh dokter dengan mata terbuka.\n-  Setelah beberapa kali, latihan ini diulang dengan mata tertutup. Interpretasi :\n-  Normal: Pasien dapat menunjuk objek dengan tepat.\n-  Abnormal: Pasien melewatkan objek/ tidak dapat menunjuk dengan tepat,  ->  masalah pada cerebellum.\n(4) Rapid Alternating Movement Cara :\n-  Pasien diminta untuk melakukan gerakan cepat yang berulang-ulang seperti menepukkan telapak tangan ke paha, kemudian membalikkan tangan dan menepuk dengan punggung tangan, dilakukan bergantian secepat mungkin. Interpretasi :\n\n-  Normal: Pasien dapat melakukan gerakan dengan lancar dan cepat.\n-  Abnormal: Kesulitan dalam melakukan gerakan cepat atau tidak berirama menunjukkan adanya disfungsi cerebellar (dysdiadochokinesia).\n(5) HINTS Hand Impulse Cara :\n-  Kepala pasien diputar cepat ke satu sisi sementara pasien menatap tetap pada objek. Intepretasi\n-  Abnormal (gerakan mata tidak tetap pada target) menunjukkan masalah vestibular perifer. Nistagmus Cara :\n-  Observasi untuk nistagmus (gerakan mata cepat dan berulang) saat pasien melihat ke arah yang berbeda Intepretasi\n-  Tipe nistagmus dapat menunjukkan lokasi lesi (perifer atau sentral). Test of Skew Cara :\n-  Pasien diminta untuk menutup mata dan dokter menilai apakah ada pergerakan vertikal saat membuka mata. Intepretasi\n-  Adanya pergerakan vertikal menunjukkan lesi sentral.\n(6) Dix Hallpix Cara :\n-  Pasien duduk, kepala diputar 45 derajat ke satu sisi.\n-  Pasien kemudian dibaringkan cepat dengan kepala tergantung sedikit di luar meja.\n-  Dokter mengamati mata untuk nistagmus dan menanyakan vertigo. Interpretasi :\n-  Positif: Nistagmus dan vertigo menunjukkan BPPV.\n-  Negatif: Tidak ada nistagmus atau vertigo.\n(7) Fukuda Cara :\n-  Pasien diminta berjalan di tempat dengan mata tertutup dan tangan di depan selama 50 langkah. Interpretasi :\n-  Normal: Pasien tetap di tempat atau berputar kurang dari 30 derajat.\n-  Abnormal: Pasien berputar lebih dari 30 derajat, menunjukkan disfungsi vestibular unilateral.\n(8) Romberg Cara :\n-  Pasien berdiri dengan kaki bersama-sama dan mata terbuka, kemudian menutup mata selama 20-30 detik. Interpretasi :\n-  Normal: Pasien tetap seimbang dengan mata tertutup.\n-  Abnormal: Pasien goyah atau jatuh menunjukkan masalah propriosepsi atau vestibular.\n(9) Tandem Gait Cara :\n-  Pasien diminta berjalan lurus dengan menempatkan tumit kaki depan di depan jari kaki belakang (heel-to-toe walk). Interpretasi :\n-  Normal: Pasien dapat berjalan lurus tanpa kesulitan.\n-  Abnormal: Pasien goyah atau tidak dapat berjalan lurus, menunjukkan disfungsi cerebellar atau gangguan propriosepsi.\nNervus Cranialis Hanya nervus yg berhubungan dgn keseimbangan.. Untuk eksklusi kemungkinan lainnya CN VIII Tes pendengaran\n-  Tes rinne (lama) atau\n-  Tes lokalisasi suara\n  -  Buat suara jentikan jari di salah satu telinga, pasien membuka mata\n  -  Lakukan hal yang sama namun pasien menutup mata\n  -  Minta pasien menunjukkan arah suara\nSaraf Motorik - dalam batas normal -\nSaraf Sensorik - dalam batas normal -\nMeningeal Sign - dalam batas normal -",
            "i3": "SARAF Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Edukasi\nBPPV (4A)\n-  BPPV terjadi ketika partikel kalsium karbonat kecil yang disebut otoliths (atau canaliths) terlepas dari utricle (struktur dalam telinga bagian dalam) dan masuk ke dalam saluran setengah lingkaran (semicircular canals) telinga bagian dalam.\n-  Gerakan partikel ini mengganggu aliran normal cairan di dalam saluran tersebut, menyebabkan sinyal yang salah dikirim ke otak, yang mengakibatkan perasaan vertigo.\nDiagnosis Banding\n-  Arteriovenous malformation\n-  Atypical facial pain\n-  Cerebral aneurysm\n-  Childhood migraine variants\n-  Chronic paroxysmal hemicrania\n-  CTH (Cluster Type Headache)\nKomplikasi\n-  Stroke iskemik\n-  Hemiparesis\n-  Obat NSAID jangka lama : Ibuprofen dan aspirin menyebabkan ESO nyeri abdominal, perdarahan ulkus\n-  Obat abortif > 2-3x/minggu dlm jumlah besar  ->  rebound\n\nTidak perlu, BPPV di diagnosis dengan anamnesis dan pemfis saja CT Scan/ MRI - dalam batas normal -",
            "i4": "Medika Mentosa Betahistine Mesylate\n-  Betahistine Mesylate 6 mg 2 tablet x 3, jika nyeri R/ tab Betahistine Mesylate 6 mg No VI S. 3 d.d. Tab II p.r.n d.c. Non- Medika Mentosa\n-  Epley Maneuver 2 set per hari\n-  Brandt Daroff Maneuver (posterior canal)\n-  Semont Maneuver (posterior canal)",
            "i5": "Edukasi\n-  Hasilnya normal tidak ada kelainan fisik maupun otak\n-  Istirahat teratur\n-  Jangan banyak lelah terlebih dlu\n-  Menghindari perubahan posisis tiba2\nKriteria Rujuk\n-  Rujuk ke Sp S. jika tidak membaik dan terus berulang setelah pengobatan\nPrognosis bonam/ baik",
            "i6": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik Neuro FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;

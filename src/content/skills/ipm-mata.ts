// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "mata",
      "title": "Mata (Ophthalmology)",
      "scenario": "Anda adalah seorang dokter jaga di klinik. Seorang pasien datang dengan keluhan pada mata.",
      "tasks": [
        "Lakukan anamnesis!",
        "Lakukan pemeriksaan fisik mata yang relevan!",
        "Tentukan diagnosis dan diagnosis banding!",
        "Tentukan tatalaksana!",
        "Sampaikan edukasi!"
      ],
      "items": [
        {
          "id": "i1",
          "name": "Anamnesis",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian tidak memfasilitasi pasien untuk menceritakn kesakitannya.",
            "1": "Peserta ujian:\nMemfasilitasi pasien untuk menceritakan kesakitannya namun sebagian besar pertanyaan tidak mengarah pada informasi yang relevan, akurat dan adekuat.",
            "2": "Peserta ujian:\nMemfasilitasi pasien untuk menceritakan kesakitannya, namun sebagian kecil pertanyaan tidak mengarah pada informasi yang relevan, akurat dan adekuat.",
            "3": "Peserta ujian:\nMemfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang sesuai untuk mendapatkan informasi yang relevan, akurat dan adekuat."
          }
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Fisik",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan pemeriksaan fisik yang sesuai dengan masalah klinik pasien",
            "1": "Peserta ujian melakukan cuci tangan sebelum dan setelah pemeriksaan, melakukan minimal 2 pemeriksaan fisik\n1. Visus\n2. Segmen anterior\n3. Segmen posterior\n4. Tio\n5. Lapang pandang\n6. Gerak bolamata\ndengan menerapkan prinsip sebagai berikut:\nMenggunakan teknik pemeriksaan yang benar\nSistematik/runut",
            "2": "Peserta ujian melakukan cuci tangan sebelum dan setelah pemeriksaan, melakukan minimal 4 pemeriksaan fisik\n1. Visus\n2. Segmen anterior\n3. Segmen posterior\n4. Tio\n5. Lapang pandang\n6. Gerak bolamata\ndengan menerapkan prinsip sebagai berikut:\nMenggunakan teknik pemeriksaan yang benar\nSistematik/runut",
            "3": "Peserta ujian melakukan cuci tangan sebelum dan setelah pemeriksaan, melakukan semua pemeriksaan fisik\n1. Visus\n2. Segmen anterior\n3. Segmen posterior\n4. Tio\n5. Lapang pandang\n6. Gerak bolamata\ndengan menerapkan prinsip sebagai berikut:\nMenggunakan teknik pemeriksaan yang benar\nSistematik/runut"
          }
        },
        {
          "id": "i3",
          "name": "Menentukan diagnosis dan diagnosis banding",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak dapat menentukan diagnosis dan diagnosis banding",
            "1": "Peserta ujian dapat menetapkan satu diagnosis banding",
            "2": "Peserta ujian dapat menetapkan beberapa diagnosis banding secara tidak lengkap",
            "3": "Peserta ujian menetapkan diagnosis dan diagnosis banding yang lengkap, sesuai dengan masalah klinik pasien"
          }
        },
        {
          "id": "i4",
          "name": "Tatalaksana farmakoterapi",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian memilih obat yang tidak tepat",
            "1": "Peserta ujian memilih obat dengan menerapkan beberapa prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis.\n3. Tepat sediaan\n4. Tepat cara pemberian",
            "2": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\nTETAPI tidak menuliskan resep dengan lengkap",
            "3": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\nDAN menuliskan resep dengan lengkap dan benar."
          }
        },
        {
          "id": "i5",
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
          "id": "i6",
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
          "id": "hordeolum",
          "title": "Benjolan nyeri pada kelopak mata",
          "prompt": "Pasien 25 tahun mengalami benjolan merah nyeri pada tepi kelopak mata kanan.",
          "diagnosis": "Hordeolum eksternum",
          "patient": {
            "Identitas dan pembuka": "Ny. Nina, 25 tahun. \"Kelopak mata bengkak dan sakit kalau berkedip.\"",
            "Riwayat penyakit sekarang": [
              "Benjolan lokal 3 hari, nyeri tekan dan mengganjal.",
              "Tidak ada visus turun atau nyeri gerak bola mata."
            ],
            "Faktor risiko": [
              "Tidur tanpa membersihkan kosmetik mata."
            ],
            "Sikap aktor": "Sering ingin menyentuh mata."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Kelopak mata bengkak\n-  Nyeri tekan saat buka-tutup mata\n-  Rasa mengganjal\n-  Hiperemis\n-  Sensasi terbakar\nFaktor Resiko\n-  Hygiene kurang\n-  Riwayat blepharitis\n-  Penggunaan lensa kontak tidak bersih\n-  Tidak bersihin kosmetik mata sblm tidur",
            "i2": "TTV - dalam batas normal -\nKondisi Umum Tampak gatal matanya, kesulitan melihat & Compos mentis\nPemeriksaan Mata\n(1) Visus\n-  Dalam batas normal\n(2) Segmen Anterior Persiapan\n-  Pasien duduk berhadapan dengan pemeriksa dengan jarak 1 meter/ 1 lengan (lutut tidak bersentuhan)\n-  Gelapkan ruangan\n-  Periksa mata dari bagian yang terluar ke dalam\n-  Mulai dari mata yang sehat/ kanan Prosedur & hasil\n-  Inspeksi kelopak mata, fisura palpebra\n  -  Hasil : kelopak mata bengkak, merah, ada nanah keluar dari pangkal rambut (hordeolum eksternum)\n-  Inspeksi bulu mata : persebaran, pertumbuhan, arah bulu mata : normal\n-  Pemeriksaan kornea : normal\n-  Periksa konjungtiva palpebra bawah : normal\n  -  Minta pasien liat atas, tekan kelopak mata inferior dgn ibu jari\n-  Periksa konjungtiva palpebra bawah\n  -  Pasien liat bawah, balik kelopak mata atas dgn ibu jari & telunjuk\n  -  Hasil : bintil putih nanah di dalam kelopak mata (hordeolum interna)\n-  Periksa Kornea\n  -  Cara : dengan sentolop cahaya dari depan samping\n-  Refleks pupil\n  -  Cara : Lakukan secara cepat 4x bergantian\n  -  Direct : Melihat mata yang disenterin langsung\n  -  Indirect : Melihat mata yang tidak disenterin (terkena cahaya tidak langsung)\n-  Pemeriksaan bilik mata depan/ kamera okuli anterior/ lensa mata\n  -  Normal : dalam (2-3 mili) dan jernih (cahaya menembus)\n-  Refleks kornea\n\n  -  Normal : adanya cahaya yang memantul pada mata jika di disenterin penlight (bentar)\n-  Pemeriksaan Iris (bayangan iris)\n(3) Segmen Posterior : normal Cara\n-  Gelapkan ruangan & pasien lepas kacamata (jika pakai)\n-  Pemeriksa duduk/berdiri berhadapan dengan jarak 1 meter/ 1 lengan\n-  Minta pasien liat objek yang jauh\n-  Atur oftalmoskop sesuai ukuran kacamata pasien\n-  Pegang opthalmoskop dengan tangan kanan/ krii dan periksa dengan satu mata pemeriksa sesuai mata pasien (mata kanan pasien - mata kanan pemeriksa, dsb)\n-  Nyalakan ophthalmoskop, lihat mata pasien melalui lensa dengan jarak mata pasien ke lensa sedekat mungkin (arahkan dari 30 cm didepan pasien  ->  lalu bergerak maju)\n-  Posisi jari telunjuk pada panel lensa agar bisa menyesuaikan fokus Hasil\n-  Red refleks pantulan cahaya di mata pasien\n-  Optic disc (papil n. Opticum), pembuluh darah (arteri dan vena), makula dalam batas normal\n  -  Papil jelas\n  -  Pembuluh darah berbatas tegas : vena (besar dan merah gelap) dan arteri (kecil)\n  -  Foveola di tengah makula saat pasien melihat kearah cahaya CD ratio (cahaya terang ditengah discus opticus) : 0,3-0,5\n(4) Tekanan Intraokular : normal Cara\n-  Minta pasien liat bawah\n-  Raba sklera melalui palpebra dengan jari telunjuk tangan kanan dan kiri & jari lainnya menumpu di dahi/ pipi pasien\n-  Prediksi tekanan intraokular Prosedur & hasil\n-  Normal : (N)/ (TN: tekanan normal), seperti menekan pipi yang ada airnya\n(5) Lapang Pandang - prosedur seperti OSCE 1 - dalam batas normal -\n(6) Gerakan Bola Mata - prosedur seperti OSCE 1 - dalam batas normal -",
            "i3": "MATA Karakteristik Pemeriksaan Fisik P. Penunjang Tatalaksana Farmakologi Edukasi\nHORDEOLUM (4A)\n-  Peradangan supuratif kelenjar kelopak mata\n-  Akibat infeksi staphylococcus pada kelenjar sebasea kelopak\n\nJenis\n-  Internum : infeksi kelenjar meibom\n-  Eksternum : infeksi kelenjar zeiss\nDiagnosis Banding\n-  Selulitis preseptal\n-  Kalazion\n-  Granuloma piogenik\nKomplikasi\n-  Selulitis palpebra\n-  Abses palpebra",
            "i4": "Antibiotik Hordeolum Internum\n-  Obat tetes mata Kloramfenikol 0,5%, 1 tetes tiap 4 jam R/ eye drops Chloramphenicol 0,5% fl 1 (5 mL) S.o.4.h gtt. I od/os Hordeolum eksternum\n-  Obat salep mata Kloramfenikol 1%, dioles di bagian mata luar tiap 8 jam, R/ eye oint Chloramphenicol 1% Tube No. 1 S.o.8.h u.e. od/os",
            "i5": "Edukasi\n-  Sering Kompres mata dengan kapas + air hangat 4-6x selama 15 menit\n-  Bersihkan palpebra dengan air bersih (mineral/matang) / dengan sabun bayi, pastikan mata tertutup\nPrognosis bonam/ baik",
            "i6": "Menilai informed consent, kenyamanan pasien saat pemeriksaan mata, higiene tangan, ketelitian, dan pengenalan kondisi yang memerlukan rujukan."
          }
        },
        {
          "id": "conjunctivitis",
          "title": "Mata merah dengan sekret",
          "prompt": "Pasien mengalami mata merah, rasa mengganjal, dan sekret mukopurulen tanpa penurunan visus.",
          "diagnosis": "Konjungtivitis bakterial",
          "patient": {
            "Identitas dan pembuka": "Tn. Bayu, 29 tahun. \"Mata kiri merah dan banyak kotoran.\"",
            "Riwayat penyakit sekarang": [
              "Kelopak lengket saat bangun.",
              "Tidak ada nyeri berat, fotofobia, atau visus turun.",
              "Anak di rumah juga mata merah."
            ],
            "Faktor risiko": [
              "Berbagi handuk."
            ],
            "Sikap aktor": "Sering mengusap mata."
          },
          "itemNotes": {
            "i1": "keluhan gatal.\nKomplikasi\n-  Keratokonjungtivitis\nKeluhan Khas\n-  Mata merah\n-  rasa mengganjal\n-  gatal dan berair, kadang disertai sekret.\n-  tidak disertai penurunan visus.\nFaktor Resiko\n-  Daya tahan tubuh yang menurun\n-  Adanya riwayat atopi\n-  Penggunaan kontak lens dengan perawatan yang tidak baik\n-  Higiene personal yang buruk",
            "i2": "TTV - dalam batas normal -\nKondisi Umum Tampak gatal matanya, kesulitan melihat & Compos mentis\nPemeriksaan Mata\n(1) Visus\n-  Dalam batas normal\n(2) Segmen Anterior Persiapan\n-  Pasien duduk berhadapan dengan pemeriksa dengan jarak 1 meter/ 1 lengan (lutut tidak bersentuhan)\n-  Gelapkan ruangan\n-  Periksa mata dari bagian yang terluar ke dalam\n-  Mulai dari mata yang sehat/ kanan Prosedur & hasil\n-  Inspeksi kelopak mata, fisura palpebra\n  -  chemosis, edema palpebra,\n  -  ada sekret (purulen/mukopurulen - bakteri, mucoserous - virus, serous - alergi)\n  -  Bayi sekret purulent bilateral mata  ->  gonorea\n-  Inspeksi bulu mata : persebaran, pertumbuhan, arah bulu mata : normal\n-  Pemeriksaan kornea : normal\n-  Periksa konjungtiva palpebra bawah : normal\n  -  Minta pasien liat atas, tekan kelopak mata inferior dgn ibu jari\n-  Periksa konjungtiva palpebra bawah\n  -  Pasien liat bawah, balik kelopak mata atas dgn ibu jari & telunjuk\n  -  Hasil : ada sekret\n-  Periksa Kornea\n  -  Cara : dengan sentolop cahaya dari depan samping\n-  Refleks pupil\n  -  Cara : Lakukan secara cepat 4x bergantian\n  -  Direct : Melihat mata yang disenterin langsung\n  -  Indirect : Melihat mata yang tidak disenterin (terkena cahaya tidak langsung)\n\n-  Pemeriksaan bilik mata depan/ kamera okuli anterior/ lensa mata\n  -  Normal : dalam (2-3 mili) dan jernih (cahaya menembus)\n-  Refleks kornea\n  -  Normal : adanya cahaya yang memantul pada mata jika di disenterin penlight (bentar)\n-  Pemeriksaan Iris (bayangan iris)\n(3) Segmen Posterior : normal Cara\n-  Gelapkan ruangan & pasien lepas kacamata (jika pakai)\n-  Pemeriksa duduk/berdiri berhadapan dengan jarak 1 meter/ 1 lengan\n-  Minta pasien liat objek yang jauh\n-  Atur oftalmoskop sesuai ukuran kacamata pasien\n-  Pegang opthalmoskop dengan tangan kanan/ krii dan periksa dengan satu mata pemeriksa sesuai mata pasien (mata kanan pasien - mata kanan pemeriksa, dsb)\n-  Nyalakan ophthalmoskop, lihat mata pasien melalui lensa dengan jarak mata pasien ke lensa sedekat mungkin (arahkan dari 30 cm didepan pasien  ->  lalu bergerak maju)\n-  Posisi jari telunjuk pada panel lensa agar bisa menyesuaikan fokus Hasil\n-  Red refleks pantulan cahaya di mata pasien\n-  Optic disc (papil n. Opticum), pembuluh darah (arteri dan vena), makula dalam batas normal\n  -  Papil jelas\n  -  Pembuluh darah berbatas tegas : vena (besar, gelap) & arteri (kecil)\n  -  Foveola di tengah makula saat pasien melihat kearah cahaya CD ratio (cahaya terang ditengah discus opticus) : 0,3-0,5\n(4) Tekanan Intraokular : normal Cara\n-  Minta pasien liat bawah\n-  Raba sklera melalui palpebra dengan jari telunjuk tangan kanan dan kiri & jari lainnya menumpu di dahi/ pipi pasien\n-  Prediksi tekanan intraokular Prosedur & hasil\n-  Normal : (N)/ (TN: tekanan normal), seperti menekan pipi yang ada airnya\n(5) Lapang Pandang - prosedur seperti OSCE 1 - dalam batas normal -\n(6) Gerakan Bola Mata - prosedur seperti OSCE 1 - dalam batas normal -",
            "i3": "MATA Karakteristik Pemeriksaan Fisik P. Penunjang Tatalaksana Farmakologi Edukasi\nCONJUNCTIVITIS (4A)\n-  radang konjungtiva yang dapat disebabkan oleh mikroorganisme (virus, bakteri), iritasi, atau reaksi alergi.\n-  Konjungtivitis ditularkan melalui kontak langsung dengan sumber infeksi.\nKlasifikasi\n-  Konjungtivitis bakterial: Konjungtiva hiperemis, sekret purulen atau mukopurulen dapat disertai membran atau pseudomembran di konjungtiva tarsal. Curigai konjungtivitis gonore, terutama pada bayi baru lahir, jika ditemukan konjungtivitis pada dua mata dengan sekret purulen yang sangat banyak.\n-  Konjungtivitis viral: Konjungtiva hiperemis, sekret umumnya mukoserosa, dan pembesaran kelenjar preaurikular\n-  Konjungtivitis alergi: Konjungtiva hiperemis, riwayat atopi atau alergi, dan",
            "i4": "Bakterial Antibiotik\n-  Obat tetes mata Kloramfenikol 0,5%, 1 tetes tiap 4 jam R/ eye drops Chloramphenicol 0,5% fl 1 (5 mL) S.o.4.h gtt. I od/os (3 hari) Viral Carboxymethylcellulose\n-  Obat tetes mata Carboxymethylcellulose 0,5%, 1 tetes tiap 4 jam\n-  Sebagai pelumas mata, bukan antivirus R/ eye drops Carboxymethylcellulose 0,3% fl 1 S.4.d.d. gtt. I od/os p.r.n. (jika mata kering) Jika disertai herpes, beri acyclovir\n-  Acyclovir 200 mg 1 tablet x 5/ hari selama 7 hari R/ tab Acyclovir 200 mg No. XXXV S.5.d.d. Tab I p.c. (7 hari) Alergi Kortikosteroid\n-  Obat tetes mata Fluorometolona 0,1%, 1 tetes x 4 / hari R/ eye drops Fluorometholone 0,1% fl 1 S.4.d.d. gtt. I p.r.n. od/os (2 minggu)",
            "i5": "Edukasi\n-  Konjungtivitis mudah menular, karena itu sebelum dan sesudah membersihkan atau mengoleskan obat, penderita harus mencuci tangannya bersih-bersih.\n-  Jangan menggunakan handuk atau lap bersama-sama dengan penghuni rumah lainnya.\n-  Menjaga kebersihan lingkungan rumah dan sekitar.\nKriteria Rujuk\n-  Jika terjadi komplikasi pada kornea\n-  Bila tidak ada respon perbaikan terhadap pengobatan yang diberikan\nPrognosis bonam/ baik",
            "i6": "Menilai informed consent, kenyamanan pasien saat pemeriksaan mata, higiene tangan, ketelitian, dan pengenalan kondisi yang memerlukan rujukan."
          }
        },
        {
          "id": "keratitis",
          "title": "Mata merah nyeri dengan visus turun",
          "prompt": "Pengguna lensa kontak mengalami mata merah, nyeri, fotofobia, dan penurunan penglihatan.",
          "diagnosis": "Keratitis infeksius",
          "patient": {
            "Identitas dan pembuka": "Ny. Citra, 23 tahun. \"Mata kanan sangat sakit, silau, dan kabur.\"",
            "Riwayat penyakit sekarang": [
              "Nyeri, fotofobia, berair, visus turun sejak 1 hari.",
              "Tidur memakai lensa kontak dan perawatannya buruk.",
              "Tanyakan steroid mata, trauma organik, herpes, dan imun."
            ],
            "Sikap aktor": "Sulit membuka mata dan menghindari cahaya."
          },
          "itemNotes": {
            "i1": "Keluhan Khas\n-  Mata merah\n-  gatal dan berair, kadang disertai sekret.\n-  disertai penurunan visus.\nFaktor Resiko\n-  Daya tahan tubuh yang menurun\n-  Penggunaan kontak lens dengan perawatan yang tidak baik\n-  Kontaminasi zat kimia / benda asing\n-  Defisiensi vit A\n-  Lasik surgery\n-  Higiene personal yang buruk",
            "i2": "TTV - dalam batas normal -\nKondisi Umum Tampak gatal matanya, kesulitan melihat & Compos mentis\nPemeriksaan Mata\n(1) Visus\n-  menurun\n(2) Segmen Anterior Persiapan\n-  Pasien duduk berhadapan dengan pemeriksa dengan jarak 1 meter/ 1 lengan (lutut tidak bersentuhan)\n-  Gelapkan ruangan\n-  Periksa mata dari bagian yang terluar ke dalam\n-  Mulai dari mata yang sehat/ kanan Prosedur & hasil\n-  Inspeksi kelopak mata, fisura palpebra\n  -  Hasil : mata kemerahan, bengkak, hiperemis\n-  Inspeksi bulu mata : persebaran, pertumbuhan, arah bulu mata : normal\n-  Pemeriksaan kornea : kornea keruh tidak rata\n-  Periksa konjungtiva palpebra bawah : normal\n  -  Minta pasien liat atas, tekan kelopak mata inferior dgn ibu jari\n-  Periksa konjungtiva palpebra bawah\n  -  Pasien liat bawah, balik kelopak mata atas dgn ibu jari & telunjuk\n  -  Hasil : injeksi konjungtiva/ konjungtiva hiperemis\n-  Periksa Kornea\n  -  Cara : dengan sentolop cahaya dari depan samping\n-  Refleks pupil\n  -  Cara : Lakukan secara cepat 4x bergantian\n  -  Direct : Melihat mata yang disenterin langsung\n  -  Indirect : Melihat mata yang tidak disenterin (terkena cahaya tidak langsung)\n-  Pemeriksaan bilik mata depan/ kamera okuli anterior/ lensa mata\n  -  Normal : dalam (2-3 mili) dan jernih (cahaya menembus)\n-  Refleks kornea\n  -  Normal : adanya cahaya yang memantul pada mata jika di disenterin penlight (bentar)\n-  Pemeriksaan Iris (bayangan iris)\n(3) Segmen Posterior : normal Cara\n-  Gelapkan ruangan & pasien lepas kacamata (jika pakai)\n-  Pemeriksa duduk/berdiri berhadapan dengan jarak 1 meter/ 1 lengan\n-  Minta pasien liat objek yang jauh\n-  Atur oftalmoskop sesuai ukuran kacamata pasien\n-  Pegang opthalmoskop dengan tangan kanan/ kiri dan periksa dengan satu mata pemeriksa sesuai mata pasien (mata kanan pasien - mata kanan pemeriksa, dsb)\n-  Nyalakan ophthalmoskop, lihat mata pasien melalui lensa dengan jarak mata pasien ke lensa sedekat mungkin (arahkan dari 30 cm didepan pasien  ->  lalu bergerak maju)\n-  Posisi jari telunjuk pada panel lensa agar bisa menyesuaikan fokus Hasil\n-  Red refleks pantulan cahaya di mata pasien\n-  Optic disc (papil n. Opticum), pembuluh darah (arteri dan vena), makula dalam batas normal\n  -  Papil jelas\n  -  Pembuluh darah berbatas tegas : vena (besar dan merah gelap) dan arteri (kecil)\n  -  Foveola di tengah makula saat pasien melihat kearah cahaya CD ratio (cahaya terang ditengah discus opticus) : 0,3-0,5\n(4) Tekanan Intraokular : normal Cara\n-  Minta pasien liat bawah\n-  Raba sklera melalui palpebra dengan jari telunjuk tangan kanan dan kiri & jari lainnya menumpu di dahi/ pipi pasien\n-  Prediksi tekanan intraokular Prosedur & hasil\n-  Normal : (N)/ (TN: tekanan normal), seperti menekan pipi yang ada airnya\n(5) Lapang Pandang - prosedur seperti OSCE 1 - dalam batas normal -\n(6) Gerakan Bola Mata - prosedur seperti OSCE 1 - dalam batas normal -",
            "i3": "MATA Karakteristik Pemeriksaan Fisik P. Penunjang Tatalaksana Farmakologi Edukasi\nKERATITIS (4A)\n-  peradangan/ infeksi pada kornea (lapisan transparan di bagian depan mata yang menutupi iris dan pupil)\n-  Etiologi : infeksi, cedera, penyakit autoimun, atau pemakaian lensa kontak yang tidak benar.\n\nKlasifikasi\n-  Conjunctivitis\n-  Blefaritis\n-  Uveitis\nKomplikasi\n-  Ulkus\n-  Katarak\n-  Glaukoma",
            "i4": "Bakterial Antibiotik\n-  Obat tetes mata Levofloxacin 0,5%, 1 tetes tiap 6 jam R/ eye drops Levofloxacin 0,5% fl 1 S.o.6.h gtt. I od/os Viral Antivirus\n-  Salep mata Acyclovir 3 %, dioles 5 x sehari\n-  Sebagai pelumas mata, bukan antivirus R/ eye oint Acyclovir 3 % Tube No. 1 S.5.d.d. u.e. od/os Analgesik Analgesik\n-  Paracetamol 500 mg, 1 tablet x 3 / hari, diminum jika demam R/tab. Paracetamol 500 mg No. X S.p.r.n.3.d.d tab I p.c. (jika nyeri)",
            "i5": "Edukasi\n-  Keratitis mudah menular, karena itu sebelum dan sesudah membersihkan atau mengoleskan obat, penderita harus mencuci tangannya bersih-bersih.\n-  Jangan menggunakan handuk atau lap bersama-sama\n-  Menjaga kebersihan lingkungan rumah dan sekitar.\n-  Sering Kompres mata dengan kapas + air hangat 4-6x selama 15 menit\n-  Bersihkan palpebra dengan air bersih (mineral/matang) / dengan sabun bayi, pastikan mata tertutup\nKriteria Rujuk\n-  Rujuk ke Sp. M Jika terjadi komplikasi pada kornea\n-  Bila tidak ada respon perbaikan terhadap pengobatan yang diberikan\nPrognosis bonam/ baik",
            "i6": "Menilai informed consent, kenyamanan pasien saat pemeriksaan mata, higiene tangan, ketelitian, dan pengenalan kondisi yang memerlukan rujukan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik MATA FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;

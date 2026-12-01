// Dipindah dari JStudyC (data/osce-*.js @ 59a1f51) oleh scripts/import-mini-osce.mjs.
// Jangan edit manual: perbaiki di sumber lalu jalankan ulang skrip, atau lepaskan file ini dari skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "dv",
      "title": "Dermatovenerologi (DV)",
      "scenario": "Anda adalah seorang dokter jaga di klinik dokter keluarga. Seorang pasien datang dengan keluhan kulit.",
      "tasks": [
        "Lakukan anamnesis untuk kasus ini!",
        "Lakukan pemeriksaan fisik dermatologi yang relevan!",
        "Usulkan pemeriksaan penunjang dan interpretasikan!",
        "Tentukan diagnosis dan diagnosis banding!",
        "Tentukan tatalaksana farmakoterapi!",
        "Sampaikan edukasi kepada pasien!"
      ],
      "items": [
        {
          "id": "i1",
          "name": "Anamnesis",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak memfasilitasi pasien untuk menceritakn kesakitannya.",
            "1": "Peserta ujian:\nMemfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang TIDAK relevan\nATAU\nPertanyaan yang diajukan meliputi 1-2 jenis pertanyaan dibawah ini :\n1. Keluhan utama dan onset penyakit\n2. Gejala penyerta\n3. Riwayat penyakit dahulu\n4. Riwayat pengobatan\n5. Faktor risiko\n6. Faktor yang memperberat dan mengurangi keluhan\n7. Riwayat penyakit keluarga dan kondisi lingkungan\n8. Riwayat tinggal\n9. Gaya hidup",
            "2": "Peserta ujian:\nMemfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang TIDAK relevan\nATAU\nPertanyaan yang diajukan meliputi 3-4 jenis pertanyaan dibawah ini :\n1. Keluhan utama dan onset penyakit\n2. Gejala penyerta\n3. Riwayat penyakit dahulu\n4. Riwayat pengobatan\n5. Faktor risiko\n6. Faktor yang memperberat dan mengurangi keluhan\n7. Riwayat penyakit keluarga dan kondisi lingkungan\n8. Riwayat tinggal\n9. Gaya hidup",
            "3": "Peserta ujian:\nMemfasilitasi pasien untuk menceritakan kesakitannya dengan pertanyaan-pertanyaan yang TIDAK relevan\nATAU\nPertanyaan yang diajukan meliputi 5-9 jenis pertanyaan dibawah ini :\n1. Keluhan utama dan onset penyakit\n2. Gejala penyerta\n3. Riwayat penyakit dahulu\n4. Riwayat pengobatan\n5. Faktor risiko\n6. Faktor yang memperberat dan mengurangi keluhan\n7. Riwayat penyakit keluarga dan kondisi lingkungan\n8. Riwayat tinggal\n9. Gaya hidup"
          }
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Fisik",
          "weight": 3,
          "descriptors": {
            "0": "Peserta ujian tidak melakukan pemeriksaan fisik yang sesuai dengan masalah klinik pasien",
            "1": "Peserta ujian melakukan dengan benar 1-5 pemeriksaan fisik yang relevan berikut:\n1. Inspeksi wajah\n2. Inspeksi kulit\n3. Tes sensibilitas rasa, nyeri, suhu pada kelainan kulit\n4. Perabaan saraf aurikularis magnus\n5. Fungsi motorik saraf fasialis\n6. Perabaan saraf ulnaris\n7. Fungsi motorik saraf ulnaris\n8. Fungsi sensorik saraf ulnaris dan medianus\n9. Fungsi motorik saraf medianus\n10. Fungsi motorik saraf radialis\n11. Perabaan saraf peroneus komunis\n12. Perabaan saraf tibialis\n13. Fungsi motorik saraf peroneus komunis\n14. Fungsi sensorik saraf tibialis",
            "2": "Peserta ujian melakukan dengan benar 6-10 pemeriksaan fisik yang relevan berikut:\n1. Inspeksi wajah\n2. Inspeksi kulit\n3. Tes sensibilitas rasa, nyeri, suhu pada kelainan kulit\n4. Perabaan saraf aurikularis magnus\n5. Fungsi motorik saraf fasialis\n6. Perabaan saraf ulnaris\n7. Fungsi motorik saraf ulnaris\n8. Fungsi sensorik saraf ulnaris dan medianus\n9. Fungsi motorik saraf medianus\n10. Fungsi motorik saraf radialis\n11. Perabaan saraf peroneus komunis\n12. Perabaan saraf tibialis\n13. Fungsi motorik saraf peroneus komunis\n14. Fungsi sensorik saraf tibialis",
            "3": "Peserta ujian melakukan dengan benar 11-14 pemeriksaan fisik yang relevan berikut:\n1. Inspeksi wajah\n2. Inspeksi kulit\n3. Tes sensibilitas rasa, nyeri, suhu pada kelainan kulit\n4. Perabaan saraf aurikularis magnus\n5. Fungsi motorik saraf fasialis\n6. Perabaan saraf ulnaris\n7. Fungsi motorik saraf ulnaris\n8. Fungsi sensorik saraf ulnaris dan medianus\n9. Fungsi motorik saraf medianus\n10. Fungsi motorik saraf radialis\n11. Perabaan saraf peroneus komunis\n12. Perabaan saraf tibialis\n13. Fungsi motorik saraf peroneus komunis\n14. Fungsi sensorik saraf tibialis"
          }
        },
        {
          "id": "i3",
          "name": "Melakukan tes/prosedur klinik atau interpretasi data untuk menunjang diagnosis banding/diagnosis",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak meminta pemeriksaan penunjang",
            "1": "Peserta ujian hanya mengusulkan 1 pemeriksaan penunjang dan tidak melakukan interpretasi hasil",
            "2": "Peserta ujian hanya mengusulkan 1-2 pemeriksaan penunjang dengan disertai interpretasi hasil",
            "3": "Peserta ujian hanya mengusulkan 2-3 pemeriksaan penunjang dengan disertai interpretasi hasil"
          }
        },
        {
          "id": "i4",
          "name": "Menentukan diagnosis dan diagnosis banding",
          "weight": 1,
          "descriptors": {
            "0": "Peserta ujian tidak dapat menentukan diagnosis dan diagnosis banding",
            "1": "Peserta ujian dapat menetapkan diagnosis dan 1 diagnosis banding",
            "2": "Peserta ujian dapat menetapkan diagnosis dan 2 diagnosis banding",
            "3": "Peserta ujian dapat menetapkan diagnosis dan 3 diagnosis banding"
          }
        },
        {
          "id": "i5",
          "name": "Tatalaksana farmakoterapi",
          "weight": 2,
          "descriptors": {
            "0": "Peserta ujian memilih obat yang tidak tepat",
            "1": "Peserta ujian memilih obat dengan menerapkan beberapa prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian",
            "2": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga\nTETAPI tidak menuliskan resep dengan lengkap",
            "3": "Peserta ujian memilih obat dengan tepat sesuai seluruh prinsip berikut:\n1. Tepat indikasi\n2. Tepat dosis\n3. Tepat sediaan\n4. Tepat cara pemberian\n5. Tepat harga\nDAN\n● menuliskan resep dengan lengkap dan benar."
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
          "id": "leprosy-pb",
          "title": "Bercak hipopigmentasi mati rasa",
          "prompt": "Pasien memiliki tiga bercak putih kemerahan pada lengan yang tidak terasa saat disentuh.",
          "diagnosis": "Lepra pausibasiler",
          "patient": {
            "Identitas dan pembuka": "Tn. Rudi, 34 tahun. \"Bercak ini sudah lama dan rasanya kebas.\"",
            "Riwayat penyakit sekarang": [
              "Tiga bercak selama 8 bulan, tidak gatal.",
              "Sensasi sentuh, nyeri, dan suhu berkurang.",
              "Tidak ada kelemahan atau ulkus telapak."
            ],
            "Faktor risiko": [
              "Kontak serumah lama dengan penderita kusta.",
              "Pernah tinggal di daerah endemis."
            ],
            "Sikap aktor": "Malu dan takut dikucilkan; respons baik pada komunikasi tanpa stigma."
          },
          "itemNotes": {
            "i1": "Keluhan\n-  Bercak putih atau merah di lengan, dada, punggung\nFaktor Resiko\n-  Terpapar droplet dari hidung dan mulut\n-  Kontak dekat (paparan) dalam jangka waktu lama (>1 bulan) secara terus menerus\n-  Tidak menyebar melalui pegangan tangan, pelukan, sharing makanan, duduk dekat dan penyebaran berhenti ketika pasien mulai minum obat\n-  Riwayat tinggal atau bepergian ke daerah endemis (Jawa timur, Kulon Progo, Bagian timur Indonesia) dalam jangka waktu lama\n-  Sosioekonomi rendah\n-  Immunocompromised\nCardinal Sign\n-  Diagnosis tegak apabila terdapat satu dari tanda berikut:\n  -  Kelainan (lesi) kulit yang mati rasa\n  -  Penebalan saraf tepi + gangguan fungsi saraf\n  -  Adanya basil tahan asam (BTA) dalam kerokan jaringan kulit (slit skin smear)\nKlasifikasi Jenis Lepra\nTanda Utama\nPB MB\nBercak Kusta 1-5 >5\nPenebalan saraf + gangguan fungsi\nhanya 1 saraf\n>1 saraf\nKerokan jaringan kulit\nBTA - BTA +\nDistribusi Unilateral Bilateral",
            "i2": "TTV & Kondisi Umum - dalam batas normal -\nPersiapan\n(1) Pasien\n-  Mengekspos sebanyak mungkin kulit di tubuhnya\n-  Berdiri - saat inspeksi\n-  Duduk berhadapan - saat pemeriksaan sensibilitas dan saraf tepi\n(2) Alat : Penlight, kapas, jarum, tabung suhu (20 dan 40 derajat)\n(3) Diri : Cuci tangan 6 langkah WHO\nA. Inspeksi\n(1) Inspeksi Wajah\n-  Bercak kulit kemerahan/ keputihan di wajah\n-  Facies leonina\n-  Alis rontok / madarosis\n-  Hidung pelana / saddle nose\n-  Lagoftalmus / penutupan kelopak mata tidak sempurna\n(2) Inspeksi Telinga\n-  Infiltrat cuping telinga\n(3) Inspeksi Leher\n-  Pembesaran n. Auricularis magnus\n(4) Inspeksi Badan + Ekstremitas\n-  Pasien merentangkan tangan dengan telapak tangan posisi supinasi\n-  Anterior: Inspeksi bahu  ->  dada  ->  perut  ->  lengan  ->  telapak tangan  ->  kari tangan  ->  punggung tangan  ->  paha  ->  kaki  ->  jari kaki\n-  Posterior: Inspeksi dorsal telinga  ->  leher  ->  punggung  ->  pantat  ->  kaki  ->  plantar kaki (minta pasien mengangkat telapak kaki)\n-  Periksa:\n  -  Bercak kulit, nodul, ulserasi pada lengan, tungkai,badan\n  -  Jari tangan kitting/Claw hand/Preacher hand\n  -  Pemendekan jari-jari tangan /resorpsi\n  -  Atrofi tenar & hipotenar\n  -  Pemendekan jari-jari kaki/ resorpsi\n  -  Ulkus pada telapak kaki\n  -  Orchitis B. Pemeriksaan Sensibilitas\n  -  Pasien dan dokter duduk berhadapan\n  -  Penjelasan prosedur kepada pasien (mata pasien terbuka)\n  -  Pemeriksaan pada area lesi dan non-lesi (mata pasien tertutup)\n(1) Sensibilitas Sentuhan\n-  Sentuhkankan kapas pada area kulit lesi dan non-lesi secara bergantian dan acak ATAU menggunakan bolpen untuk telapak tangan dan kaki\n\nKomplikasi\n-  Arthritis\n-  Sepsis\n-  Amiloid sekunderReaksi kusta\nATAU bilateral asimetris\nsimetris\nPermukaan bercak\nkering dan kasar\nhalus dan mengkilap\nBatas bercak Tergas Kurang tegas\nMati rasa pada bercak\nJelas Kurang jelas\nDeformitas Tjd lebih cepat\nTjd pada tahap lanjut\nCiri khas - Maradosis, hidung pelana, facies leonina, ginekomastia pada pra\n\n-  Minta pasien menunjukkan lokasi sentuhan\n(2) Sensibilitas Nyeri Tajam-Tumpul\n-  Sentuhkankan sisi tajam dan tumpul jarum pada area kulit lesi dan non-lesi secara bergantian dan acak\n-  Minta pasien mengidentifikasi apakah tajam atau tumpul\n(3) Sensibilitas Suhu\n-  Sentuhkankan tabung reaksi hangat dan dingin pada area kulit lesi dan non-lesi secara bergantian dan acak\n-  Minta pasien mengidentifikasi apakah hangat atau dingin\n\nC. Pemeriksaan Saraf Tepi Palpasi\n-  Pasien dan dokter duduk berhadapan\n-  Periksa:\n  -  Penebalan/pembesaran saraf akan terasa keras\n  -  Nyeri tekan\n  -  Simetrisitas saraf kanan-kiri\n(1) N. Auricularis Magnus\n-  Kepala pasien menoleh ke sisi berlawanan dari sisi yang hendak diperiksa (pasien menoleh ke kanan ketika periksa N Auricularis magnus sisi kiri)\n-  Palpasi N.Auricularis magnus yang terletak menyilang di atas M. Sternocleidomastoideus dengan ujung jari\n(2) N. Ulnaris\n-  Tangan kanan  ->  pegang lengan bawah pasien\n-  Tangan kiri  ->  palpasi sulcus N. ulnaris di sisi medial tangan\n(3) N. Peroneus Communis\n-  Pasien duduk dengan kaki rileks\n-  Palpasi N. Peroneus communis yang terletak di belakang caput fibula dengan jari telunjuk dan jari tengah\n(4) N. Tibialis Posterior\n-  Pasien duduk dengan kaki rileks\n-  Palpasi N. Tibialis posterior yang terletak di belakang malleolus medial dengan jari telunjuk dan jari tengah Pemeriksaan Sensoris dan Motoris Pemeriksaan Wajah N. Fascialis (motoris)\n-  Minta pasien menutup mata\n-  Periksa: Lagoftalmus / penutupan kelopak mata tidak sempurna\nS. o.24.h. Tab I. p.c.\n\nPemeriksaan Ekstremitas Atas\n(1) N. Ulnaris dan N. Medianus (sensoris)\n-  Pasien dan dokter duduk berhadapan\n-  Tangan pasien dalam posisi supinasi dan diletakkan di atas meja pemeriksaan atau atas paha pasien\n-  Sentuhkankan bolpen dengan tekanan ringan pada 10 titik di telapak tangan kanan dan kiri\n-  Kesalahan > 2 titik berarti ada gangguan\n(2) N. Ulnaris (motorik)\n-  Posisi tangan pasien ekstensi\n-  Tahan jari 2-4 tangan kanan pasien dengan tangan kiri (berlaku sebaliknya)\n-  Minta pasien adduksi dan abduksi jari kelingking\n-  Periksa: kekuatan otot KUAT/ SEDANG/ LUMPUH\n(3) N. Medianus (motorik)\n-  Posisi tangan pasien ekstensi\n-  Tahan jari 2-5 tangan kanan pasien dengan tangan kanan (berlaku sebaliknya)\n-  Minta pasien menegakkan ibu jarinya dan ditahan\n-  Pemeriksa mendorong ibu jari dari arah telapak tangan dan batas telapak dan punggung tangan (dorong dari medial dan lateral)\n-  Periksa: kekuatan otot KUAT/ SEDANG/ LUMPUH\n(4) N. Radialis (motorik)\n-  Posisi tangan pasien mengepal & pronasi\n-  Tangan kiri pemeriksa  ->  memegang proksimal lengan pasien untuk memfiksasi tangan\n-  Tangan kanan pemeriksa  ->  menahan kepalan tangan saat ekstensi\n-  Periksa: kekuatan otot KUAT/ SEDANG/ LUMPUH\nPemeriksaan Ekstremitas Bawah\n(1) N. Tibialis Posterior (sensorik)\n-  Pasien dan dokter duduk berhadapan\n-  Kaki pasien diletakkan di atas paha pasien seingga telapak kaki menghadap ke atas\n-  Sentuhkankan bolpen dengan tekanan ringan pada 10 titik di telapak kaki kanan dan kiri\n-  Kesalahan > 2 titik berarti ada gangguan\n(2) N. Peroneus Communis (motorik)\n-  Pasien duduk dengan kedua telapak kaki menempel lantai\n-  Minta pasien mengangkat telapak kaki dengan tumit tetap menempel lantai\n-  Tangan pemeriksa menahan kaki pasien ke bawah\n-  Periksa: kekuatan otot KUAT/ SEDANG/ LUMPUH",
            "i3": "Pemeriksaaan MIkroskopis Basil Tahan Asam (BTA) sediaan kerokan jaringan kulit Apusan KOH\n-  sediaan kerokan kulit\n-  untuk eksklusi pityriasis dan tinea",
            "i4": "DV Karakteristik Pemeriksaan Fisik Pemeriksaan Penunjang Tatalaksana Farmakologi Edukasi\nLEPRA (4A)\n\n-  Lepra adalah penyakit menular, menahun dan disebabkan oleh Mycobacterium leprae yang bersifat intraselular obligat. Masa inkubasi rata-rata 2,5 tahun, namun dapat juga bertahun-tahun.\nDiagnosis Banding\nBercak eritema\n-  Psoriasis\n-  Tinea circinata\n-  Dermatitis seboroik Bercak putih\n-  Vitiligo\n-  Pitiriasis versikolor\n-  Pitiriasis alba Nodul\n-  Neurofibromatosis\n-  Sarkoma Kaposi\n-  Veruka vulgaris",
            "i5": "Terapi menggunakan Multi Drug Therapy (MDT) pada: a. Pasien yang baru didiagnosis kusta dan belum pernah mendapat MDT. b. Pasien ulangan, yaitu pasien yang mengalami hal-hal di bawah ini:\n-  Relaps\n-  Masuk kembali setelah default (dapat PB maupun MB)\n-  Pindahan (pindah masuk)\n-  Ganti klasifikasi/tipe c. Tablet MDT dapat diberikan pada pasien hamil dan menyusui. Bila pasien juga mengalami tuberkulosis, terapi rifampisin disesuaikan dengan tuberkulosis. d. Untuk pasien yang alergi dapson, dapat diganti dengan lampren, untuk MB dengan alergi, terapinya hanya 2 macam obat ( dikurangi DDS). Pada PB\n-  Pengobatan bulanan: hari pertama setiap bulannya (obat diminum di depan petugas) terdiri dari: 2 kapsul Rifampisin @300 mg (600 mg) dan 1 tablet Dapson/DDS 100 mg.\n-  Pengobatan harian: hari ke 2-28 setiap bulannya: 1 tablet Dapson/DDS 100 mg. 1 blister obat untuk 1 bulan.\n-  Pasien minum obat selama 6-9 bulan (± 6 blister).\n-  Pada anak 10-15 tahun, dosis Rifampisin 450 mg, dan DDS 50 mg. Obat hari pertama R/ Caps Rifampicin 300 mg No. II S. haust. Caps II R/ Tab. Dapsone 100 mg No. I S. haust. Tab I Resep harian R/ Tab. Dapsone 100mg No. XXX\n\nPada MB\n-  Pengobatan bulanan: hari pertama setiap bulannya (obat diminum di depan petugas) terdiri dari: 2 kapsul Rifampisin @300 mg (600 mg), 3 tablet Lampren (klofazimin) @ 100 mg (300 mg) dan 1 tablet dapson/DDS 100 mg.\n-  Pengobatan harian: hari ke 2-28 setiap bulannya: 1 tablet lampren 50 mg dan 1 tablet dapson/DDS 100 mg. 1 blister obat untuk 1 bulan.\n-  Pasien minum obat selama 12-18 bulan (± 12 blister).\n-  Pada anak 10-15 tahun, dosis Rifampisin 450 mg, Lampren 150 mg dan DDS 50 mg untuk dosis bulanannya, sedangkan dosis harian untuk Lampren 50 mg diselang 1 hari. Obat hari pertama R/ Caps Rifampicin 300 mg No. II S. haust. Caps II R/ Tab. Dapsone 100 mg No. I S. haust. Tab I R/ Tab. Klofazimine 100mg No.III S. haust. Tab III Resep harian R/ Tab. Dapsone 100mg No. XXX S. o.24.h. Tab I. p.c. R/ Tab. Klofazimine 50mg No. xxx S. 0.24.h. tab I. d.c. Obat Penunjang (Vutamin/ Roboransia vitamin B1, B6, dan B12 R/ tab. Vitamin b komplek No. XXX S. 1.d.d. tab I. p.c.",
            "i6": "Edukasi\n-  Menjelaskan kepada pasien dan keluarga mengenai lepra, cara penularan, dan pengobatan\n-  Keluarga diminta memonitor pengobatan pasien sampai tuntas sesaui waktu pengobat\n-  Apabila ada keluarga yang bergejala serupa, segera diperiksakan ke pelayanan kesehatan\n-  Menjaga kebersihan kulit mengurangi kontak dengan orang lain untuk mencegah penularan\n-  Memakai sandal dengan bagian atas. empuk dan bawah keras untuk melindungi telapak kaki yang lesi Kriteria rujuk\n1. Efek samping obat yang serius.\n2. Reaksi kusta dengan kondisi: a. ENL melepuh, pecah (ulserasi), suhu tubuh tinggi, neuritis. b. Reaksi tipe 1 disertai dengan bercak ulserasi atau neuritis. c. Reaksi yang disertai komplikasi penyakit lain yang berat, misalnya hepatitis, DM, hipertensi, dan tukak lambung berat.\nPrognosis bonam untuk vitam\n\ndubia ad malam untuk fungsi ekstremitas",
            "i7": "Menilai informed consent, penghormatan terhadap pasien, kehati-hatian, prioritas tindakan, dan kemampuan mengenali keterbatasan."
          }
        }
      ],
      "source": "Rubrik Mini OSCE Semester 4 (2026) — Rubrik DV FINAL.pdf",
      "official": true,
      "casesNote": "Skenario, tugas, kasus, panduan pasien, dan catatan kompetensi disusun untuk latihan; bukan bagian rubrik resmi."
    }
  ]
};

export default content;

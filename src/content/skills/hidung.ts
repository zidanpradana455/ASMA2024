// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/hidung.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-hidung",
      "title": "OSCE FASE 1 Pemeriksaan Hidung",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi masalah pasien",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i3",
          "name": "Eksplorasi faktor risiko (riwayat diet/ gaya hidup, riwayat penyakit serupa pada keluarga/ lingkungan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH",
          "guide": "(1.riwayat diet/ pola hidup pasien, 2.riwayat penyakit serupa pada keluarga, 3.riwayat penyakit pada lingkungan sekitar)",
          "descriptors": {
            "0": "bila tidak menanyakan",
            "1": "bila menanyakan 1 poin dari 3 poin diatas",
            "2": "bila menanyakan 2 poin dari 3 poin diatas",
            "3": "bila menanyakan semua poin"
          }
        },
        {
          "id": "i4",
          "name": "Melakukan resume anamnesis dengan sistematis",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH",
          "descriptors": {
            "0": "bila tidak meyampaikan",
            "1": "bila manyampaikan resume tidak lengkap",
            "2": "bila menyampaikan resume lengkap tidak dengan sistematis",
            "3": "bila menyampaikan resume lengkap dengan sistematis"
          }
        },
        {
          "id": "i5",
          "name": "Menjelaskan tujuan dilakukan pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH",
          "descriptors": {
            "0": "bila tidak menjelaskan",
            "1": "bila menjelaskan tujuan namun tidak lengkap dan tidak jelas",
            "2": "bila menjelaskan tujuan dengan lengkap dan jelas saja atau seperti poin 2 namun dengan meminta consent ke pasien",
            "3": "bila menjelaskan tujuan dengan lengkap dan jelas dengan meminta consent ke pasien"
          }
        },
        {
          "id": "i6",
          "name": "Mempersiapkan alat dan mengenakan headlamp dengan benar",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak mempersiapkan alat",
            "1": "tidak mempersiapkan alat namun memakai headlamp dengan benar atau tidak benar",
            "2": "mempersiapkan alat dan mengenakan headlamp tidak benar",
            "3": "mempersiapkan alat dan mengenakan headlamp dengan benar *mempersiapkan alat: dianggap mempersiapkan alat bila mahasiswa menyebutkan alat yang akan dipakai *mengenakan headlamp dengan benar: mengenakan headlamp tidak terbalik dan sumber cahaya berada diantara kedua bola mata dengan arah kedepan"
          }
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Posisi duduk sesuai (pasien dan pemeriksa duduk berhadapan dengan posisi oblique dimana lutut pasien dengan pemeriksa bersentuhan)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "bila posisi pemeriksa berdiri dan membungkuk saat memeriksa",
            "2": "bila posisi duduk berhadapan namun tidak dengan posisi oblique dimana lutut pasien dengan pemeriksa bersentuhan",
            "3": "bila posisi duduk berhadapan dengan posisi oblique dimana lutut pasien dengan pemeriksa bersentuhan Gambar 5. Posisi duduk pemeriksaan THT dokter-pasien (Sumber: Video pemeriksaan THTKL FKKMK UGM)"
          }
        },
        {
          "id": "i9",
          "name": "Inspeksi hidung dan wajah pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "guide": "(1.mendeskripsikan apakah mouth breathing atau nasal breathing dengan melihat bernafas lewat mulut atau hidung atau 2.mendeskripsikan bentuk hidung (apakah simetris/ bengkok) atau 3.mendeskripsikan kulit hidung dan sekitarnya)",
          "descriptors": {
            "0": "tidak melakukan inspeksi hidung",
            "1": "mendeskripsikan 1 poin dari 3 poin diatas",
            "2": "mendeskripsikan 2 poin dari 3 poin diatas",
            "3": "mendeskripsikan ke-3 poin diatas"
          }
        },
        {
          "id": "i10",
          "name": "Palpasi hidung dan sinus paranasal (kedua pipi, antara kedua bola mata, kedua dahi)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "guide": "(palpasi 1.hidung 2.kedua pipi dan antara kedua bola mata, 3.kedua dahi)",
          "descriptors": {
            "0": "tidak melakukan palpasi hidung dan area sinus paranasal",
            "1": "melakukan 1 poin dari 3 poin diatas",
            "2": "melakukan 2 poin dari 3 poin diatas",
            "3": "melakukan ke-3 poin diatas"
          }
        },
        {
          "id": "i11",
          "name": "Memilih speculum hidung yang sesuai",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak menggunakan spekulum hidung",
            "2": "menggunakan spekulum hidung tidak sesuai ukuran (terlalu kecil atau terlalu besar)",
            "3": "menggunakan spekulum hidung sesuai ukuran"
          }
        },
        {
          "id": "i12",
          "name": "Memasukkan spekulum dan memeriksa hidung dengan benar (tangan yang lain memegang bagian belakang kepala pasien)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak melakukan pemeriksaan rhinoskopi anterior",
            "1": "menggenggam spekulum hidung tidak seperti menggenggam rem tangan dan tangan lainnya tidak memegangi belakang kepala pasien",
            "2": "menggenggam spekulum hidung seperti menggenggam rem tangan dengan jari telunjuk fiksasi daerah dorsum nasi namun tangan lainnya tidak memegangi belakang kepala pasien atau menggenggam spekulum hidung tidak seperti menggenggam rem tangan namun tangan lainnya memegangi belakang kepala pasien",
            "3": "menggenggam spekulum hidung seperti menggenggam rem tangan dengan jari telunjuk fiksasi daerah dorsum nasi dan tangan lainnya memegangi belakang kepala pasien"
          }
        },
        {
          "id": "i13",
          "name": "Menggenggam spekulum hidung dengan cara ibu jari pada joint spekulum, jari telunjuk diletakkan pada dorsum hidung dan jari lainnya pada batang spekulum untuk memegang.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak melakukan pemeriksaan rhinoskopi anterior",
            "2": "menggenggam spekulum tidak sesuai deskripsi",
            "3": "menggenggam spekulum sesuai deskripsi"
          }
        },
        {
          "id": "i14",
          "name": "Evaluasi mukosa cavum nasi, konka, dan septum serta deskripsikan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "guide": "Menarasikan kondisi 1.mukosa cavum nasi, 2.konka, dan 3.septum.",
          "descriptors": {
            "0": "tidak menarasikan",
            "1": "menarasikan 1 dari 3 poin",
            "2": "menarasikan 2 dari 3 poin",
            "3": "menarasikan ke-3 poin tersebut"
          }
        },
        {
          "id": "i15",
          "name": "Mengangkat dan memposisikan speculum dengan benar (bibir spekulum tetap terbuka saat dikeluarkan)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak melakukan pemeriksaan rhinoskopi anterior",
            "1": "saat mengeluarkan spekulum, kondisi bibir spekulum tertutup sehingga menyebabkan rasa tidak nyaman pada pasien (bulu hidung tercabut)",
            "2": "saat mengeluarkan spekulum, kondisi bibir spekulum tertutup namun pasien tidak mengeluhkan rasa tidak nyaman",
            "3": "mengangkat spekulum dengan kondisi bibir spekulum tetap terbuka"
          }
        },
        {
          "id": "i16",
          "name": "Taruh spekulum hidung yang sudah digunakan pada Nierbeken (bengkok)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "descriptors": {
            "0": "tidak melakukan pemeriksaan rhinoskopi anterior",
            "1": "meletakkan spekulum hidung tidak pada Nierbeken",
            "3": "meletakkan spekulum hidung pada Nierbeken"
          }
        },
        {
          "id": "i17",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i18",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i19",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 3 (Pemeriksaan Hidung) untuk peserta.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      }
    }
  ]
};

export default content;

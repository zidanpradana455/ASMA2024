// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/antropometri.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-antropometri",
      "title": "OSCE FASE 1 Pemeriksaan Antropometri Dewasa",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, mengenalkan diri, menanyakan identitas",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan keluhan utama, Location, chronology, Quantity, Severity , Modifying factor , Associated manifestation: gejala-gejala yang menyertai *",
          "competency": "MENGUMPULKAN INFORMASI",
          "guide": "Apabila dapat menyebutkan dua keluhan penyerta, sudah dianggap sempurna (skor 3)"
        },
        {
          "id": "i3",
          "name": "Menanyakan riwayat penyakit dahulu , riwayat kesehatan keluarga , dan riwayat pribadi pasien",
          "competency": "MENGUMPULKAN INFORMASI"
        },
        {
          "id": "i4",
          "name": "Melakukan resume masalah ((Keluhan utama, riwayat penyakit sekarang, dahulu, keluarga dan sosial (lifestyle))",
          "competency": "MENGUMPULKAN INFORMASI"
        },
        {
          "id": "i5",
          "name": "Menyampaikan tujuan dan cara pemeriksaan serta meminta persetujuan pasien secara lisan untuk dilakukan pemeriksaan Tinggi dan berat Tubuh serta lingkar perut.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan dengan alcuta (alternatif cuci tangan) metode WHO",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Memilih instrumen yang tepat sesuai yang diukur (timbangan berat, anthropometer vertikal, pita ukur)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Memberi instruksi kepada pasien untuk melepaskan alas kaki, melepas barang bawaan saat mengukur BB dan TB, mengekspos perut saat mengukur lingkar perut serta berdiri dengan posisi yang benar.*",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Menempatkan alat sesuai titik landmark pada tubuh.** TB (vertex), Lingkar perut (setinggi pinggang), BT (berat tubuh dibagi rata kedua telapak kaki)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Melakukan pengukuran dengan posisi dokter, pasien dan alat dengan tepat (lingkar perut) (dokter di samping pasien), stadiometer di belakang pasien, dokter di depan skala timbangan berat. Pengukuran dilakukan minimal dua kali.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Melakukan pengisian blangko pengukuran untuk penilaian hasil indeks massa tubuh dan penilaian hasil lingkar perut. (diserahkan ke penguji)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Menyimpulkan rangkuman hasil pemeriksaan fisik dan menyampaikan kepada pasien.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Menyampaikan edukasi sederhana kepada pasien terkait keluhannya (CERDIK, cek kesehatan, enyah rokok, rajin olahraga, diet yang sehat seimbang, istirahat yang cukup, kelola stress).",
          "competency": "EDUKASI"
        },
        {
          "id": "i14",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan: (Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri, memperhatikan kenyamanan pasien, melakukan tindakan sesuai prioritas, menunjukkan rasa hormat kepada pasien, mengetahui keterbatasan dengan merujuk atau melakukan konsultasi lanjutan bila diperlukan).",
          "competency": "PERILAKU PROFESIONAL"
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 1 (Anthropometri) untuk peserta.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      },
      "notes": [
        "* Apabila dapat menyebutkan dua keluhan penyerta, sudah dianggap sempurna (skor 3)",
        "GLOSARIUM Global rating scale adalah kesan penguji setelah melihat kemampuan peserta dalam melakukan pemeriksaan secara keseluruhan dengan mengacu pada tujuan belajar Fase 1. Tujuan belajar Fase 1 adalah melakukan keterampilan klinis dasar pemeriksaan antropometri. Kategori penilaian terdiri atas gagal (fail), minimal kemampuan untuk dinyatakan lulus (borderline), lulus (pass), dan sempurna (excellent)"
      ]
    }
  ]
};

export default content;

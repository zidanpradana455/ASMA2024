// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/antropometri-pediatri.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-antropometri-pediatri",
      "title": "OSCE Pemeriksaan Antropometri Pediatri",
      "items": [
        {
          "id": "i1",
          "name": "Melakukan 9 informed consent pemeriksaan (kepada penguji).",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Mencuci tangan sebelum dan setelah pengukuran",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i3",
          "name": "Melakukan pengukuran berat badan secara lege artis (melepas baju dan asesoris)",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i4",
          "name": "Melakukan pengukuran panjang badan secara lege artis (memastikan kepala menempel headboard dan kaki menempel foot board)",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i5",
          "name": "Melakukan pengukuran lingkar kepala secara lege artis (memastikan pita meter melalui glabela, atas telinga dan protuberantia occipitalis externa)",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i6",
          "name": "Melakukan penilaian indikator BB/U sesuai kurva pertumbuhan WHO dan sampaikan kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i7",
          "name": "Melakukan penilaian indikator PB/U sesuai kurva pertumbuhan WHO dan sampaikan kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i8",
          "name": "Melakukan penilaian indikator BB/PB sesuai kurva pertumbuhan WHO 2006 sampaikan kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i9",
          "name": "Melakukan penilaian status gizi bayi sesuai dengan kurva pertumbuhan WHO 2006 untuk indikator Lingkar Kepala/U dan sampaikan kepada penguji",
          "competency": "MENGUMPULKAN INFORMASI: PENGUKURAN ANTROPOMETRI"
        },
        {
          "id": "i10",
          "name": "Menyebutkan 9 edukasi yang perlu diberikan kepada orang tua berdasarkan hasil yang diperoleh (sampaikan kepada penguji)",
          "competency": "EDUKASI"
        },
        {
          "id": "i11",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — CEKLIS Station 7 - Soal Pediatric Anthropometry.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan sama sekali",
        "1": "Dilakukan, tetapi tidak lengkap dan teknik tidak tepat",
        "2": "Dilakukan dengan lengkap tetapi tidak tepat",
        "3": "Dilakukan dengan lengkap dan tepat"
      }
    }
  ]
};

export default content;

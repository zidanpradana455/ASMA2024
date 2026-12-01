// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/konseling-laktasi.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-konseling-laktasi",
      "title": "OSCE Konseling Laktasi",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, dan membentuk kedekatan interpersonal",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan keluhan pasien (keluhan utama, riwayat kehamilan, riwayat persalinan,nifas)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI"
        },
        {
          "id": "i3",
          "name": "Eksplorasi pendapat, persepsi, dan hendaya dalam melakukan laktasi",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI"
        },
        {
          "id": "i4",
          "name": "Menanyakan sejauh mana pengetahuan pasien (pentingnya menyusui, cara laktasi/latching yang benar, alternatif cara menyusui apabila ibu bekerja, cara menilai kondisi payudara).",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI"
        },
        {
          "id": "i5",
          "name": "Memberikan informasi sesuai dengan penilaian berdasarkan poin poin pertanyaan sebelumnya.",
          "competency": "ACTION: EDUKASI LAKTASI"
        },
        {
          "id": "i6",
          "name": "Menunjukan cara menyusui menggunakan manekin boneka menyusui",
          "competency": "ACTION: EDUKASI LAKTASI"
        },
        {
          "id": "i7",
          "name": "Mencapai kesepakatan dan follow up (tindakan menyusui)",
          "competency": "ACTION: EDUKASI LAKTASI"
        },
        {
          "id": "i8",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — CEKLIS Station 8 - Konseling Laktasi.pdf",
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

// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/jantung.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-jantung",
      "title": "OSCE Pemeriksaan Jantung",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, memperkenalkan diri, menanyakan identitas",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi keluhan utama dan riwayat penyakit sekarang menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i4",
          "name": "Menjelaskan maksud tujuan dari pemeriksaan, tindakan/ pemeriksaan yang akan dilakukan dan meminta ijin untuk melakukannya",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Memposisikan pasien dengan mempertimbangkan aspek kenyamanan pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Inspeksi : melihat bentuk, kesimetrisan dada dan pulsasi ictus cordis",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Palpasi : merasakan pulsasi, thrill, heaving pada area 4 katup jantung ictus cordis",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Perkusi : mencari batas jantung kanan, atas dan bawah",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Auskultasi : mendengar S1 dan S2, ada/tidak bising jantung (sambil meraba karotis jantung)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Memposisikan pasien dengan posisi semierect 45∘ dan menoleh ke arah berlawanan dari pemeriksa",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Menunjukkan lokasi vena jugularis interna/eksterna dextra",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Mengukur ketinggian vertikal pulsasi vena jugularis terhadap angulus sternum",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i14",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i15",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 2 (Jantung) untuk peserta.pdf",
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

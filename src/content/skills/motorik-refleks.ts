// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/motorik-refleks.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-motorik-refleks",
      "title": "OSCE FASE 1 Pemeriksaan Kekuatan Otot dan Refleks Fisiologis",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi keluhan utama dan riwayat penyakit sekarang (onset, lokasi, progresi, gejala penyerta, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i3",
          "name": "Eksplorasi riwayat penyakit dahulu (faktor risiko, riwayat penyakit dahulu, riwayat penyakit keluarga, dan riwayat pribadi/gaya hidup yang relevan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i4",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Melakukan minimal 4 dari pemeriksaan kekuatan otot ekstremitas atas berikut(*)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "points": [
            "Pemeriksaan Otot deltoids",
            "Pemeriksaan Otot Biceps",
            "Pemeriksaan Otot Triceps",
            "Pemeriksaan pergelangan tangan",
            "Pemeriksaan jari-jari"
          ]
        },
        {
          "id": "i6",
          "name": "Melakukan minimal 6 pemeriksaan otot berikut (masing-masing regio harus diperiksa 2 pemeriksaan) pemeriksaan kekuatan otot ekstremitas bawah(*) Pasien diminta untuk berbaring",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "points": [
            "Pemeriksaan Fleksi Panggul",
            "Pemeriksaan Adduksi Panggul",
            "Pemeriksaan Abduksi Panggul",
            "Pemeriksaan Ekstensi Panggul",
            "Pemeriksaan Ekstensi Lutut",
            "Pemeriksaan Fleksi Lutut",
            "Pemeriksaan Dorsofleksi Kaki",
            "Pemeriksaan Plantarfleksi Kaki"
          ]
        },
        {
          "id": "i7",
          "name": "Melakukan minimal 2 pemeriksaan refleks fisiologis ekstremitas atas berikut ini(*)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "points": [
            "Refleks Biceps",
            "Refleks Triceps",
            "Refleks Brachioradialis"
          ]
        },
        {
          "id": "i8",
          "name": "Melakukan pemeriksaan refleks fisiologis ekstremitas bawah berikut ini:",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK",
          "points": [
            "Refleks Patella",
            "Refleks Achilles"
          ]
        },
        {
          "id": "i9",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Menyampaikan edukasi sederhana kepada pasien (meliputi: hasil pemeriksaan, hubungan penyakit saat ini dengan faktor risiko, dan kemungkinan untuk dirujuk)",
          "competency": "EDUKASI"
        },
        {
          "id": "i11",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak",
            "membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 5 (Kekuatan otot dan Refleks fisiologis) untuk peserta.pdf",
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

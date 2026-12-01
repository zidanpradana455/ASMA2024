// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/lokomotor-pembalutan.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-lokomotor-pembalutan",
      "title": "OSCE FASE 1 Basic Locomotor Examination And Bandaging",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi keluhan utama dan riwayat penyakit sekarang (riwayat trauma, gejala penyerta, riwayat pengobatan), faktor risiko, dan riwayat penyakit keluarga",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "Menyimpulkan hasil anamnesis dan menjelaskan pemeriksaan fisik yang akan dilakukan",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i4",
          "name": "Melakukan cuci tangan sebelum dan sesudah pemeriksaan fisik",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Pemeriksaan musculoskeletal inspeksi, palpasi, movement (Look, Feel dan Move)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan informed consent tindakan bandaging kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Memilih perban yang tepat",
          "competency": "TINDAKAN PEMASANGAN BANDAGE",
          "guide": "Peserta memilih elastic bandage berukuran 4 atau 6 inci Peserta memilih perban yang bersifat elastis"
        },
        {
          "id": "i8",
          "name": "Memasang perban dengan tepat (posisi, metode)",
          "competency": "TINDAKAN PEMASANGAN BANDAGE"
        },
        {
          "id": "i9",
          "name": "Memastikan perban tidak terlalu kencang atau kendor, serta memastikan perban dapat menghambat mobilitas sendi.",
          "competency": "TINDAKAN PEMASANGAN BANDAGE",
          "guide": "Pasca pemasangan elastic perban peserta memastikan perban tidak terlalu erat dan status neurovaskuler bagian distal tetap baik"
        },
        {
          "id": "i10",
          "name": "Melakukan evaluasi sensibilitas, pulsasi, waktu pengisian kapiler, suhu, dan pergerakan di daerah distal luka",
          "competency": "TINDAKAN PEMASANGAN BANDAGE"
        },
        {
          "id": "i11",
          "name": "Menyampaikan edukasi kepada pasien (Prinsip PRICE dan periksa kembali ke dokter jika diperlukan)",
          "competency": "EDUKASI"
        },
        {
          "id": "i12",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PROFESIONALISME",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 14 (Muskuloskeletal Exam dan Bandaging) untuk peserta.docx (2).pdf",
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

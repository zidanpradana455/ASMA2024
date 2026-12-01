// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/saraf-kranial.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-saraf-kranial",
      "title": "OSCE FASE 1 Pemeriksaan Neurologi (Nervus Cranialis)",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi keluhan utama dan riwayat penyakit sekarang (onset penyakit, durasi, lokasi, karakteristik keluhan utama, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i3",
          "name": "Eksplorasi faktor yang memperberat dan memperingan keluhan utama",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i4",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Melakukan pemeriksaan refleks pupil (dilakukan pada manekin) (Menggunakan penlight, menyinari salah satu mata dengan penlight/memastikan sinar penlight hanya mengenai 1 mata, melihat respons refleks pupil yang miosis pada mata yang disinari/direct reflex dan sisi mata yang tidak disinari/indirect reflex, melakukan hal yang sama untuk sisi mata lainnya)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Melakukan pemeriksaan refleks kornea (dilakukan pada manekin) (Menggunakan tissue/kapas yang sudah dipilin, menyentuhkan ujung tissue/kapas yang dipilin pada limbus kornea, melihat respons berkedip pada kedua mata, melakukan hal yang sama untuk sisi mata lainnya)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Melakukan pemeriksaan nervus facialis, minimal 4 dari pemeriksaan berikut: mengerutkan dahi, menutup mata, mengangkat alis, menggembungkan pipi, tersenyum (simetris atau tidak), bersiul/mencucu",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i10",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak",
            "Membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 5 (Cranial Nerve) untuk peserta.docx (1) (1).pdf",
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

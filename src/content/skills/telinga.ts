// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/telinga.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-telinga",
      "title": "OSCE FASE 1 Pemeriksaan Telinga",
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
          "name": "Eksplorasi Riwayat Kesehatan pasien (Riwayat penyakit pasien, riwayat penyakit keluarga pasien, riwayat pola hidup pasien)",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i4",
          "name": "Melakukan resume anamnesis dengan sistematis",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i5",
          "name": "Menjelaskan tujuan dilakukan pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: EKSPLORASI MASALAH"
        },
        {
          "id": "i6",
          "name": "Persiapkan alat dan mengenakan headlamp dengan benar",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Posisi duduk sesuai (pasien dan pemeriksa duduk berhadapan dengan posisi oblique dimana lutut pasien dengan pemeriksa bersentuhan)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Inspeksi daun telinga dan sekitarnya (scar, bekas luka operasi, inflamasi, pits/ sinus)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Palpasi pinna, tulang mastoid, tip mastoid, regio parotis, sendi temporomandibular untuk mengetahui adanya nyeri dan tenderness.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Pemeriksaan telinga luar sampai membrane timpani menggunakan headlamp sedangkan liang telinga dalam sampai membrane timpani menggunakan otoskop.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Pada pemeriksaan otoskop, memegang otoskop seperti memegang pensil, jari kelingking menyentuh wajah/pipi.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Saat pemeriksaan kanalis auditorius eksternus dan membrane timpani, telinga kanan pasien diperiksa menggunakan tangan kanan pemeriksa dan telinga kiri diperiksa menggunakan tangan kiri pemeriksa sedangkan tangan lainnya menarik pinna kearah posterosuperior pada pasien dewasa atau menarik kearah posteroinferior pada pasien balita.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i14",
          "name": "Lakukan identifikasi kondisi canalis auditorius eksternus dan membrane timpani.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i15",
          "name": "Melakukan pemeriksaan Tes Rinne (menggunakan garpu tala 512 Hz) dan interpretasi hasil",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i16",
          "name": "Melakukan pemeriksaan Tes Weber (menggunakan garpu tala 512 Hz) dan interpretasi hasil",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i17",
          "name": "Melakukan pemeriksaan Tes Schwabach (menggunakan garpu tala 512 Hz) dan interpretasi hasil",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i18",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i19",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i20",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 3 (Pemeriksaan Telinga) untuk peserta .pdf",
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

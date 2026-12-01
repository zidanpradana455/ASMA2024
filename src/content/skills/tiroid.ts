// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/tiroid.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-tiroid",
      "title": "OSCE Fase 1 IPM Pemeriksaan Kelenjar Tiroid",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, mengenalkan diri, menanyakan identitas",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan keluhan utama dan riwayat penyakit sekarang (onset penyakit, karakteristik keluhan utama, gejala penyerta, riwayat pengobatan) dan faktor yang memperberat dan memperingan",
          "competency": "MENGUMPULKAN INFORMASI DAN RESUME"
        },
        {
          "id": "i3",
          "name": "Menanyakan faktor risiko (riwayat diet/gaya hidup, riwayat penyakit serupa pada keluarga/ lingkungan) dan riwayat pribadi (life style)",
          "competency": "MENGUMPULKAN INFORMASI DAN RESUME"
        },
        {
          "id": "i4",
          "name": "Melakukan resume masalah ((Keluhan utama, riwayat penyakit sekarang, dahulu, keluarga dan sosial dan pribadi (lifestyle))",
          "competency": "MENGUMPULKAN INFORMASI DAN RESUME"
        },
        {
          "id": "i5",
          "name": "Menyampaikan tujuan dan cara pemeriksaan serta meminta persetujuan pasien secara lisan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i6",
          "name": "Meminta pasien untuk duduk di bed pemeriksaan dan membebaskan bagian leher dan supraclavicula dan retroauricular dari pakaian.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan dengan alcuta metode WHO",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Meminta pasien mengikuti instruksi pemeriksaan fisik (meminta pasien menelan ludah, menyebutkan bila terasa nyeri, meminta pasien menengadahkan kepala)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Melakukan inspeksi kelenjar tiroid dengan tepat dari depan (gerakan tiroid saat menelan, menilai simetrisitas struktur kanan kiri leher, mengamati adanya pulsasi vasa leher, dan tanda inflamasi)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Melakukan palpasi tiroid dengan tepat dari belakang pasien yaitu tangan pemeriksa meraba di bawah kartilago cricoid saat istirahat atau menelan (menilai ukuran, bentuk, konsistensi, adanya nodul atau nyeri)",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Mahasiswa menjawab perintah penguji. Bila ada pembesaran,yaitu mengukur nodul pada tiroid dengan pita ukur dan auskultasi dengan stetoskop untuk mendengarkan bruit pada kedua lobus.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Menyampaikan kepada pasien hasil inspeksi, palpasi dan auskultasi, dan menyimpulkan hasil.",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i14",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 1 (Endokrin) untuk peserta.pdf",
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

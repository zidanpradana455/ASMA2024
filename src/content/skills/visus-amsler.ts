// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/visus-amsler.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-visus-amsler",
      "title": "OSCE FASE 1 Station 4 - Pemeriksaan Mata (Visus dan Amsler Grid)",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Eksplorasi permasalahan (kebutuhan pasien, riwayat penyakit sekarang, dahulu, keluarga, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS"
        },
        {
          "id": "i3",
          "name": "INFORMED CONSENT: Menjelaskan maksud dan tujuan pemeriksaan yang akan dilakukan, tindakan/pemeriksaan yang akan dilakukan, dan meminta ijin untuk melakukannya",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i4",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i5",
          "name": "Minta pasien agar duduk menghadap Snellen chart dengan jarak 6 meter. Jika pasien memakai kacamata, minta agar ia melepaskannya.",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i6",
          "name": "Minta pasien agar menutup sebelah mata satu persatu yang tidak diperiksa tanpa menekannya, pemeriksaan dimulai pada mata kanan",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i7",
          "name": "Minta pasien agar memandang ke depan dengan santai, tanpa memicingkan mata.",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i8",
          "name": "Minta pasien untuk mengidentifikasi semua huruf yang tercetak pada Snellen chart, dimulai dari deretan paling atas kemudian menurun, satu persatu tanpa kaca mata dan dengan kaca mata (bila ada)",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i9",
          "name": "Gunakan Snellen chart, menghitung jari, lambaian tangan, atau daya tangkap terhadap cahaya dengan cara yang benar sesuai temuan",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i10",
          "name": "Lakukan prosedur yang sama pada mata kiri",
          "competency": "PEMERIKSAAN VISUS"
        },
        {
          "id": "i11",
          "name": "Minta pasien untuk menutup sebelah mata yang tidak diperiksa tanpa menekannya, dimulai pada mata kanan",
          "competency": "PEMERIKSAAN AMSLER GRID"
        },
        {
          "id": "i12",
          "name": "Minta pasien untuk melihat amsler grid (Fokus pada titik hitam di central) pada jarak 30-40cm",
          "competency": "PEMERIKSAAN AMSLER GRID"
        },
        {
          "id": "i13",
          "name": "Minta pasien untuk mendeskripsikan apa yang dilihat dari amsler grid",
          "competency": "PEMERIKSAAN AMSLER GRID",
          "points": [
            "Apakah garis yang ada tampak lurus / berkelok?",
            "Apakah ada yang tertutup area kehitaman / hilang (putih tanpa garis)?"
          ]
        },
        {
          "id": "i14",
          "name": "Lakukan prosedur yang sama pada mata kiri",
          "competency": "PEMERIKSAAN AMSLER GRID"
        },
        {
          "id": "i15",
          "name": "Menyampaikan edukasi sederhana (hasil pemeriksaan visus dan Amsler Grid) kepada pasien",
          "competency": "EDUKASI"
        },
        {
          "id": "i16",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan:",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan hati-hati & teliti sehingga tidak membahayakan pasien & diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 4 (Visus dan Amsler Grid) untuk peserta.pdf",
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

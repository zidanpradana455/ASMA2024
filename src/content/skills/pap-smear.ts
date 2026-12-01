// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/pap-smear.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-pap-smear",
      "title": "OSCE FASE 1 Sistem Reproduksi - PAP Smear",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, memperkenalkan diri, menanyakan identitas pasien (nama, usia, paritas)",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan keluhan utama/maksud kedatangan pasien (keputihan) dan mengeksplorasi riwayat penyakit sekarang (onset penyakit, karakteristik keluhan utama, gejala penyerta, riwayat pengobatan)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS SEDERHANA"
        },
        {
          "id": "i3",
          "name": "Menanyakan Riwayat penyakit dahulu dan riwayat penyakit keluarga (Riwayat penyakit serupa pada keluarga)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS SEDERHANA"
        },
        {
          "id": "i4",
          "name": "Eksplorasi faktor risiko (riwayat diet/gaya hidup, merokok dan faktor yang memperberat dan memperingan, riwayat menstruasi, riwayat kontrasepsi",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS SEDERHANA"
        },
        {
          "id": "i5",
          "name": "Melakukan verbal informed consent (minta persetujuan kepada pasien akan dilakujan pemberiksaan)",
          "competency": "MENGUMPULKAN INFORMASI: ANAMNESIS SEDERHANA"
        },
        {
          "id": "i6",
          "name": "Mempersiapkan instrumen, larutan fiksasi, dan formulir rujukan pemeriksaan sitologi dan menyalakan lampu pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i7",
          "name": "Mempersilakan pasien berkemih dan berbaring pada posisi litotomi",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i8",
          "name": "Mencuci tangan 6 langkah kemudian melakukan inspeksi dan palpasi abdomen",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i9",
          "name": "Mencuci tangan dan memakai sarung tangan kemudian melakukan pemeriksaan inspeksi, palpasi genitalia eksterna dan inspekulo",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i10",
          "name": "Memasukkan dengan benar spatula ke dalam kanalis servikalis, memutarnya 360o untuk mengusap semua permukaan serviks/Memasukan dengan benar cytobrush ke dalam kanalis servikalis memutarnya 180o untuk mengusap semua permukaan serviks",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i11",
          "name": "Mengoles spatula/ cytobrush di atas kaca objek yang disediakan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i12",
          "name": "Memasukkan kaca objek ke dalam larutan fiksasi Alkohol 90%",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i13",
          "name": "Melepas speculum",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i14",
          "name": "Memasukkan sarung tangan ke dalam chlorine 0,5%, kemudian mencuci tangan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i15",
          "name": "Mematikan lampu pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i16",
          "name": "Mencuci tangan setelah pemeriksaan",
          "competency": "MENGUMPULKAN INFORMASI: PEMERIKSAAN FISIK"
        },
        {
          "id": "i17",
          "name": "Lakukan poin berikut",
          "competency": "EDUKASI",
          "points": [
            "Menjelaskan hasil pemeriksaan ginekologi yang dilakukan",
            "Menjelaskan bahwa hasil pap smear membutuhkan waktu kurang lebih 1 minggu",
            "Menjelaskan bahwa apabila hasilnya normal pasien harus deteksi dini secara rutin"
          ]
        },
        {
          "id": "i18",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 10 (Pap Smear) untuk peserta.pdf",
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

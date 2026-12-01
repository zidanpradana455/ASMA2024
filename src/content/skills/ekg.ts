// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/ekg.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-ekg",
      "title": "OSCE Pemeriksaan EKG",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, memperkenalkan diri, menanyakan identitas",
          "competency": "PERSIAPAN TINDAKAN"
        },
        {
          "id": "i2",
          "name": "Memberikan penjelasan mengenai tindakan dan meminta persetujuan pasien",
          "competency": "PERSIAPAN TINDAKAN"
        },
        {
          "id": "i3",
          "name": "Meminta pasien untuk melepaskan barang-barang berbahan logam",
          "competency": "PERSIAPAN TINDAKAN"
        },
        {
          "id": "i4",
          "name": "Meminta pasien untuk membuka baju bagian depan dan berbaring di bed pemeriksaan",
          "competency": "PERSIAPAN TINDAKAN"
        },
        {
          "id": "i5",
          "name": "Melakukan pengecekan mesin EKG, menyambungkan kabel ke sumber listrik, memastikan kabel-kabel sudah terpasang",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i6",
          "name": "Melakukan cuci tangan sebelum dan setelah melakukan tindakan",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i7",
          "name": "Membersihkan . elektroda dengan alkohol",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i8",
          "name": "Membersihkan kulit pasien dengan alkohol",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i9",
          "name": "Memberikan gel pada lokasi yang akan dipasang elektroda",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i10",
          "name": "Meletakkan elektroda dengan benar pada lokasi yang telah diberikan gel",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i11",
          "name": "Memastikan kertas print sudah terpasang dengan benar",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i12",
          "name": "Melakukan perekaman EKG",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i13",
          "name": "Menuliskan identitas pasien dan waktu pemeriksaan pada hasil EKG",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i14",
          "name": "Melepas seluruh elektroda dari tubuh pasien",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i15",
          "name": "Membersihkan gel dari tubuh pasien, meminta untuk memakai baju kembali",
          "competency": "TEKNIK PEMERIKSAAN EKG"
        },
        {
          "id": "i16",
          "name": "Menyampaikan bacaan irama dan heart rate hasil EKG pasien kepada penguji",
          "competency": "INTERPRETASI HASIL EKG"
        },
        {
          "id": "i17",
          "name": "Menyampaikan hasil EKG secara umum kepada pasien",
          "competency": "INTERPRETASI HASIL EKG"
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
      "source": "Checklist OSCE Fase I angkatan 2024 — CEKLIS Station 9 - EKG.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik"
      }
    }
  ]
};

export default content;

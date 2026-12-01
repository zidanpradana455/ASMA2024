// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/abdomen.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-abdomen",
      "title": "OSCE FASE 1 Pemeriksaan Abdomen",
      "items": [
        {
          "id": "i1",
          "name": "GREET (Salam, memperkenalkan diri, perilaku non verbal, serta menanyakan identitas pasien secara sekuensial dan empati, ramah, membangun kepercayaan pasien)",
          "competency": "INTERAKSI DOKTER-PASIEN"
        },
        {
          "id": "i2",
          "name": "Menjelaskan maksud tujuan dari pemeriksaan, tindakan/ pemeriksaan yang akan dilakukan dan meminta ijin untuk melakukannya serta memposisikan pasien dengan mempertimbangkan aspek kenyamanan pasien.",
          "competency": "PEMERIKSAAN FISIK"
        },
        {
          "id": "i3",
          "name": "Pemeriksaan tekanan darah (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL"
        },
        {
          "id": "i4",
          "name": "Pemeriksaan suhu (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL"
        },
        {
          "id": "i5",
          "name": "Pemeriksaan denyut nadi (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL"
        },
        {
          "id": "i6",
          "name": "Pemeriksaan laju respirasi (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL"
        },
        {
          "id": "i7",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i8",
          "name": "Berdiri di kanan pasien dan meminta pasien membuka area abdomen kemudian menekuk lutut pasien dengan diberi 2 bantal untuk disangga",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i9",
          "name": "Inspeksi seluruh abdomen",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i10",
          "name": "Melakukan auskultasi di 1 titik sebelum perkusi dan palpasi",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i11",
          "name": "Melakukan perkusi 13 titik di 4 kuadran atau 9 regio serta perkusi hepar & lien",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i12",
          "name": "Melakukan perkusi liver span, menentukan batas lobus kanan dan lobus kiri hepar",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i13",
          "name": "Melakukan perkusi di lien pada saat ekspirasi dan saat inspirasi dalam",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i14",
          "name": "Melakukan palpasi",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i15",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MELAKUKAN PEMERIKSAAN KLINIS DASAR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i16",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "MENYAMPAIKAN HASIL PEMERIKSAAN FISIK DAN MELAKUKAN EDUKASI SEDERHANA",
          "points": [
            "Cek kesehatan secara berkala",
            "Tetap tidak merokok",
            "Rutin berolahraga",
            "Diet seimbang dan teratur",
            "Istirahat cukup",
            "Kelola stress"
          ]
        },
        {
          "id": "i17",
          "name": "Melakukan cuci tangan sebelum dan setelah melakukan pemeriksaan",
          "competency": "PROFESIONALISME"
        },
        {
          "id": "i18",
          "name": "Memperhatikan aspek kenyamanan pasien (menghangatkan stetoskop)",
          "competency": "PROFESIONALISME"
        },
        {
          "id": "i19",
          "name": "Menyampaikan hasil pemeriksaan kepada pasien dengan cakap (bahasa pasien)",
          "competency": "PROFESIONALISME"
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 2 (Abdomen) untuk peserta.pdf",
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

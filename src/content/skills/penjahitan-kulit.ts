// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/penjahitan-kulit.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-penjahitan-kulit",
      "title": "OSCE FASE 1 Skin Suturing",
      "items": [
        {
          "id": "i1",
          "name": "Menegaskan indikasi, langkah prosedur, dan komplikasi persetujuan tindakan secara singkat (1 menit)"
        },
        {
          "id": "i2",
          "name": "Melakukan pengecekan persiapan alat, dan menginstruksikan posisi pasien",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i3",
          "name": "Menarasikan tindakan aseptik dan menggunakan sarung tangan steril secara open methode",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i4",
          "name": "Melakukan desinfeksi medan tindakan dengan agen antimicrobial dari sentral ke perifer",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i5",
          "name": "Memasang linen steril berlubang, dan dipersempit dengan linen forceps",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i6",
          "name": "Melakukan anastesi local dengan lidokain 2% dengan teknik infiltratif",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i7",
          "name": "Membuka sachet benang, memasang jarum-benang atraumatik cutting pada needle holder secara benar",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i8",
          "name": "Membuat 2 jahitan kutis dengan teknik yang tepat dan jarak yang sesuai",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i9",
          "name": "Membersihkan dan mengeringkan area di sekitar jahitan",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i10",
          "name": "Menutup 1 luka dengan kassa steril dan plester",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i11",
          "name": "Melepaskan jahitan sesuai kaidah",
          "competency": "TINDAKAN KLINIS"
        },
        {
          "id": "i12",
          "name": "Menerapkan dan menjaga prinsip aseptic dan antiseptic selama prosedur*",
          "competency": "TINDAKAN KLINIS",
          "critical": true,
          "guide": "Bila ditemukan pelanggaran kaidah, maka peserta dianggap FAILED • Memakai sarung tangan open methode tidak sesuai kaidah • Membuka kemasan benang dan memasang tidak sesuai kaidah • Menyentuh area non-steril setelah memakai sarung tangan steril (memegang kursi, membenarkan kacamata dll) • Menggunakan peralatan tidak sesuai kaidah sterilitas , memakai alat sebelumnya sudah diletakkan di area non-steril (pinset, jarum, gunting, dll) • Dan beberapa hal lain yang melanggar kaidah aseptik"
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
            "Menunjukkan rasa hormat kepada pasien"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 12 (Skin Suturing) untuk peserta.pdf",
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

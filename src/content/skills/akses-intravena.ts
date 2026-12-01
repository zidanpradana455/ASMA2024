// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/akses-intravena.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-akses-intravena",
      "title": "OSCE FASE 1 Pemasangan Jalur Intravena",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menjelaskan prosedur yang akan dilakukan serta memperoleh persetujuan dari pasien",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i3",
          "name": "Persiapkan alat yang sesuai pada tempatnya",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i4",
          "name": "Melakukan Hand rub dengan alcohol 70%",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i5",
          "name": "Memakai handschoen",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i6",
          "name": "M Mempersiapkan infus set dan cairan yang akan digunakan.",
          "competency": "KETERAMPILAN PROSEDURAL",
          "points": [
            "Memilih infus set, Abocath dan cairan infus.",
            "Mempersiapkan alcohol swab, kassa steril, plester, kidney bowl, tiang infus, Tourniquet, sharps container.",
            "Membuka ouflow kantong PRC (jika baru)",
            "Mengunci regulator transfuse set",
            "Membuka tutup spike transfusi set",
            "Pegang botol/kantong PRC menggunakan tangan kiri dan gunakan tangan kanan untuk menusukkan spike ke outflow botol infus.",
            "Menggantung kantong PRC ke tiang infus",
            "Isi setengah drip chamber dengan cairan PRC",
            "Buka regulator sehingga cairan infus mengalir mengisi infus set",
            "Memastikan tidak ada gelembung udara,dan menggantung di tiang infus"
          ]
        },
        {
          "id": "i7",
          "name": "Melakukan identifikasi vena dan menggunakan tourniquet 10-20cm proximal area puncture",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i8",
          "name": "Melakukan prosedur aseptik pada area vena yang dipilih secara sirkuler dan tunggu kering hingga 30 detik",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i9",
          "name": "Melakukan traksi vena dan melakukan puncture Abocath dengan sudut 15-300 dengan bevel menghadap ke atas hingga First flashback blood terlihat dengan memperhatikan prinsip sterilitas",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i10",
          "name": "Menurunkan kemiringan sudut, kemudian mendorong Abocath secara perlahan untuk memastikan jarum masih di dalam lumen vena. Kemudian mendorong kanula (nylon part) secara perlahan dan akan terlihat second flash back blood mengisii kanula",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i11",
          "name": "Melepaskan tourniquet, melakukan penekanan pada proximal kanul, kemudian melepas introducer dan menghubungkan kanul ke infus set.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i12",
          "name": "B Membuka regulator memastikan aliran lancar",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i13",
          "name": "Melakukan fiksasi menggunakan plester dan kassa steril",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i14",
          "name": "M Mengatur kecepatan tetesan sesuai perhitungan?",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i15",
          "name": "Membuang alat dan bahan habis pakai sesuai dengan tempatnya (sampah infeksius, Non infeksis dan Tajam)",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i16",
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
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 13 (IV LNE) untuk peserta.pdf",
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

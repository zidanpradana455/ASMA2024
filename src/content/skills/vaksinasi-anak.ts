// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/vaksinasi-anak.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-vaksinasi-anak",
      "title": "OSCE FASE 1 Station 8 Vaksinasi Anak (disesuaikan dengan kasus)",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas anak (Nama, usia, jenis kelamin) dan ibu (Nama, alamat), serta memastikan adanya buku KIA",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menjelaskan prosedur imunisasi kepada ortu pasien",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i3",
          "name": "Meminta persetujuan tindakan (inform consent) kepada orang tua",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i4",
          "name": "Mempersiapkan vaksin dan peralatan yang dibutuhkan",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i5",
          "name": "Mempersiapkan vaksin yang baik dengan melihat: nama vaksin, tanggal kadaluarsa, tanggal belum terlampaui, tanggal buka (<4 minggu), indicator VVM (kategori A atau B)",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i6",
          "name": "Mengambil vaksin dengan mengusap karet penutup vial vaksin terlebih dahulu dengan swab alkohol dan tunggu sampai kering, mengambil vaksin pentabio sejumlah 0,5 ml dengan menggunakan syringe 3 ml, atau ADS 0,5 ml",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i7",
          "name": "Melakukan cuci tangan sebelum tindakan dengan langkah yang benar, dapat dengan sarung tangan sekali pakai ATAU tanpa menggunakan sarung tangan sekali pakai, melakukan desinfeksi pada tempat suntikan dengan kapas air hangat/swab alkohol secara sirkuler dan pastikan benar-benar kering.",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i8",
          "name": "Memberi injeksi di lengan kiri sepertiga proximal secara intramuskular (sudut jarum 90o terhadap kulit),tutup dengan plester, tidak melakukan recapping dan membuang syringe pada safety box.",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i9",
          "name": "Membuka sarung tangan dan membuang di tempat sampah medis, melakukan cuci tangan setelah tindakan dengan langkah yang benar",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i10",
          "name": "Menyampaikan perlu dilakukan pemantauan 30 menit pasca imunisasi untuk melihat kemungkinan kejadian ikutan pasca imunisasi (KIPI)",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i11",
          "name": "Melakukan pencatatan imunisasi pentabio yang telah dilakukan di BUKU KIA (Peserta ujian menuliskan nama vaksin, tanggal dilakukan, lokasi penyuntikan, no batch, tanda tangan dan nama terang vaksinator)",
          "competency": "MELAKUKAN PROSEDUR VAKSINASI"
        },
        {
          "id": "i12",
          "name": "Manfaat vaksin yang diberikan adalah?, yang bertujuan ?suntikan diberikan secara ?",
          "competency": "EDUKASI"
        },
        {
          "id": "i13",
          "name": "Efek samping yang mungkin muncul diantaranya demam yang akan muncul pada 48 jam pertama setelah pemberian imunisasi, kejang, penurunan kesadaran, bengkak dan nyeri di area suntikan",
          "competency": "EDUKASI"
        },
        {
          "id": "i14",
          "name": "Jadwal imunisasi yang berikutnya adalah BIAS kelas 1 SD mendapatkan MR dan DT",
          "competency": "EDUKASI"
        },
        {
          "id": "i15",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Memperhatikan kenyamanan pasien",
            "Menunjukkan rasa hormat kepada pasien dan orang tua",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 8 Vaksinasi Anak.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan sama sekali",
        "1": "Dilakukan, tetapi tidak lengkap dan teknik tidak tepat",
        "2": "Dilakukan dengan lengkap tetapi tidak tepat",
        "3": "Dilakukan dengan lengkap dan tepat"
      },
      "notes": [
        "GLOSARIUM Global rating scale adalah kesan penguji setelah melihat kemampuan peserta dalam melakukan pemeriksaan secara keseluruhan dengan mengacu pada tujuan belajar Fase 1. Tujuan belajar Fase 1 adalah melakukan keterampilan klinis dasar pemeriksaan anemia. Kategori penilaian terdiri atas gagal (fail), minimal kemampuan untuk dinyatakan lulus (borderline), lulus (pass), dan sempurna (excellent)."
      ]
    }
  ]
};

export default content;

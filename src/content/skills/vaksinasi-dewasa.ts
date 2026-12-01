// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/vaksinasi-dewasa.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-vaksinasi-dewasa",
      "title": "OSCE Vaksinasi Dewasa *disesuaikan dengan kasus",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam, menanyakan identitas, menggunakan pertanyaan terbuka dan membuat resume",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Menanyakan tujuan kedatangan, kebutuhan akan vaksinasi, persepsi - pendapat mengenai vaksinasi dengan menggunakan pertanyaan terbuka serta meresume pembicaraan. Prinsip yang digunakan: HALO (Health-Age-Lifestyle-Occupation)",
          "competency": "KOMUNIKASI INTERPERSONAL",
          "descriptors": {
            "0": "tidak menggunakan prinsip HALO",
            "1": "menggunakan 1-2 prinsip HALO",
            "2": "menggunakan 3 prinsip HALO",
            "3": "menggunakan 4 prinsip HALO"
          }
        },
        {
          "id": "i3",
          "name": "Memastikan keamanan vaksinasi dengan ketepatan waktu, menanyakan riwayat penyakit sekarang, riwayat penyakit dahulu, riwayat pengobatan dan alergi. (Lembar skrining vaksinasi)",
          "competency": "MENGUMPULKAN INFORMASI: PENGGALIAN PERMASALAHAN"
        },
        {
          "id": "i4",
          "name": "Menginformasikan efektivitas tindakan vaksinasi, mekanisme kerja vaksinasi, vaksin yang tersedia, efek samping vaksinasi sampai mencapai kesepakatan tindakan vaksinasi yang akan dilakukan.",
          "competency": "ACTION: EDUCATE",
          "descriptors": {
            "0": "tidak dapat menyebutkan satu jenis vaksin yang akan diberikan (tepat jenis, rute dan jadwal)",
            "1": "menyebutkan 1 jenis vaksin yang akan diberikan (tepat jenis, rute dan jadwal)",
            "2": "menyebutkan 2 jenis vaksin yang akan diberikan (tepat jenis, rute dan jadwal)",
            "3": "menyebutkan 3 jenis vaksin yang akan diberikan (tepat jenis, rute dan jadwal)"
          },
          "points": [
            "a) Vaksinasi yang dianjurkan pada pasien",
            "b) Jadwal pemberian vaksin dan rute yang direncanakan"
          ]
        },
        {
          "id": "i5",
          "name": "Menilai kesiapan pasien untuk melakukan vaksinasi dan menginformasikan tahapan dari tindakan vaksinasi yg akan dikerjakan",
          "competency": "ACTION: EDUCATE",
          "points": [
            "Mengecek persiapan vaksin ( alat dan vaksin), termasuk kelayakan vaksin untuk diberikan",
            "Melakukan tindakan vaksinasi dengan benar",
            "Melakukan pencatatan post vaksinasi pemantauan risiko KIPI yang mungkin terjadi"
          ]
        },
        {
          "id": "i6",
          "name": "Meminta persetujuan tindakan yang akan dilakukan dan memeriksa ketersediaan alat",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i7",
          "name": "Mengecek vial vaksin yang diberikan apakah sudah sesuai jenis dan tanggal kadaluarsa vaksin",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i8",
          "name": "Mencuci tangan dan menggunakan sarung tangan",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i9",
          "name": "Mengambil jarum suntik ukuran 23 sampai 25 G yang baru dan membuang sisa udara di dalam jarum dengan mendorong plunger",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i10",
          "name": "Mengambil vial vaksin dan mengoleskan alkohol swab di permukaan vial",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i11",
          "name": "Melakukan aspirasi vaksin sesuai dosis/volume yang diperlukan dan Membuang udara dari dalam spuit",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i12",
          "name": "Menentukan tempat yang akan dilakukan injeksi : deltoid/ vastus lateralis atau kuadran atas kanan otot gluteus",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i13",
          "name": "Membersihkan daerah suntikan dengan alkohol swab. Mulai dari tengah ke perifer. Menunggu sampai alcohol kering",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i14",
          "name": "Ibu jari dan telunjuk tangan yang bebas meregangkan kulit pada daerah suntikan",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i15",
          "name": "Memasukkan jarum dengan posisi sudut 900 secara cepat dan lurus hingga ke otot dan menyuntikkan vaksin",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i16",
          "name": "Menarik jarum dengan cepat lalu menekan daerah bekas suntikan dengan alkohol swab",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i17",
          "name": "Melepaskan alcohol swab dan lihat apakah ada perdarahan ditempat suntik",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i18",
          "name": "Mempersilahkan pasien kembali ke tempat duduk",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i19",
          "name": "Merapikan alat dan membuang bahan medis habis pakai ke tempat sampah medis",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i20",
          "name": "Membuka sarung tangan, lalu mencuci tangan",
          "competency": "Melakukan prosedur Tindakan Injeksi Intramuskular (im)"
        },
        {
          "id": "i21",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak membahayakan pasien dan diri sendiri.",
            "Memperhatikan kenyamanan pasien,",
            "Melakukan tindakan sesuai prioritas.",
            "Menunjukkan rasa hormat kepada pasien.",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan."
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — CEKLIS Station 8 - Vaksinasi Dewasa.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      },
      "notes": [
        "GLOSARIUM Global rating scale adalah kesan penguji setelah melihat kemampuan peserta dalam melakukan pemeriksaan secara keseluruhan dengan mengacu pada tujuan belajar Fase 1. Tujuan belajar Fase 1 adalah melakukan keterampilan klinis dasar pemeriksaan anemia. Kategori penilaian terdiri atas gagal (fail), minimal kemampuan untuk dinyatakan lulus (borderline), lulus (pass), dan sempurna (excellent)."
      ]
    }
  ]
};

export default content;

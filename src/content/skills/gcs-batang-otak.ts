// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/gcs-batang-otak.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-gcs-batang-otak",
      "title": "OSCE FASE 1 Pemeriksaan Kesadaran dengan GCS dan Pemeriksaan Refleks Batang Otak",
      "items": [
        {
          "id": "i1",
          "name": "Memberi salam dan memastikan identitas pasien",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Pemeriksaan Respons Mata Terbaik (E):",
          "competency": "PEMERIKSAAN KESADARAN DENGAN GCS (GLASGOW COMA SCALE)",
          "points": [
            "Peserta mengamati apakah mata terbuka secara spontan.",
            "Jika mata tertutup, peserta memberikan instruksi verbal kepada pasien untuk membuka mata. Jika mata pasien masih tertutup, peserta memberikan rangsangan nyeri (menekan area supraorbital atau sternum)",
            "Peserta mengamati ada atau tidaknya respons buka mata pada pasien.",
            "Respon pasien: Pasien membuka mata saat dirangsang nyeri (E2)"
          ]
        },
        {
          "id": "i3",
          "name": "Pemeriksaan Respons Verbal Terbaik (V):",
          "competency": "PEMERIKSAAN KESADARAN DENGAN GCS (GLASGOW COMA SCALE)",
          "points": [
            "Peserta bisa mengajukan dua pertanyaan sederhana (contohnya, nama pasien, waktu, lokasi) jika pasien membuka mata.",
            "Peserta memberikan rangsangan nyeri (menekan area supraorbital atau sternum), yang dilakukan simultan dengan menilai respons mata dan motoric.",
            "Peserta mengevaluasi respons verbal terbaik pasien.",
            "Respon pasien: Pasien mengerang (mengeluarkan suara “aaaaaa….” Atau “eeee…” setelah diberikan rangsangan nyeri (V2)"
          ]
        },
        {
          "id": "i4",
          "name": "Pemeriksaan Respons Motorik Terbaik (M):",
          "competency": "PEMERIKSAAN KESADARAN DENGAN GCS (GLASGOW COMA SCALE)",
          "points": [
            "Peserta bisa memberikan dua perintah motorik sederhana jika pasien membuka mata (misalnya, buat kepalan tangan kiri/kanan), lalu peserta menilai respons pasien.",
            "Jika pasien tidak dapat mengikuti perintah, berikan rangsangan nyeri yang sesuai dan nilai respons motorik terbaik, yang dilakukan simultan dengan menilai respons mata dan verbal.",
            "Respon pasien: pasien memfleksikan kedua sikunya setelah diberikan rangsangan nyeri (M3)"
          ]
        },
        {
          "id": "i5",
          "name": "Mencuci tangan sebelum dan setelah pemeriksaan",
          "competency": "PEMERIKSAAN REFLEKS BATANG OTAK"
        },
        {
          "id": "i6",
          "name": "Pemeriksaan Refleks pupil/cahaya: (dilakukan pada manekin)",
          "competency": "PEMERIKSAAN REFLEKS BATANG OTAK",
          "points": [
            "Peserta mengarahkan senter ke satu mata manekin, lalu evaluasi respons kontraksi pupil pada mata tersebut (Refleks pupil langsung).",
            "Secara segera, peserta mengarahkan senter ke mata yang berlawanan (kontralateral) untuk mendeteksi respons konsensual.",
            "Peserta mengulangi prosedur ini pada mata kontralateral.",
            "Evaluasi seharusnya mencakup penilaian ukuran pupil dan reaksi pupil."
          ]
        },
        {
          "id": "i7",
          "name": "Pemeriksaan Refleks Kornea: (dilakukan pada manekin)",
          "competency": "PEMERIKSAAN REFLEKS BATANG OTAK",
          "points": [
            "Sentuh dengan lembut pinggiran kornea (limbus kornea) menggunakan tisu yang digulung atau kapas, lalu amati respons kedipan yang timbul.",
            "Stimulus ini diulang pada kornea yang berlawanan (kontralateral)."
          ]
        },
        {
          "id": "i8",
          "name": "Pemeriksaan Refleks Vestibulo-okular/Doll’s eye phenomenon: (dilakukan pada manekin)",
          "competency": "PEMERIKSAAN REFLEKS BATANG OTAK",
          "points": [
            "Peserta memposisikan diri di sisi kepala pasien, memegang pipi kanan kiri pasien dengan kedua tangan pemeriksa",
            "Peserta dengan berhati-hati memutar kepala ke salah satu sisi dan amati respons gerakan mata, lalu mengembalikan kepala ke posisi normal/netral.",
            "Peserta mengulangi prosedur ini dengan memutar kepala ke sisi yang berlawanan.",
            "Peserta mengamati gerakan bersama (konjugat) dari kedua mata selama prosedur ini."
          ]
        },
        {
          "id": "i9",
          "name": "Peserta melaporkan Skor GCS (baik sebagai skor total maupun skor individu dari setiap komponen) = GCS total",
          "competency": "PENYAMPAIAN HASIL PEMERIKSAAN"
        },
        {
          "id": "i10",
          "name": "Peserta melaporkan bahwa refleks cahaya/pupil direk dan konsensual, refleks kornea, dan refleks vestibulo-okular bilateral positif, menunjukkan refleks batang otak intak",
          "competency": "PENYAMPAIAN HASIL PEMERIKSAAN"
        },
        {
          "id": "i11",
          "name": "Menunjukkan profesionalisme sebagai seorang profesional kesehatan :",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan berhati-hati dan teliti sehingga tidak",
            "membahayakan pasien dan diri sendiri",
            "Memperhatikan kenyamanan pasien",
            "Melakukan tindakan sesuai prioritas",
            "Menunjukkan rasa hormat kepada pasien",
            "Mengetahui keterbatasan dengan merujuk atau melakukan konsultasi bila diperlukan"
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 5 (GCS dan Refleks batang otak) untuk peserta.pdf",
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

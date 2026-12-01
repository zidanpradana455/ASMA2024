// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/paru.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-paru",
      "title": "OSCE FASE 1 Pemeriksaan Paru",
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
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL",
          "guide": "Membebaskan lengan atas pasien, palpasi a. brachialis, memasang manset dg tanda arteri di atas a.brachialis, membuka pipa air raksa, menutup saluran balon pompa, meraba a. Radialis, melakukan pengukuran sistolik palpator dengan memompa pelan-pelan sampai nadi tidak teraba, menurunkan tekanan air raksa, memakai ear piece stetoskop dan menempelkan sisi corong pada a. Brachialis, memompa air raksa sesuai sistolik+ 30 mmHg, menurunkan perlahan untuk mendengarkan suara koroffkof sistolik dan diastolik, melepas dan merapikan alat"
        },
        {
          "id": "i4",
          "name": "Pemeriksaan suhu (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL",
          "guide": "Membersihkan dan mengibaskan termometer(untuk termometer raksa), memberi instruksi ps membuka ketiak, meletakkan ujung termometer pada ketiak pasien dan menunggu sesuai waktu"
        },
        {
          "id": "i5",
          "name": "Pemeriksaan denyut nadi (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL",
          "guide": "Meminta ps menjulurkan kedua pergelangan tangan, meletakkan dua jari telunjuk dan tengah meraba arteri radialis, membandingkan regularitas, menghitung nadi selama 30 detik bila reguler kemudian hasil dikali 2 atau 1 menit bila ireguler"
        },
        {
          "id": "i6",
          "name": "Pemeriksaan laju respirasi (prosedural*)",
          "competency": "MELAKUKAN PEMERIKSAAN TANDA VITAL",
          "guide": "Mengamati dada, perut, mengalihkan perhatian dan menghitung frekuensi napas pasien selama 30 detik bila reguler kemudian dikali 2."
        },
        {
          "id": "i7",
          "name": "Inspeksi (bentuk dada, simetrisitas, kelainan kulit)",
          "competency": "MELAKUKAN PEMERIKSAAN FISIK PARU ANTERIOR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i8",
          "name": "Palpasi (tenderness, pengembangan paru, taktil fremitus)",
          "competency": "MELAKUKAN PEMERIKSAAN FISIK PARU ANTERIOR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i9",
          "name": "Perkusi (dasar, pengembangan paru*)",
          "competency": "MELAKUKAN PEMERIKSAAN FISIK PARU ANTERIOR DENGAN CARA YANG BENAR",
          "guide": "perhatikan ketepatan titik perkusi anterior paru, terutama untuk menilai apex paru."
        },
        {
          "id": "i10",
          "name": "Auskultasi (suara dasar paru)",
          "competency": "MELAKUKAN PEMERIKSAAN FISIK PARU ANTERIOR DENGAN CARA YANG BENAR"
        },
        {
          "id": "i11",
          "name": "Menyimpulkan hasil pemeriksaan fisik dan menyampaikan kepada pasien",
          "competency": "MENYAMPAIKAN HASIL PEMERIKSAAN FISIK DAN MELAKUKAN EDUKASI SEDERHANA"
        },
        {
          "id": "i12",
          "name": "Menyampaikan edukasi sederhana kepada pasien",
          "competency": "MENYAMPAIKAN HASIL PEMERIKSAAN FISIK DAN MELAKUKAN EDUKASI SEDERHANA",
          "points": [
            "Cek kesehatan secara berkala",
            "Tetap tidak merokok",
            "Rutin berolahraga",
            "Diet seimbang",
            "Istirahat cukup",
            "Kelola stress"
          ]
        },
        {
          "id": "i13",
          "name": "Melakukan cuci tangan sebelum dan setelah melakukan pemeriksaan",
          "competency": "PROFESIONALISME"
        },
        {
          "id": "i14",
          "name": "Memperhatikan aspek kenyamanan pasien (menghangatkan stetoskop)",
          "competency": "PROFESIONALISME"
        },
        {
          "id": "i15",
          "name": "Menyampaikan hasil pemeriksaan kepada pasien dengan cakap (bahasa pasien)",
          "competency": "PROFESIONALISME"
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 2 (Paru) untuk peserta.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      },
      "notes": [
        "Langkah pemeriksaan fisik menyesuaikan kasus yang diujikan",
        "* mahasiswa dapat dinyatakan fail apabila melakukan kesalahan yang dianggap fatal"
      ]
    }
  ]
};

export default content;

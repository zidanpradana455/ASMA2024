// Rubrik OSCE Fase I dibuat dari content-src/osce-fase-1/bls.json oleh scripts/import-osce-fase-1.mjs.
// Jangan edit rubrik OSCE Fase I di sini: perbaiki JSON sumbernya lalu jalankan ulang skrip.
import type {SkillContent} from '../../data/osce/types';

const content: SkillContent = {
  "status": "draft",
  "rubrics": [
    {
      "id": "osce-fase-1-bls",
      "title": "OSCE FASE 1 Bantuan Hidup Dasar",
      "items": [
        {
          "id": "i1",
          "name": "Memperkenalkan diri pada orang di sekitar korban dan menyatakan kemampuan untuk melakukan Bantuan Hidup Dasar.",
          "competency": "KOMUNIKASI INTERPERSONAL"
        },
        {
          "id": "i2",
          "name": "Memastikan lingkungan aman untuk korban dan penolong",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i3",
          "name": "Memeriksa respon korban = Tidak respon (Menepuk bahu korban dengan lembut sambil memanggil korban dengan suara keras)",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i4",
          "name": "Memanggil bantuan orang sekitar",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i5",
          "name": "Menilai apneu atau napas gasping sambil secara simultan melakukan palpasi arteri karotis kurang dari 10 detik.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i6",
          "name": "Meminta orang di sekitar untuk menelpon 119 dan mengambil AED.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i7",
          "name": "Kompresi dada",
          "competency": "KETERAMPILAN PROSEDURAL",
          "points": [
            "Kecepatan 100-120 kali per menit, kedalaman 5-6 cm, recoil sempurna, interupsi minimal, posisi kedua tangan interlocking dan diletakkan di setengah bawah sternum, lengan tegak lurus dengan tubuh korban."
          ]
        },
        {
          "id": "i8",
          "name": "Bantuan napas.",
          "competency": "KETERAMPILAN PROSEDURAL",
          "points": [
            "Membuka jalan napas: memeriksa adanya benda asing dalam mulut, head-tilt dan chin-lift. Memberikan 2 kali bantuan napas: mouth to mouth/ mouth to mask dengan volume adekuat dilihat dari pengembangan dinding dada."
          ]
        },
        {
          "id": "i9",
          "name": "Melakukan 5 siklus kompresi dada dan bantuan napas dengan rasio 30:2",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i10",
          "name": "Setelah lima siklus Kompresi dada-bantuan napas, memeriksa respon korban, napas, dan pulsasi arteri karotis.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i11",
          "name": "Melanjutkan Bantuan Hidup Dasar sampai datang bantuan tim ahli.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i12",
          "name": "Melakukan pemasangan dan penggunaan AED dengan cara:",
          "competency": "KETERAMPILAN PROSEDURAL",
          "points": [
            "Menyalakan AED",
            "Menempelkan pads AED pada dada kanan bagian atas dan dada kiri bagian bawah",
            "Melakukan analisis irama dengan memastikan tidak ada yang menyentuh pasien",
            "Menekan tombol shock jika dianjurkan",
            "Segera melanjutkan kompresi dada setelah dilakukan shock ATAU irama yang muncul tidak dilakukan shock"
          ]
        },
        {
          "id": "i13",
          "name": "Setelah lima siklus Kompresi dada-bantuan napas, memeriksa respon korban, napas, dan pulsasi arteri karotis. Jika korban bernapas spontan dan ada pulsasi arteri karotis, menempatkan korban ke posisi pulih.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i14",
          "name": "Memastikan bantuan tim ahli sudah dalam perjalanan.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i15",
          "name": "Memeriksa kondisi korban secara periodik setiap 2 menit sampai datang bantuan tim ahli.",
          "competency": "KETERAMPILAN PROSEDURAL"
        },
        {
          "id": "i16",
          "name": "Lakukan poin berikut",
          "competency": "PERILAKU PROFESIONAL",
          "points": [
            "Melakukan setiap tindakan dengan hati-hati dan teliti sehingga tidak membahayakan korban dan diri sendiri.",
            "Melakukan setiap tindakan dengan percaya diri.",
            "Mengetahui keterbatasan sebagai penolong."
          ]
        }
      ],
      "source": "Checklist OSCE Fase I angkatan 2024 — Ceklis station 11 (BLS) untuk peserta.pdf",
      "official": true,
      "osce": "osce-fase-1",
      "labels": {
        "0": "Tidak dilakukan",
        "1": "Dilakukan dengan buruk (tidak lengkap dan teknik tidak tepat)",
        "2": "Dilakukan dengan baik dan lengkap",
        "3": "Sempurna (lengkap, sistematis, dan teknik tepat)"
      },
      "notes": [
        "*disuaikan dengan kasus"
      ]
    }
  ]
};

export default content;

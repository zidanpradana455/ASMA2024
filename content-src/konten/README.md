# Konten latihan per skill (pretest, materi, simulasi)

Satu file per skill: `<skill>.json`, dengan `<skill>` = id di `src/data/osce/skills.ts`. Gabungkan ke situs dengan
`node scripts/import-konten.mjs` (rubrik di file skill tidak disentuh). Konten ditulis untuk satu skill sekali,
lalu dipakai di semua kurikulum yang memakai skill itu (mis. Paru dipakai OSCE Fase I stase 2 dan OSCE KKD 1 stase 1).

## Skema

```json
{
  "status": "draft",
  "sources": [{"title": "Slide Pemeriksaan Paru (OSCE Fase I 2024)", "url": "https://…"}],
  "pretest": [{"id": "q1", "question": "…", "options": ["…", "…", "…", "…"], "answer": 2, "explanation": "…"}],
  "materi": {
    "topics": [{"id": "…", "title": "…", "body": "Paragraf.\n\nParagraf berikutnya.", "keyPoints": ["…"], "steps": ["…"], "redFlag": false,
      "images": [{"src": "/materi/<skill>/<nama>.webp", "alt": "…", "caption": "…", "credit": "Foto: <sumber>, hlm. …", "width": 800, "height": 600}]}],
    "alat": ["Stetoskop", "…"]
  },
  "simulasi": [{
    "id": "…", "title": "…", "intro": "…", "start": "s1",
    "steps": [{"id": "s1", "title": "…", "narration": "…", "patient": "“Ucapan pasien”",
      "choices": [{"id": "a", "text": "…", "feedback": "…", "scores": {"komunikasi": 2, "urutan": 2}, "next": "s2", "best": true}]}]
  }]
}
```

`status` diisi `"draft"` (tidak ditampilkan di situs; konten tidak perlu ditinjau dosen). `sources` = bahan yang
benar-benar dibaca saat menulis (tidak boleh mencantumkan rujukan yang tidak dibaca).

## Aturan isi

- **Bahasa Indonesia** yang lugas untuk mahasiswa kedokteran tahap awal. Istilah medis boleh dalam bahasa aslinya
  (mis. *vocal fremitus*, *shifting dullness*). Tidak memakai nama institusi atau merek.
- **Checklist resmi adalah tulang punggung.** Urutan langkah di materi dan simulasi mengikuti item checklist di
  `content-src/osce-fase-1/<skill>.json`; setiap item checklist harus tercakup di materi. Teknik dan nilai normal
  diambil dari slide sumber; bila slide tidak menyebutnya, pakai pengetahuan standar pemeriksaan fisik dan jangan
  menulis angka yang tidak yakin.
- **Akurasi klinis lebih penting daripada kelengkapan.** Jangan mengarang temuan, nilai, atau eponim. Bila ragu,
  tulis lebih umum.
- **Pretest:** 10 soal per skill, 4 pilihan, satu jawaban benar; posisi jawaban benar tersebar (tidak selalu sama);
  pengecoh masuk akal; tanpa "semua benar/salah". Campur: urutan & teknik pemeriksaan, landmark anatomi, temuan
  normal vs abnormal dasar, komunikasi/keselamatan pasien. `explanation` 1–3 kalimat yang menjelaskan alasannya.
- **Materi:** 6–9 topik. Wajib ada: tujuan & persiapan (alat, posisi, consent, cuci tangan), langkah pemeriksaan
  sesuai checklist (`steps`, satu langkah = satu tindakan yang bisa dicentang), temuan normal dan contoh abnormal
  dasar (`keyPoints`), menyampaikan hasil & edukasi, dan satu topik `redFlag: true` berisi kesalahan yang sering
  membuat nilai turun (mis. lupa membandingkan kiri–kanan, stetoskop dingin). `body` dipisah paragraf dengan `\n\n`.
- **Gambar (opsional):** foto atau bagan dari bahan sumber disimpan di `public/materi/<skill>/` (webp, lebar ≤ 1200 px)
  dan dicantumkan di `images` topik yang relevan, dengan `alt` yang menjelaskan isi gambar dan `credit` asal gambar.
- **Simulasi:** 2 skenario per skill, masing-masing 6–8 langkah. Skenario 1 mengikuti alur checklist pada pasien
  dengan temuan normal; skenario 2 memuat satu temuan abnormal dasar yang perlu dikenali dan disampaikan.
  Tiap langkah 3 pilihan (boleh 2–4), tepat satu `best: true`. `scores` per aspek `komunikasi`, `urutan`,
  `teknik`, `interpretasi` bernilai 0–2; pilihan terbaik mendapat nilai tertinggi di aspek yang relevan. `feedback`
  menjelaskan mengapa pilihan itu tepat/kurang dan, bila kurang, apa yang seharusnya. Pilihan kurang tepat boleh
  tetap lanjut ke langkah berikutnya; semua `next` harus menunjuk langkah yang ada, langkah terakhir `next: null`,
  dan semua langkah harus bisa dicapai dari `start`.
- Teks pasien di `patient` ditulis sebagai ucapan dalam tanda kutip “…”.

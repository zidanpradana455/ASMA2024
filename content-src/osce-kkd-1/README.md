# Contoh checklist OSCE KKD 1 (Kurikulum 2026)

Salinan terstruktur "Contoh checklist OSCE Semester 1 2026" (Prodi Kedokteran FK-KMK UGM), satu file per
stase: `stase-0N.json`, dengan nama file = id stase di `src/data/osce/curricula.ts`. PDF aslinya disimpan
tanpa diubah di `public/checklist/osce-kkd-1/stase-0N.pdf` dan dibuka lewat viewer di situs.

Menurut kepala dokumennya, ini **dokumen belajar mahasiswa, bukan lembar penilaian resmi**: pada ujian rincian
butir disesuaikan dengan kasus tiap kode soal, tetapi urutan dan pembagian langkahnya sama.

File JSON ini dibaca langsung oleh `src/content/station-checklists.ts` (tidak ada skrip impor). Untuk
memperbaiki isi checklist, edit JSON-nya lalu jalankan `npm test`.

## Aturan penyalinan

- Teks disalin apa adanya dari PDF. Yang dirapikan hanya pemenggalan kata di akhir baris
  (mis. "terburu-buru", "closed-loop").
- `tests/osce-kkd-1.test.ts` memeriksa skor maksimum dan daftar langkah kritis. Kecocokan teks dengan PDF
  dicek saat menyalin dengan `pdftotext -raw` (semua butir, deskriptor, tugas, catatan, global rating,
  ringkasan critical item, dan prinsip keselamatan).

## Skema

| Field | Isi |
|---|---|
| `station`, `pdf`, `year`, `title`, `time` | nomor station, nama file PDF, tahun, judul, alokasi waktu |
| `tasks[]`, `notes[]` | "Tugas umum peserta" dan "Catatan" di kepala checklist |
| `maxScore` | skor maksimum seperti tercetak (3 × jumlah butir) |
| `variants[]` | pilihan pemeriksaan (hanya stase 1: A jantung, B paru); `skill` = skill yang membuka pilihan itu |
| `components[]` | `{no, title, note}`: judul komponen dan "n butir · bobot blueprint" |
| `items[]` | `{no, component, text, critical?, variant?, descriptors: [0, 1, 2, 3]}` |
| `scoreNotes[]` | catatan di bawah tabel skor |
| `globalRating` | gambaran penampilan untuk global rating 1–4 |
| `critical[]`, `criticalNote?` | bagian B: area keselamatan, standar wajib, alasan; catatan khusus (BHD) |
| `safety[]` | tabel "Prinsip keselamatan pasien di station ini" |
| `practice?` | pilihan di lembar rekap (mis. "Regio dilatih") |

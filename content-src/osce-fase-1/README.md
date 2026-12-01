# Checklist OSCE Fase I (Kurikulum 2021)

Salinan terstruktur checklist resmi OSCE Fase I versi angkatan 2024 (PDF di Google Drive, dibaca
tanpa diubah). Satu file per skill: `<skill>.json`, dengan `<skill>` = id skill di
`src/data/osce/skills.ts`. File ini sumber kebenaran untuk rubrik peer OSCE Fase I.

## Aturan penyalinan

- Teks disalin **apa adanya**: salah ketik, singkatan, dan ejaan tidak diperbaiki. Yang dirapikan hanya
  spasi/baris yang terpotong dan escape markdown (`\_`, `\*`) dari ekstraksi teks.
- Tanda `*` yang dicetak di PDF tetap ditulis (merujuk glosarium atau catatan kaki).
- Kejanggalan dokumen (nomor glosarium tidak cocok, total skor tidak sama dengan jumlah item × skor
  maksimal, item terpotong) dicatat di `issues`, tidak dikoreksi di teks.

## Skema

| Field | Isi |
|---|---|
| `skill`, `station` | id skill dan nomor stase OSCE Fase I |
| `pdf`, `driveId`, `cohort` | nama file PDF, id Google Drive, angkatan versi checklist |
| `title` | judul di kepala checklist |
| `scale` | `{min, max, labels}`: keterangan skor seperti tercetak |
| `maxScore` | penyebut "Nilai = Skor total / … × 100%" seperti tercetak (atau `null`) |
| `globalRating` | pilihan global rating seperti tercetak (atau `null`) |
| `items[]` | `{no, section, text, weight?, critical?, maxScore?, scale?, points?, guide?}` |
| `notes[]` | catatan kaki / keterangan umum |
| `issues[]` | kejanggalan yang ditemukan saat menyalin |

`items[].section` = judul kelompok (huruf kapital) di atas item; `points` = sub-butir (bullet) di bawah
item; `guide` = teks glosarium yang merujuk item itu; `weight`, `critical`, dan `maxScore` per item
hanya diisi bila PDF mencetaknya (bobot, tanda kritis, atau skor maksimal item yang berbeda dari skala);
`scale` per item = kriteria skor khusus item itu (mis. "Nilai 0 = tidak menggunakan prinsip HALO"), dengan
bentuk sama seperti `scale` rubrik.

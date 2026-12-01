# Konten per skill

Satu file per skill: `<skill-id>.ts` yang `export default` objek `SkillContent`
(lihat `src/data/osce/types.ts`). Setelah menambah file, daftarkan modul yang
tersedia di `src/content/manifest.ts`; tes `tests/content.test.ts` memastikan
manifest dan file konten selalu cocok.

Konten tulisan/olahan AI memakai `status: 'draft'` sampai direview.

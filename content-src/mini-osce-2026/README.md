# Rubrik resmi Mini OSCE Semester 4 (2026)

Salinan isi 13 PDF "RUBRIK MINI OSCE (2026)" FINAL dalam format JSON: kompetensi, langkah,
deskriptor skor per level, bobot, dan opsi global rating. Teks disalin apa adanya; hanya
artefak ekstraksi PDF (kata terpecah, spasi ganda) yang dirapikan. Kejanggalan di dokumen
asli dicatat di field `issues`, bukan diperbaiki.

`levels` berisi level skor yang punya sel sendiri. Sel yang diarsir hitam di PDF berarti
level itu tidak dipakai untuk baris tersebut.

`scripts/import-mini-osce.mjs` memakai file ini sebagai sumber item rubrik, lalu menambahkan
skenario, kasus, panduan pasien, dan catatan kompetensi dari JStudyC.

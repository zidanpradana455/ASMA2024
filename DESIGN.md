# JSosCe: sistem visual

Putih, kaca, dan natural. Yang utama: mudah dibaca dan alurnya jelas.

## Dasar

- **Font:** Figtree. Teks isi 18px, keterangan paling kecil 16px. Tidak memakai huruf kapital kecil atau label mono.
- **Warna:** latar putih, teks hijau sangat tua, satu warna aksi (`--green`). Token ada di `src/styles.css`.
- **Permukaan:** `.glass` untuk panel kaca buram, `.pane` untuk panel isi.
- **Tombol:** hijau penuh untuk aksi utama, garis hijau untuk aksi lain.
- Tidak ada unsur brand ASMA. Hanya tema terang.

## Bunga

- Foto tanaman asli, bukan gambar vektor, di `src/assets/bunga/`. Sumbernya foto gratis Unsplash yang latarnya dihapus. Berkas `taman-*` dipakai di taman, sisanya untuk efek hover.
- Muncul seperti pop up saat kursor atau fokus keyboard ada di elemen `.mekar`, dengan variasi berbeda per elemen. Sebagian dibuat buram di depan supaya terasa bokeh.
- Tidak dipakai sebagai latar halaman dan tidak muncul di layar sentuh.

## Taman di beranda (`src/scene/taman.ts`)

- 12 jenis tanaman, tiga per rumah kaca. Susunannya diatur di `isiRumah`.
- Lingkaran rumah kaca, satu per stase. Jumlah rumah mengikuti OSCE yang disorot.
- Arahkan kursor untuk melihat nama stase, klik untuk membuka stasenya, seret untuk memutar.
- Tanpa WebGL, gambar diam `taman.webp` tetap tampil. `prefers-reduced-motion` dihormati.

## Alur

Beranda → dashboard (pilih stase di kiri, topik di kanan) → Pretest, Materi, Simulasi, atau Peer. Di HP, daftar stase dan isi stase tampil bergantian.

## Aksesibilitas

Kontras teks minimal 4.5:1, fokus terlihat, target sentuh minimal 44px. Semua stase juga bisa dibuka lewat tautan biasa tanpa taman.

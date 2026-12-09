# JoSCe: sistem visual

Putih, kaca, dan natural, dengan suasana fajar di beranda: padang bunga yang tenang tapi tertata rapi, seperti pagi hari penentuan. Yang utama tetap mudah dibaca dan alurnya jelas.

## Dasar

- **Font:** Figtree. Teks isi 18px, keterangan paling kecil 16px. Tidak memakai huruf kapital kecil atau label mono.
- **Warna:** latar putih, teks hijau sangat tua, satu warna aksi (`--green`). Emas (`--emas`) hanya untuk garis tipis dan titik penanda, tidak untuk teks. Token ada di `src/styles.css`.
- **Permukaan:** `.glass` untuk panel kaca buram, `.pane` untuk panel isi.
- **Tombol:** hijau penuh untuk aksi utama, garis hijau untuk aksi lain.
- Tidak ada unsur brand ASMA. Hanya tema terang.

## Bunga

- Foto tanaman asli, bukan gambar vektor, di `src/assets/bunga/`. Sumbernya foto gratis Unsplash yang latarnya dihapus. Berkas `taman-*` dipakai di taman, sisanya untuk efek hover.
- Muncul seperti pop up saat kursor atau fokus keyboard ada di elemen `.mekar`, dengan variasi berbeda per elemen. Sebagian dibuat buram di depan supaya terasa bokeh.
- Tidak dipakai sebagai latar halaman dan tidak muncul di layar sentuh. Kuntum buram yang melayang di pinggir beranda (bokeh) juga tidak tampil di layar sentuh atau saat `prefers-reduced-motion`.

## Beranda (landing page)

Beranda adalah landing page, bukan dashboard. Taman three.js menempel di belakang seluruh halaman, dan bagian-bagian kaca lewat di depannya. Urutannya: hero → cara kerja (empat langkah) → pilih OSCE → kebunmu → ajakan mulai.

- Kamera taman mengikuti gulir. Titik pandang tiap bagian ada di `bagian` di `src/pages/Home.tsx`; di antara dua bagian kamera dicampur halus. Di layar tegak, taman di hero diturunkan supaya teks terbaca.
- Isi bagian cara kerja, pilih OSCE, dan kebun menempel (`position: sticky`) selama kamera bergerak. Di HP lebar ≤560px bagian-bagian ini mengalir biasa.
- Bagian kebun memakai progres asli dari `src/lib/progress.ts`: bunga stase yang belum pernah dilatih jadi kelabu. Di akhir halaman semua bunga mekar lagi.
- Titik penanda bagian di kanan layar hanya tampil di layar lebar.
- `prefers-reduced-motion`: kamera pindah per bagian tanpa gerakan, teks hero tidak bergeser, bokeh disembunyikan.

## Taman (`src/scene/taman.ts`)

- 12 jenis tanaman, tiga per rumah kaca. Susunannya diatur di `isiRumah`.
- Lingkaran rumah kaca, satu per stase, di padang dengan langit fajar, matahari terbit di belakang lingkaran, serbuk sari, bunga liar kecil di tanah, dan dua cincin emas tipis. Jumlah rumah mengikuti OSCE yang disorot.
- Arahkan kursor untuk melihat nama stase, klik untuk membuka stasenya, seret untuk memutar.
- `setView` mengatur kamera dan tinggi matahari, `setGrey` membuat bunga rumah tertentu kelabu, `wave` membuat semuanya mekar bergiliran.
- Tanpa WebGL, gambar diam `taman-fajar.webp` tetap tampil. `prefers-reduced-motion` dihormati.

## Alur

Beranda (landing) → dashboard (pilih stase di kiri, topik di kanan) → Pretest, Materi, Simulasi, atau Peer. Di HP, daftar stase dan isi stase tampil bergantian.

## Aksesibilitas

Kontras teks minimal 4.5:1, fokus terlihat, target sentuh minimal 44px. Semua stase juga bisa dibuka lewat tautan biasa tanpa taman.

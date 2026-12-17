// Tekstur kanvas untuk ruang OSCE: lantai keramik, serat kayu, kertas, poster, jam, layar.
// Tidak ada tekstur garis bantu anatomi: landmark dicari sendiri oleh pemain.

function kanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')!] as const;
}

/** Bilangan acak deterministik supaya tekstur sama setiap kali dimuat. */
function acak(benih: number) {
  let s = benih >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** Keramik putih 40 × 40 cm; satu ubin per 256 px. */
export function teksturLantai() {
  const [c, g] = kanvas(512, 512);
  const r = acak(7);
  for (let ty = 0; ty < 2; ty++) for (let tx = 0; tx < 2; tx++) {
    const t = 236 + Math.floor(r() * 8);
    g.fillStyle = `rgb(${t},${t},${t - 3})`; g.fillRect(tx * 256, ty * 256, 256, 256);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(90,95,100,${r() * 0.05})`; g.fillRect(tx * 256 + r() * 256, ty * 256 + r() * 256, 2 + r() * 4, 1 + r() * 2); }
  }
  g.strokeStyle = 'rgba(150,155,160,.75)'; g.lineWidth = 3;
  for (let i = 0; i <= 512; i += 256) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
  return c;
}

/** Serat kayu (laminasi). */
export function teksturKayu(dasar: [number, number, number], benih = 3) {
  const [c, g] = kanvas(512, 256);
  const r = acak(benih);
  g.fillStyle = `rgb(${dasar.join(',')})`; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 70; i++) {
    const y = r() * 256, a = 0.04 + r() * 0.08, gelap = r() < 0.6;
    g.strokeStyle = gelap ? `rgba(80,45,15,${a})` : `rgba(255,240,210,${a})`;
    g.lineWidth = 1 + r() * 3;
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 70 + i) * 3 + (r() - 0.5) * 2);
    g.stroke();
  }
  return c;
}

/** Selembar kertas dengan teks (soal, daftar hadir). */
export function teksturKertas(judul: string, baris: string[], opsi: {tabel?: number} = {}) {
  const [c, g] = kanvas(512, 724);
  g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, 512, 724);
  g.fillStyle = '#17211C'; g.font = '700 26px Figtree, Arial'; g.fillText(judul, 36, 64);
  g.font = '18px Figtree, Arial';
  let y = 104;
  for (const b of baris) {
    const kata = b.split(' '); let isi = '';
    for (const k of kata) {
      if (g.measureText(isi + k).width > 440) { g.fillText(isi, 36, y); y += 26; isi = ''; }
      isi += k + ' ';
    }
    g.fillText(isi, 36, y); y += 34;
  }
  if (opsi.tabel) {
    g.strokeStyle = '#9aa39e'; g.lineWidth = 1.5;
    for (let i = 0; i <= opsi.tabel; i++) { g.beginPath(); g.moveTo(36, y + i * 40); g.lineTo(476, y + i * 40); g.stroke(); }
    for (const x of [36, 80, 330, 476]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + opsi.tabel * 40); g.stroke(); }
    g.fillStyle = '#46544C'; g.font = '16px Figtree, Arial';
    ['No', 'Nama', 'Tanda tangan'].forEach((t, i) => g.fillText(t, [44, 90, 340][i], y + 26));
    for (let i = 1; i < opsi.tabel; i++) g.fillText(String(i), 50, y + i * 40 + 26);
    return {kanvas: c, yTabel: y};
  }
  return {kanvas: c, yTabel: y};
}

/** Tanda tangan digambar bertahap (f = 0..1) di baris tabel daftar hadir. */
export function gambarTtd(c: HTMLCanvasElement, yTabel: number, baris: number, f: number) {
  const g = c.getContext('2d')!;
  const y0 = yTabel + baris * 40 + 20;
  g.strokeStyle = '#1b2d6b'; g.lineWidth = 2.5; g.lineCap = 'round';
  g.beginPath();
  const n = Math.max(1, Math.floor(f * 80));
  for (let i = 0; i <= n; i++) {
    const t = i / 80, x = 345 + t * 115, y = y0 + Math.sin(t * 19) * 9 * (1 - t * 0.4) + Math.cos(t * 7) * 4;
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.stroke();
}

export function teksturPoster() {
  const [c, g] = kanvas(512, 700);
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 700);
  g.fillStyle = '#1C5B41'; g.fillRect(0, 0, 512, 92);
  g.fillStyle = '#fff'; g.font = '700 40px Figtree, Arial'; g.textAlign = 'center'; g.fillText('Cuci tangan', 256, 58);
  const langkah = ['Telapak dengan telapak', 'Punggung tangan', 'Sela-sela jari', 'Punggung jari', 'Ibu jari diputar', 'Ujung jari di telapak'];
  langkah.forEach((t, i) => {
    const x = 30 + (i % 2) * 241, y = 120 + Math.floor(i / 2) * 190;
    g.fillStyle = '#DDEAE1'; g.fillRect(x, y, 211, 168);
    g.fillStyle = '#1C5B41'; g.beginPath(); g.arc(x + 34, y + 34, 22, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = '700 26px Figtree, Arial'; g.fillText(String(i + 1), x + 34, y + 43);
    g.fillStyle = '#c88d67'; g.beginPath(); g.ellipse(x + 125, y + 75, 42, 30, -0.4, 0, 7); g.fill();
    g.fillStyle = '#17211C'; g.font = '600 19px Figtree, Arial'; g.fillText(t, x + 105, y + 145);
  });
  return c;
}

/** Muka jam dinding; jarum mengikuti waktu saat dibuat. */
export function teksturJam() {
  const [c, g] = kanvas(256, 256);
  g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
  g.strokeStyle = '#222'; g.lineWidth = 10; g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.lineWidth = i % 3 ? 3 : 6;
    g.beginPath(); g.moveTo(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100); g.lineTo(128 + Math.sin(a) * 114, 128 - Math.cos(a) * 114); g.stroke();
  }
  const d = new Date(), jam = ((d.getHours() % 12) + d.getMinutes() / 60) / 12, menit = d.getMinutes() / 60;
  const jarum = (f: number, p: number, w: number) => { g.lineWidth = w; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(f * Math.PI * 2) * p, 128 - Math.cos(f * Math.PI * 2) * p); g.stroke(); };
  jarum(jam, 62, 8); jarum(menit, 94, 5);
  return c;
}

/** Layar laptop penguji: lembar penilaian. */
export function teksturLayar() {
  const [c, g] = kanvas(256, 160);
  g.fillStyle = '#f2f5f8'; g.fillRect(0, 0, 256, 160);
  g.fillStyle = '#1f5fa8'; g.fillRect(0, 0, 256, 18);
  g.fillStyle = '#c9d3dc';
  for (let i = 0; i < 9; i++) { g.fillRect(12, 28 + i * 14, 150, 6); g.fillRect(190, 28 + i * 14, 50, 6); }
  return c;
}

/** Angka station pada partisi. */
export function teksturAngka(n: number) {
  const [c, g] = kanvas(128, 128);
  g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#111'; g.font = '700 96px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 64, 70);
  return c;
}

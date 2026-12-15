// Tekstur kanvas: kulit dada dan leher (dengan garis bantu untuk mode belajar), lantai, poster cuci tangan.
import {AREA_KATUP, ANGULUS_STERNI, BIDANG, GARIS, SIC, URUTAN_KATUP, VJE, VJI} from './kasus';

const LEBAR = 1024;
const TINGGI = Math.round((LEBAR * (BIDANG.yMax - BIDANG.yMin)) / (BIDANG.xMax - BIDANG.xMin));
const px = (x: number) => ((x - BIDANG.xMin) / (BIDANG.xMax - BIDANG.xMin)) * LEBAR;
const py = (y: number) => ((y - BIDANG.yMin) / (BIDANG.yMax - BIDANG.yMin)) * TINGGI;
const cm = LEBAR / (BIDANG.xMax - BIDANG.xMin);

function kanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')!] as const;
}

/** Bentuk tubuh (leher dan dada) dalam koordinat cm. */
function siluet(g: CanvasRenderingContext2D) {
  g.beginPath();
  g.moveTo(px(-5), py(-14));
  g.lineTo(px(5), py(-14));
  g.bezierCurveTo(px(5.3), py(-8), px(5.4), py(-3), px(6.6), py(-1.2));
  g.bezierCurveTo(px(11), py(0.2), px(16), py(0.6), px(18), py(2.5));
  g.lineTo(px(18), py(30));
  g.lineTo(px(-18), py(30));
  g.lineTo(px(-18), py(2.5));
  g.bezierCurveTo(px(-16), py(0.6), px(-11), py(0.2), px(-7.5), py(-1.2));
  g.bezierCurveTo(px(-5.4), py(-3), px(-5.3), py(-8), px(-5), py(-14));
  g.closePath();
}

function garis(g: CanvasRenderingContext2D, titik: [number, number][], lebar: number, warna: string) {
  g.beginPath();
  g.moveTo(px(titik[0][0]), py(titik[0][1]));
  for (let i = 1; i < titik.length; i++) g.lineTo(px(titik[i][0]), py(titik[i][1]));
  g.lineWidth = lebar * cm; g.strokeStyle = warna; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
}

function kulit(): HTMLCanvasElement {
  const [c, g] = kanvas(LEBAR, TINGGI);
  g.save();
  siluet(g); g.clip();
  const dasar = g.createLinearGradient(0, 0, LEBAR, 0);
  dasar.addColorStop(0, '#a86d4b'); dasar.addColorStop(0.5, '#c88d67'); dasar.addColorStop(1, '#a86d4b');
  g.fillStyle = dasar; g.fillRect(0, 0, LEBAR, TINGGI);
  // bintik halus supaya tidak terlihat plastik
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = `rgba(${Math.random() < 0.5 ? '90,50,30' : '240,200,170'},${Math.random() * 0.05})`;
    g.fillRect(Math.random() * LEBAR, Math.random() * TINGGI, 2, 2);
  }
  g.filter = 'blur(6px)';
  // otot sternocleidomastoideus kiri-kanan
  for (const s of [-1, 1]) {
    garis(g, [[s * 4.8, -13.2], [s * 3.2, -6], [s * 1.3, -0.4]], 1.4, 'rgba(225,170,135,.45)');
    garis(g, [[s * 4.8, -13.2], [s * 4.2, -6], [s * 3.9, 0]], 1.0, 'rgba(225,170,135,.35)');
    garis(g, [[s * 2.6, -3.2], [s * 2.8, -0.2]], 1.3, 'rgba(95,55,35,.25)'); // cekungan di antara dua kepala otot
  }
  // jakun dan incisura jugularis
  g.fillStyle = 'rgba(230,180,145,.5)'; g.beginPath(); g.ellipse(px(0), py(-8.5), 1.1 * cm, 1.6 * cm, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(80,45,28,.35)'; g.beginPath(); g.ellipse(px(0), py(-0.2), 1.3 * cm, 0.7 * cm, 0, 0, 7); g.fill();
  // klavikula
  for (const s of [-1, 1]) {
    garis(g, [[s * 1.8, 0.4], [s * 6, 0.9], [s * 11, 0.3], [s * 16, 0.9]], 1.3, 'rgba(240,200,170,.6)');
    garis(g, [[s * 2.2, 1.6], [s * 6, 2.1], [s * 11, 1.6], [s * 16, 2.2]], 0.9, 'rgba(90,50,30,.22)');
  }
  // sternum dan angulus sterni
  garis(g, [[0, 1], [0, 19]], 2.6, 'rgba(230,185,150,.35)');
  garis(g, [[-1.7, ANGULUS_STERNI.y], [1.7, ANGULUS_STERNI.y]], 0.6, 'rgba(240,200,170,.55)');
  garis(g, [[0, 19.2], [0, 20.6]], 1, 'rgba(90,50,30,.18)');
  // iga (samar): tiap iga di antara dua SIC, menurun ke lateral
  g.filter = 'blur(5px)';
  for (let n = 2; n <= 7; n++) {
    const y = (SIC[n - 1] + SIC[n]) / 2;
    for (const s of [-1, 1]) garis(g, [[s * 1.8, y], [s * 6, y + 0.5], [s * 11, y + 1.4], [s * 17, y + 3]], 1.0, 'rgba(235,195,165,.1)');
  }
  // tepi bawah otot pectoralis dan arcus costae
  g.filter = 'blur(14px)';
  for (const s of [-1, 1]) {
    garis(g, [[s * 3, 16.5], [s * 9, 18], [s * 15, 15]], 1.6, 'rgba(90,50,30,.2)');
    garis(g, [[s * 1, 20.5], [s * 7, 24.5], [s * 14, 28.5]], 1.4, 'rgba(90,50,30,.18)');
  }
  // bayangan ketiak dan pinggir tubuh
  const sisi = g.createLinearGradient(0, 0, LEBAR, 0);
  sisi.addColorStop(0, 'rgba(60,30,15,.35)'); sisi.addColorStop(0.13, 'rgba(60,30,15,0)'); sisi.addColorStop(0.87, 'rgba(60,30,15,0)'); sisi.addColorStop(1, 'rgba(60,30,15,.35)');
  g.filter = 'none'; g.fillStyle = sisi; g.fillRect(0, py(1), LEBAR, TINGGI);
  // puting (SIC 4 linea midclavicularis)
  for (const s of [-1, 1]) {
    g.fillStyle = '#6e3f2b'; g.beginPath(); g.ellipse(px(s * 10.3), py(15.2), 1.25 * cm, 1.15 * cm, 0, 0, 7); g.fill();
    g.fillStyle = '#5a3020'; g.beginPath(); g.arc(px(s * 10.3), py(15.2), 0.45 * cm, 0, 7); g.fill();
  }
  // vena jugularis eksterna (samar, kebiruan)
  g.filter = 'blur(3px)';
  for (const s of [-1, 1]) garis(g, [[s * -VJE.atas.x, VJE.atas.y], [s * -(VJE.atas.x + VJE.bawah.x) / 2 - s * 0.3, -6], [s * -VJE.bawah.x, VJE.bawah.y]], 0.55, 'rgba(70,80,120,.28)');
  g.restore();
  return c;
}

function label(g: CanvasRenderingContext2D, teks: string, x: number, y: number, warna = '#0d3b26', rata: CanvasTextAlign = 'center') {
  g.font = '600 22px Figtree, Arial, sans-serif'; g.textAlign = rata; g.textBaseline = 'middle';
  g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,.85)'; g.strokeText(teks, px(x), py(y));
  g.fillStyle = warna; g.fillText(teks, px(x), py(y));
}

function bantu(dasar: HTMLCanvasElement): HTMLCanvasElement {
  const [c, g] = kanvas(LEBAR, TINGGI);
  g.drawImage(dasar, 0, 0);
  g.save(); siluet(g); g.clip();
  g.setLineDash([10, 9]); g.lineWidth = 2.5;
  const vertikal: [number, string][] = [[0, 'LMS'], [-GARIS.parasternal, 'LPS'], [GARIS.parasternal, 'LPS'], [-GARIS.midklavikula, 'LMC'], [GARIS.midklavikula, 'LMC'], [GARIS.aksilarisAnterior, 'LAA']];
  for (const [x] of vertikal) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(px(x), py(1.5)); g.lineTo(px(x), py(29)); g.stroke(); }
  g.setLineDash([]);
  for (const [x, t] of vertikal) label(g, t, x, 28.6);
  for (let n = 2; n <= 6; n++) label(g, `SIC ${n}`, -15.2, SIC[n], '#0d3b26');
  label(g, 'angulus sterni', 4.8, ANGULUS_STERNI.y - 0.4, '#5c3d0c', 'left');
  for (const a of URUTAN_KATUP) {
    const {titik, nama} = AREA_KATUP[a];
    g.strokeStyle = '#1C5B41'; g.lineWidth = 4; g.beginPath(); g.arc(px(titik.x), py(titik.y), 1.6 * cm, 0, 7); g.stroke();
    label(g, nama[0], titik.x, titik.y);
  }
  // leher kanan pasien: vena jugularis
  g.strokeStyle = 'rgba(40,70,160,.8)'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(px(VJE.atas.x), py(VJE.atas.y)); g.lineTo(px(VJE.bawah.x), py(VJE.bawah.y)); g.stroke();
  label(g, 'VJE', VJE.atas.x - 0.2, -10.6, '#1d3d8f');
  g.strokeStyle = 'rgba(40,70,160,.6)'; g.beginPath(); g.ellipse(px(VJI.x), py(-2.4), 0.9 * cm, 2.6 * cm, 0, 0, 7); g.stroke();
  label(g, 'VJI', VJI.x, -5.8, '#1d3d8f');
  g.restore();
  return c;
}

let cache: {kulit: HTMLCanvasElement; bantu: HTMLCanvasElement} | null = null;
export function teksturDada() {
  if (!cache) { const k = kulit(); cache = {kulit: k, bantu: bantu(k)}; }
  return cache;
}

export function teksturLantai() {
  const [c, g] = kanvas(512, 512);
  g.fillStyle = '#e9ece8'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.025})`; g.fillRect(Math.random() * 512, Math.random() * 512, 3, 3); }
  g.strokeStyle = 'rgba(120,130,125,.35)'; g.lineWidth = 3;
  for (let i = 0; i <= 512; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
  return c;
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

// Suara sintetis (Web Audio): bunyi jantung S1–S2, napas, perkusi, air.
// Bunyi jantung asli frekuensinya sangat rendah; di sini diberi nada atas supaya tetap terdengar
// di speaker laptop/HP. Dengan headphone hasilnya jauh lebih jelas.
import type {BunyiPerkusi} from './kasus';

export type Stetoskop = {s1: number; s2: number; napas: number; bell: boolean} | null;

export class Suara {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private jantung!: GainNode;
  private napas!: GainNode;
  private stetoskopGain!: GainNode;
  private lowpass!: BiquadFilterNode;
  private highpass!: BiquadFilterNode;
  private noise!: AudioBuffer;
  private berikut = 0; // waktu S1 berikutnya (detik ctx)
  private s1 = 1;
  private s2 = 1;
  private nyala = false;
  private mulaiNapas = 0;
  /** Waktu S1 terakhir yang sudah lewat, untuk animasi denyut (karotis, ictus, JVP). */
  s1Terakhir = 0;
  private antrean: number[] = [];

  constructor(public nadi: number) {}

  /** Dipanggil dari klik pengguna (kebijakan autoplay browser). */
  mulai() {
    if (this.ctx) { void this.ctx.resume(); return; }
    try {
      const Ctx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      const c = this.ctx = new Ctx();
      this.master = c.createGain(); this.master.gain.value = 0.9; this.master.connect(c.destination);
      this.stetoskopGain = c.createGain(); this.stetoskopGain.gain.value = 0;
      this.highpass = c.createBiquadFilter(); this.highpass.type = 'highpass'; this.highpass.frequency.value = 40;
      this.lowpass = c.createBiquadFilter(); this.lowpass.type = 'lowpass'; this.lowpass.frequency.value = 900;
      this.jantung = c.createGain(); this.jantung.gain.value = 1;
      this.napas = c.createGain(); this.napas.gain.value = 0;
      this.jantung.connect(this.highpass); this.napas.connect(this.highpass);
      this.highpass.connect(this.lowpass).connect(this.stetoskopGain).connect(this.master);
      // derau putih 2 detik untuk semua efek
      const n = this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      // napas: derau berulang lewat band-pass
      const src = c.createBufferSource(); src.buffer = n; src.loop = true;
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 0.6;
      src.connect(bp).connect(this.napas); src.start();
      this.mulaiNapas = c.currentTime;
      this.berikut = c.currentTime + 0.3;
    } catch { this.ctx = null; }
  }

  sekarang() { return this.ctx ? this.ctx.currentTime : performance.now() / 1000; }
  get periode() { return 60 / this.nadi; }
  get sistole() { return 0.34 - (this.nadi - 60) * 0.0015; }

  /** Atur stetoskop: null = tidak menempel di dada. */
  stetoskop(s: Stetoskop) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime;
    this.nyala = !!s;
    this.stetoskopGain.gain.setTargetAtTime(s ? 1 : 0, t, 0.04);
    if (!s) return;
    this.s1 = s.s1; this.s2 = s.s2;
    this.napasLevel = s.napas;
    this.lowpass.frequency.setTargetAtTime(s.bell ? 260 : 900, t, 0.05);
    this.highpass.frequency.setTargetAtTime(s.bell ? 25 : 70, t, 0.05);
  }
  private napasLevel = 0;

  /** Dipanggil tiap frame: menjadwalkan denyut ke depan dan mengatur napas. */
  tick() {
    const c = this.ctx;
    const now = this.sekarang();
    if (!c) {
      // tanpa audio: tetap hitung waktu denyut untuk animasi
      if (now - this.s1Terakhir >= this.periode) this.s1Terakhir = now - ((now - this.s1Terakhir) % this.periode);
      return;
    }
    while (this.berikut < now + 0.25) {
      const t = this.berikut;
      if (this.nyala) this.denyut(t);
      this.antrean.push(t);
      this.berikut += this.periode * (1 + (Math.random() - 0.5) * 0.02);
    }
    while (this.antrean.length && this.antrean[0] <= now) this.s1Terakhir = this.antrean.shift()!;
    // napas: inspirasi 1,6 dtk, ekspirasi 2,4 dtk
    const f = ((now - this.mulaiNapas) % 4) / 4;
    const amp = f < 0.4 ? Math.sin((f / 0.4) * Math.PI) : 0.45 * Math.sin(((f - 0.4) / 0.6) * Math.PI);
    this.napas.gain.setTargetAtTime(this.nyala ? this.napasLevel * 0.05 * Math.max(0, amp) : 0, now, 0.05);
  }

  private nada(t: number, f0: number, f1: number, durasi: number, gain: number, tujuan: AudioNode) {
    const c = this.ctx!;
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + durasi);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + durasi);
    o.connect(g).connect(tujuan); o.start(t); o.stop(t + durasi + 0.02);
  }
  private derau(t: number, frek: number, q: number, durasi: number, gain: number, tujuan: AudioNode, tipe: BiquadFilterType = 'bandpass') {
    const c = this.ctx!;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = tipe; f.frequency.value = frek; f.Q.value = q;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + durasi);
    s.connect(f).connect(g).connect(tujuan); s.start(t, Math.random()); s.stop(t + durasi + 0.02);
  }

  private bunyi(t: number, dasar: number, kuat: number, durasi: number) {
    if (kuat < 0.02) return;
    const j = this.jantung;
    this.nada(t, dasar, dasar * 0.75, durasi, 0.55 * kuat, j);
    this.nada(t, dasar * 2, dasar * 1.5, durasi * 0.8, 0.32 * kuat, j);
    this.nada(t, dasar * 3.1, dasar * 2.4, durasi * 0.6, 0.14 * kuat, j);
    this.derau(t, dasar * 2.2, 1.2, durasi * 0.7, 0.5 * kuat, j);
  }

  private denyut(t: number) {
    // S1 (lub): M1 lalu T1; S2 (dub): lebih pendek dan sedikit lebih tinggi
    this.bunyi(t, 58, this.s1, 0.11);
    this.bunyi(t + 0.022, 52, this.s1 * 0.6, 0.09);
    const s2 = t + this.sistole;
    this.bunyi(s2, 82, this.s2, 0.075);
  }

  /** Bunyi ketukan perkusi. */
  ketuk(jenis: BunyiPerkusi) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + 0.01, m = this.master;
    this.derau(t, 2400, 0.8, 0.015, 0.25, m, 'highpass'); // ketukan jari
    if (jenis === 'sonor') { this.nada(t, 120, 96, 0.3, 0.5, m); this.derau(t, 220, 1.4, 0.28, 0.55, m); }
    else if (jenis === 'redup') { this.nada(t, 210, 180, 0.06, 0.35, m); this.derau(t, 520, 2, 0.055, 0.35, m); }
    else if (jenis === 'timpani') { this.nada(t, 260, 250, 0.32, 0.45, m); this.nada(t, 395, 380, 0.25, 0.2, m); }
    else this.derau(t, 1800, 2, 0.03, 0.3, m);
  }

  /** Bunyi gesekan (menghangatkan stetoskop) atau air (cuci tangan). */
  gesek(durasi: number, air = false) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; s.loop = true;
    f.type = air ? 'lowpass' : 'bandpass'; f.frequency.value = air ? 2600 : 1500; f.Q.value = air ? 0.5 : 1.2;
    g.gain.setValueAtTime(0.0001, t);
    for (let i = 0; i < durasi * 6; i++) g.gain.linearRampToValueAtTime((air ? 0.12 : 0.08) * (0.6 + Math.random() * 0.4), t + 0.05 + i / 6);
    g.gain.linearRampToValueAtTime(0.0001, t + durasi);
    s.connect(f).connect(g).connect(this.master); s.start(t); s.stop(t + durasi + 0.05);
  }

  /** Bel pergantian station: dua nada logam yang meluruh. */
  bel() {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + 0.02;
    for (const [f, g] of [[880, 0.28], [1320, 0.12], [2210, 0.06]] as const) this.nada(t, f, f * 0.995, 2.2, g, this.master);
  }

  tutup() { void this.ctx?.close(); this.ctx = null; }
}

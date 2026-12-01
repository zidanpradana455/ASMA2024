import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {curricula, getCurriculum, type Curriculum} from '../data/curricula';
import type {CircuitScene, SceneHover, SceneTick, SceneView} from '../scene/circuit';

/* ── Kamera per seksi (d = desktop, m = ponsel) ── */
type ViewKey = 'hero' | 'kurikulum' | 'booth' | 'plan' | 'outro';
const VIEWS: Record<ViewKey, {d: SceneView; m: SceneView}> = {
  hero: {d: {shiftX: .23, shiftY: .04, radius: 20, polar: .9, focus: 0, opacity: 1}, m: {shiftX: 0, shiftY: -.21, radius: 21, polar: .84, focus: 0, opacity: .8}},
  kurikulum: {d: {shiftX: .22, shiftY: .02, radius: 23, polar: .6, focus: 0, opacity: .95}, m: {shiftX: 0, shiftY: -.05, radius: 21, polar: .55, focus: 0, opacity: .18}},
  booth: {d: {shiftX: .24, shiftY: .02, radius: 4.6, polar: 1.13, focus: 1, opacity: 1}, m: {shiftX: 0, shiftY: 0, radius: 5, polar: 1.1, focus: 1, opacity: .22}},
  plan: {d: {shiftX: 0, shiftY: 0, radius: 24, polar: .1, focus: 0, opacity: .2}, m: {shiftX: 0, shiftY: 0, radius: 22, polar: .1, focus: 0, opacity: .14}},
  outro: {d: {shiftX: .24, shiftY: 0, radius: 19, polar: 1.02, focus: 0, opacity: 1}, m: {shiftX: 0, shiftY: -.2, radius: 19, polar: .95, focus: 0, opacity: .4}},
};
const small = () => innerWidth <= 760;
const ease = (t: number) => t * t * (3 - 2 * t);
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollView(): SceneView {
  const els = [...document.querySelectorAll<HTMLElement>('[data-scene]')];
  const pick = (k: string) => (small() ? VIEWS[k as ViewKey].m : VIEWS[k as ViewKey].d);
  if (!els.length) return pick('hero');
  const vh = innerHeight, y = scrollY;
  const anchors = els.map(el => {
    const top = el.getBoundingClientRect().top + y;
    const start = top - vh * .35;
    return {start, end: Math.max(start, top + el.offsetHeight - vh * .75), key: el.dataset.scene!};
  });
  for (let i = 0; i < anchors.length; i++) {
    const a = anchors[i], b = anchors[i + 1];
    if (y <= a.end || !b) return pick(a.key);
    if (y < b.start) {
      const t = ease((y - a.end) / Math.max(1, b.start - a.end)), A = pick(a.key), B = pick(b.key);
      const out = {...A};
      (Object.keys(A) as (keyof SceneView)[]).forEach(k => { out[k] = A[k] + (B[k] - A[k]) * t; });
      return out;
    }
  }
  return pick(anchors[anchors.length - 1].key);
}

/* ── Stage: canvas three.js di belakang konten ── */
function useCircuit(cur: Curriculum, handlers: {onTick: (t: SceneTick) => void; onBell: (b: number) => void; onHover: (h: SceneHover) => void}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<CircuitScene | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const h = useRef(handlers);
  h.current = handlers;
  const stationsRef = useRef(cur.stations);
  stationsRef.current = cur.stations;

  useEffect(() => {
    let disposed = false;
    import('../scene/circuit').then(({CircuitScene, webglAvailable}) => {
      if (disposed || !canvas.current) return;
      if (!webglAvailable()) { setStatus('fallback'); return; }
      try {
        const s = new CircuitScene(canvas.current, {
          stations: stationsRef.current, reducedMotion: reducedMotion(),
          onTick: t => h.current.onTick(t), onBell: b => h.current.onBell(b), onHover: x => h.current.onHover(x),
        });
        scene.current = s;
        if (import.meta.env.DEV) (window as unknown as {__circuit: CircuitScene}).__circuit = s;
        s.setView(scrollView());
        s.start();
        setStatus('ready');
      } catch { setStatus('fallback'); }
    }).catch(() => setStatus('fallback'));
    return () => { disposed = true; scene.current?.dispose(); scene.current = null; };
  }, []);

  useEffect(() => { scene.current?.setStations(cur.stations); }, [cur]);

  useEffect(() => {
    let raf = 0;
    const update = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => scene.current?.setView(scrollView())); };
    const theme = () => scene.current?.setTheme();
    addEventListener('scroll', update, {passive: true});
    addEventListener('resize', update);
    addEventListener('themechange', theme);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', update); removeEventListener('resize', update); removeEventListener('themechange', theme); };
  }, []);

  return {canvas, scene, status};
}

/* ── Pembuka: 30 detik membaca soal, dipadatkan ── */
function Intro({ready, onDone}: {ready: boolean; onDone: () => void}) {
  const [left, setLeft] = useState(30);
  const [closing, setClosing] = useState(false);
  const started = useRef(performance.now());
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const t = (performance.now() - started.current) / 1000;
      setLeft(Math.max(0, Math.ceil(30 * (1 - t / 1.1))));
      if ((t > 1.15 && ready) || t > 3) { setClosing(true); setTimeout(onDone, 520); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, onDone]);
  return <div className={`intro ${closing ? 'is-closing' : ''}`} aria-hidden="true">
    <div className="intro-inner">
      <span className="mono-label">Membaca soal</span>
      <span className="intro-count">00:{String(left).padStart(2, '0')}</span>
      <span className="mono-label">{left === 0 ? 'Bel · mulai' : 'Stase 01 · bersiap'}</span>
    </div>
  </div>;
}

const timeline = [
  {from: 0, to: 3, title: 'Rapport & mendengarkan', text: 'Cuci tangan, perkenalkan diri, cek identitas, minta persetujuan, dan jaga privasi.'},
  {from: 3, to: 9, title: 'Pemeriksaan', text: 'Kerjakan hanya yang diminta di lembar tugas, misalnya jantung atau paru.'},
  {from: 9, to: 10, title: 'Menjelaskan', text: 'Sampaikan temuan dengan bahasa awam sebelum bel terakhir.'},
];
const steps = [
  {k: 'Pretest', text: 'Ukur kesiapan sebelum belajar: soal pilihan ganda dengan pembahasan.'},
  {k: 'Materi', text: 'Ringkasan tiap skill: poin kunci, red flag, alat, dan langkah sesuai checklist.'},
  {k: 'Simulasi', text: 'Kasus bercabang: pilih tindakan, dapat umpan balik per aspek.'},
  {k: 'Peer', text: 'Satu jadi penguji, satu jadi peserta. Rubrik, timer, dan global rating siap pakai.'},
];
const scale = [
  {v: 0, title: 'Tidak dilakukan', text: 'Langkah tidak dikerjakan, salah, atau tidak aman.'},
  {v: 1, title: 'Belum lengkap', text: 'Kelengkapan (K) atau teknik (T) belum terpenuhi.'},
  {v: 2, title: 'Lengkap & benar', text: 'K dan T terpenuhi, tetapi urutannya (S) belum runtut.'},
  {v: 3, title: 'Sempurna', text: 'Kelengkapan, teknik, dan urutan semuanya terpenuhi.'},
];

function RubricDemo() {
  const [score, setScore] = useState(2);
  const [global, setGlobal] = useState(4);
  const s = scale[score];
  return <div className="rubric">
    <div className="rubric-head">
      <span className="mono-label">Item 01 · contoh</span>
      <span className="critical">Critical item</span>
    </div>
    <h3 className="rubric-item">Cuci tangan, perkenalan, dan persetujuan pasien</h3>
    <div className="score-row" role="radiogroup" aria-label="Skor item 0 sampai 3">
      {scale.map(x => <button key={x.v} role="radio" aria-checked={score === x.v} className="score-btn" onClick={() => setScore(x.v)}>
        <span className="score-v">{x.v}</span><span className="score-t">{x.title}</span>
      </button>)}
    </div>
    <p className="score-desc" aria-live="polite"><strong>{s.v} — {s.title}.</strong> {s.text}</p>
    <div className="kts">
      {([['K', 'Kelengkapan', score >= 2], ['T', 'Teknik', score >= 2], ['S', 'Urutan', score >= 3]] as const).map(([k, label, ok]) =>
        <div key={k} className={`kts-cell ${ok ? 'on' : ''}`}><span>{k}</span>{label}</div>)}
    </div>
    <div className="global">
      <span className="mono-label">Global rating</span>
      <div className="global-row" role="radiogroup" aria-label="Global rating 1 sampai 5">
        {[1, 2, 3, 4, 5].map(v => <button key={v} role="radio" aria-checked={global === v} onClick={() => setGlobal(v)}>{v}</button>)}
      </div>
    </div>
    <div className="rubric-foot"><span>Skor item <b>{score}/3</b></span><span>Global <b>{global}/5</b></span></div>
  </div>;
}

export default function Home() {
  const [curId, setCurId] = useState<Curriculum['id']>('k2021');
  const cur = getCurriculum(curId);
  const [tick, setTick] = useState<SceneTick>({index: 0, total: cur.stations.length, timeLeft: 600, bells: 0, rest: false});
  const [hover, setHover] = useState<SceneHover>(null);
  const [flash, setFlash] = useState(0);
  const [seg, setSeg] = useState(0);
  const [intro, setIntro] = useState(() => {
    if (reducedMotion()) return false;
    try { return !sessionStorage.getItem('jsosce_intro'); } catch { return true; }
  });
  const onTick = useCallback((t: SceneTick) => setTick(p => (p.index === t.index && p.bells === t.bells && Math.floor(p.timeLeft) === Math.floor(t.timeLeft) && p.total === t.total ? p : t)), []);
  const onBell = useCallback(() => setFlash(f => f + 1), []);
  const {canvas, scene, status} = useCircuit(cur, {onTick, onBell, onHover: setHover});
  const endIntro = useCallback(() => { setIntro(false); try { sessionStorage.setItem('jsosce_intro', '1'); } catch { /* abaikan */ } }, []);

  const numbered = useMemo(() => cur.stations.filter(s => !s.rest).length, [cur]);
  const st = cur.stations[tick.index % cur.stations.length];

  // interaksi di hero: arahkan, klik, seret
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const interactive = (t: EventTarget | null) => t instanceof Element && !!t.closest('a,button,input,select,label,[role=radio]');
    const inHero = (e: PointerEvent) => !!hero.current && e.target instanceof Node && hero.current.contains(e.target) && !interactive(e.target);
    let downX = 0, downY = 0;
    const move = (e: PointerEvent) => scene.current?.pointerMove(e.clientX, e.clientY, inHero(e) && e.pointerType !== 'touch');
    const down = (e: PointerEvent) => { if (!inHero(e)) return; downX = e.clientX; downY = e.clientY; scene.current?.dragStart(e.clientX); };
    const up = (e: PointerEvent) => {
      scene.current?.dragEnd();
      if (inHero(e) && Math.hypot(e.clientX - downX, e.clientY - downY) < 6) scene.current?.ring();
    };
    const leave = () => scene.current?.pointerLeave();
    addEventListener('pointermove', move, {passive: true});
    addEventListener('pointerdown', down);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    document.addEventListener('pointerleave', leave);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerdown', down); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); document.removeEventListener('pointerleave', leave); };
  }, [scene]);

  const hoverStation = hover ? cur.stations[hover.index] : null;

  return <div className={`home ${status}`}>
    {intro && <Intro ready={status !== 'loading'} onDone={endIntro}/>}
    <div className="stage" aria-hidden="true">
      <canvas ref={canvas} className="stage-canvas"/>
      {status === 'fallback' && <div className="stage-fallback"/>}
    </div>
    {hoverStation && hover && <div className="booth-tip" style={{left: hover.x, top: hover.y}} aria-hidden="true">
      <span className="mono-label">{hoverStation.rest ? 'Istirahat' : `Stase ${hoverStation.no}`}</span>
      <strong>{hoverStation.title}</strong>
    </div>}

    {/* 00 — HERO */}
    <section className="hero" data-scene="hero" ref={hero} aria-labelledby="hero-title">
      <div className="hud-frame" aria-hidden="true"><i/><i/><i/><i/></div>
      <div className="hud hud-tl">
        <span className="mono-label">Sirkuit</span>
        <span className="hud-v">{cur.circuitName}</span>
        <span className="hud-s">Kurikulum {cur.year} · {numbered} stase</span>
      </div>
      <div className="hud hud-tr" aria-live="off">
        <span className="mono-label">{st?.rest ? 'Istirahat' : 'Stase aktif'}</span>
        <span className="hud-v">{st?.rest ? st.no : `${st?.no} / ${String(numbered).padStart(2, '0')}`}</span>
        <span className="hud-s">{st?.title}</span>
      </div>
      <div className="hud hud-br">
        <span className="mono-label">Sisa waktu</span>
        <span className={`hud-timer ${tick.timeLeft <= 180 && !tick.rest ? 'warn' : ''}`}>{tick.rest ? '—:—' : mmss(tick.timeLeft)}</span>
        <span className={`bells ${flash % 2 ? 'f1' : 'f2'}`} aria-label={`Bel ${tick.bells} dari 3`}>
          {[1, 2, 3].map(b => <i key={b} className={tick.bells >= b ? 'on' : ''}/>)}<em>bel</em>
        </span>
      </div>

      <div className="hero-copy">
        <p className="kicker"><span className="kicker-dot"/>[ JSosCe ] — latihan OSCE dari JStudyC</p>
        <h1 id="hero-title">Latih tiap stase<br/><em>sebelum bel berbunyi.</em></h1>
        <p className="hero-sub">Pretest, materi, simulasi kasus, dan rubrik peer simulation. Disusun per kurikulum, bukan per angkatan.</p>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#kurikulum">Pilih kurikulum <ArrowRight size={16}/></a>
          <Link className="btn btn-ghost" to="/kurikulum/2021/sumber">Sumber belajar <ArrowUpRight size={16}/></Link>
        </div>
      </div>
      <div className="hero-foot">
        <span>↓ Gulir untuk masuk ke stase</span>
        <span className="hide-touch">Arahkan ke bilik · klik untuk bel · seret untuk memutar</span>
      </div>
    </section>

    {/* papan stase: ikut sirkuit */}
    <div className="board" aria-label={`Daftar stase ${cur.circuitName}`}>
      <div className="board-track">
        {[0, 1].map(copy => <ol key={copy} aria-hidden={copy === 1}>
          {cur.stations.map((s, i) => <li key={s.no} className={`${i === tick.index ? 'on' : ''} ${s.rest ? 'rest' : ''}`}><b>{s.no}</b>{s.title}</li>)}
        </ol>)}
      </div>
    </div>

    {/* 01 — KURIKULUM */}
    <section className="sec" id="kurikulum" data-scene="kurikulum" aria-labelledby="k-title">
      <div className="wrap split">
        <div className="col">
          <p className="sec-no">[01] — Kurikulum</p>
          <h2 id="k-title">Satu kurikulum,<br/><em>satu sirkuit.</em></h2>
          <p className="lead">Angkatan 2021–2025 memakai materi yang sama, jadi semuanya masuk Kurikulum 2021. Pilih kurikulum dan sirkuit di sampingnya ikut berubah.</p>
          <div className="tabs" role="tablist" aria-label="Pilih kurikulum">
            {curricula.map(c => <button key={c.id} role="tab" aria-selected={curId === c.id} aria-controls="k-panel" onClick={() => setCurId(c.id)}>
              <span className="tab-y">{c.year}</span><span className="tab-c">{c.cohort}</span>
            </button>)}
          </div>
          <div className="k-panel" id="k-panel" role="tabpanel">
            <div className="k-meta">
              {cur.osce.map(o => <div key={o.name}><span className="mono-label">{o.meta}</span><strong>{o.name}</strong></div>)}
              <div><span className="mono-label">Status</span><strong className={curId === 'k2026' ? 'muted' : 'gold'}>{cur.status}</strong></div>
            </div>
            <ol className="k-list" onPointerLeave={() => scene.current?.setHighlight(null)}>
              {cur.stations.map((s, i) => <li key={s.no} className={s.rest ? 'rest' : ''}
                onPointerEnter={() => scene.current?.setHighlight(i)} onPointerLeave={() => scene.current?.setHighlight(null)}>
                {s.rest ? <span className="k-row"><span className="k-no">{s.no}</span><span>{s.title}</span><span className="k-tag">istirahat</span></span>
                  : <Link className="k-row" to={`/kurikulum/${cur.slug}/${cur.circuitId}/${s.id}`} onFocus={() => scene.current?.setHighlight(i)} onBlur={() => scene.current?.setHighlight(null)}>
                    <span className="k-no">{s.no}</span><span>{s.title}</span><span className="k-tag">buka <ArrowRight size={11}/></span></Link>}
              </li>)}
            </ol>
            <p className="note">{cur.note}</p>
            <div className="hero-cta k-cta">
              <Link className="btn btn-primary" to={`/kurikulum/${cur.slug}`}>Buka Kurikulum {cur.year} <ArrowRight size={16}/></Link>
              <Link className="btn btn-ghost" to={`/kurikulum/${cur.slug}/sumber`}>Sumber belajar <ArrowUpRight size={16}/></Link>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* 02 — DI DALAM STASE */}
    <section className="sec" id="alur" data-scene="booth" aria-labelledby="a-title">
      <div className="wrap split">
        <div className="col">
          <p className="sec-no">[02] — Di dalam stase</p>
          <h2 id="a-title">Sepuluh menit,<br/><em>empat langkah latihan.</em></h2>
          <p className="lead">Setiap stase punya alur latihan yang sama, dari mengukur diri sampai diuji teman dengan rubrik ujian.</p>
          <ol className="steps">
            {steps.map((s, i) => <li key={s.k}><span className="step-no">L/{String(i + 1).padStart(2, '0')}</span><div><h3>{s.k}</h3><p>{s.text}</p></div></li>)}
          </ol>
          <div className="tl">
            <div className="tl-head"><span className="mono-label">Contoh · Stase 1 KKD 1</span><span className="mono-label">+30 dtk baca soal</span></div>
            <div className="tl-bar" role="tablist" aria-label="Pembagian waktu 10 menit">
              {timeline.map((t, i) => <button key={t.title} role="tab" aria-selected={seg === i} style={{flexGrow: t.to - t.from}} onClick={() => setSeg(i)} onPointerEnter={() => setSeg(i)}>
                <span>{t.title}</span>
              </button>)}
            </div>
            <div className="tl-ticks" aria-hidden="true">{Array.from({length: 11}, (_, m) => <span key={m} className={m === 7 ? 'bell' : m === 0 || m === 10 ? 'bell end' : ''}>{m}</span>)}</div>
            <p className="tl-desc" aria-live="polite"><b>{timeline[seg].from}–{timeline[seg].to} menit · {timeline[seg].title}.</b> {timeline[seg].text}</p>
            <p className="tl-legend"><i/> Bel: mulai, sisa 3 menit, waktu habis</p>
          </div>
        </div>
      </div>
    </section>

    {/* 03 — PENILAIAN */}
    <section className="sec sec-center" id="penilaian" data-scene="plan" aria-labelledby="p-title">
      <div className="wrap">
        <div className="center-head">
          <p className="sec-no">[03] — Penilaian</p>
          <h2 id="p-title">Dinilai seperti<br/><em>ujian sungguhan.</em></h2>
          <p className="lead">Coba rubriknya. Tiap item diberi skor 0–3 berdasarkan kelengkapan, teknik, dan urutan, lalu penguji memberi global rating 1–5.</p>
        </div>
        <RubricDemo/>
        <p className="note center">Format penilaian OSCE KKD 1 (Kurikulum 2026) dari sosialisasi OSCE. Kurikulum 2021 memakai skala pada checklist masing-masing stase.</p>
      </div>
    </section>

    {/* 04 — MULAI */}
    <section className="sec outro" data-scene="outro" aria-labelledby="o-title">
      <div className="wrap">
        <p className="sec-no">[04] — Mulai</p>
        <h2 id="o-title" className="outro-title">Masuk ke<br/><em>stase pertama.</em></h2>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#kurikulum">Pilih kurikulum <ArrowRight size={16}/></a>
          <Link className="btn btn-ghost" to={`/kurikulum/${cur.slug}`}>Buka Kurikulum {cur.year} <ArrowUpRight size={16}/></Link>
        </div>
        <p className="mono-label outro-fig">Fig. 04 — denah sirkuit · {cur.circuitName}</p>
      </div>
    </section>
  </div>;
}

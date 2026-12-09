import {useEffect, useMemo, useRef, useState, type ReactNode} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import poster from '../assets/bunga/taman-fajar.webp';
import kPoppy from '../assets/bunga/kuntum-poppy.webp';
import kKosmos from '../assets/bunga/kuntum-kosmos.webp';
import kKosmos2 from '../assets/bunga/kuntum-kosmos-2.webp';
import kAster from '../assets/bunga/kuntum-aster.webp';
import kHortensia from '../assets/bunga/kuntum-hortensia.webp';
import {Bunga} from '../components/Bunga';
import {curricula, numberedCount, oscePath, stationPath} from '../lib/osce';
import {useProgress, type Progress} from '../lib/progress';
import type {Curriculum, Osce, Station} from '../data/osce/types';
import type {TamanHover, TamanScene, TamanView} from '../scene/taman';

const pilihan = curricula.flatMap(c => c.osces.map(o => ({
  c, o, stations: o.stations.filter(s => !s.rest), kata: o.id === 'mini-osce-4' ? 'Station' : 'Stase',
})));
const jumlahStase = pilihan.reduce((n, p) => n + p.stations.length, 0);

const langkah = [
  ['Pretest', 'Jawab 10 soal untuk tahu bagian yang belum kamu kuasai.'],
  ['Materi', 'Baca langkah pemeriksaan sesuai checklist.'],
  ['Simulasi', 'Tangani kasus sendiri dan lihat alasan tiap pilihan.'],
  ['Peer', 'Temanmu jadi penguji, lengkap dengan timer dan checklist.'],
];

// Titik pandang kamera taman untuk tiap bagian beranda; di antaranya kamera bergerak mengikuti gulir.
const bagian: {id: string; label: string; view: TamanView}[] = [
  {id: 'atas', label: 'Beranda', view: {el: 0.19, ly: 2.65, dz: 1.32, az: 0, sun: 0.012}},
  {id: 'cara', label: 'Cara kerja', view: {el: 0.42, ly: 0.55, dz: 1.05, az: 0.9, sun: 0.07}},
  {id: 'pilih', label: 'Pilih OSCE', view: {el: 0.24, ly: 0.35, dz: 1.15, az: 1.9, sun: 0.1}},
  {id: 'kebun', label: 'Kebunmu', view: {el: 0.62, ly: 0.4, dz: 0.55, az: 2.7, sun: 0.16}},
  {id: 'akhir', label: 'Mulai', view: {el: 0.2, ly: 2.6, dz: 1.35, az: 3.6, sun: 0.03}},
];

// Kuntum buram di depan kamera yang bergerak lebih cepat dari halaman: [gambar, kiri %, atas vh, lebar, blur, kecepatan, putaran]
const kuntum: [string, number, number, number, number, number, number][] = [
  [kPoppy, 3, 78, 150, 6, 0.9, -20], [kKosmos, 87, 60, 120, 4, 1.25, 15], [kAster, 93, 140, 90, 2, 0.7, 0],
  [kHortensia, 8, 190, 130, 7, 1.1, 25], [kKosmos2, 89, 230, 160, 9, 1.4, -10], [kPoppy, 2, 320, 110, 3, 0.8, 30],
  [kKosmos, 5, 380, 140, 8, 1.3, -35],
];

// Rangkaian bunga yang muncul dari balik tiap kartu: [belakang, depan]
const rangkaian: [ReactNode, ReactNode][] = [
  [<><Bunga nama="pakis" jeda={130} style={{left: '32%', bottom: -6, width: '50%'}}/><Bunga nama="palem" jeda={90} style={{left: -14, bottom: -104, width: '62%'}}/><Bunga nama="poppy" style={{right: '4%', bottom: -178, width: '62%'}}/></>,
    <Bunga nama="kuntumPoppy" jeda={160} depan style={{left: -40, top: -44, width: 104}}/>],
  [<><Bunga nama="hortensia" jeda={60} style={{left: '4%', bottom: -20, width: '52%'}}/><Bunga nama="kosmos" style={{right: 0, bottom: -64, width: '100%'}}/><Bunga nama="kuntumKosmos" jeda={120} style={{left: '-2%', bottom: 150, width: '26%'}}/></>,
    <Bunga nama="kuntumAster" jeda={160} depan style={{left: -40, top: -44, width: 104}}/>],
  [<><Bunga nama="matahari" jeda={60} style={{right: '-2%', bottom: 10, width: '68%'}}/><Bunga nama="tulip" jeda={90} style={{left: '2%', bottom: -64, width: '54%'}}/><Bunga nama="monstera" jeda={150} style={{left: '30%', bottom: 30, width: '42%'}}/></>,
    <Bunga nama="kuntumHortensia" jeda={160} depan style={{left: -40, top: -44, width: 104}}/>],
];

/** Stase yang sudah pernah dilatih: ada progres di salah satu skill-nya, atau ada hasil peer-nya. */
function sudahDilatih(p: Progress, c: Curriculum, o: Osce, s: Station) {
  const path = stationPath(c, o, s);
  return p.peer.some(r => r.stationPath === path) || s.skills.some(({skill}) => {
    const k = p.skills[skill];
    return !!(k?.pretest || k?.simulasi || k?.materi?.done || k?.materi?.checked.length);
  });
}

const ease = (t: number) => t * t * (3 - 2 * t);
/** Di layar tegak (HP), taman di hero diturunkan supaya tidak menutupi teks. */
const pandang = (i: number): TamanView => {
  const v = bagian[i].view, tegak = innerWidth < innerHeight * 0.9;
  return tegak && i === 0 ? {...v, ly: v.ly + 2.4, dz: v.dz + 0.25} : v;
};

export default function Home() {
  const [aktif, setAktif] = useState(0);
  const [siap, setSiap] = useState(false);
  const [tanpaWebgl, setTanpaWebgl] = useState(false);
  const [hover, setHover] = useState<TamanHover>(null);
  const [kini, setKini] = useState('atas');
  const canvas = useRef<HTMLCanvasElement>(null);
  const heroTeks = useRef<HTMLDivElement>(null);
  const bokeh = useRef<HTMLDivElement>(null);
  const scene = useRef<TamanScene | null>(null);
  const navigate = useNavigate();
  const progress = useProgress();
  const {c, o, stations, kata} = pilihan[aktif];
  const dilatih = useMemo(() => stations.map(s => sudahDilatih(progress, c, o, s)), [progress, c, o, stations]);
  const pick = useRef<(i: number) => void>(() => {});
  pick.current = i => { if (stations[i]) navigate(stationPath(c, o, stations[i])); };
  const kelabu = useRef({on: false, list: dilatih});
  kelabu.current.list = dilatih;

  // Scene dimuat terpisah supaya beranda tetap cepat terbuka
  useEffect(() => {
    let usai = false;
    import('../scene/taman').then(async ({TamanScene, loadPlants}) => {
      const plants = await loadPlants();
      if (usai || !canvas.current) return;
      scene.current = new TamanScene(canvas.current, {
        plants, reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
        onHover: setHover, onPick: i => pick.current(i),
      });
      setSiap(true);
    }).catch(() => { if (!usai) setTanpaWebgl(true); });
    return () => { usai = true; scene.current?.dispose(); scene.current = null; };
  }, []);
  useEffect(() => { setHover(null); scene.current?.setCount(stations.length); }, [stations, siap]);
  useEffect(() => { if (kelabu.current.on) scene.current?.setGrey(dilatih.map(d => !d)); }, [dilatih, siap]);

  // Gulir: titik pandang kamera dicampur antara bagian sekarang dan berikutnya
  useEffect(() => {
    const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = bagian.map(b => document.getElementById(b.id)!);
    const imgs = [...(bokeh.current?.children || [])] as HTMLElement[];
    let antre = 0, mekar = false;
    const gulir = () => {
      antre = 0;
      const y = scrollY, vh = innerHeight, tops = els.map(e => e.getBoundingClientRect().top + y);
      let i = 0;
      while (i < els.length - 1 && y + vh * 0.5 >= tops[i + 1]) i++;
      const j = Math.min(i + 1, els.length - 1);
      const raw = i === j ? 0 : ease(Math.min(Math.max((y + vh * 0.5 - tops[i]) / Math.max(tops[j] - tops[i], 1) - 0.35, 0) / 0.65, 1));
      const t = diam ? Math.round(raw) : raw, a = pandang(i), b = pandang(j);
      const v = {} as TamanView;
      for (const k of Object.keys(a) as (keyof TamanView)[]) v[k] = a[k] + (b[k] - a[k]) * t;
      scene.current?.setView(v);
      // Di bagian kebun, bunga stase yang belum dilatih jadi kelabu; di akhir semuanya mekar lagi
      const id = bagian[i].id, diKebun = (id === 'kebun' && raw < 0.5) || (id === 'pilih' && raw > 0.6);
      const akhir = id === 'akhir' || (id === 'kebun' && raw >= 0.5);
      if (diKebun !== kelabu.current.on) { kelabu.current.on = diKebun; scene.current?.setGrey(kelabu.current.list.map(d => diKebun && !d)); }
      if (akhir && !mekar) scene.current?.wave();
      mekar = akhir;
      if (!diam && heroTeks.current) {
        const p = Math.min(y / vh, 1);
        heroTeks.current.style.transform = `translateY(${-p * 90}px)`;
        heroTeks.current.style.opacity = String(Math.max(1 - p * 1.3, 0));
      }
      imgs.forEach((im, n) => { im.style.transform = `translateY(${-y * kuntum[n][5]}px) rotate(${kuntum[n][6] + y * 0.02}deg)`; });
      setKini(raw > 0.5 && i < j ? bagian[j].id : id);
    };
    const minta = () => { if (!antre) antre = requestAnimationFrame(gulir); };
    addEventListener('scroll', minta, {passive: true});
    addEventListener('resize', minta);
    gulir();
    return () => { removeEventListener('scroll', minta); removeEventListener('resize', minta); cancelAnimationFrame(antre); };
  }, [siap]);

  // Kartu dan judul muncul saat masuk layar
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: 0.2});
    document.querySelectorAll('.beranda .muncul').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const kartu = useMemo(() => pilihan.map(({c, o, kata}, i) => <li key={o.id} className="mekar muncul" onPointerEnter={() => setAktif(i)} onFocus={() => setAktif(i)}>
    <div className="kartu-bunga" aria-hidden="true"><div>{rangkaian[i % rangkaian.length][0]}</div></div>
    <Link className="kartu glass" to={oscePath(c, o)}>
      <span><strong>{o.title}</strong>{c.cohorts}, {numberedCount(o)} {kata.toLowerCase()}</span>
      <i aria-hidden="true"><ArrowRight size={24}/></i>
    </Link>
    {rangkaian[i % rangkaian.length][1]}
  </li>), []);

  const s = hover && stations[hover.index];
  const nama = s && `${kata} ${Number(s.no)}: ${s.title}`;
  const mekarN = dilatih.filter(Boolean).length;

  return <div className="beranda">
    <div className={`taman-latar${siap ? ' siap' : ''}${tanpaWebgl ? ' diam' : ''}`}>
      <img src={poster} alt=""/>
      <canvas ref={canvas} role="img" aria-label="Lingkaran rumah kaca saat matahari terbit, satu rumah untuk tiap stase"/>
    </div>
    <div className="bokeh" ref={bokeh} aria-hidden="true">
      {kuntum.map(([src, x, y, w, blur], n) => <img key={n} src={src} alt="" style={{left: `${x}%`, top: `${y}vh`, width: w, filter: `blur(${blur}px)`, opacity: blur > 6 ? 0.7 : 0.9}}/>)}
    </div>
    {nama && <span className="taman-nama glass" style={{left: `clamp(120px, ${hover.x * 100}%, 100% - 120px)`, top: `${hover.y * 100}vh`}}>{nama}</span>}

    <nav className="titik" aria-label="Bagian beranda">
      <ol>{bagian.slice(0, 4).map(b => <li key={b.id}><a href={`#${b.id}`} aria-current={kini === b.id ? 'true' : undefined}><span>{b.label}</span></a></li>)}</ol>
    </nav>

    <section className="hero" id="atas">
      <div className="hero-teks wrap" ref={heroTeks}>
        <p className="chip glass"><i aria-hidden="true"/>{pilihan.length} OSCE, {jumlahStase} stase</p>
        <h1>Latihan OSCE bareng teman, stase demi stase.</h1>
        <p className="lead">Tiap stase punya rumah kacanya sendiri. Latih tiap topik lewat pretest, materi, simulasi, dan peer sampai semuanya mekar.</p>
        <div className="aksi">
          <a className="btn btn-primary" href="#pilih">Mulai latihan</a>
          <a className="btn" href="#cara">Lihat cara kerjanya</a>
        </div>
      </div>
      <p className="gulir" aria-hidden="true"><span/>Gulir pelan-pelan</p>
    </section>

    <section className="babak" id="cara" aria-labelledby="judul-cara">
      <div className="wrap">
        <h2 id="judul-cara" className="muncul">Tiap topik dilatih dalam empat langkah</h2>
        <ol className="langkah">{langkah.map(([t, d], n) => <li key={t} className="glass muncul"><b aria-hidden="true">{n + 1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </div>
    </section>

    <section className="babak" id="pilih" aria-labelledby="judul-pilih">
      <div className="wrap">
        <h2 id="judul-pilih" className="muncul">Mau latihan OSCE yang mana?</h2>
        <p className="sub muncul">Arahkan ke salah satu, tamannya berganti mengikuti jumlah stasenya. Klik rumah kaca untuk langsung membuka stasenya.</p>
        <ul className="kartu-osce">{kartu}</ul>
      </div>
    </section>

    <section className="babak kebun" id="kebun" aria-labelledby="judul-kebun">
      <div className="wrap">
        <div className="kebun-teks glass muncul">
          <h2 id="judul-kebun">Kebunmu tumbuh setiap kali kamu berlatih.</h2>
          <p>{mekarN
            ? `${mekarN} dari ${stations.length} ${kata.toLowerCase()} ${o.title} sudah kamu latih, jadi bunganya berwarna. Yang masih kelabu belum kamu sentuh.`
            : `Di ${o.title}, semua bunga masih kelabu. Begitu kamu mulai melatih satu stase, bunganya berwarna lagi.`}</p>
          <ul className="legenda">
            <li><i className="kelabu" aria-hidden="true"/>Belum dilatih</li>
            <li><i className="berwarna" aria-hidden="true"/>Sudah dilatih</li>
          </ul>
          <p className="catatan">Progres disimpan di browser perangkat ini.</p>
        </div>
      </div>
    </section>

    <section className="akhir" id="akhir" aria-labelledby="judul-akhir">
      <div className="wrap">
        <div className="akhir-isi glass">
          <h2 id="judul-akhir">Siap masuk stase pertama?</h2>
          <Link className="btn btn-primary" to={oscePath(pilihan[aktif].c, pilihan[aktif].o)}>Buka {pilihan[aktif].o.title}</Link>
        </div>
      </div>
    </section>
  </div>;
}

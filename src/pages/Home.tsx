import {useEffect, useMemo, useRef, useState, type ReactNode} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import poster from '../assets/bunga/taman.webp';
import {Bunga} from '../components/Bunga';
import {curricula, numberedCount, oscePath, stationPath} from '../lib/osce';
import type {TamanHover, TamanScene} from '../scene/taman';

const pilihan = curricula.flatMap(c => c.osces.map(o => ({
  c, o, stations: o.stations.filter(s => !s.rest), kata: o.id === 'mini-osce-4' ? 'Station' : 'Stase',
})));

const langkah = [
  ['1. Pretest', 'Jawab 10 soal untuk tahu bagian yang belum kamu kuasai.'],
  ['2. Materi', 'Baca langkah pemeriksaan sesuai checklist.'],
  ['3. Simulasi', 'Tangani kasus sendiri dan lihat alasan tiap pilihan.'],
  ['4. Peer', 'Temanmu jadi penguji, lengkap dengan timer dan checklist.'],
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

/** Lingkaran rumah kaca: satu rumah per stase, bisa diklik untuk membuka stasenya. */
function Taman({aktif}: {aktif: number}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<TamanScene | null>(null);
  const navigate = useNavigate();
  const [siap, setSiap] = useState(false);
  const [hover, setHover] = useState<TamanHover>(null);
  const {c, o, stations, kata} = pilihan[aktif];
  const pick = useRef<(i: number) => void>(() => {});
  pick.current = i => { if (stations[i]) navigate(stationPath(c, o, stations[i])); };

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
    }).catch(() => { /* tanpa WebGL: gambar diam tetap tampil */ });
    return () => { usai = true; scene.current?.dispose(); scene.current = null; };
  }, []);
  useEffect(() => { setHover(null); scene.current?.setCount(stations.length); }, [stations, siap]);

  const s = hover && stations[hover.index];
  const nama = s && `${kata} ${Number(s.no)}: ${s.title}`;
  // Setengah lebar label, supaya nama panjang tidak keluar dari layar
  const tepi = nama && `min(37vw, 220px, ${nama.length * 4.5 + 20}px)`;
  return <div className={siap ? 'taman siap' : 'taman'}>
    <img src={poster} alt=""/>
    <canvas ref={canvas} role="img" aria-label="Lingkaran rumah kaca berisi bunga, satu untuk tiap stase"/>
    {nama && <span className="taman-nama glass" style={{left: `clamp(${tepi}, ${hover.x * 100}%, 100% - ${tepi})`, top: `${hover.y * 100}%`}}>{nama}</span>}
  </div>;
}

export default function Home() {
  const [aktif, setAktif] = useState(0);
  const kartu = useMemo(() => pilihan.map(({c, o, kata}, i) => <li key={o.id} className="mekar" onPointerEnter={() => setAktif(i)} onFocus={() => setAktif(i)}>
    <div className="kartu-bunga" aria-hidden="true"><div>{rangkaian[i % rangkaian.length][0]}</div></div>
    <Link className="kartu glass" to={oscePath(c, o)}>
      <span><strong>{o.title}</strong>{c.cohorts}, {numberedCount(o)} {kata.toLowerCase()}</span>
      <i aria-hidden="true"><ArrowRight size={24}/></i>
    </Link>
    {rangkaian[i % rangkaian.length][1]}
  </li>), []);

  return <>
    <section className="wrap hero">
      <div className="hero-top">
        <div className="hero-teks">
          <h1>Latihan OSCE bareng teman, stase demi stase.</h1>
          <p>Mau latihan OSCE yang mana?</p>
        </div>
        <Taman aktif={aktif}/>
      </div>
      <ul className="kartu-osce">{kartu}</ul>
    </section>
    <section className="langkah" aria-labelledby="langkah">
      <div className="wrap">
        <h2 id="langkah">Tiap topik dilatih dalam empat langkah</h2>
        <ol>{langkah.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </div>
    </section>
  </>;
}

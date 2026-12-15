import {lazy, Suspense, useEffect} from 'react';
import {Link, Route, Routes, useLocation} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {Analytics} from '@vercel/analytics/react';
import {Brand, siteName} from './components/Brand';
import {Akun} from './components/Akun';
import Home from './pages/Home';
import {MaterialsHome, MaterialDetail} from './pages/Materials';
import Latihan, {latihanTitle} from './pages/Latihan';
import {materialRouteTitle} from './lib/materials';
import {curricula, oscePath, resolvePath, sourcesPath} from './lib/osce';

const Simulasi3D = lazy(() => import('./pages/Simulasi3D'));

// Di HP menu atas tidak muat tiga tombol, jadi tombol JStudyC pindah ke bawah halaman.
const jstudyc = 'https://jstudyc.vercel.app';

function Header() {
  const {pathname} = useLocation();
  const r = resolvePath(pathname);
  const c = r?.c || curricula[0];
  const sumber = pathname.startsWith('/materi') || !!(r && 'sources' in r);
  return <header className="site-header wrap">
    <div className="glass">
      <Brand/>
      <nav aria-label="Menu utama">
        <Link to={oscePath(c, (r && 'o' in r && r.o) || c.osces[0])} aria-current={r && !sumber ? 'page' : undefined}>Latihan</Link>
        <Link to={sourcesPath(c)} aria-current={sumber ? 'page' : undefined}>Sumber</Link>
        <a className="ke-jstudyc" href={jstudyc}>JStudyC<ArrowUpRight size={18} aria-hidden="true"/></a>
        <Akun/>
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer className="site-footer wrap">
    <span>JoSCe, bagian dari JStudyC</span>
    <a className="btn btn-sm" href={jstudyc}>Buka JStudyC<ArrowUpRight size={18} aria-hidden="true"/></a>
    <span>Saat ujian, ikuti checklist resmi.</span>
  </footer>;
}

function NotFound() {
  return <section className="not-found wrap">
    <h1>Halaman tidak ditemukan</h1>
    <p>Alamat ini tidak ada di JoSCe.</p>
    <Link className="btn btn-primary" to="/">Kembali ke beranda</Link>
  </section>;
}

function RouteEffects() {
  const {pathname, hash, state} = useLocation();
  useEffect(() => {
    const base = pathname === '/' ? 'Latihan OSCE' : pathname.startsWith('/materi') ? materialRouteTitle(pathname) : pathname.startsWith('/simulasi-3d/jantung') ? 'Simulasi 3D pemeriksaan jantung' : latihanTitle(pathname) || 'Halaman tidak ditemukan';
    document.title = `${base} — ${siteName}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pathname === '/'
      ? 'Latihan OSCE bareng teman: pretest, materi, simulasi, dan peer untuk tiap stase.'
      : `${base}. Latihan OSCE dari JStudyC.`);
  }, [pathname]);
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60);
      return () => clearTimeout(t);
    }
    // memilih stase di dashboard laptop: daftar dan posisi gulir tetap di tempat
    if ((state as {diam?: boolean} | null)?.diam && innerWidth > 900) return;
    window.scrollTo({top: 0, behavior: 'instant'});
    if (pathname !== '/') document.getElementById('main')?.focus({preventScroll: true});
  }, [pathname, hash, state]);
  return null;
}

export default function App() {
  return <>
    <a className="skip-link" href="#main">Langsung ke konten</a>
    <Header/>
    <RouteEffects/>
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/kurikulum/*" element={<Latihan/>}/>
        <Route path="/simulasi-3d/jantung" element={<Suspense fallback={null}><Simulasi3D/></Suspense>}/>
        <Route path="/materi" element={<MaterialsHome/>}/>
        <Route path="/materi/:cohort/:phase" element={<MaterialDetail/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <Footer/>
    <Analytics />
  </>;
}

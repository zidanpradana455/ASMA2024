import {useEffect, useRef, useState} from 'react';
import {Link, Route, Routes, useLocation} from 'react-router-dom';
import {ArrowRight, ArrowUp} from 'lucide-react';
import {Brand, ThemeToggle, siteName, siteTagline} from './components/Brand';
import {useTheme} from './lib/theme';
import Home from './pages/Home';
import {MaterialsHome, MaterialDetail} from './pages/Materials';
import Latihan, {latihanTitle} from './pages/Latihan';
import {materialRouteTitle} from './lib/materials';

const links: {to: string; label: string; no: string}[] = [
  {to: '/#kurikulum', label: 'Kurikulum', no: '01'},
  {to: '/#alur', label: 'Alur', no: '02'},
  {to: '/#penilaian', label: 'Penilaian', no: '03'},
  {to: '/kurikulum/2021/sumber', label: 'Sumber', no: '04'},
];

function isActive(to: string, pathname: string, hash: string) {
  return to.startsWith('/#') ? pathname === '/' && hash === to.slice(1) : to.endsWith('/sumber') ? pathname.endsWith('/sumber') || pathname.startsWith('/materi') : pathname.startsWith(to);
}

function Navbar() {
  const {theme, toggle} = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const {pathname, hash} = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 12);
    onScroll();
    addEventListener('scroll', onScroll, {passive: true});
    return () => removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLElement>('a')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
      if (e.key === 'Tab' && panel.current) {
        const els = [...panel.current.querySelectorAll<HTMLElement>('a,button')];
        const first = els[0], last = els.at(-1);
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.body.style.overflow = old; document.removeEventListener('keydown', key); };
  }, [open]);
  const close = () => { setOpen(false); toggleRef.current?.focus(); };
  const navLinks = links.map(l => <Link key={l.to} to={l.to} className={isActive(l.to, pathname, hash) ? 'active' : ''}><span className="nav-no">{l.no}</span>{l.label}</Link>);
  return <>
    <header className={`navbar ${scrolled || pathname !== '/' ? 'scrolled' : ''}`}>
      <nav className="nav-inner" aria-label="Navigasi utama">
        <Brand/>
        <div className="navbar-links">{navLinks}</div>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={toggle}/>
          <Link className="btn btn-primary btn-sm nav-cta" to="/#kurikulum">Mulai latihan</Link>
          <button ref={toggleRef} className="menu-toggle" aria-label="Buka menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(true)}><span/><span/></button>
        </div>
      </nav>
    </header>
    {open && <div className="mobile-nav" id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Menu navigasi" ref={panel}>
      <div className="mobile-nav-top"><Brand/><button className="text-btn" onClick={close}>Tutup</button></div>
      <div className="mobile-links">{navLinks}</div>
      <div className="mobile-foot"><ThemeToggle theme={theme} onToggle={toggle}/></div>
    </div>}
  </>;
}

function Footer() {
  return <footer className="footer">
    <div className="wrap">
      <div className="footer-top">
        <div className="footer-brand"><Brand/><p>{siteTagline}</p></div>
        <nav aria-label="Navigasi footer">{links.map(l => <Link key={l.to} to={l.to}><span className="nav-no">{l.no}</span>{l.label}</Link>)}</nav>
        <Link className="footer-cta" to="/#kurikulum">Mulai latihan <ArrowRight size={18}/></Link>
      </div>
      <div className="footer-clock" aria-hidden="true">10<span>:</span>00</div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} JSosCe · bagian dari JStudyC</span>
        <span>Untuk latihan mandiri; ikuti checklist resmi saat ujian.</span>
        <button className="text-btn" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Kembali ke atas <ArrowUp size={14}/></button>
      </div>
    </div>
  </footer>;
}

function NotFound() {
  return <section className="not-found">
    <p className="sec-no">[404] — Stase tidak ditemukan</p>
    <h1>Bilik ini <em>kosong.</em></h1>
    <p className="lead">Alamat ini tidak ada di JSosCe. Kembali ke beranda untuk memilih kurikulum.</p>
    <Link className="btn btn-primary" to="/">Kembali ke beranda <ArrowRight size={16}/></Link>
  </section>;
}

function RouteEffects() {
  const {pathname, hash} = useLocation();
  useEffect(() => {
    const base = pathname === '/' ? 'Latihan OSCE per Kurikulum' : pathname.startsWith('/materi') ? materialRouteTitle(pathname) : latihanTitle(pathname) || 'Halaman tidak ditemukan';
    document.title = `${base} — ${siteName}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pathname === '/'
      ? 'JSosCe dari JStudyC: pretest, materi, simulasi OSCE, dan rubrik peer simulation per kurikulum.'
      : `${base}. ${siteTagline}`);
  }, [pathname]);
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo({top: 0, behavior: 'instant'});
    if (pathname !== '/') document.getElementById('main')?.focus({preventScroll: true});
  }, [pathname, hash]);
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), {threshold: .12});
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

export default function App() {
  return <>
    <a className="skip-link" href="#main">Langsung ke konten</a>
    <Navbar/>
    <RouteEffects/>
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/kurikulum/*" element={<Latihan/>}/>
        <Route path="/materi" element={<MaterialsHome/>}/>
        <Route path="/materi/:cohort/:phase" element={<MaterialDetail/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <Footer/>
  </>;
}

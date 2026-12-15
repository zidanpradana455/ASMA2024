import {useEffect, useRef} from 'react';
import {useNavigate} from 'react-router-dom';
import '../sim3d/jantung/sim3d.css';

/** Simulasi 3D first-person stase pemeriksaan jantung (prototipe). Three.js dan logikanya dimuat terpisah. */
export default function Simulasi3D() {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  useEffect(() => {
    const host = ref.current!;
    let stop: (() => void) | undefined, batal = false;
    host.textContent = 'Memuat simulasi 3D…';
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    import('../sim3d/jantung/game').then(m => {
      if (batal) return;
      host.textContent = '';
      host.classList.remove('s3-muat');
      stop = m.mulaiSimulasi(host, {onKeluar: () => (history.state?.idx > 0 ? navigate(-1) : navigate('/'))});
    }).catch(() => { host.textContent = 'Simulasi gagal dimuat. Muat ulang halaman ini.'; });
    return () => { batal = true; stop?.(); document.body.style.overflow = overflow; };
  }, [navigate]);
  return <div ref={ref} className="s3 s3-muat"/>;
}

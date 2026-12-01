import {Link} from 'react-router-dom';
import type {Theme} from '../lib/theme';

export const siteName = 'JSosCe';
export const siteTagline = 'Latihan OSCE per kurikulum, dari JStudyC.';

export function Brand({to = '/'}: {to?: string}) {
  return <Link className="brand" to={to} aria-label="JSosCe by JStudyC — Beranda">
    <span className="brand-mark" aria-hidden="true"/>
    <span className="brand-text" aria-hidden="true">
      <span className="brand-name">JSos<em>Ce</em></span>
      <span className="brand-by">by JStudyC</span>
    </span>
  </Link>;
}

export function ThemeToggle({theme, onToggle}: {theme: Theme; onToggle: () => void}) {
  const next = theme === 'dark' ? 'terang' : 'gelap';
  return <button className="theme-toggle" onClick={onToggle} aria-label={`Ganti ke mode ${next}`}>
    <span className="theme-dot" aria-hidden="true"/>{theme === 'dark' ? 'Gelap' : 'Terang'}
  </button>;
}

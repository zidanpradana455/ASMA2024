import {useRef, useState, useSyncExternalStore, type FormEvent} from 'react';
import {ArrowUpRight, CircleUserRound, X} from 'lucide-react';
import {JSTUDYC_URL, keluar, masuk, pesanAuth, useAkun} from '../lib/akun';
import {pantauSinkron, simpanSekarang, statusSinkron} from '../lib/sinkron';

const teksStatus = {
  mati: '', menyinkronkan: 'Menyimpan progres ke akun…', tersimpan: 'Progres tersimpan di akunmu.',
  gagal: 'Progres belum bisa disimpan ke akun. Akan dicoba lagi saat kamu berlatih.',
};

/** Tombol akun di menu atas: masuk dengan akun JStudyC, atau lihat akun dan keluar. */
export function Akun() {
  const {user, nama, siap} = useAkun();
  const status = useSyncExternalStore(pantauSinkron, statusSinkron, statusSinkron);
  const dlg = useRef<HTMLDialogElement>(null);
  const [galat, setGalat] = useState('');
  const [proses, setProses] = useState(false);

  const buka = () => { setGalat(''); dlg.current?.showModal(); };
  const tutup = () => dlg.current?.close();
  const kirim = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget), email = String(f.get('email') || '').trim(), password = String(f.get('password') || '');
    if (!email.includes('@')) return setGalat('Email tidak valid.');
    if (!password) return setGalat('Password wajib diisi.');
    setProses(true); setGalat('');
    const {error} = await masuk(email, password);
    setProses(false);
    if (error) setGalat(pesanAuth(error)); else tutup();
  };

  if (!siap) return <span className="akun-tempat" aria-hidden="true"/>;
  return <>
    <button type="button" className={user ? 'akun-tombol masuk' : 'akun-tombol'} onClick={buka} aria-haspopup="dialog" aria-label={user ? `Akun ${nama}` : 'Masuk'}>
      {user ? <><i aria-hidden="true">{nama.slice(0, 1).toUpperCase()}</i><span className="akun-nama">{nama}</span></> : <><CircleUserRound size={20} aria-hidden="true"/><span>Masuk</span></>}
    </button>
    <dialog ref={dlg} className="akun-dialog glass" aria-labelledby="akun-judul" onClick={e => { if (e.target === dlg.current) tutup(); }}>
      <div className="akun-isi">
        <button type="button" className="icon-button akun-tutup" onClick={tutup} aria-label="Tutup"><X size={22}/></button>
        {user ? <>
          <h2 id="akun-judul">Halo, {nama}</h2>
          <p className="soft">{user.email}</p>
          <p className="akun-status" role="status">{teksStatus[status]}</p>
          <p className="note">Pretest, materi, dan simulasi tersimpan di akun JStudyC-mu dan ikut ke perangkat lain. Riwayat peer tetap di perangkat ini.</p>
          <button type="button" className="btn" onClick={async () => { await simpanSekarang(); await keluar(); tutup(); }}>Keluar</button>
        </> : <>
          <h2 id="akun-judul">Masuk dengan akun JStudyC</h2>
          <p className="soft">Pakai email dan password yang sama dengan JStudyC. Progres latihanmu ikut tersimpan di akun.</p>
          <form onSubmit={kirim} noValidate>
            <label>Email<input name="email" type="email" autoComplete="email" required/></label>
            <label>Password<input name="password" type="password" autoComplete="current-password" required/></label>
            {galat && <p className="akun-galat" role="alert">{galat}</p>}
            <button className="btn btn-primary" disabled={proses}>{proses ? 'Masuk…' : 'Masuk'}</button>
          </form>
          <p className="note">Belum punya akun? <a className="text-link" href={JSTUDYC_URL}>Daftar di JStudyC<ArrowUpRight size={16} aria-hidden="true"/></a></p>
        </>}
      </div>
    </dialog>
  </>;
}

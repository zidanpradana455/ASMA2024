import {supabase} from './akun';
import {getProgress, mergeSkills, replaceSkills, subscribeProgress, type SkillProgress} from './progress';

// Progres skill ikut ke akun JStudyC lewat tabel osce_progress (satu baris per akun, lihat supabase/osce_progress.sql).
// Riwayat peer tidak pernah dikirim: itu catatan sekali pakai yang tetap di perangkat ini.

export type StatusSinkron = 'mati' | 'menyinkronkan' | 'tersimpan' | 'gagal';
let status: StatusSinkron = 'mati';
const pendengar = new Set<() => void>();
const setStatus = (s: StatusSinkron) => { status = s; pendengar.forEach(f => f()); };
export const statusSinkron = () => status;
export const pantauSinkron = (f: () => void) => { pendengar.add(f); return () => { pendengar.delete(f); }; };

// Pemilik progres di browser ini, supaya progres akun lain tidak tercampur saat ganti akun.
const PEMILIK = 'josce_pemilik_progres';
const baca = () => { try { return localStorage.getItem(PEMILIK); } catch { return null; } };
const tulis = (id: string | null) => { try { if (id) localStorage.setItem(PEMILIK, id); else localStorage.removeItem(PEMILIK); } catch { /* penyimpanan tidak tersedia */ } };

let userId: string | null = null;
let menerapkan = false;
// baru boleh menulis ke akun setelah progres akun ditarik dan digabung, supaya progres di akun tidak tertimpa
let ditarik = false;
let jeda: ReturnType<typeof setTimeout> | undefined;

async function dorong() {
  clearTimeout(jeda); jeda = undefined;
  const id = userId;
  if (!id || !ditarik) return;
  setStatus('menyinkronkan');
  const {error} = await supabase.from('osce_progress').upsert({user_id: id, skills: getProgress().skills, updated_at: new Date().toISOString()});
  if (id === userId) setStatus(error ? 'gagal' : 'tersimpan');
}

async function tarik(id: string) {
  setStatus('menyinkronkan');
  const {data, error} = await supabase.from('osce_progress').select('skills').eq('user_id', id).maybeSingle();
  if (id !== userId) return;
  if (error) { setStatus('gagal'); return; }
  // progres tamu (belum ada pemilik) digabung ke akun; progres milik akun lain tidak
  const pemilik = baca(), lokal = pemilik && pemilik !== id ? {} : getProgress().skills;
  menerapkan = true;
  replaceSkills(mergeSkills(lokal, (data?.skills as Record<string, SkillProgress> | undefined) || {}));
  menerapkan = false;
  tulis(id);
  ditarik = true;
  await dorong();
}

/** Kirim perubahan yang masih menunggu, misalnya sebelum keluar dari akun. */
export async function simpanSekarang() { if (jeda) await dorong(); }

let mulai = false;
/** Mulai sinkron progres dengan akun. Dipanggil sekali saat aplikasi dimuat. */
export function mulaiSinkron() {
  if (mulai || typeof window === 'undefined') return;
  mulai = true;
  supabase.auth.onAuthStateChange((_e, session) => {
    const id = session?.user.id ?? null;
    if (id === userId) return;
    const sebelumnya = userId;
    userId = id;
    ditarik = false;
    // jangan memanggil Supabase langsung di dalam callback ini
    if (id) setTimeout(() => { void tarik(id); }, 0);
    else {
      setStatus('mati');
      if (sebelumnya || baca()) {
        // keluar: progres akun dihapus dari perangkat ini (sudah tersimpan di akun); riwayat peer tetap
        clearTimeout(jeda); jeda = undefined;
        menerapkan = true; replaceSkills({}); menerapkan = false;
        tulis(null);
      }
    }
  });
  subscribeProgress(() => {
    if (!userId || menerapkan) return;
    const id = userId;
    clearTimeout(jeda);
    // kalau penarikan tadi gagal, coba tarik lagi (sekalian menggabungkan progres baru ini)
    jeda = setTimeout(() => { void (ditarik ? dorong() : tarik(id)); }, 1200);
  });
  // simpan segera saat tab ditutup atau disembunyikan
  document.addEventListener('visibilitychange', () => { if (document.hidden && jeda) void dorong(); });
}

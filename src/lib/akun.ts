import {useEffect, useSyncExternalStore} from 'react';
import {createClient, type User} from '@supabase/supabase-js';

// Akun JoSCe = akun JStudyC: project Supabase yang sama (lihat supabaseClient.js di repo JStudyC).
// Anon key memang publik; data tiap akun dilindungi aturan RLS di Supabase (supabase/osce_progress.sql).
const SUPABASE_URL = 'https://jpzivufqazetryrvfwnn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impweml2dWZxYXpldHJ5cnZmd25uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5NDY4OTcsImV4cCI6MjA5NDUyMjg5N30.BA8IGUSlrOkiQzA5pijA4mw4Pw7eFXpN6R4ihxZjpM0';
export const JSTUDYC_URL = 'https://jstudyc.vercel.app';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {storageKey: 'josce_auth', persistSession: true, autoRefreshToken: true, detectSessionInUrl: false},
});

export type Akun = {user: User | null; nama: string; siap: boolean};
let akun: Akun = {user: null, nama: '', siap: false};
const pendengar = new Set<() => void>();
const ubah = (a: Partial<Akun>) => { akun = {...akun, ...a}; pendengar.forEach(f => f()); };
const namaAwal = (u: User) => (u.user_metadata?.name as string | undefined) || u.email?.split('@')[0] || 'Kamu';

let mulai = false;
/** Pantau sesi login. Dipanggil sekali dari useAkun. */
function pantau() {
  if (mulai || typeof window === 'undefined') return;
  mulai = true;
  supabase.auth.onAuthStateChange((_e, session) => {
    const user = session?.user ?? null;
    if (user?.id === akun.user?.id && akun.siap) return;
    ubah({user, nama: user ? namaAwal(user) : '', siap: true});
    // nama tampilan dari tabel profiles JStudyC (dibuat saat daftar di sana)
    if (user) setTimeout(async () => {
      const {data} = await supabase.from('profiles').select('name').eq('id', user.id).maybeSingle();
      if (data?.name && akun.user?.id === user.id) ubah({nama: data.name});
    }, 0);
  });
}

export function useAkun() {
  useEffect(pantau, []);
  return useSyncExternalStore(f => { pendengar.add(f); return () => pendengar.delete(f); }, () => akun, () => akun);
}

/** Pesan galat dalam bahasa Indonesia, sama seperti di JStudyC. */
export function pesanAuth(error: {message?: string} | null) {
  const m = (error?.message || '').toLowerCase();
  if (m.includes('invalid login credentials')) return 'Email atau password salah.';
  if (m.includes('email not confirmed')) return 'Email belum dikonfirmasi. Cek kotak masuk email kamu.';
  if (m.includes('fetch') || m.includes('network')) return 'Tidak bisa terhubung. Periksa koneksi internet.';
  return 'Terjadi kesalahan. Coba lagi.';
}

export const masuk = (email: string, password: string) => supabase.auth.signInWithPassword({email, password});
export const keluar = () => supabase.auth.signOut();

import type {SkillContent} from '../data/osce/types';

// Fixture KHUSUS MODE DEV untuk menguji tampilan komponen (?demo=1).
// Isinya hanya format OSCE dari slide sosialisasi KKD 1, bukan materi klinis.
const demo: SkillContent = {
  status: 'draft',
  pretest: [
    {id: 'd1', question: 'Berapa lama waktu di dalam satu stase OSCE KKD 1?', options: ['5 menit', '8 menit', '10 menit', '12 menit'], answer: 2, explanation: 'Setiap stase berlangsung 10 menit, didahului 30 detik membaca soal.'},
    {id: 'd2', question: 'Kapan bel kedua berbunyi?', options: ['Saat stase dimulai', 'Saat sisa waktu 3 menit', 'Saat sisa waktu 1 menit', 'Saat waktu habis'], answer: 1, explanation: 'Bel pertama tanda mulai, bel kedua saat sisa 3 menit, bel ketiga saat waktu habis.'},
    {id: 'd3', question: 'Skor 2 pada satu item berarti…', options: ['Tidak dilakukan', 'Kelengkapan atau teknik belum terpenuhi', 'Kelengkapan dan teknik terpenuhi, urutan belum', 'Semua terpenuhi'], answer: 2, explanation: 'Skor 2: kelengkapan (K) dan teknik (T) terpenuhi, urutan (S) belum.'},
  ],
  materi: {
    topics: [
      {id: 'format', title: 'Format stase', body: 'Baca lembar tugas selama 30 detik sebelum masuk. Bel pertama menandai mulai, bel kedua sisa 3 menit, bel ketiga waktu habis.', keyPoints: ['10 menit per stase', '3 bel', 'Kerjakan hanya yang diminta']},
      {id: 'pembuka', title: 'Membuka stase', body: 'Langkah pembuka yang sama di hampir semua stase.', steps: ['Cuci tangan', 'Perkenalkan diri dan cek identitas pasien', 'Jelaskan yang akan dilakukan dan minta persetujuan', 'Jaga privasi pasien']},
      {id: 'critical', title: 'Critical item', body: 'Hand hygiene, consent, privasi, dan teknik yang aman ditandai sebagai critical item di checklist. Jangan dilewati.', redFlag: true},
    ],
    alat: ['Lembar tugas', 'Pulpen'],
  },
  simulasi: [{
    id: 'masuk-stase', title: 'Masuk ke stase', intro: 'Kamu baru selesai membaca lembar tugas. Bel pertama berbunyi.', start: 's1',
    steps: [
      {id: 's1', title: 'Pembukaan', narration: 'Pasien simulasi duduk di bed. Penguji menunggu di meja.', choices: [
        {id: 'a', text: 'Cuci tangan, perkenalkan diri, cek identitas', feedback: 'Tepat. Ini pembuka yang dinilai.', scores: {komunikasi: 2, urutan: 2}, next: 's2', best: true},
        {id: 'b', text: 'Langsung mulai pemeriksaan', feedback: 'Melewatkan hand hygiene dan perkenalan, keduanya critical item.', scores: {komunikasi: 0, urutan: 0}, next: 's2'},
      ]},
      {id: 's2', title: 'Persetujuan', narration: 'Pasien tampak ragu.', patient: '“Mau diapakan, Dok?”', choices: [
        {id: 'a', text: 'Jelaskan langkah pemeriksaan dan minta izin', feedback: 'Persetujuan didapat dan pasien lebih tenang.', scores: {komunikasi: 2, teknik: 1}, next: null, best: true},
        {id: 'b', text: '“Tenang saja, cepat kok.”', feedback: 'Belum menjelaskan prosedur atau meminta persetujuan.', scores: {komunikasi: 0, teknik: 0}, next: null},
      ]},
    ],
  }],
  rubrics: [{
    id: 'pembuka', title: 'Pembuka stase (contoh)', source: 'Slide sosialisasi OSCE KKD 1', official: false,
    scenario: 'Contoh rubrik untuk menguji tampilan. Bukan checklist resmi.',
    tasks: ['Lakukan pembukaan stase', 'Minta persetujuan pasien'],
    cases: [{id: 'c1', title: 'Pasien dewasa', prompt: 'Pasien dewasa kooperatif.', patient: {'Sikap aktor': 'Kooperatif setelah dijelaskan.', 'Jika ditanya': ['Bersedia diperiksa.']}}],
    items: [
      {id: 'hh', name: 'Cuci tangan', critical: true, descriptors: {0: 'Tidak cuci tangan', 1: 'Cuci tangan tidak lengkap', 2: 'Lengkap, urutan kurang', 3: 'Lengkap dan runtut'}},
      {id: 'intro', name: 'Perkenalan & identitas', descriptors: {0: 'Tidak dilakukan', 1: 'Salah satu saja', 2: 'Keduanya, urutan kurang', 3: 'Keduanya dan runtut'}},
      {id: 'consent', name: 'Persetujuan & privasi', critical: true, weight: 2},
    ],
  }],
};
export default demo;

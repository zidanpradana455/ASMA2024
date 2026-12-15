import {useEffect, useMemo, useState} from 'react';
import {Link, Navigate, useLocation, useSearchParams} from 'react-router-dom';
import {ArrowLeft, ArrowRight, Search, X} from 'lucide-react';
import type {Curriculum, Mode, Osce, SkillContent, Station} from '../data/osce/types';
import {modeLabels} from '../data/osce/types';
import {
  curricula, generalResources, getSkill, latestChecklist, osceLabel, oscePath,
  resolvePath, skillResources, sourcesPath, stationPath, stationResources, type SkillResource,
} from '../lib/osce';
import {manifest} from '../content/manifest';
import {loadSkillContent, useSkillContent} from '../content';
import {readLastVisit, saveLastVisit, useProgress, type SkillProgress} from '../lib/progress';
import {matchesResource, resourceTypes} from '../lib/materials';
import {Bunga, type NamaBunga} from '../components/Bunga';
import {EmptyModule, ResourceRows} from '../components/osce/Common';
import {PretestRunner} from '../components/osce/PretestRunner';
import {MateriView} from '../components/osce/MateriView';
import {SimulasiRunner} from '../components/osce/SimulasiRunner';
import {PeerRubric, type RubricOption} from '../components/osce/PeerRubric';
import {PdfButton} from '../components/osce/PdfViewer';
import {loadStationRubrics} from '../content/station-checklists';
import type {StationRubric} from '../lib/station-checklist';

type StepMode = Exclude<Mode, 'sumber'>;
const stepModes: {m: StepMode; text: string}[] = [
  {m: 'pretest', text: '10 soal'}, {m: 'materi', text: 'Baca langkah'}, {m: 'simulasi', text: 'Kasus sendiri'}, {m: 'peer', text: 'Diuji teman'},
];
const isDemo = (params: URLSearchParams) => import.meta.env.DEV && params.get('demo') === '1';
// Stase yang punya checklist sendiri: peer tersedia untuk semua topiknya, walau topik itu belum punya konten.
const available = (skill: string, m: StepMode, s?: Station) => (m === 'peer' && !!s?.checklist) || !!manifest[skill]?.[m === 'peer' ? 'rubrics' : m];
const topicsOf = (s: Station) => s.skills.filter(x => !getSkill(x.skill).umbrella);
const lowerFirst = (t: string) => (/^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
const shortTitle = (o: Osce) => o.title.replace(/^OSCE /, '').replace(/ Semester \d$/, '');

function resultText(m: StepMode, p?: SkillProgress) {
  if (m === 'pretest' && p?.pretest) return `Nilai ${p.pretest.best}%`;
  if (m === 'materi' && p?.materi?.done) return 'Selesai';
  if (m === 'simulasi' && p?.simulasi) return `Nilai ${p.simulasi.best}%`;
  return null;
}

/* ── Dashboard: /kurikulum/:tahun/:osce dan /kurikulum/:tahun/:osce/:stase ── */
const bungaBaris: [NamaBunga, number, number, number][] = [['kuntumKosmos2', -40, -8, 62], ['kuntumPoppy', -42, 0, 66], ['lavender', -42, -10, 68], ['kuntumKosmos', -40, 0, 66], ['palem', -34, -12, 52],
  ['kuntumHortensia', -40, -4, 62], ['monstera', -42, -4, 64], ['kuntumAster', -40, -2, 62], ['anggrek', -36, -14, 54], ['eukaliptus', -32, -18, 50], ['matahari', -38, -14, 58]];
// Satu set bunga untuk tiap topik, bergantian: [nama, lebar, bawah]
const bungaTombol: [NamaBunga, number, number][][] = [
  [['tulip', 78, -30], ['kosmos', 158, -48], ['lavender', 124, -6], ['poppy', 92, -40]],
  [['eukaliptus', 70, -20], ['hortensia', 92, -24], ['monstera', 124, -14], ['matahari', 112, -20]],
  [['anggrek', 78, -10], ['pakis', 108, -16], ['matahari', 112, -20], ['monstera', 124, -14]],
];

function Dashboard({c, o, s}: {c: Curriculum; o: Osce; s?: Station}) {
  const progress = useProgress().skills;
  const last = readLastVisit();
  const stations = o.stations.filter(x => !x.rest);
  const cur = s || stations[0];
  return <div className={`wrap dash ${s ? 'buka-stase' : ''}`}>
    <div className="dash-atas">
      <nav className="pil glass" aria-label="Pilih OSCE">{curricula.flatMap(x => x.osces.map(y => <Link key={y.id} to={oscePath(x, y)} aria-current={y.id === o.id ? 'true' : undefined}>
        <span className="panjang">{y.title}</span><span className="pendek">{shortTitle(y)}</span>
      </Link>))}</nav>
      {last && <Link className="lanjut glass" to={last.path}>{last.label}<ArrowRight size={22} aria-hidden="true"/></Link>}
    </div>
    <div className="dash-isi">
      <section className="pane dash-daftar" aria-labelledby="daftar">
        <h1 id="daftar">Pilih stase {o.title}</h1>
        <ol>{stations.map((x, i) => {
          const [nama, right, top, width] = bungaBaris[i % bungaBaris.length];
          return <li key={x.id}><Link className="mekar" to={stationPath(c, o, x)} state={{diam: true}} aria-current={x.id === cur.id ? 'true' : undefined}>
            <span className="no">{Number(x.no)}</span><span>{x.title}</span><Bunga nama={nama} style={{right, top, width}}/>
          </Link></li>;
        })}</ol>
      </section>
      <section className="pane dash-stase" aria-labelledby="stase">
        <Link className="kembali" to={oscePath(c, o)}><ArrowLeft size={20} aria-hidden="true"/>Semua stase</Link>
        <p className="soft">Stase {Number(cur.no)}, {o.minutesPerStation} menit{o.checklistYear ? `, checklist tahun ${o.checklistYear}` : ''}</p>
        <h2 id="stase">{cur.title}</h2>
        {topicsOf(cur).map(({skill, scope}, t) => <div className="topik" key={skill}>
          <h3>{getSkill(skill).title}</h3>
          {scope && <p className="soft">{scope}</p>}
          {!manifest[skill] && !cur.checklist ? <p className="soft">Menyusul, menunggu checklist resmi.</p>
            : <ul>{stepModes.map(({m, text}, n) => {
              if (!available(skill, m, cur)) return <li key={m} className="belum"><strong>{modeLabels[m]}</strong>Menyusul</li>;
              const hasil = resultText(m, progress[skill]), [nama, width, bottom] = bungaTombol[(stations.indexOf(cur) + t) % bungaTombol.length][n];
              return <li key={m} className="mekar">
                <div className="tombol-bunga" aria-hidden="true"><Bunga nama={nama} style={{right: -4, bottom, width}}/></div>
                <Link className={hasil ? 'sudah' : ''} to={`${stationPath(c, o, cur, m)}?skill=${skill}`}><strong>{modeLabels[m]}</strong>{hasil || text}</Link>
              </li>;
            })}</ul>}
        </div>)}
        <div className="dash-links">
          {cur.checklist && <PdfButton url={cur.checklist.pdf} title={cur.checklist.title} className="text-link dash-pdf">Contoh checklist {o.checklistYear} (PDF)</PdfButton>}
          <Link className="text-link" to={stationPath(c, o, cur, 'sumber')}>Checklist dan sumber stase ini</Link>
        </div>
      </section>
    </div>
  </div>;
}

/* ── Latihan: /kurikulum/:tahun/:osce/:stase/:mode ── */
function useStationContents(skills: string[]) {
  const [state, setState] = useState<{key: string; list: {skill: string; content: SkillContent | null}[]}>({key: '', list: []});
  const key = skills.join('|');
  useEffect(() => {
    let live = true;
    if (!skills.length) return;
    // checklist Fase I tidak memuat kasus, jadi skenario latihannya ditambahkan di sini
    Promise.all(skills.map(async skill => {
      const [content, {peerScenarios}] = await Promise.all([loadSkillContent(skill), import('../data/osce/peer-scenarios')]);
      const cases = peerScenarios[skill];
      return {skill, content: content && cases ? {...content, rubrics: content.rubrics?.map(r => r.cases?.length ? r : {...r, cases})} : content};
    })).then(list => { if (live) setState({key, list}); });
    return () => { live = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return state.key === key ? state.list : null;
}

function useStationRubrics(o: Osce, s: Station, on: boolean) {
  const [state, setState] = useState<{key: string; list: StationRubric[] | null}>({key: '', list: null});
  const key = on && s.checklist ? `${o.id}/${s.id}` : '';
  useEffect(() => {
    let live = true;
    if (!key) return;
    loadStationRubrics(o, s).then(list => { if (live) setState({key, list}); }).catch(() => { if (live) setState({key, list: null}); });
    return () => { live = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return {loading: !!key && state.key !== key, list: state.key === key ? state.list : null};
}

function StationHeader({c, o, s, title, children}: {c: Curriculum; o: Osce; s: Station; title: string; children?: React.ReactNode}) {
  return <header className="lt-head">
    <Link className="kembali" to={stationPath(c, o, s)}><ArrowLeft size={20} aria-hidden="true"/>Stase {Number(s.no)}: {s.title}</Link>
    <div><h1>{title}</h1>{children}</div>
  </header>;
}

function ModePage({c, o, s, mode}: {c: Curriculum; o: Osce; s: Station; mode: StepMode}) {
  const [params, setParams] = useSearchParams();
  const demo = isDemo(params);
  const topics = topicsOf(s);
  const skillParam = params.get('skill');
  const current = topics.find(x => x.skill === skillParam) || topics.find(x => available(x.skill, mode, s)) || topics[0];
  const skill = getSkill(current.skill);
  const contentKey = demo ? '__demo' : current.skill;
  const {content, loading} = useSkillContent(mode !== 'peer' ? contentKey : undefined);
  // Stase dengan checklist sendiri memakai checklist itu; stase lain memakai rubrik per skill (bisa pinjaman dari OSCE lain).
  const own = useStationRubrics(o, s, mode === 'peer' && !demo);
  const all = useStationContents(mode === 'peer' && !(s.checklist && !demo) ? (demo ? ['__demo'] : s.skills.map(x => x.skill)) : []);
  const pickSkill = (id: string) => setParams({skill: id}, {replace: true});
  const rubrics: RubricOption[] = own.list ? own.list.map(x => ({skill: x.skill, skillTitle: x.label, rubric: x.rubric})) : (all || []).flatMap(x => (x.content?.rubrics || []).map(rubric => ({skill: x.skill, skillTitle: x.skill === '__demo' ? 'Contoh' : getSkill(x.skill).title, rubric})));
  const path = `${stationPath(c, o, s, mode)}?skill=${current.skill}`;
  useEffect(() => saveLastVisit({path, label: `Lanjutkan ${modeLabels[mode].toLowerCase()} ${lowerFirst(skill.title)}`}), [path, mode, skill.title]);

  return <div className="wrap">
    <StationHeader c={c} o={o} s={s} title={skill.title}>
      <nav className="pil glass" aria-label="Langkah latihan">{stepModes.map(({m}) => <Link key={m} to={`${stationPath(c, o, s, m)}?skill=${current.skill}${demo ? '&demo=1' : ''}`} aria-current={m === mode ? 'page' : undefined}>{modeLabels[m]}</Link>)}</nav>
    </StationHeader>
    {mode === 'peer' ? <div className="pane isi">
      {current.scope && <p className="soft">{current.scope}</p>}
      {own.loading || (!own.list && !all) ? <p className="soft">Memuat…</p> : rubrics.length && (demo || available(current.skill, 'peer', s))
        ? <PeerRubric key={s.id} osce={o} stationTitle={`${o.title}, stase ${Number(s.no)}: ${s.title}`} stationPath={stationPath(c, o, s)} options={rubrics} skill={current.skill} onPickSkill={pickSkill} borrowedFrom={osceLabel}/>
        : <EmptyModule title="Menyusul">
          {rubrics.length ? 'Topik ini belum punya checklist sendiri di stase ini.' : 'Checklist resmi stase ini belum ada, jadi latihan peer belum bisa dilakukan.'}
          {s.skills.map(x => latestChecklist(x.skill)).some(Boolean) && <ResourceRows resources={s.skills.map(x => latestChecklist(x.skill)).filter((r): r is SkillResource => !!r)} compact/>}
        </EmptyModule>}
    </div>
      : loading ? <div className="pane isi"><p className="soft">Memuat…</p></div>
      : mode === 'materi' && content?.materi ? <MateriView key={contentKey} skill={contentKey} materi={content.materi} scope={current.scope} checklist={latestChecklist(current.skill)} references={content.references}/>
      : <div className="pane isi">
        {current.scope && <p className="soft">{current.scope}</p>}
        {mode === 'simulasi' && contentKey === 'jantung' && <p className="soft">Mau suasana ujian yang lebih nyata? Coba <Link className="text-link" to="/simulasi-3d/jantung">simulasi 3D ruang periksa</Link> (prototipe): cuci tangan, atur bed, lalu palpasi, perkusi, dan auskultasi pasien langsung.</p>}
        {mode === 'pretest' && content?.pretest?.length ? <PretestRunner skill={contentKey} questions={content.pretest}/>
          : mode === 'simulasi' && content?.simulasi?.length ? <SimulasiRunner skill={contentKey} sims={content.simulasi}/>
          : <EmptyModule title="Menyusul">
            {modeLabels[mode]} untuk topik ini sedang disusun.
            {mode === 'materi' && skillResources(current.skill).some(r => r.url) && <> Sambil menunggu, buka bahan aslinya:<ResourceRows resources={skillResources(current.skill).filter(r => r.url).slice(0, 6)} compact/></>}
          </EmptyModule>}
      </div>}
  </div>;
}

/** Baris checklist PDF: buka di viewer, buka di tab baru, atau unduh. */
function ChecklistRow({title, pdf, peer}: {title: string; pdf: string; peer?: string}) {
  return <li><span>{title}</span><span className="ck-actions">
    <PdfButton url={pdf} title={title}>Lihat</PdfButton>
    <a className="text-link" href={pdf} download>Unduh</a>
    {peer && <Link className="text-link" to={peer}>Latihan peer</Link>}
  </span></li>;
}

function StationSources({c, o, s}: {c: Curriculum; o: Osce; s: Station}) {
  return <div className="wrap">
    <StationHeader c={c} o={o} s={s} title="Checklist dan sumber"/>
    <div className="pane isi">
      {s.checklist && <section className="src-skill">
        <h2>Contoh checklist {o.checklistYear}</h2>
        <p className="soft">Dokumen belajar dari prodi, bukan lembar penilaian resmi. Pada ujian rinciannya disesuaikan dengan kasus, tetapi urutan dan pembagian langkahnya sama.</p>
        <ul className="ck-list"><ChecklistRow title={s.checklist.title} pdf={s.checklist.pdf} peer={stationPath(c, o, s, 'peer')}/></ul>
      </section>}
      {stationResources(s).map(({skill, scope, resources}) => <section key={skill.id} className="src-skill">
      <h2>{skill.title}</h2>
      {scope && <p className="soft">{scope}</p>}
      {skill.note && <p className="soft">{skill.note}</p>}
      <ResourceRows resources={resources}/>
    </section>)}
    </div>
  </div>;
}

/* ── /kurikulum/:tahun/sumber ── */
function SourcesPage({c}: {c: Curriculum}) {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const type = params.get('jenis') || 'all';
  const set = (k: string, v: string) => { const n = new URLSearchParams(params); if (v && v !== 'all') n.set(k, v); else n.delete(k); setParams(n, {replace: true}); };
  const groups = useMemo(() => {
    const seen = new Set<string>();
    return c.osces.flatMap(osce => osce.stations.filter(s => !s.rest).map(s => ({osce, s, skills: s.skills.filter(x => { if (seen.has(x.skill)) return false; seen.add(x.skill); return true; })
      .map(x => ({skill: getSkill(x.skill), resources: skillResources(x.skill).filter(r => (type === 'all' || r.type === type) && matchesResource(r, q, `${s.title} stase ${s.no} ${getSkill(x.skill).title}`))}))
      .filter(x => x.resources.length)})).filter(g => g.skills.length));
  }, [c, q, type]);
  const general = generalResources().filter(r => (type === 'all' || r.type === type) && matchesResource(r, q));
  const count = groups.reduce((n, g) => n + g.skills.reduce((m, x) => m + x.resources.filter(r => r.url).length, 0), 0) + general.length;
  return <div className="wrap">
    <header className="lt-head">
      <div><h1>Checklist, PPT, dan video</h1>
        <nav className="pil glass" aria-label="Pilih angkatan">{curricula.map(x => <Link key={x.id} to={sourcesPath(x)} aria-current={x.id === c.id ? 'page' : undefined}>{x.cohorts}</Link>)}</nav>
      </div>
    </header>
    <div className="pane isi lebar">
      <div className="src-tools">
        <div className="library-search"><Search size={20} aria-hidden="true"/><label className="sr-only" htmlFor="src-q">Cari topik</label>
          <input id="src-q" type="search" value={q} placeholder="Cari topik, misalnya jantung" onChange={e => set('q', e.target.value)}/>
          {q && <button className="icon-button" onClick={() => set('q', '')} aria-label="Hapus pencarian"><X size={18}/></button>}
        </div>
        <div className="chips" role="group" aria-label="Jenis bahan">{['all', 'checklist', 'slides', 'video', 'book'].map(k => <button key={k} aria-pressed={type === k} onClick={() => set('jenis', k)}>{k === 'all' ? 'Semua' : resourceTypes[k as keyof typeof resourceTypes]}</button>)}</div>
      </div>
      {!q && (type === 'all' || type === 'checklist') && c.osces.filter(o => o.stations.some(s => s.checklist)).map(o => <section key={o.id} className="src-group">
        <h2>Contoh checklist {o.title} {o.checklistYear}</h2>
        <p className="soft">PDF asli per stase, bisa dibaca langsung di sini.</p>
        <ul className="ck-list">{o.stations.filter(s => s.checklist).map(s => <ChecklistRow key={s.id} title={s.checklist!.title.replace(/^.*· /, '')} pdf={s.checklist!.pdf} peer={stationPath(c, o, s, 'peer')}/>)}</ul>
      </section>)}
      <p className="soft" role="status">{count} tautan</p>
      {groups.map(({osce, s, skills}) => <section key={`${osce.id}-${s.id}`} className="src-group">
        <h2><Link to={stationPath(c, osce, s)}>Stase {Number(s.no)}: {s.title}</Link></h2>
        {skills.map(({skill, resources}) => <div key={skill.id} className="src-skill"><h3>{skill.title}</h3><ResourceRows resources={resources}/></div>)}
      </section>)}
      {general.length > 0 && <section className="src-group"><h2>Bahan lintas stase</h2><ResourceRows resources={general}/></section>}
      {!count && <EmptyModule title="Tidak ada yang cocok">Coba kata lain atau hapus filter jenis bahan.</EmptyModule>}
      <p className="soft">Dokumen dibuka di tab baru, dan aksesnya mengikuti izin pemilik file. <Link className="text-link" to="/materi">Lihat arsip per angkatan</Link></p>
    </div>
  </div>;
}

/* ── Router ── */
export default function Latihan() {
  const {pathname} = useLocation();
  const r = resolvePath(pathname);
  if (!r) return <Navigate to="/404" replace/>;
  if ('sources' in r) return <SourcesPage c={r.c}/>;
  const {c, o, s, mode} = r;
  if (!o) return <Navigate to={oscePath(c, c.osces[0])} replace/>;
  if (s?.rest) return <Navigate to={oscePath(c, o)} replace/>;
  if (!s || !mode) return <Dashboard c={c} o={o} s={s}/>;
  return mode === 'sumber' ? <StationSources c={c} o={o} s={s}/> : <ModePage c={c} o={o} s={s} mode={mode}/>;
}

export function latihanTitle(pathname: string) {
  const r = resolvePath(pathname);
  if (!r) return null;
  if ('sources' in r) return `Sumber belajar · Kurikulum ${r.c.year}`;
  if (r.s && r.o) return `${r.s.rest ? r.s.title : `Stase ${r.s.no} ${r.s.title}`}${r.mode ? ` · ${modeLabels[r.mode]}` : ''} · ${r.o.title}`;
  if (r.o) return `${r.o.title} · Kurikulum ${r.c.year}`;
  return `Kurikulum ${r.c.year}`;
}

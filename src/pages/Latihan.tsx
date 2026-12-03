import {useEffect, useMemo, useState} from 'react';
import {Link, Navigate, useLocation, useSearchParams} from 'react-router-dom';
import {ArrowLeft, ArrowRight, ArrowUpRight, Search, X} from 'lucide-react';
import type {Curriculum, Mode, Osce, Station} from '../data/osce/types';
import {modeLabels, modes} from '../data/osce/types';
import {
  curricula, curriculumPath, generalResources, getSkill, latestChecklist, neighbours, numberedCount, osceLabel, oscePath,
  resolvePath, skillResources, sourcesPath, stationPath, stationResources, type SkillResource,
} from '../lib/osce';
import {manifest} from '../content/manifest';
import {loadSkillContent, useSkillContent} from '../content';
import type {SkillContent} from '../data/osce/types';
import {skillCompletion, useProgress} from '../lib/progress';
import {matchesResource, resourceTypes} from '../lib/materials';
import {stationIcons} from '../components/StationDirectory';
import {EmptyModule, ResourceRows} from '../components/osce/Common';
import {PretestRunner} from '../components/osce/PretestRunner';
import {MateriView} from '../components/osce/MateriView';
import {SimulasiRunner} from '../components/osce/SimulasiRunner';
import {PeerRubric, type RubricOption} from '../components/osce/PeerRubric';

/* ── Ketersediaan modul ── */
const isDemo = (params: URLSearchParams) => import.meta.env.DEV && params.get('demo') === '1';
function moduleAvailability(s: Station, demo = false) {
  const m = s.skills.map(x => manifest[x.skill]);
  const any = (k: 'pretest' | 'materi' | 'simulasi' | 'rubrics') => demo || m.some(e => !!e?.[k]);
  return {
    pretest: any('pretest'), materi: any('materi'), simulasi: any('simulasi'), peer: any('rubrics'),
    sumber: s.skills.some(x => skillResources(x.skill).some(r => r.url)),
  } satisfies Record<Mode, boolean>;
}

function Crumbs({c, o, s}: {c: Curriculum; o?: Osce; s?: Station}) {
  return <nav className="crumbs" aria-label="Lokasi">
    <Link to="/">Beranda</Link><span>/</span>
    <Link to={curriculumPath(c)}>Kurikulum {c.year}</Link>
    {o && <><span>/</span><Link to={oscePath(c, o)}>{o.title}</Link></>}
    {s && <><span>/</span><span aria-current="page">{s.rest ? s.title : `Stase ${s.no}`}</span></>}
  </nav>;
}

/* ── /kurikulum/:tahun ── */
function CurriculumPage({c}: {c: Curriculum}) {
  return <div className="lt-page">
    <header className="lt-head wrap">
      <Crumbs c={c}/>
      <p className="sec-no">Kurikulum {c.year} · {c.cohorts}</p>
      <h1>Kurikulum <em>{c.year}</em></h1>
      <p className="lead">{c.note}</p>
      <div className="lt-switch" role="tablist" aria-label="Kurikulum">{curricula.map(x => <Link key={x.id} role="tab" aria-selected={x.id === c.id} to={curriculumPath(x)}>{x.year}</Link>)}</div>
    </header>
    <section className="wrap lt-body">
      <ul className="osce-cards">{c.osces.map(o => <li key={o.id}><Link className="osce-card" to={oscePath(c, o)}>
        <span className="mono-label">{o.semester}</span>
        <h2>{o.title}</h2>
        <p>{o.summary}</p>
        <div className="oc-meta"><span>{numberedCount(o)} stase</span><span>{o.minutesPerStation} menit/stase</span><span>{o.format.id === 'kts' ? 'Skor 0–3 · K/T/S' : o.format.id === 'mini-osce' ? 'Skor 0–3 + deskriptor' : 'Skala checklist'}</span></div>
        <span className="oc-go">Buka <ArrowRight size={16}/></span>
      </Link></li>)}</ul>
      <Link className="lt-sources-link" to={sourcesPath(c)}><span className="mono-label">Sumber belajar</span><strong>Checklist, PPT, dan video Kurikulum {c.year}</strong><ArrowUpRight size={20}/></Link>
    </section>
  </div>;
}

/* ── /kurikulum/:tahun/:osce ── */
function OscePage({c, o}: {c: Curriculum; o: Osce}) {
  const progress = useProgress();
  return <div className="lt-page">
    <header className="lt-head wrap">
      <Crumbs c={c} o={o}/>
      <p className="sec-no">Kurikulum {c.year} · {o.semester}</p>
      <h1>{o.title}</h1>
      <p className="lead">{o.summary}</p>
      <dl className="lt-facts">
        <div><dt>Stase</dt><dd>{numberedCount(o)}{o.stations.length > numberedCount(o) ? ` + ${o.stations.length - numberedCount(o)} istirahat` : ''}</dd></div>
        <div><dt>Waktu</dt><dd>{o.minutesPerStation} menit{o.readingSeconds ? ` + ${o.readingSeconds} dtk baca` : ''}</dd></div>
        <div><dt>Penilaian</dt><dd>{o.format.id === 'kts' ? '0–3 K/T/S + global 1–5' : o.format.id === 'mini-osce' ? '0–3 + global kategori' : 'Skala checklist'}</dd></div>
        {o.checklistYear && <div><dt>Checklist</dt><dd>Tahun {o.checklistYear}</dd></div>}
      </dl>
      {c.osces.length > 1 && <div className="lt-switch" role="tablist" aria-label="OSCE">{c.osces.map(x => <Link key={x.id} role="tab" aria-selected={x.id === o.id} to={oscePath(c, x)}>{x.title}</Link>)}</div>}
    </header>
    <section className="wrap lt-body">
      <ol className="st-grid">{o.stations.map(s => {
        if (s.rest) return <li key={s.id} className="st-card rest" aria-label={s.title}><span className="st-no">{s.no}</span><h2>{s.title}</h2><p className="note">Tidak ada penilaian. Gunakan untuk bernapas.</p></li>;
        const av = moduleAvailability(s);
        const Icon = stationIcons[s.icon];
        const pcts = s.skills.map(x => skillCompletion(progress.skills[x.skill], {pretest: !!manifest[x.skill]?.pretest, materi: !!manifest[x.skill]?.materi, simulasi: !!manifest[x.skill]?.simulasi}));
        const pct = pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : 0;
        return <li key={s.id}><Link className="st-card" to={stationPath(c, o, s)}>
          <div className="st-top"><span className="st-no">{s.no}</span>{Icon && <Icon size={22} strokeWidth={1.5} aria-hidden="true"/>}</div>
          <h2>{s.title}</h2>
          <p className="st-skills">{s.skills.filter(x => !getSkill(x.skill).umbrella).map(x => getSkill(x.skill).title).join(' · ')}</p>
          {!av.pretest && !av.materi && !av.simulasi && <span className="st-soon">{av.peer ? 'Latihan coming soon' : 'Coming soon'}</span>}
          <div className="st-mods" aria-label="Modul tersedia">{modes.map(m => <span key={m} className={av[m] ? 'on' : ''} title={`${modeLabels[m]}: ${av[m] ? 'tersedia' : 'coming soon'}`}>{modeLabels[m][0]}</span>)}</div>
          <div className="st-prog" aria-label={`Progres ${pct}%`}><i style={{width: `${pct}%`}}/></div>
        </Link></li>;
      })}</ol>
      <p className="note">Huruf menunjukkan modul: <b>P</b>retest · <b>M</b>ateri · <b>S</b>imulasi · <b>P</b>eer · <b>S</b>umber. Yang menyala sudah tersedia.</p>
    </section>
  </div>;
}

/* ── /kurikulum/:tahun/:osce/:stase/:mode? ── */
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

function StationPage({c, o, s, mode}: {c: Curriculum; o: Osce; s: Station; mode?: Mode}) {
  const [params, setParams] = useSearchParams();
  const demo = isDemo(params);
  const progress = useProgress();
  const {prev, next} = neighbours(o, s);
  const av = moduleAvailability(s, demo);
  const learnable = s.skills.filter(x => !getSkill(x.skill).umbrella);
  const skillParam = params.get('skill');
  const current = learnable.find(x => x.skill === skillParam) || learnable[0];
  const contentKey = demo ? '__demo' : current?.skill;
  const {content, loading} = useSkillContent(mode && mode !== 'peer' && mode !== 'sumber' ? contentKey : undefined);
  const all = useStationContents(mode === 'peer' ? (demo ? ['__demo'] : s.skills.map(x => x.skill)) : []);
  const pickSkill = (id: string) => { const n = new URLSearchParams(params); n.set('skill', id); setParams(n, {replace: true}); };
  const qs = params.toString() ? `?${params.toString()}` : '';
  const Icon = stationIcons[s.icon];

  const rubricOptions: RubricOption[] = (all || []).flatMap(({skill, content}) => (content?.rubrics || []).map(rubric => ({skill, skillTitle: skill === '__demo' ? 'Contoh' : getSkill(skill).title, rubric})));

  return <div className="lt-page">
    <header className="lt-head station-head wrap">
      <Crumbs c={c} o={o} s={s}/>
      <div className="sh-top">
        <div>
          <p className="sec-no">Stase {s.no} / {String(numberedCount(o)).padStart(2, '0')} · {o.title}</p>
          <h1>{s.title}</h1>
        </div>
        {Icon && <span className="sh-icon" aria-hidden="true"><Icon size={34} strokeWidth={1.25}/></span>}
      </div>
      {s.newParts && s.newParts.length > 0 && <p className="sh-new"><span className="mono-label">Bagian baru</span>{s.newParts.join(' · ')}</p>}
      <nav className="mode-tabs" aria-label="Modul latihan">
        <Link to={stationPath(c, o, s) + qs} aria-current={!mode ? 'page' : undefined}>Ringkasan</Link>
        {modes.map(m => <Link key={m} to={stationPath(c, o, s, m) + qs} aria-current={mode === m ? 'page' : undefined} className={av[m] ? '' : 'soon'}>
          {modeLabels[m]}{!av[m] && <em>coming soon</em>}
        </Link>)}
      </nav>
    </header>

    <section className="wrap lt-body station-body">
      {mode && mode !== 'peer' && mode !== 'sumber' && learnable.length > 1 && <div className="chips" role="tablist" aria-label="Pilih topik">
        {learnable.map(x => <button key={x.skill} role="tab" aria-selected={x.skill === current.skill} onClick={() => pickSkill(x.skill)}>{getSkill(x.skill).title}{!demo && !manifest[x.skill]?.[mode === 'pretest' ? 'pretest' : mode === 'materi' ? 'materi' : 'simulasi'] && <em>coming soon</em>}</button>)}
      </div>}
      {current?.scope && mode && mode !== 'sumber' && <p className="note scope">{current.scope}</p>}

      {!mode && <StationOverview c={c} o={o} s={s} av={av} progress={progress.skills} qs={qs}/>}

      {(mode === 'pretest' || mode === 'materi' || mode === 'simulasi') && (loading ? <p className="note">Memuat…</p> : <>
        {mode === 'pretest' && (content?.pretest?.length ? <PretestRunner skill={contentKey!} questions={content.pretest}/> : <EmptyModule title="Coming soon">Pretest untuk topik ini sedang disusun.</EmptyModule>)}
        {mode === 'materi' && (content?.materi ? <MateriView skill={contentKey!} materi={content.materi} checklist={latestChecklist(current.skill)} references={content.references}/> : <EmptyModule title="Coming soon">
          Materi untuk topik ini sedang disusun.{skillResources(current.skill).some(r => r.url) && <> Sambil menunggu, buka bahan aslinya:
          <ResourceRows resources={skillResources(current.skill).filter(r => r.url).slice(0, 6)} compact/></>}
        </EmptyModule>)}
        {mode === 'simulasi' && (content?.simulasi?.length ? <SimulasiRunner skill={contentKey!} sims={content.simulasi}/> : <EmptyModule title="Coming soon">Simulasi kasus untuk topik ini sedang disusun.</EmptyModule>)}
      </>)}

      {mode === 'peer' && (!all ? <p className="note">Memuat…</p> : rubricOptions.length
        ? <PeerRubric key={s.id} osce={o} stationTitle={`${o.title} · Stase ${s.no} ${s.title}`} stationPath={stationPath(c, o, s)} options={rubricOptions} skill={skillParam} onPickSkill={pickSkill} borrowedFrom={osceLabel}/>
        : <EmptyModule title="Coming soon">
          {c.id === 'k2026' && !s.sourceStation ? 'Checklist resmi stase ini belum ada, jadi peer simulation belum bisa dilakukan.' : 'Rubrik interaktif disusun dari checklist resmi. Untuk sementara, pakai checklist PDF-nya:'}
          {s.skills.map(x => latestChecklist(x.skill)).filter((r): r is SkillResource => !!r).length > 0 && <ResourceRows resources={s.skills.map(x => latestChecklist(x.skill)).filter((r): r is SkillResource => !!r)} compact/>}
        </EmptyModule>)}

      {mode === 'sumber' && <div className="station-sources">{stationResources(s).map(({skill, scope, resources}) => <section key={skill.id}>
        <h3>{skill.title}{skill.umbrella && <span className="mono-label"> · bahan gabungan</span>}</h3>
        {scope && <p className="note scope">{scope}</p>}
        {skill.note && <p className="note">{skill.note}</p>}
        <ResourceRows resources={resources}/>
      </section>)}</div>}

      <nav className="st-pager" aria-label="Stase lain">
        {prev ? <Link to={stationPath(c, o, prev, mode)}><ArrowLeft size={16}/><span><em>Sebelumnya</em>Stase {prev.no} · {prev.title}</span></Link> : <span/>}
        {next ? <Link className="next" to={stationPath(c, o, next, mode)}><span><em>Berikutnya</em>Stase {next.no} · {next.title}</span><ArrowRight size={16}/></Link> : <span/>}
      </nav>
    </section>
  </div>;
}

function StationOverview({c, o, s, av, progress, qs}: {c: Curriculum; o: Osce; s: Station; av: Record<Mode, boolean>; progress: ReturnType<typeof useProgress>['skills']; qs: string}) {
  const steps: {m: Mode; text: string}[] = [
    {m: 'pretest', text: 'Ukur kesiapan dengan soal pilihan ganda dan pembahasan.'},
    {m: 'materi', text: 'Poin kunci, red flag, alat, dan langkah sesuai checklist.'},
    {m: 'simulasi', text: 'Kasus bercabang dengan umpan balik per aspek.'},
    {m: 'peer', text: `Rubrik penguji, timer ${o.minutesPerStation} menit dengan 3 bel, dan global rating.`},
  ];
  return <div className="overview">
    <ol className="ov-steps">{steps.map((x, i) => <li key={x.m}>
      <Link to={stationPath(c, o, s, x.m) + qs} className={av[x.m] ? '' : 'soon'}>
        <span className="step-no">L/{String(i + 1).padStart(2, '0')}</span>
        <div><h3>{modeLabels[x.m]}</h3><p>{x.text}</p></div>
        <span className="ov-state">{av[x.m] ? 'Tersedia' : 'Coming soon'}</span>
      </Link>
    </li>)}</ol>
    <aside className="ov-side">
      <h3>Topik di stase ini</h3>
      <ul className="ov-skills">{s.skills.map(({skill, scope}) => {
        const sk = getSkill(skill), cl = latestChecklist(skill), p = progress[skill];
        return <li key={skill}>
          <div><strong>{sk.title}</strong>{scope && <span className="note">{scope}</span>}{sk.note && <span className="note">{sk.note}</span>}</div>
          <div className="ov-skill-meta">
            {p?.pretest && <span>Pretest {p.pretest.best}%</span>}
            {p?.materi?.done && <span>Materi ✓</span>}
            {p?.simulasi && <span>Simulasi {p.simulasi.grade}</span>}
            {cl ? <a className="text-link" href={cl.url} target="_blank" rel="noopener noreferrer">Checklist <ArrowUpRight size={13}/><span className="sr-only"> (buka di tab baru)</span></a> : !sk.umbrella && <span className="muted">Checklist menyusul</span>}
          </div>
        </li>;
      })}</ul>
      <Link className="text-link" to={stationPath(c, o, s, 'sumber') + qs}>Semua sumber stase ini <ArrowRight size={15}/></Link>
    </aside>
  </div>;
}

/* ── /kurikulum/:tahun/sumber ── */
function SourcesPage({c}: {c: Curriculum}) {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const type = params.get('jenis') || 'all';
  const set = (k: string, v: string) => { const n = new URLSearchParams(params); if (v && v !== 'all') n.set(k, v); else n.delete(k); setParams(n, {replace: true}); };
  const o = c.osces[0];
  const groups = useMemo(() => {
    const seen = new Set<string>();
    return c.osces.flatMap(osce => osce.stations.filter(s => !s.rest).map(s => ({osce, s, skills: s.skills.filter(x => { if (seen.has(x.skill)) return false; seen.add(x.skill); return true; })
      .map(x => ({skill: getSkill(x.skill), resources: skillResources(x.skill).filter(r => (type === 'all' || r.type === type) && matchesResource(r, q, `${s.title} stase ${s.no} ${getSkill(x.skill).title}`))}))
      .filter(x => x.resources.length)})).filter(g => g.skills.length));
  }, [c, q, type]);
  const general = generalResources().filter(r => (type === 'all' || r.type === type) && matchesResource(r, q));
  const count = groups.reduce((n, g) => n + g.skills.reduce((m, x) => m + x.resources.filter(r => r.url).length, 0), 0) + general.length;
  return <div className="lt-page">
    <header className="lt-head wrap">
      <Crumbs c={c}/>
      <p className="sec-no">Sumber belajar · Kurikulum {c.year}</p>
      <h1>Checklist, PPT, <em>dan video.</em></h1>
      <p className="lead">{c.id === 'k2021' ? 'Tautan dari arsip angkatan 2021–2024 digabung per topik; tautan yang sama hanya ditampilkan sekali, dengan keterangan angkatannya.' : 'Stase yang materinya sama memakai sumber Kurikulum 2021. Bagian baru menyusul.'}</p>
      <div className="src-tools">
        <div className="library-search"><Search size={18} aria-hidden="true"/><label className="sr-only" htmlFor="src-q">Cari topik</label>
          <input id="src-q" type="search" value={q} placeholder="Cari topik, mis. jantung, EKG…" onChange={e => set('q', e.target.value)}/>
          {q && <button className="icon-button" onClick={() => set('q', '')} aria-label="Hapus pencarian"><X size={16}/></button>}
        </div>
        <div className="resource-filters" role="group" aria-label="Jenis bahan">{['all', 'checklist', 'slides', 'video', 'book'].map(k => <button key={k} aria-pressed={type === k} onClick={() => set('jenis', k)}>{k === 'all' ? 'Semua' : resourceTypes[k as keyof typeof resourceTypes]}</button>)}</div>
      </div>
      <p className="mono-label" role="status">{count} tautan</p>
    </header>
    <section className="wrap lt-body">
      {groups.map(({osce, s, skills}) => <section key={`${osce.id}-${s.id}`} className="src-group">
        <div className="src-head"><span className="st-no">{s.no}</span><h2><Link to={stationPath(c, osce, s)}>{s.title}</Link></h2>{c.osces.length > 1 && <span className="mono-label">{osce.title}</span>}</div>
        {skills.map(({skill, resources}) => <div key={skill.id} className="src-skill"><h3>{skill.title}</h3><ResourceRows resources={resources}/></div>)}
      </section>)}
      {general.length > 0 && <section className="src-group"><div className="src-head"><span className="st-no">∗</span><h2>Bahan lintas stase</h2></div><ResourceRows resources={general}/></section>}
      {!count && <EmptyModule title="Tidak ada yang cocok">Coba kata lain atau hapus filter jenis bahan.</EmptyModule>}
      <p className="note">Dokumen dibuka di tab baru pada sumber aslinya; akses mengikuti izin pemilik file. Arsip per angkatan: <Link className="text-link" to="/materi">lihat arsip</Link>.</p>
      {c.id === 'k2026' && <p className="note">Menampilkan sumber untuk skill yang dipakai ulang dari {o.title}.</p>}
    </section>
  </div>;
}

/* ── Router ── */
export default function Latihan() {
  const {pathname} = useLocation();
  const r = resolvePath(pathname);
  if (!r) return <Navigate to="/404" replace/>;
  if ('sources' in r) return <SourcesPage c={r.c}/>;
  if (r.s && r.o) {
    if (r.s.rest) return <Navigate to={oscePath(r.c, r.o)} replace/>;
    return <StationPage c={r.c} o={r.o} s={r.s} mode={r.mode}/>;
  }
  if (r.o) return <OscePage c={r.c} o={r.o}/>;
  return <CurriculumPage c={r.c}/>;
}

export function latihanTitle(pathname: string) {
  const r = resolvePath(pathname);
  if (!r) return null;
  if ('sources' in r) return `Sumber belajar · Kurikulum ${r.c.year}`;
  if (r.s && r.o) return `${r.s.rest ? r.s.title : `Stase ${r.s.no} ${r.s.title}`}${r.mode ? ` · ${modeLabels[r.mode]}` : ''} · ${r.o.title}`;
  if (r.o) return `${r.o.title} · Kurikulum ${r.c.year}`;
  return `Kurikulum ${r.c.year}`;
}

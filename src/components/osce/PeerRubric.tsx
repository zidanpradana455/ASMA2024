import {useEffect, useMemo, useState} from 'react';
import {AlertTriangle, Check, ChevronDown, Copy, Printer, RotateCcw, Save, Trash2} from 'lucide-react';
import type {Osce, Rubric} from '../../data/osce/types';
import {descriptorFor, itemLevels, mmss, peerSummaryText, rubricScore} from '../../lib/scoring';
import {addPeerRecord, removePeerRecord, useProgress} from '../../lib/progress';
import {StationTimer, useStationTimer} from './StationTimer';
import {CompetencyNote} from './CompetencyNote';

export type RubricOption = {skillTitle: string; rubric: Rubric};

export function PeerRubric({osce, stationTitle, stationPath, options}: {osce: Osce; stationTitle: string; stationPath: string; options: RubricOption[]}) {
  const f = osce.format;
  const [ri, setRi] = useState(0);
  const opt = options[Math.min(ri, options.length - 1)];
  const rubric = opt.rubric;
  const [caseId, setCaseId] = useState(rubric.cases?.[0]?.id || '');
  const [examiner, setExaminer] = useState('');
  const [candidate, setCandidate] = useState('');
  const [scores, setScores] = useState<Record<string, number | undefined>>({});
  const [global, setGlobal] = useState<string | undefined>();
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const timer = useStationTimer(osce.minutesPerStation * 60, osce.warnAtSecondsLeft);
  const history = useProgress().peer.filter(p => p.stationPath === stationPath);

  useEffect(() => { setScores({}); setGlobal(undefined); setCaseId(rubric.cases?.[0]?.id || ''); setSaved(null); }, [rubric]);
  const score = useMemo(() => rubricScore(rubric, f, scores), [rubric, f, scores]);
  const kase = rubric.cases?.find(c => c.id === caseId);
  const globalLabel = f.globalRating?.options.find(o => o.value === global)?.label;

  const summary = () => peerSummaryText({
    station: stationTitle, rubric: rubric.title, caseTitle: kase?.title, examiner, candidate,
    date: new Date().toLocaleString('id-ID', {dateStyle: 'medium', timeStyle: 'short'}),
    score, global: globalLabel, elapsed: mmss(timer.elapsed), notes, max: f.max,
    items: rubric.items.map(it => ({name: it.name, score: scores[it.id]})),
  });
  const copy = async () => {
    try { await navigator.clipboard.writeText(summary()); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); }
  };
  const save = () => {
    const rec = addPeerRecord({stationPath, stationTitle, rubric: rubric.title, caseTitle: kase?.title, examiner, candidate, got: score.got, max: score.max, pct: score.pct, global: globalLabel, criticalFails: score.criticalFails, elapsed: mmss(timer.elapsed), notes});
    setSaved(rec.id);
  };
  const reset = () => { setScores({}); setGlobal(undefined); setNotes(''); setSaved(null); timer.reset(); };

  return <div className="peer">
    {rubric.official ? <p className="draft-banner ok"><span>Rubrik resmi</span>{rubric.source}.</p> : <p className="draft-banner warn"><span>Bukan checklist resmi</span>{rubric.source}.</p>}
    {f.pending && <p className="draft-banner"><span>Skala sementara</span>{f.description}</p>}

    <div className="peer-setup">
      {options.length > 1 && <label className="field"><span className="mono-label">Rubrik</span>
        <select value={ri} onChange={e => setRi(Number(e.target.value))}>{options.map((o, i) => <option key={o.rubric.id} value={i}>{o.rubric.title}</option>)}</select>
      </label>}
      {rubric.cases && rubric.cases.length > 0 && <label className="field"><span className="mono-label">Kasus</span>
        <select value={caseId} onChange={e => setCaseId(e.target.value)}>{rubric.cases.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select>
      </label>}
      <label className="field"><span className="mono-label">Penguji</span><input value={examiner} onChange={e => setExaminer(e.target.value)} placeholder="Nama penguji" autoComplete="off"/></label>
      <label className="field"><span className="mono-label">Peserta</span><input value={candidate} onChange={e => setCandidate(e.target.value)} placeholder="Nama peserta" autoComplete="off"/></label>
    </div>

    <div className="peer-sticky"><StationTimer timer={timer} warnAt={osce.warnAtSecondsLeft}/></div>

    {(rubric.scenario || rubric.tasks || kase) && <section className="peer-brief">
      {rubric.scenario && <p>{rubric.scenario}</p>}
      {kase && <p className="peer-case"><b>{kase.title}.</b> {kase.prompt}</p>}
      {rubric.tasks && <ol className="peer-tasks">{rubric.tasks.map(t => <li key={t}>{t}</li>)}</ol>}
      {kase?.diagnosis && <details className="peer-guide"><summary>Untuk penguji: diagnosis target <ChevronDown size={14}/></summary><p className="peer-dx">{kase.diagnosis}</p></details>}
      {kase?.patient && <details className="peer-guide"><summary>Panduan pasien simulasi <ChevronDown size={14}/></summary>
        <dl>{Object.entries(kase.patient).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{Array.isArray(v) ? <ul>{v.map(x => <li key={x}>{x}</li>)}</ul> : v}</dd></div>)}</dl>
      </details>}
      {rubric.casesNote && kase && <p className="note">{rubric.casesNote}</p>}
    </section>}

    <ol className="peer-items">
      {rubric.items.map((it, n) => {
        const v = scores[it.id];
        return <li key={it.id} className={`peer-item ${v !== undefined ? 'scored' : ''}`}>
          <div className="pi-head">
            <span className="pi-no">{String(n + 1).padStart(2, '0')}</span>
            <div className="pi-name">{it.competency && <span className="mono-label pi-comp">{it.competency}</span>}<h4>{it.name}</h4>{it.step && <p>{it.step}</p>}</div>
            <div className="pi-tags">{it.critical && <span className="critical">Critical</span>}{it.weight && it.weight !== 1 && <span className="weight">×{it.weight}</span>}</div>
          </div>
          <div className="pi-scores" role="radiogroup" aria-label={`Skor ${it.name}`}>
            {itemLevels(it, f).map(s => <button key={s} role="radio" aria-checked={v === s} className="pi-score" onClick={() => setScores(x => ({...x, [it.id]: x[it.id] === s ? undefined : s}))}
              title={descriptorFor(it, s) || f.labels?.[s]}>{s}</button>)}
          </div>
          {v !== undefined && (descriptorFor(it, v) || f.labels?.[v]) && <p className="pi-desc">{descriptorFor(it, v) || f.labels?.[v]}</p>}
          {it.descriptors && <details className="pi-more"><summary>Deskriptor skor <ChevronDown size={13}/></summary>
            <dl className="pi-scale">{itemLevels(it, f).filter(sv => it.descriptors?.[sv]).map(sv => {
              const group = it.mergedLevels?.find(g => g.includes(sv));
              return <div key={sv} className={v !== undefined && (v === sv || group?.includes(v)) ? 'on' : ''}><dt>{group ? `${Math.min(...group)}–${Math.max(...group)}` : sv}</dt><dd>{it.descriptors![sv]}</dd></div>;
            })}</dl>
          </details>}
          {kase?.itemNotes?.[it.id] && <details className="pi-more"><summary>Catatan kompetensi <ChevronDown size={13}/></summary><CompetencyNote text={kase.itemNotes[it.id]}/></details>}
        </li>;
      })}
    </ol>

    {f.globalRating && <section className="peer-global">
      <span className="mono-label">{f.globalRating.label}</span>
      <div className="pg-row" role="radiogroup" aria-label={f.globalRating.label}>
        {f.globalRating.options.map(o => <button key={o.value} role="radio" aria-checked={global === o.value} onClick={() => setGlobal(global === o.value ? undefined : o.value)}>{o.label}</button>)}
      </div>
    </section>}

    <label className="field notes"><span className="mono-label">Catatan untuk peserta</span>
      <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="Yang sudah baik, yang perlu diperbaiki…"/>
    </label>

    <section className="peer-summary" aria-live="polite">
      <div className="ps-score"><span className="mono-label">Skor</span><b>{score.got}</b><span>/ {score.max}</span><em>{score.pct}%</em></div>
      <div className="ps-meta">
        <span>{score.answered}/{score.total} item dinilai</span>
        {globalLabel && <span>Global: {globalLabel}</span>}
        <span>Waktu: {mmss(timer.elapsed)}</span>
      </div>
      {score.criticalFails.length > 0 && <p className="ps-critical"><AlertTriangle size={15}/>Critical item belum terpenuhi: {score.criticalFails.join(', ')}</p>}
      <div className="ps-actions">
        <button className="btn btn-primary" onClick={save} disabled={!score.answered || !!saved}>{saved ? <><Check size={15}/>Tersimpan</> : <><Save size={15}/>Simpan</>}</button>
        <button className="btn btn-ghost" onClick={copy} disabled={!score.answered}>{copied ? <><Check size={15}/>Tersalin</> : <><Copy size={15}/>Salin ringkasan</>}</button>
        <button className="btn btn-ghost" onClick={() => window.print()}><Printer size={15}/>Cetak</button>
        <button className="text-btn" onClick={reset}><RotateCcw size={14}/>Mulai ulang</button>
      </div>
      <p className="note">Hasil hanya tersimpan di browser perangkat ini.</p>
    </section>

    {history.length > 0 && <section className="peer-history">
      <h3>Riwayat di stase ini</h3>
      <ul>{history.map(h => <li key={h.id}>
        <span className="ph-date">{new Date(h.at).toLocaleString('id-ID', {dateStyle: 'short', timeStyle: 'short'})}</span>
        <span className="ph-who">{h.candidate || 'Tanpa nama'}{h.examiner ? ` · penguji ${h.examiner}` : ''}</span>
        <span className="ph-rub">{h.rubric}</span>
        <b>{h.pct}%</b>{h.global && <span className="ph-g">{h.global}</span>}
        <button className="icon-button" onClick={() => removePeerRecord(h.id)} aria-label="Hapus catatan ini"><Trash2 size={15}/></button>
      </li>)}</ul>
    </section>}
  </div>;
}

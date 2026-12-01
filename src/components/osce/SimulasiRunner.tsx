import {useEffect, useState} from 'react';
import {ArrowRight, RotateCcw} from 'lucide-react';
import type {Simulation} from '../../data/osce/types';
import {simulationResult} from '../../lib/scoring';
import {recordSimulation, useProgress} from '../../lib/progress';

const aspectLabel = {komunikasi: 'Komunikasi', urutan: 'Urutan', teknik: 'Teknik & keamanan', interpretasi: 'Interpretasi'} as const;

export function SimulasiRunner({skill, sims}: {skill: string; sims: Simulation[]}) {
  const best = useProgress().skills[skill]?.simulasi;
  const [simId, setSimId] = useState(sims[0].id);
  const sim = sims.find(s => s.id === simId) || sims[0];
  const [phase, setPhase] = useState<'intro' | 'run' | 'done'>('intro');
  const [stepId, setStepId] = useState(sim.start);
  const [picked, setPicked] = useState<string | null>(null);
  const [path, setPath] = useState<{step: string; choice: string}[]>([]);
  const reset = () => { setPhase('intro'); setStepId(sim.start); setPicked(null); setPath([]); };
  useEffect(reset, [simId, skill]); // eslint-disable-line react-hooks/exhaustive-deps

  const step = sim.steps.find(s => s.id === stepId)!;
  const choice = step?.choices.find(c => c.id === picked);
  const advance = () => {
    if (!choice) return;
    const nextPath = [...path, {step: step.id, choice: choice.id}];
    setPath(nextPath); setPicked(null);
    if (choice.next) { setStepId(choice.next); return; }
    const r = simulationResult(sim, nextPath);
    recordSimulation(skill, r.pct, r.grade);
    setPhase('done');
  };

  return <div className="sim">
    {sims.length > 1 && <div className="chips" role="tablist" aria-label="Pilih kasus">{sims.map(s => <button key={s.id} role="tab" aria-selected={s.id === simId} onClick={() => setSimId(s.id)}>{s.title}</button>)}</div>}
    {phase === 'intro' && <div className="sim-intro">
      <span className="mono-label">Kasus</span>
      <h3>{sim.title}</h3>
      <p>{sim.intro}</p>
      {best && <p className="note">Nilai terbaik: {best.best}% ({best.grade}) · {best.attempts}× percobaan</p>}
      <button className="btn btn-primary" onClick={() => setPhase('run')}>Mulai simulasi <ArrowRight size={15}/></button>
    </div>}
    {phase === 'run' && step && <div className="sim-step">
      <div className="sim-progress"><span className="mono-label">Langkah {path.length + 1}</span><span className="mono-label">{step.title}</span></div>
      <p className="sim-narration">{step.narration}</p>
      {step.patient && <blockquote className="sim-patient">{step.patient}</blockquote>}
      <div className="sim-choices" role="radiogroup" aria-label="Pilih tindakan">
        {step.choices.map(c => <button key={c.id} role="radio" aria-checked={picked === c.id} className={`sim-choice ${picked === c.id ? 'on' : ''}`} onClick={() => setPicked(c.id)}>{c.text}</button>)}
      </div>
      {choice && <div className={`sim-feedback ${choice.best ? 'ok' : 'no'}`} aria-live="polite">{choice.feedback}</div>}
      <div className="quiz-foot"><button className="btn btn-primary" onClick={advance} disabled={!choice}>{choice?.next ? 'Lanjut' : 'Selesai'}<ArrowRight size={15}/></button></div>
    </div>}
    {phase === 'done' && (() => {
      const r = simulationResult(sim, path);
      return <div className="sim-result">
        <span className="mono-label">Hasil simulasi</span>
        <p className="quiz-score"><b>{r.grade}</b><span>{r.pct}%</span></p>
        <ul className="aspect-bars">{r.aspects.filter(a => a.max > 0).map(a => <li key={a.aspect}>
          <span>{aspectLabel[a.aspect]}</span><span className="bar" aria-hidden="true"><i style={{width: `${a.pct}%`}}/></span><b>{a.pct}%</b>
        </li>)}</ul>
        <button className="btn btn-ghost" onClick={reset}><RotateCcw size={15}/>Ulangi simulasi</button>
      </div>;
    })()}
  </div>;
}

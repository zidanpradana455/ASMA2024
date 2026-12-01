import {useCallback, useEffect, useRef, useState} from 'react';
import {Pause, Play, RotateCcw, Volume2, VolumeX} from 'lucide-react';
import {bellAt, mmss, type BellState} from '../../lib/scoring';

let audio: AudioContext | null = null;
function ring(times: number) {
  try {
    audio ??= new AudioContext();
    const ctx = audio;
    for (let i = 0; i < times; i++) {
      const t = ctx.currentTime + i * 0.32;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(1046, t); o.frequency.exponentialRampToValueAtTime(880, t + 0.25);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.3);
    }
  } catch { /* audio tidak tersedia */ }
}

export function useStationTimer(totalSec: number, warnAt: number) {
  const [left, setLeft] = useState(totalSec);
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [sound, setSound] = useState(true);
  const endAt = useRef(0);
  const lastBell = useRef<BellState>(0);
  const soundRef = useRef(sound);
  soundRef.current = sound;

  useEffect(() => { setLeft(totalSec); setRunning(false); setStarted(false); lastBell.current = 0; }, [totalSec]);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const l = Math.max(0, (endAt.current - performance.now()) / 1000);
      setLeft(l);
      if (l <= 0) setRunning(false);
    }, 200);
    return () => clearInterval(id);
  }, [running]);
  const bell = bellAt(totalSec, left, warnAt, started);
  useEffect(() => {
    if (bell > lastBell.current) { if (soundRef.current) ring(bell === 3 ? 3 : bell === 2 ? 2 : 1); lastBell.current = bell; }
  }, [bell]);

  const start = useCallback(() => { endAt.current = performance.now() + left * 1000; setStarted(true); setRunning(true); }, [left]);
  const pause = useCallback(() => setRunning(false), []);
  const reset = useCallback(() => { setRunning(false); setStarted(false); setLeft(totalSec); lastBell.current = 0; }, [totalSec]);
  return {left, running, started, bell, sound, setSound, start, pause, reset, elapsed: Math.floor(totalSec - left), totalSec};
}

export type Timer = ReturnType<typeof useStationTimer>;

export function StationTimer({timer, warnAt}: {timer: Timer; warnAt: number}) {
  const {left, running, started, bell, sound, setSound, start, pause, reset, totalSec} = timer;
  const pct = Math.max(0, Math.min(100, (left / totalSec) * 100));
  const state = bell === 3 ? 'over' : bell === 2 ? 'warn' : '';
  return <div className={`st-timer ${state}`} role="timer" aria-label={`Sisa waktu ${mmss(left)}`}>
    <div className="st-timer-main">
      <span className="st-timer-v">{mmss(left)}</span>
      <span className="st-bells" aria-label={`Bel ${bell} dari 3`}>{[1, 2, 3].map(b => <i key={b} className={bell >= b ? 'on' : ''}/>)}</span>
      <span className="mono-label st-timer-l">{bell === 3 ? 'Waktu habis' : bell === 2 ? `Sisa ${Math.round(warnAt / 60)} menit` : started ? 'Berjalan' : 'Siap'}</span>
    </div>
    <div className="st-timer-bar" aria-hidden="true"><span style={{width: `${pct}%`}}/></div>
    <div className="st-timer-ctl">
      {running
        ? <button className="btn btn-ghost btn-sm" onClick={pause}><Pause size={14}/>Jeda</button>
        : <button className="btn btn-primary btn-sm" onClick={start} disabled={left <= 0}><Play size={14}/>{started ? 'Lanjut' : 'Mulai'}</button>}
      <button className="btn btn-ghost btn-sm" onClick={reset}><RotateCcw size={14}/>Ulang</button>
      <button className="icon-button" onClick={() => setSound(!sound)} aria-pressed={sound} aria-label={sound ? 'Matikan bunyi bel' : 'Nyalakan bunyi bel'} title={sound ? 'Bunyi bel: nyala' : 'Bunyi bel: mati'}>
        {sound ? <Volume2 size={18}/> : <VolumeX size={18}/>}
      </button>
    </div>
  </div>;
}

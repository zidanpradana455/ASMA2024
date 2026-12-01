import {useEffect, useState} from 'react';
import {ArrowRight, Check, RotateCcw, X} from 'lucide-react';
import type {QuizQuestion} from '../../data/osce/types';
import {quizScore} from '../../lib/scoring';
import {recordPretest, useProgress} from '../../lib/progress';

export function PretestRunner({skill, questions}: {skill: string; questions: QuizQuestion[]}) {
  const progress = useProgress().skills[skill]?.pretest;
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [done, setDone] = useState(false);
  useEffect(() => { setI(0); setAnswers(questions.map(() => null)); setDone(false); }, [skill, questions]);

  const q = questions[i];
  const picked = answers[i];
  const choose = (k: number) => { if (picked !== null) return; setAnswers(a => a.map((v, j) => (j === i ? k : v))); };
  const next = () => {
    if (i < questions.length - 1) { setI(i + 1); return; }
    const s = quizScore(questions, answers);
    recordPretest(skill, s.correct, s.total);
    setDone(true);
  };
  const retry = () => { setI(0); setAnswers(questions.map(() => null)); setDone(false); };

  if (done) {
    const s = quizScore(questions, answers);
    return <div className="quiz-result">
      <span className="mono-label">Hasil pretest</span>
      <p className="quiz-score"><b>{s.correct}</b>/{s.total}<span>{s.pct}%</span></p>
      {progress && <p className="note">Skor terbaik di perangkat ini: {progress.best}%</p>}
      <ol className="quiz-review">{questions.map((x, j) => <li key={x.id} className={answers[j] === x.answer ? 'ok' : 'no'}>
        <span className="qr-mark" aria-hidden="true">{answers[j] === x.answer ? <Check size={14}/> : <X size={14}/>}</span>
        <div><p>{x.question}</p><p className="qr-ans">Jawaban: {x.options[x.answer]}</p></div>
      </li>)}</ol>
      <button className="btn btn-ghost" onClick={retry}><RotateCcw size={15}/>Ulangi pretest</button>
    </div>;
  }

  return <div className="quiz">
    <div className="quiz-head">
      <span className="mono-label">Soal {i + 1} / {questions.length}</span>
      <div className="quiz-dots" aria-hidden="true">{questions.map((_, j) => <i key={j} className={j < i ? 'done' : j === i ? 'now' : ''}/>)}</div>
    </div>
    <h3 className="quiz-q">{q.question}</h3>
    <div className="quiz-options" role="radiogroup" aria-label="Pilihan jawaban">
      {q.options.map((opt, k) => {
        const state = picked === null ? '' : k === q.answer ? 'correct' : k === picked ? 'wrong' : 'dim';
        return <button key={k} role="radio" aria-checked={picked === k} className={`quiz-opt ${state}`} onClick={() => choose(k)} disabled={picked !== null && k !== picked && k !== q.answer}>
          <span className="quiz-key">{String.fromCharCode(65 + k)}</span><span>{opt}</span>
        </button>;
      })}
    </div>
    {picked !== null && <div className={`quiz-explain ${picked === q.answer ? 'ok' : 'no'}`} aria-live="polite">
      <strong>{picked === q.answer ? 'Benar.' : 'Kurang tepat.'}</strong> {q.explanation}
    </div>}
    <div className="quiz-foot">
      <button className="btn btn-primary" onClick={next} disabled={picked === null}>{i < questions.length - 1 ? 'Soal berikutnya' : 'Lihat hasil'}<ArrowRight size={15}/></button>
    </div>
  </div>;
}

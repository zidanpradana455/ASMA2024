import {useEffect, useState} from 'react';
import type {SkillContent} from '../data/osce/types';
import {manifest} from './manifest';

const loaders = import.meta.glob<{default: SkillContent}>('./skills/*.ts');
const cache = new Map<string, SkillContent>();

export async function loadSkillContent(skill: string): Promise<SkillContent | null> {
  if (skill === '__demo' && import.meta.env.DEV) return (await import('./demo')).default;
  if (cache.has(skill)) return cache.get(skill)!;
  const load = loaders[`./skills/${skill}.ts`];
  if (!load || !manifest[skill]) return null;
  const mod = await load();
  cache.set(skill, mod.default);
  return mod.default;
}

/** Memuat konten satu skill; `null` bila belum ada. */
export function useSkillContent(skill: string | undefined) {
  const [state, setState] = useState<{skill?: string; content: SkillContent | null; loading: boolean}>({content: null, loading: !!skill});
  useEffect(() => {
    if (!skill) { setState({content: null, loading: false}); return; }
    let live = true;
    setState(s => ({...s, loading: true}));
    loadSkillContent(skill).then(content => { if (live) setState({skill, content, loading: false}); }).catch(() => { if (live) setState({skill, content: null, loading: false}); });
    return () => { live = false; };
  }, [skill]);
  return state.skill === skill ? state : {content: null, loading: !!skill};
}

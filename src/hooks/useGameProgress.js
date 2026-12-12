import { useEffect, useState } from "react";

const EMPTY = { step: 0, hints: 0, startedAt: null, finishedAt: null };

// 코스별 진행 상황을 이 기기에 저장해서, 새로고침해도 이어서 할 수 있다
export function useGameProgress(course, total) {
  const storageKey = `game:${course}`;
  const [progress, setProgress] = useState(() => {
    try {
      return { ...EMPTY, ...JSON.parse(localStorage.getItem(storageKey)) };
    } catch {
      return EMPTY;
    }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  }, [storageKey, progress]);

  const step = Math.min(progress.step, total);

  const solve = () => setProgress((p) => {
    const next = Math.min(p.step, total) + 1;
    return { ...p, step: next, startedAt: p.startedAt ?? Date.now(), finishedAt: next >= total ? Date.now() : null };
  });
  const useHint = () => setProgress((p) => ({ ...p, hints: p.hints + 1 }));
  const start = () => setProgress((p) => ({ ...p, startedAt: p.startedAt ?? Date.now() }));
  const reset = () => setProgress({ ...EMPTY, startedAt: Date.now() });

  return { ...progress, step, done: total > 0 && step >= total, solve, useHint, start, reset };
}

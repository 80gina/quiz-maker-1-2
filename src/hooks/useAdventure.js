import { useEffect, useState } from "react";

const KEY = "game:adventure";
const EMPTY = {
  team: "", place: "forest", phase: "start", hints: 0, startedAt: null, finishedAt: null,
  opened: {}, done: {}, notes: {}, images: {}, deep: 0,
};

// 대모험 진행 상황과 사진·그림을 이 기기에만 저장한다
export function useAdventure() {
  const [state, setState] = useState(() => {
    try {
      return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) };
    } catch {
      return EMPTY;
    }
  });
  const [full, setFull] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      setFull(false);
    } catch {
      setFull(true);
    }
  }, [state]);

  const update = (changes) => setState((s) => ({ ...s, ...changes }));
  // opened, done, notes, images 처럼 장소마다 값이 있는 칸을 바꾼다
  const put = (field, id, value) => setState((s) => ({ ...s, [field]: { ...s[field], [id]: value } }));
  const useHint = () => setState((s) => ({ ...s, hints: s.hints + 1 }));
  const solveDeep = () => setState((s) => ({ ...s, deep: s.deep + 1 }));
  const reset = () => setState(EMPTY);

  return { state, full, update, put, useHint, solveDeep, reset };
}

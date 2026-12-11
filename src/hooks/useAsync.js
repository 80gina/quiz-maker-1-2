import { useCallback, useEffect, useState } from "react";

// 불러오기의 세 가지 상태(로딩·성공·실패)와 "다시 시도"를 한곳에서 관리한다.
export function useAsync(load) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // 응답이 오기 전에 다른 화면으로 가면 늦게 온 결과는 버린다
    let ignore = false;
    setState({ data: null, loading: true, error: null });
    load()
      .then((data) => !ignore && setState({ data, loading: false, error: null }))
      .catch((error) => {
        console.error(error);
        if (!ignore) setState({ data: null, loading: false, error });
      });
    return () => {
      ignore = true;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, retry };
}

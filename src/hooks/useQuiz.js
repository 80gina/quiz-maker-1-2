import { useCallback } from "react";
import { quizApi } from "../lib/quizApi.js";
import { useAsync } from "./useAsync.js";

export function useQuiz(id) {
  // id 가 바뀌면 load 가 새로 만들어지고, useAsync 의 useEffect 가 다시 실행된다
  const load = useCallback(() => quizApi.get(id), [id]);
  const { data, ...rest } = useAsync(load);
  return { quiz: data, ...rest };
}

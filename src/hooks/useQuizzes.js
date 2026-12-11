import { useCallback } from "react";
import { quizApi } from "../lib/quizApi.js";
import { useAsync } from "./useAsync.js";

export function useQuizzes() {
  const load = useCallback(() => quizApi.list(), []);
  const { data, ...rest } = useAsync(load);
  return { quizzes: data ?? [], ...rest };
}

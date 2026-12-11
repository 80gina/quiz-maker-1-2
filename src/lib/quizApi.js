// 데이터를 읽고 쓰는 곳은 이 파일 하나다. 화면은 저장소가 무엇인지 몰라도 된다.
import { createClient } from "@supabase/supabase-js";
import { createPracticeStore } from "./practiceStore.js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
const configured = Boolean(url && key);

// 연습 모드는 내 컴퓨터(npm run dev)에서 설정이 없을 때만 켜진다.
// 배포판에서 설정이 빠지면 조용히 넘어가지 않고 오류 화면이 나온다.
export const isPractice = !configured && import.meta.env.DEV;

const createSupabaseStore = () => {
  const client = configured ? createClient(url, key) : null;
  const table = () => {
    if (!client) throw new Error("Supabase 환경변수가 설정되지 않았습니다.");
    return client.from("quizzes");
  };
  const unwrap = ({ data, error }) => {
    if (error) throw error;
    return data;
  };

  return {
    async list() {
      return unwrap(await table().select("*").order("created_at", { ascending: false }));
    },
    async get(id) {
      const result = await table().select("*").eq("id", id).maybeSingle();
      // 22P02: 주소의 id 가 형식에 맞지 않음 → 없는 퀴즈로 본다
      if (result.error?.code === "22P02") return null;
      return unwrap(result);
    },
    async create(quiz) {
      return unwrap(await table().insert(quiz).select().single());
    },
    async update(id, quiz) {
      return unwrap(await table().update(quiz).eq("id", id).select().single());
    },
    async remove(id) {
      const rows = unwrap(await table().delete().eq("id", id).select());
      if (rows.length === 0) throw new Error("삭제된 항목이 없습니다.");
    },
  };
};

export const quizApi = isPractice ? createPracticeStore() : createSupabaseStore();

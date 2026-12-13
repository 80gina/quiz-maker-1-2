import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { client } from "../lib/supabaseClient.js";
import { isPractice } from "../lib/quizApi.js";

// 로그인한 사용자는 머리말, 상세 화면, 보호 라우트가 함께 보므로 전역 상태(Context)로 둔다
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const MESSAGES = {
  "Invalid login credentials": "이메일 또는 비밀번호가 맞지 않습니다.",
  "Email not confirmed": "이메일 확인이 끝나지 않았습니다. 받은 메일의 링크를 눌러 주세요.",
  "User already registered": "이미 가입한 이메일입니다.",
};
const fail = (error) => new Error(MESSAGES[error.message] ?? "요청에 실패했습니다. 잠시 뒤 다시 시도하세요.");
const needClient = () => {
  if (!client) throw new Error("Supabase 환경변수가 설정되지 않았습니다.");
  return client.auth;
};

export function AuthProvider({ children }) {
  // 연습 모드(내 컴퓨터, 설정 없음)에는 로그인할 서버가 없으므로 모두 열어 둔다
  const [user, setUser] = useState(isPractice ? { email: "연습 모드" } : null);
  const [ready, setReady] = useState(!client);

  useEffect(() => {
    if (!client) return undefined;
    // 처음 한 번(저장된 로그인 복원)과 로그인·로그아웃 때마다 불린다
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const value = useMemo(() => ({
    user,
    ready,
    async signIn(email, password) {
      const { error } = await needClient().signInWithPassword({ email, password });
      if (error) throw fail(error);
    },
    // 이메일 확인이 켜져 있으면 session 이 없이 돌아온다
    async signUp(email, password) {
      const { data, error } = await needClient().signUp({
        email, password, options: { emailRedirectTo: `${window.location.origin}/login` },
      });
      if (error) throw fail(error);
      return Boolean(data.session);
    },
    async signOut() {
      const { error } = await needClient().signOut();
      if (error) throw fail(error);
    },
  }), [user, ready]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

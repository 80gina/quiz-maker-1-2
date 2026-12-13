import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../components/AuthProvider.jsx";
import Button from "../components/Button.jsx";
import Field from "../components/Field.jsx";
import Loading from "../components/Loading.jsx";

export default function LoginPage() {
  const { user, ready, signIn, signUp } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  if (!ready) return <Loading label="로그인 확인 중입니다" />;
  if (user) return <Navigate to={location.state?.from ?? "/quizzes"} replace />;

  const run = async (action) => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim()) || password.length < 6) {
      setMessage("이메일 모양과 비밀번호(6자 이상)를 확인해 주세요.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const signedIn = await action(email.trim(), password);
      if (signedIn === false) setMessage("확인 메일을 보냈습니다. 메일의 링크를 누른 뒤 로그인하세요.");
    } catch (caught) {
      setMessage(caught.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="stack">
      <h1>로그인</h1>
      <p>퀴즈를 만들고 고치고 지우려면 로그인해야 합니다. 보기와 방탈출은 로그인 없이 됩니다.</p>
      <form noValidate onSubmit={(e) => { e.preventDefault(); run(signIn); }}>
        <Field label="이메일" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="비밀번호" name="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {message && <p className="field__error" role="alert">{message}</p>}
        <div className="actions">
          <Button type="submit" disabled={busy}>{busy ? "확인하는 중…" : "로그인"}</Button>
          <Button variant="ghost" disabled={busy} onClick={() => run(signUp)}>회원가입</Button>
        </div>
      </form>
    </section>
  );
}

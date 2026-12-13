import { Link, NavLink, Outlet } from "react-router-dom";
import { isPractice } from "../lib/quizApi.js";
import { useAuth } from "./AuthProvider.jsx";
import { useToast } from "./ToastProvider.jsx";

export default function Layout() {
  const { user, signOut } = useAuth();
  const toast = useToast();
  const handleSignOut = () => signOut().then(() => toast("로그아웃했습니다."), (error) => toast(error.message));

  return (
    <>
      <header className="header">
        <Link to="/" className="header__logo">🧩 영드림 퀴즈 공방</Link>
        <nav aria-label="주 메뉴">
          <NavLink to="/quizzes" end>퀴즈 목록</NavLink>
          <NavLink to="/quizzes/new">새 퀴즈</NavLink>
          <NavLink to="/game">방탈출</NavLink>
          <NavLink to="/about">소개</NavLink>
          {!user && <NavLink to="/login">로그인</NavLink>}
          {user && !isPractice && <button type="button" className="header__logout" onClick={handleSignOut}>로그아웃</button>}
        </nav>
      </header>
      {isPractice && (
        <p className="practice">연습 모드: 이 브라우저에만 저장됩니다. Supabase를 연결하면 사라집니다.</p>
      )}
      <main className="main">
        <Outlet />
      </main>
    </>
  );
}

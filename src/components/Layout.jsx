import { Link, NavLink, Outlet } from "react-router-dom";
import { isPractice } from "../lib/quizApi.js";

export default function Layout() {
  return (
    <>
      <header className="header">
        <Link to="/" className="header__logo">🧩 영드림 퀴즈 공방</Link>
        <nav aria-label="주 메뉴">
          <NavLink to="/quizzes" end>퀴즈 목록</NavLink>
          <NavLink to="/quizzes/new">새 퀴즈</NavLink>
          <NavLink to="/game">방탈출</NavLink>
          <NavLink to="/about">소개</NavLink>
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

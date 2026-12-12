import Button from "../components/Button.jsx";

export default function HomePage() {
  return (
    <section className="hero">
      <h1>방탈출 퀴즈를<br />직접 만들어 보세요</h1>
      <p>영드림스터디카페 이벤트에 쓸 이미지·카메라·QR 퀴즈를 만들고 관리합니다.</p>
      <div className="actions">
        <Button to="/quizzes/new">퀴즈 만들기</Button>
        <Button to="/quizzes" variant="ghost">목록 보기</Button>
        <Button to="/game" variant="ghost">🌳 방탈출 게임</Button>
      </div>
    </section>
  );
}

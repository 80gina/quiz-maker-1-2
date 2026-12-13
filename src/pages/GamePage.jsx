import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "../components/Button.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import Loading from "../components/Loading.jsx";
import MazeMap, { MAX_STATIONS } from "../components/MazeMap.jsx";
import MissionPanel from "../components/MissionPanel.jsx";
import { ECO_MISSIONS } from "../data/missions.js";
import { useGameProgress } from "../hooks/useGameProgress.js";
import { useQuizzes } from "../hooks/useQuizzes.js";

const minutes = (from, to) => Math.max(1, Math.round((to - from) / 60000));

function Escape({ course, missions }) {
  const total = missions.length;
  const game = useGameProgress(course, total);
  const letters = missions.slice(0, game.step).map((m) => m.letter).filter(Boolean);

  if (game.done) {
    return (
      <div className="finish card" role="status">
        <img src="/game/tree.webp" alt="다시 살아난 도시의 큰 나무" />
        <h2>🎉 탈출 성공! 나무가 되살아났어요</h2>
        <p>미션 {total}개를 모두 풀었습니다.</p>
        <p>걸린 시간 약 {minutes(game.startedAt, game.finishedAt)}분 · 힌트 {game.hints}번</p>
        <div className="actions">
          <Button onClick={game.reset}>처음부터 다시</Button>
          <Button to="/game" variant="ghost">다른 코스 고르기</Button>
        </div>
      </div>
    );
  }

  const mission = missions[game.step];
  return (
    <div className="game">
      <div className="game__side">
        <MissionPanel key={mission.id} mission={mission} number={game.step + 1} total={total}
          onSolve={game.solve} onHint={game.useHint} />
        {missions.some((m) => m.letter) && (
          <p className="letters" aria-live="polite">
            모은 글자: {letters.length ? letters.map((letter, i) => <b key={i}>{letter}</b>) : "아직 없어요"}
          </p>
        )}
        <div className="actions">
          <Button variant="ghost" onClick={game.reset}>처음부터</Button>
          <Button to="/game" variant="ghost">코스 바꾸기</Button>
        </div>
      </div>
      <MazeMap total={total} step={game.step} />
    </div>
  );
}

// 퀴즈 공방에서 '공개'로 만든 퀴즈를 만든 순서대로 미로에 올린다
function StudioCourse() {
  const { quizzes, loading, error, retry } = useQuizzes();
  const missions = useMemo(
    () => quizzes
      .filter((q) => q.is_public)
      .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))
      .slice(0, MAX_STATIONS)
      .map((q) => ({ id: String(q.id), title: q.title, question: q.question, answers: [q.answer], hint: q.hint })),
    [quizzes],
  );

  if (loading) return <Loading />;
  if (error) return <ErrorState onRetry={retry} />;
  if (missions.length === 0) {
    return (
      <EmptyState message="공개로 만든 퀴즈가 아직 없습니다.">
        <Button to="/quizzes/new">퀴즈 만들기</Button>
      </EmptyState>
    );
  }
  return <Escape course="studio" missions={missions} />;
}

export default function GamePage() {
  const [params] = useSearchParams();
  const course = params.get("course");

  return (
    <section>
      <h1>🌳 방탈출: 뿌리의 미로</h1>
      {course === "eco" && <Escape key="eco" course="eco" missions={ECO_MISSIONS} />}
      {course === "studio" && <StudioCourse />}
      {course !== "eco" && course !== "studio" && (
        <div className="intro">
          <img src="/game/tree.webp" alt="도시 길가에 서 있는 큰 나무" />
          <div className="stack">
            <p>도시의 큰 나무가 시들어 가고 있어요. 뿌리 속 미로에서 문제를 풀고 <b>지혜의 씨앗</b>을 모아 나무를 구해 주세요!</p>
            <div className="card card--main">
              <h2>느루 대모험 (약 60분)</h2>
              <p>숲을 걷거나 교실에서 관찰 미션 8개로 기억을 찾고, 뿌리의 미로를 지나 나무를 되살려요.</p>
              <div className="actions">
                <Button to="/game/adventure">대모험 시작</Button>
                <Button to="/game/teacher" variant="ghost">선생님용 (로그인)</Button>
              </div>
            </div>
            <div className="card">
              <h2>뿌리의 미로 짧은 코스</h2>
              <p>나이테·뿌리·도시 숲 이야기 11문제</p>
              <div className="actions"><Button to="/game?course=eco">게임 시작</Button></div>
            </div>
            <div className="card">
              <h2>퀴즈 공방 코스</h2>
              <p>공방에서 '공개'로 만든 퀴즈를 만든 순서대로 풉니다. (최대 {MAX_STATIONS}개)</p>
              <div className="actions"><Button to="/game?course=studio" variant="ghost">내 퀴즈로 하기</Button></div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { memo } from "react";
import { Link } from "react-router-dom";
import { LEVELS, TYPES } from "../lib/quizRules.js";
import Badge from "./Badge.jsx";

function QuizCard({ quiz, to }) {
  const title = quiz.title || "(제목 없음)";
  return (
    <article className="card quiz-card">
      <div className="badges">
        <Badge>{TYPES[quiz.type]}</Badge>
        <Badge tone={`level${quiz.difficulty}`}>{LEVELS[quiz.difficulty]}</Badge>
        <Badge tone={quiz.is_public ? "public" : "plain"}>{quiz.is_public ? "공개" : "비공개"}</Badge>
      </div>
      <h2>{to ? <Link to={to}>{title}</Link> : title}</h2>
      <p>{quiz.question || "(문제 없음)"}</p>
    </article>
  );
}

// 검색어를 칠 때 내용이 같은 카드는 다시 그리지 않는다
export default memo(QuizCard);

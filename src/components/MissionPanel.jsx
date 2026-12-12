import { useState } from "react";
import { isCorrect } from "../lib/quizRules.js";
import Button from "./Button.jsx";
import Field from "./Field.jsx";

// 미로에서 지금 풀 문제 한 개
export default function MissionPanel({ mission, number, total, onSolve, onHint }) {
  const [input, setInput] = useState("");
  const [wrong, setWrong] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const check = (value) => {
    if (!value.trim()) return;
    if (mission.answers.some((answer) => isCorrect(value, answer))) onSolve(mission);
    else setWrong(true);
  };

  const openHint = () => {
    if (!showHint) onHint();
    setShowHint(true);
  };

  return (
    <form className="card mission" onSubmit={(e) => { e.preventDefault(); check(input); }}>
      <p className="count">미션 {number} / {total}</p>
      <h2>{mission.title}</h2>
      <p className="mission__question">{mission.question}</p>

      {mission.choices ? (
        <div className="mission__choices">
          {mission.choices.map((choice) => (
            <Button key={choice} variant="ghost" onClick={() => check(choice)}>{choice}</Button>
          ))}
        </div>
      ) : (
        <Field label="내 답" name="game-answer" autoComplete="off" value={input}
          onChange={(e) => { setInput(e.target.value); setWrong(false); }} />
      )}

      <div className="actions">
        {!mission.choices && <Button type="submit">문 열기</Button>}
        {mission.hint && <Button variant="ghost" onClick={openHint}>힌트 보기</Button>}
      </div>
      {showHint && <p className="mission__hint">💡 {mission.hint}</p>}
      {wrong && <p className="result result--no" role="alert">길이 막혔어요. 다시 생각해 보세요.</p>}
    </form>
  );
}

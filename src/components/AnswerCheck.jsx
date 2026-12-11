import { useState } from "react";
import { isCorrect } from "../lib/quizRules.js";
import Button from "./Button.jsx";
import Field from "./Field.jsx";

// 만든 사람이 손님 입장에서 풀어보는 칸
export default function AnswerCheck({ answer, hint }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (input.trim()) setResult(isCorrect(input, answer));
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>직접 풀어보기</h2>
      <Field label="내 답" name="try" value={input} onChange={(e) => { setInput(e.target.value); setResult(null); }} />
      <div className="actions">
        <Button type="submit">정답 확인</Button>
        {hint && <Button variant="ghost" onClick={() => setShowHint((v) => !v)}>{showHint ? "힌트 숨기기" : "힌트 보기"}</Button>}
      </div>
      {showHint && <p>💡 {hint}</p>}
      {result !== null && (
        <p className={result ? "result result--ok" : "result result--no"} role="status">
          {result ? "🎉 정답입니다!" : "아쉬워요. 다시 해보세요."}
        </p>
      )}
    </form>
  );
}

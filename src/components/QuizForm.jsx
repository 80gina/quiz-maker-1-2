import { useState } from "react";
import { LEVELS, TYPES, validateQuiz } from "../lib/quizRules.js";
import Button from "./Button.jsx";
import ErrorState from "./ErrorState.jsx";
import Field from "./Field.jsx";
import QuizCard from "./QuizCard.jsx";

// 등록과 수정이 같이 쓰는 폼. 저장 방법은 onSubmit 으로 부모가 정한다
export default function QuizForm({ initial, submitLabel, onSubmit, cancelTo }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const next = type === "checkbox" ? checked : name === "difficulty" ? Number(value) : value;
    setValues((current) => ({ ...current, [name]: next }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateQuiz(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    setFailed(false);
    try {
      await onSubmit({
        title: values.title.trim(),
        type: values.type,
        question: values.question.trim(),
        answer: values.answer.trim(),
        hint: values.hint.trim(),
        difficulty: values.difficulty,
        is_public: values.is_public,
      });
    } catch (error) {
      console.error(error);
      setFailed(true);
      setSubmitting(false);
    }
  };

  return (
    <div className="form-layout">
      <form className="card" onSubmit={handleSubmit} noValidate>
        {failed && <ErrorState message="저장에 실패했습니다. 인터넷 연결을 확인하고 다시 시도하세요." />}
        <Field label="제목 *" name="title" value={values.title} onChange={handleChange} error={errors.title} />
        <Field label="유형" name="type" as="select" value={values.type} onChange={handleChange}>
          {Object.entries(TYPES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Field>
        <Field label="문제 *" name="question" as="textarea" rows="3" maxLength="500" value={values.question} onChange={handleChange} error={errors.question} />
        <Field label="정답 *" name="answer" maxLength="100" value={values.answer} onChange={handleChange} error={errors.answer} />
        <Field label="힌트" name="hint" maxLength="200" value={values.hint} onChange={handleChange} />
        <Field label="난이도" name="difficulty" as="select" value={values.difficulty} onChange={handleChange}>
          {Object.entries(LEVELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Field>
        <label className="check">
          <input type="checkbox" name="is_public" checked={values.is_public} onChange={handleChange} />
          손님에게 공개
        </label>
        <div className="actions">
          <Button type="submit" disabled={submitting}>{submitting ? "저장하는 중…" : submitLabel}</Button>
          <Button to={cancelTo} variant="ghost">취소</Button>
        </div>
      </form>
      <aside aria-label="미리보기">
        <h2 className="preview-title">미리보기</h2>
        <QuizCard quiz={values} />
      </aside>
    </div>
  );
}

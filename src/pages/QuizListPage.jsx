import { useMemo, useState } from "react";
import Button from "../components/Button.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import Field from "../components/Field.jsx";
import Loading from "../components/Loading.jsx";
import QuizList from "../components/QuizList.jsx";
import { useQuizzes } from "../hooks/useQuizzes.js";
import { TYPES } from "../lib/quizRules.js";

export default function QuizListPage() {
  const { quizzes, loading, error, retry } = useQuizzes();
  const [keyword, setKeyword] = useState("");
  const [type, setType] = useState("all");

  const visible = useMemo(
    () => quizzes.filter((q) => (type === "all" || q.type === type) && q.title.toLowerCase().includes(keyword.trim().toLowerCase())),
    [quizzes, keyword, type],
  );

  const renderBody = () => {
    if (loading) return <Loading />;
    if (error) return <ErrorState onRetry={retry} />;
    if (quizzes.length === 0) {
      return <EmptyState><Button to="/quizzes/new">첫 퀴즈 만들기</Button></EmptyState>;
    }
    if (visible.length === 0) return <EmptyState message="조건에 맞는 퀴즈가 없습니다." />;
    return <QuizList quizzes={visible} />;
  };

  return (
    <section>
      <h1>퀴즈 목록</h1>
      <div className="filters">
        <Field label="제목 검색" name="keyword" type="search" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        <Field label="유형" name="filter-type" as="select" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">전체</option>
          {Object.entries(TYPES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Field>
      </div>
      {!loading && !error && <p className="count">{visible.length}개</p>}
      {renderBody()}
    </section>
  );
}

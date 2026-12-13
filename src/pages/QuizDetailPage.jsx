import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AnswerCheck from "../components/AnswerCheck.jsx";
import { useAuth } from "../components/AuthProvider.jsx";
import Button from "../components/Button.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import Loading from "../components/Loading.jsx";
import QuizCard from "../components/QuizCard.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { useQuiz } from "../hooks/useQuiz.js";
import { quizApi } from "../lib/quizApi.js";

export default function QuizDetailPage() {
  const { id } = useParams();
  const { quiz, loading, error, retry } = useQuiz(id);
  const [deleting, setDeleting] = useState(false);
  const [deleteFailed, setDeleteFailed] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();
  const { user } = useAuth();

  if (loading) return <Loading />;
  if (error) return <ErrorState onRetry={retry} />;
  if (!quiz) {
    return <EmptyState message="찾는 퀴즈가 없습니다."><Button to="/quizzes">목록으로</Button></EmptyState>;
  }

  const handleDelete = async () => {
    if (!window.confirm(`"${quiz.title}" 퀴즈를 삭제할까요?`)) return;
    setDeleting(true);
    setDeleteFailed(false);
    try {
      await quizApi.remove(id);
      toast("삭제했습니다.");
      navigate("/quizzes");
    } catch (caught) {
      console.error(caught);
      setDeleteFailed(true);
      setDeleting(false);
    }
  };

  return (
    <section className="stack">
      <h1>퀴즈 상세</h1>
      {deleteFailed && <ErrorState message="삭제에 실패했습니다. 다시 시도하세요." />}
      <QuizCard quiz={quiz} />
      <AnswerCheck key={quiz.id} answer={quiz.answer} hint={quiz.hint} />
      <div className="actions">
        {user ? (
          <>
            <Button to={`/quizzes/${id}/edit`}>수정</Button>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>{deleting ? "삭제하는 중…" : "삭제"}</Button>
          </>
        ) : (
          <Button to="/login">로그인하고 수정·삭제</Button>
        )}
        <Button to="/quizzes" variant="ghost">목록으로</Button>
      </div>
    </section>
  );
}

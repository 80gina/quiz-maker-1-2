import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import Loading from "../components/Loading.jsx";
import QuizForm from "../components/QuizForm.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { useQuiz } from "../hooks/useQuiz.js";
import { quizApi } from "../lib/quizApi.js";

export default function QuizEditPage() {
  const { id } = useParams();
  const { quiz, loading, error, retry } = useQuiz(id);
  const navigate = useNavigate();
  const toast = useToast();

  if (loading) return <Loading />;
  if (error) return <ErrorState onRetry={retry} />;
  if (!quiz) {
    return <EmptyState message="찾는 퀴즈가 없습니다."><Button to="/quizzes">목록으로</Button></EmptyState>;
  }

  const handleSubmit = async (values) => {
    await quizApi.update(id, values);
    toast("수정했습니다.");
    navigate(`/quizzes/${id}`);
  };

  return (
    <section>
      <h1>퀴즈 수정</h1>
      <QuizForm key={quiz.id} initial={quiz} submitLabel="저장" onSubmit={handleSubmit} cancelTo={`/quizzes/${id}`} />
    </section>
  );
}

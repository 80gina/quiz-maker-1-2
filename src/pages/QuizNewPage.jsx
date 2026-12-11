import { useNavigate } from "react-router-dom";
import QuizForm from "../components/QuizForm.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { quizApi } from "../lib/quizApi.js";
import { EMPTY_QUIZ } from "../lib/quizRules.js";

export default function QuizNewPage() {
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (quiz) => {
    const saved = await quizApi.create(quiz);
    toast("퀴즈를 등록했습니다.");
    navigate(`/quizzes/${saved.id}`);
  };

  return (
    <section>
      <h1>새 퀴즈</h1>
      <QuizForm initial={EMPTY_QUIZ} submitLabel="등록" onSubmit={handleSubmit} cancelTo="/quizzes" />
    </section>
  );
}

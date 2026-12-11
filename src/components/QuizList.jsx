import QuizCard from "./QuizCard.jsx";

export default function QuizList({ quizzes }) {
  return (
    <ul className="quiz-list">
      {quizzes.map((quiz) => (
        <li key={quiz.id}>
          <QuizCard quiz={quiz} to={`/quizzes/${quiz.id}`} />
        </li>
      ))}
    </ul>
  );
}

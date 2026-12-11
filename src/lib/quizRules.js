export const TYPES = { image: "🖼️ 이미지", camera: "📷 카메라", qr: "🔳 QR" };
export const LEVELS = { 1: "쉬움", 2: "보통", 3: "어려움" };

export const EMPTY_QUIZ = {
  title: "",
  type: "image",
  question: "",
  answer: "",
  hint: "",
  difficulty: 1,
  is_public: false,
};

export const validateQuiz = (quiz) => {
  const errors = {};
  if (!quiz.title.trim()) errors.title = "제목을 입력하세요.";
  else if (quiz.title.trim().length > 60) errors.title = "제목은 60자까지 쓸 수 있습니다.";
  if (!quiz.question.trim()) errors.question = "문제를 입력하세요.";
  if (!quiz.answer.trim()) errors.answer = "정답을 입력하세요.";
  return errors;
};

// 띄어쓰기와 영어 대소문자는 달라도 정답으로 본다
const normalize = (text) => text.replace(/\s/g, "").toLowerCase();
export const isCorrect = (input, answer) => normalize(input) === normalize(answer);

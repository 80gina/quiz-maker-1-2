// 연습 모드: Supabase 계정을 만들기 전에 화면을 눌러볼 수 있도록 이 브라우저에만 저장한다.
const STORAGE_KEY = "quiz-maker-practice";

const SAMPLES = [
  { id: "sample-1", title: "책장 속 비밀번호", type: "image", question: "책장 사진에서 가장 많이 보이는 색은?", answer: "파랑", hint: "아래 칸을 보세요", difficulty: 1, is_public: true },
  { id: "sample-2", title: "시계를 찾아라", type: "camera", question: "카페 안의 시계를 찍고, 시계에 적힌 숫자 중 가장 큰 수를 입력하세요", answer: "12", hint: "입구 근처", difficulty: 2, is_public: true },
  { id: "sample-3", title: "숨은 QR", type: "qr", question: "QR 코드를 찾아 나온 단어를 입력하세요", answer: "영드림", hint: "창가 자리", difficulty: 3, is_public: false },
];

const wait = () => new Promise((resolve) => setTimeout(resolve, 300));
const read = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? SAMPLES;
const write = (rows) => localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));

export const createPracticeStore = () => ({
  async list() {
    await wait();
    return read();
  },
  async get(id) {
    await wait();
    return read().find((row) => row.id === id) ?? null;
  },
  async create(quiz) {
    await wait();
    const row = { ...quiz, id: crypto.randomUUID() };
    write([row, ...read()]);
    return row;
  },
  async update(id, quiz) {
    await wait();
    write(read().map((row) => (row.id === id ? { ...row, ...quiz } : row)));
    return { ...quiz, id };
  },
  async remove(id) {
    await wait();
    write(read().filter((row) => row.id !== id));
  },
});

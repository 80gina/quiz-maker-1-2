-- Supabase 대시보드 > SQL Editor 에 전부 붙여넣고 Run 을 누릅니다.
create table public.quizzes (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 1 and 60),
  type        text not null check (type in ('image', 'camera', 'qr')),
  question    text not null check (char_length(question) between 1 and 500),
  answer      text not null check (char_length(answer) between 1 and 100),
  hint        text not null default '',
  difficulty  int  not null default 1 check (difficulty between 1 and 3),
  is_public   boolean not null default false,
  created_at  timestamptz not null default now()
);

-- 과제용 설정: 로그인 없이 누구나 읽고 쓸 수 있습니다.
-- 그래서 실제 개인정보나 실제 행사 정답은 넣지 않습니다.
alter table public.quizzes enable row level security;
create policy "quizzes open for class project" on public.quizzes
  for all to anon using (true) with check (true);
grant select, insert, update, delete on public.quizzes to anon;
-- 로그인한 사용자는 anon 이 아니라 authenticated 역할이 되므로 정책이 따로 필요합니다.
create policy "quizzes open for signed-in users" on public.quizzes
  for all to authenticated using (true) with check (true);
grant select, insert, update, delete on public.quizzes to authenticated;

-- 연습용 가상 데이터
insert into public.quizzes (title, type, question, answer, hint, difficulty, is_public) values
  ('책장 속 비밀번호', 'image', '책장 사진에서 가장 많이 보이는 색은?', '파랑', '아래 칸을 보세요', 1, true),
  ('시계를 찾아라', 'camera', '카페 안의 시계를 찍고, 시계에 적힌 숫자 중 가장 큰 수를 입력하세요', '12', '입구 근처', 2, true),
  ('숨은 QR', 'qr', 'QR 코드를 찾아 나온 단어를 입력하세요', '영드림', '창가 자리', 3, false);

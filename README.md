# 영드림 퀴즈 공방 (미션 1-2)

영드림스터디카페의 방탈출형 퀴즈 이벤트에 쓸 퀴즈를 만들고 관리하는 React 웹앱입니다.

- 배포 URL: https://quiz-maker-1-2.vercel.app
- 보고서: [docs/보고서.md](docs/보고서.md)
- 검사 기록: [docs/verification.md](docs/verification.md)

## 기술 스택

React 19 · React Router 7 · Vite · Supabase · 순수 CSS (JavaScript)

## 실행 방법

Node.js가 필요합니다.

```bash
npm install
npm run dev
```

화면에 나온 주소(`http://localhost:5173`)를 엽니다. Supabase를 연결하기 전에는 **연습 모드**로 열리고, 데이터가 이 브라우저에만 저장됩니다.

## Supabase 연결

1. https://supabase.com 에서 가입하고 새 프로젝트를 만듭니다.
2. SQL Editor에 [supabase/schema.sql](supabase/schema.sql) 내용을 붙여넣고 Run을 누릅니다.
3. `.env.example`을 복사해 `.env`로 이름을 바꿉니다.
4. 대시보드에서 Project URL과 publishable(anon) 키를 복사해 `.env`에 넣습니다. **secret(service_role) 키는 넣지 않습니다.**
5. `npm run dev`를 다시 실행합니다. 노란 "연습 모드" 줄이 사라지면 연결된 것입니다.

> 과제용이라 로그인 없이 누구나 읽고 쓸 수 있게 설정합니다. 실제 개인정보나 실제 행사 정답은 넣지 마세요.

## 배포 (Vercel)

1. 이 폴더를 GitHub 저장소에 올립니다. `.env`는 올라가지 않습니다.
2. https://vercel.com 에서 그 저장소를 Import 합니다.
3. Environment Variables에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 입력한 뒤 Deploy 합니다.
4. 배포 주소에서 목록·상세·등록·수정·삭제를 모두 눌러 확인합니다.

## 방탈출 게임 (`/game`)

"뿌리의 미로" 지도를 따라 문제를 차례로 풉니다. 진행 상황은 푸는 사람의 브라우저에 저장됩니다.

- **느루 대모험** (`/game/adventure`): 1부는 관찰 미션 8개(숲에서 장소 카드와 사진, 또는 교실에서 기록만), 2부는 뿌리의 미로 6문제, 끝나면 임명장과 모둠 기록. 사진은 인터넷으로 보내지 않고 그 기기에만 둡니다. 이야기와 암호는 `src/data/adventure.js`에서 고칩니다.
- **선생님용** (`/game/teacher`, 로그인 필요): 장소 카드 인쇄와 정답표. 정답은 앱 코드에도 들어 있어 화면에서만 가린 것입니다.
- **생태 미션 코스:** 나이테·뿌리·도시 숲 11문제. 맞힐 때마다 글자를 얻어 마지막 문장을 완성합니다. 문제는 `src/data/missions.js`에서 고칩니다.
- **퀴즈 공방 코스:** 공방에서 "공개"로 만든 퀴즈를 만든 순서대로 최대 11개 풉니다.

## 화면 주소

| 주소 | 화면 |
|---|---|
| `/` | 홈 |
| `/quizzes` | 퀴즈 목록 (검색, 유형 필터) |
| `/quizzes/new` | 퀴즈 등록 (로그인 필요) |
| `/quizzes/:id` | 퀴즈 상세 (직접 풀어보기, 삭제) |
| `/quizzes/:id/edit` | 퀴즈 수정 (로그인 필요) |
| `/about` | 소개 |
| `/login` | 로그인, 회원가입 |
| 그 밖의 주소 | 404 |

## 보너스 과제

| 항목 | 적용 |
|---|---|
| 전역 상태 | 알림(`ToastProvider`)과 로그인 사용자(`AuthProvider`)를 Context로 관리 |
| 성능 최적화 | `QuizCard`에 `React.memo`, 검색 결과에 `useMemo` |
| 인증 | Supabase Auth 이메일 로그인. `/quizzes/new`, `/quizzes/:id/edit`는 보호 라우트, 삭제 버튼은 로그인해야 보임 |

로그인은 **화면에서 막는 것**입니다. 데이터베이스 권한(RLS)은 로그인하지 않은 방문자(anon)와 로그인한 사용자(authenticated) 모두에게 읽기·쓰기를 열어 두어, 공개 키로 직접 요청하면 로그인 없이도 쓰기가 가능합니다. 연습 모드에는 로그인이 없습니다.

## 폴더 구조

```
src/
  pages/        주소 하나에 해당하는 화면 7개
  components/   여러 화면에서 다시 쓰는 부품
  hooks/        데이터를 불러오는 커스텀 훅 (useQuizzes, useQuiz, useAsync)
  lib/          저장소 연결(quizApi), 연습 모드, 입력 검증 규칙
supabase/schema.sql   테이블 만드는 SQL
```

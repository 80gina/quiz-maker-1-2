# 영드림 퀴즈 공방 (미션 1-2)

영드림스터디카페의 방탈출형 퀴즈 이벤트에 쓸 퀴즈를 만들고 관리하는 React 웹앱입니다.

- 배포 URL: https://quiz-maker-1-2.vercel.app
- 보고서: [docs/보고서.md](docs/보고서.md)
- 검사 기록: [docs/verification.md](docs/verification.md)

## 🩺 사전평가 지적별 답

2026-12-16 평가의 16개 항목입니다. 🔴 FAIL · 🟢 PASS 보완 · ✅ 답 · ⚠️ 아직 남은 것. 한 문서로 모은 것은 [docs/평가보완.md](docs/평가보완.md)입니다.

| # | 판정 | 지적·보완 | 답 | 자세히 |
|---|---|---|---|---|
| 1 | 🟢 PASS | 각 경로의 화면 역할 | ✅ 경로마다 책임을 한 줄씩 정리했습니다. | 🔗 [보기](docs/보고서.md#화면경로마다의-역할) |
| 2 | 🟢 PASS | CRUD 단계별 화면 책임 | ✅ 읽기=목록·상세, 만들기=`new`, 수정=`edit`, 삭제=상세. | 🔗 [보기](docs/보고서.md#화면경로마다의-역할) |
| 3 | 🟢 PASS | 상태 컴포넌트를 쓰는 화면 | ✅ 컴포넌트별 사용처 표를 넣었습니다. | 🔗 [보기](docs/보고서.md#컴포넌트를-나눈-기준과-사용처) |
| 4 | 🟢 PASS | 검증 실패와 제출 중 화면, 비활성 조건 | ✅ 버튼은 `submitting`일 때만 꺼집니다. | 🔗 [보기](docs/보고서.md#폼-검증과-제출-중-화면) |
| 5 | 🔴 FAIL | 배포 실행 증거 | ✅ ⚠️ **아직 다 채우지 못했습니다.** 날짜별 기록은 넣었지만, 지금은 DB 연결이 실패해 CRUD를 다시 확인해야 합니다. 화면 캡처도 복구 뒤에 넣습니다. | 🔗 [보기](docs/보고서.md#배포-실행-증거) |
| 6 | 🔴 FAIL | 훅을 뺀 이유 | ✅ 불러오기와 상태 관리를 화면 표시와 분리해, 화면마다 같은 코드를 쓰지 않습니다. | 🔗 [보기](docs/보고서.md#커스텀-훅을-분리한-이유) |
| 7 | 🟢 PASS | 폴더별 역할 | ✅ `pages`·`components`·`hooks`·`lib` 역할을 한 줄씩 적었습니다. | 🔗 [보기](docs/보고서.md#폴더-책임) |
| 8 | 🟢 PASS | 재사용 기준 사례 | ✅ `QuizCard`는 목록·상세·미리보기에서 씁니다. | 🔗 [보기](docs/보고서.md#컴포넌트를-나눈-기준과-사용처) |
| 9 | 🟢 PASS | 공통 상태 UI 사용처 | ✅ 사용처 표를 참고하세요. | 🔗 [보기](docs/보고서.md#컴포넌트를-나눈-기준과-사용처) |
| 10 | 🔴 FAIL | 데이터 로직과 화면 로직을 분리한 이유 | ✅ 화면은 '무엇을 보여 줄지', 훅은 '언제 불러오고 상태가 무엇인지'를 맡습니다. | 🔗 [보기](docs/보고서.md#커스텀-훅을-분리한-이유) |
| 11 | 🟢 PASS | 상태가 부모·자식 중 어디에 있는지 | ✅ 값별 위치 표를 넣었습니다. | 🔗 [보기](docs/보고서.md#state의-위치) |
| 12 | 🟢 PASS | 의존성이 바뀌어 다시 실행되는 사례 | ✅ `id` 변경, 다시 시도는 재실행. 검색어 입력은 아닙니다. | 🔗 [보기](docs/보고서.md#useeffect가-다시-실행되는-사례) |
| 13 | 🟢 PASS | 성공·실패·빈 분기 | ✅ 목록 화면의 분기 코드를 넣었습니다. | 🔗 [보기](docs/보고서.md#성공실패빈-상태-분기-목록) |
| 14 | 🟢 PASS | 상태가 바뀌는 컴포넌트 위치 | ✅ 값별로 어느 파일에 있는지 적었습니다. | 🔗 [보기](docs/보고서.md#state의-위치) |
| 15 | 🟢 PASS | 이동·상태 변경·렌더링 순서 | ✅ 함수 이름을 붙인 6단계로 적었습니다. | 🔗 [보기](docs/보고서.md#등록-흐름-이벤트--상태--화면) |
| 16 | 🔴 FAIL | Supabase 선택 이유와 어려움 | ✅ 표 데이터와 `check` 규칙, 서버 없이 CRUD. 어려움은 DB 주소 조회 실패 등 4건. | 🔗 [보기](docs/보고서.md#supabase를-고른-이유), [문제 사례](docs/보고서.md#연동하면서-겪은-문제와-챙긴-것) |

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

> 화면에서는 만들기·수정·삭제에 로그인이 필요하지만, 과제용이라 DB 권한(RLS)은 누구나 읽고 쓸 수 있게 둡니다. 실제 개인정보나 실제 행사 정답은 넣지 마세요.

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

## 화면 주소와 화면 파일 대응표

주소(라우트), 그 주소가 여는 화면 파일, 데이터를 불러오는 훅, 화면이 가지는 상태를 한 표에 모았습니다. 상태 열의 "로딩/오류/빈"은 [Loading](src/components/Loading.jsx), [ErrorState](src/components/ErrorState.jsx), [EmptyState](src/components/EmptyState.jsx)로 그립니다. 라우트 정의는 [src/App.jsx](src/App.jsx)에 있습니다.

| 주소 | 화면 파일 | 데이터 훅 | 화면 상태 | 로그인 |
|---|---|---|---|---|
| `/` | [HomePage](src/pages/HomePage.jsx) | | | 필요 없음 |
| `/quizzes` | [QuizListPage](src/pages/QuizListPage.jsx) | `useQuizzes` | 로딩, 오류+다시 시도, 빈 목록, 검색 결과 없음 | 필요 없음 |
| `/quizzes/:id` | [QuizDetailPage](src/pages/QuizDetailPage.jsx) | `useQuiz` | 로딩, 오류, 없는 퀴즈, 삭제 중, 삭제 실패 | 보기는 필요 없음, 수정·삭제 버튼은 로그인해야 보임 |
| `/quizzes/new` | [QuizNewPage](src/pages/QuizNewPage.jsx) | | 입력 오류, 저장 중 | 필요 |
| `/quizzes/:id/edit` | [QuizEditPage](src/pages/QuizEditPage.jsx) | `useQuiz` | 로딩, 입력 오류, 저장 중 | 필요 |
| `/login` | [LoginPage](src/pages/LoginPage.jsx) | | 로그인 확인 중, 확인하는 중 | |
| `/about` | [AboutPage](src/pages/AboutPage.jsx) | | | 필요 없음 |
| 그 밖의 주소 | [NotFoundPage](src/pages/NotFoundPage.jsx) | | 404 | |

## 로딩 상태와 제출 중 상태

| 상황 | 화면 | 코드 |
|---|---|---|
| 목록·상세·수정 화면에서 데이터를 불러오는 중 | 돌아가는 표시와 "불러오는 중입니다…" (`role="status"`) | [Loading](src/components/Loading.jsx), [QuizListPage](src/pages/QuizListPage.jsx) |
| 불러오기 실패 | 안내 문구와 "다시 시도" 버튼 | [ErrorState](src/components/ErrorState.jsx) |
| 퀴즈 등록·수정 저장 중 | 제출 버튼이 **비활성**이 되고 "저장하는 중…"으로 바뀜 (두 번 눌러도 한 번만 저장) | [QuizForm](src/components/QuizForm.jsx) |
| 로그인·회원가입 확인 중 | 버튼 비활성, "확인하는 중…" | [LoginPage](src/pages/LoginPage.jsx) |
| 삭제 중 | 삭제 버튼 비활성, "삭제하는 중…" | [QuizDetailPage](src/pages/QuizDetailPage.jsx) |

## 삭제 흐름과 결과 화면

1. 퀴즈 상세 화면에서 로그인한 사용자가 **삭제**를 누르면 "퀴즈를 삭제할까요?" 확인창이 뜹니다. 취소하면 아무 일도 없습니다.
2. 확인하면 버튼이 "삭제하는 중…"으로 바뀌고 비활성이 됩니다.
3. 성공하면 "삭제했습니다." 알림과 함께 **퀴즈 목록(`/quizzes`)으로 이동**합니다. 마지막 퀴즈를 지웠다면 빈 목록 안내("첫 퀴즈 만들기")가 보입니다.
4. 실패하면 상세 화면에 "삭제에 실패했습니다. 다시 시도하세요."가 보이고 버튼이 다시 켜집니다.
5. 지운 퀴즈의 주소로 다시 들어가면 "찾는 퀴즈가 없습니다."(목록으로 버튼)가 보입니다.

자동 검사 기록에는 "삭제 실패 표시", "삭제 알림", "삭제 후 목록으로, 빈 목록", "지운 퀴즈 주소"가 통과로 남아 있습니다 → [docs/verification.md](docs/verification.md#브라우저-검사). 2026-12-12(로그인 기능을 넣기 전)에는 배포 주소에서도 만들기·수정·삭제를 확인했습니다.

## 배포 주소 접속 확인

배포 URL: https://quiz-maker-1-2.vercel.app (Vercel). 2026-12-15 20:25(한국 시각)에 명령으로 접속해 확인한 결과입니다. 자세한 기록은 [docs/verification.md](docs/verification.md#2026-12-15-배포-주소-접속-확인).

> 사전평가를 요청할 때 프로젝트 URL은 이 저장소(`https://github.com/80gina/quiz-maker-1-2`)입니다.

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

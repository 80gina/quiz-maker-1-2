# 1-2 실행 기록

## 빌드 (npm run build)

```text

> quiz-maker-1-2@1.0.0 build
> vite build

vite v8.4.2 building client environment for production...
transforming...
✓ 91 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.40 kB │ gzip:  0.29 kB
dist/assets/index-R7EOf7Ao.css    3.47 kB │ gzip:  1.34 kB
dist/assets/index-DgtQrG_s.js   280.85 kB │ gzip: 89.44 kB

✓ built in 608ms
```

## 브라우저 검사

실제 Supabase가 아니라, 같은 모양으로 응답하는 가짜 서버를 Playwright로 흉내 내어 검사했습니다. 실제 Supabase 연결과 배포 환경 검사는 아래 "배포 주소 검사"에 따로 적었습니다.

```text
통과 빈 목록 안내
통과 필수값 오류 3개 표시
통과 검증 실패 때 서버 요청 없음
통과 입력하면 미리보기가 바뀜
통과 저장 실패가 화면에 표시
통과 실패 후 입력값 유지
통과 제출 중 버튼 비활성화
통과 등록 성공 알림
통과 등록 후 상세로 이동
통과 오답 표시
통과 정답 표시(띄어쓰기 무시)
통과 힌트 보기
통과 상세 주소를 새로고침해도 열림
통과 수정 폼에 기존 값
통과 수정 알림
통과 원격 데이터가 수정됨
통과 목록에 보임
통과 검색 결과 없음 안내
통과 유형 필터
통과 카드를 누르면 상세
통과 삭제 실패 표시
통과 삭제 알림
통과 삭제 후 목록으로, 빈 목록
통과 지운 퀴즈 주소
통과 로딩 표시
통과 불러오기 실패 안내
통과 다시 시도하면 복구
통과 홈
통과 소개 화면
통과 없는 주소는 404 화면
통과 너비 3종에서 넘침 검사 끝
통과 자바스크립트 오류 없음
통과 배포판에 환경변수가 없으면 연습 모드가 아니라 오류
=== 통과 33, 실패 0 []
```

## 배포 주소 검사

대상은 https://quiz-maker-1-2.vercel.app (Vercel, 실제 Supabase 연결)이고, Playwright + Microsoft Edge로 검사했습니다. 시험용 퀴즈는 검사 끝에 삭제했습니다.

```text
연습 모드 안내 보임: False
실제 DB 퀴즈: True True
만들기 성공
수정 성공
삭제 성공, 남은 시험 글: 0
상세 새로고침 성공
375 가로 넘침: False
최종 오류: []
```

## 2026-12-15 배포 주소 접속 확인

사전평가의 "배포 URL과 원격 접속 증거가 없다"는 지적에 대한 기록입니다. 2026-12-15 20:25(한국 시각)에 `curl`로 접속했습니다. 이 명령은 화면을 눌러 보지는 못하므로, 화면 동작은 위 "배포 주소 검사"(Playwright)를 기준으로 봅니다.

```text
$ curl -sI https://quiz-maker-1-2.vercel.app/
HTTP/1.1 200 OK
Date: Tue, 15 Dec 2026 11:25:36 GMT
Server: Vercel

$ curl -s -o /dev/null -w "%{http_code} %{content_type}" https://quiz-maker-1-2.vercel.app/
200 text/html; charset=utf-8
$ (같은 명령) /quizzes
200 text/html; charset=utf-8
$ (같은 명령) /quizzes/new
200 text/html; charset=utf-8
$ (같은 명령) /about
200 text/html; charset=utf-8
$ (같은 명령) /login
200 text/html; charset=utf-8
$ (같은 명령) /no-such-page
200 text/html; charset=utf-8
```

- 모든 주소가 200으로 `index.html`을 돌려주는 것은 [vercel.json](../vercel.json)의 `rewrites` 때문입니다. 주소를 직접 쳐도(새로고침해도) 화면이 열리고, 어떤 화면을 보여 줄지는 브라우저의 React Router가 정합니다. 그래서 없는 주소(`/no-such-page`)도 서버는 200이고 **404 화면은 앱이 그립니다**(위 "없는 주소는 404 화면" 검사).
- 받은 HTML에 `<title>영드림 퀴즈 공방</title>`과 `/assets/index-….js`가 있어 배포 파일이 실제로 서비스되고 있습니다.

## 2026-12-16 배포 화면 확인 (읽기만)

`python scripts/check_deploy.py` 실행 결과입니다(긴 줄은 줄임). **목록을 불러오지 못했습니다.** Supabase 프로젝트 주소가 DNS에서 조회되지 않았습니다. 원인과 조치는 [보고서](보고서.md#연동하면서-겪은-문제와-챙긴-것)를 보세요.

```text
확인 시각: 2026-12-16 21:40 / 대상: https://quiz-maker-1-2.vercel.app
[목록] 퀴즈 목록 / … / 요청에 실패했습니다. 다시 시도하세요. / 다시 시도
  Supabase 응답: 없음
  Supabase 요청 실패: ['net::ERR_NAME_NOT_RESOLVED']
  연습 모드 안내: 없음
[/quizzes/new 를 로그인 없이] /login
[없는 주소] 404 · 없는 주소입니다.
쓰기 요청: 없음
자바스크립트 오류: 없음
```


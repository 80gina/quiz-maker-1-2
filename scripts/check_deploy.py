"""배포 주소를 로그인 없이 읽기만 확인한다. 아무것도 쓰거나 지우지 않는다.

사용법: python scripts/check_deploy.py  (playwright, Microsoft Edge 필요)
화면은 docs/images/ 에 저장한다.
"""
from datetime import datetime
from pathlib import Path

from playwright.sync_api import sync_playwright

URL = "https://quiz-maker-1-2.vercel.app"
SHOTS = Path(__file__).resolve().parent.parent / "docs" / "images"
SHOTS.mkdir(parents=True, exist_ok=True)


def settle(page):
    page.wait_for_load_state("networkidle")
    # 데이터를 불러오는 화면은 성공하든 실패하든 끝날 때까지 기다린다
    page.wait_for_function("!document.body.innerText.includes('불러오는 중')", timeout=60000)


def text(page):
    return " / ".join(line.strip() for line in page.inner_text("main").splitlines() if line.strip())


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    page = browser.new_page(viewport={"width": 1100, "height": 800})
    errors = []
    failed = []
    page.on("requestfailed", lambda r: failed.append(r.failure) if "supabase" in r.url else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    calls = []
    page.on("response", lambda r: calls.append(f"{r.request.method} {r.status}") if "/rest/v1/quizzes" in r.url else None)

    print("확인 시각:", datetime.now().strftime("%Y-%m-%d %H:%M"), "/ 대상:", URL)

    page.goto(f"{URL}/quizzes")
    settle(page)
    page.screenshot(path=SHOTS / "deploy-1-list.png")
    print("[목록]", text(page)[:200])
    print("  Supabase 응답:", calls or "없음")
    print("  Supabase 요청 실패:", sorted(set(failed)) or "없음")
    print("  연습 모드 안내:", "있음" if "연습 모드" in page.inner_text("body") else "없음")

    links = page.locator("main a[href^='/quizzes/']")
    hrefs = [links.nth(i).get_attribute("href") for i in range(links.count())]
    hrefs = [h for h in hrefs if not h.endswith(("/new", "/edit"))]
    if hrefs:
        page.goto(URL + hrefs[0])
        settle(page)
        print("[상세]", text(page)[:200])
        print("  삭제 버튼(로그인 전):", "보임" if page.get_by_role("button", name="삭제").count() else "안 보임")
        box = page.locator("main input[type=text], main input:not([type])").first
        if box.count():
            box.fill("틀린 답")
            page.get_by_role("button", name="정답 확인").click()
            page.wait_for_timeout(300)
            print("[오답 입력]", text(page)[-120:])
        page.screenshot(path=SHOTS / "deploy-2-detail.png")

    page.goto(f"{URL}/quizzes/new")
    settle(page)
    page.screenshot(path=SHOTS / "deploy-3-protected.png")
    print("[/quizzes/new 를 로그인 없이]", page.url.replace(URL, ""), "|", text(page)[:100])

    page.goto(f"{URL}/no-such-page")
    settle(page)
    print("[없는 주소]", text(page)[:100])

    print("쓰기 요청:", [c for c in calls if not c.startswith(("GET", "OPTIONS"))] or "없음")
    print("자바스크립트 오류:", errors or "없음")
    browser.close()

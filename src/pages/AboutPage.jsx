export default function AboutPage() {
  return (
    <section className="card">
      <h1>소개</h1>
      <p>영드림스터디카페의 방탈출형 퀴즈 이벤트를 준비하는 도구입니다.</p>
      <ul>
        <li>🖼️ 이미지 퀴즈: 사진을 보고 답을 찾습니다.</li>
        <li>📷 카메라 퀴즈: 카페 안의 물건을 찾아 찍고 답합니다.</li>
        <li>🔳 QR 퀴즈: 숨겨진 QR 코드를 찾아 단어를 알아냅니다.</li>
      </ul>
      <p>React, React Router, Supabase로 만들었습니다.</p>
    </section>
  );
}

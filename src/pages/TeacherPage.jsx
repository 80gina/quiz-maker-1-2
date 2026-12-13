import Button from "../components/Button.jsx";
import { ADVENTURE, DEEP_MISSIONS } from "../data/adventure.js";

// 선생님용: 장소 카드 인쇄와 정답표. 로그인해야 열린다.
export default function TeacherPage() {
  const { stations, final } = ADVENTURE;
  return (
    <section className="stack">
      <div className="noprint stack">
        <h1>선생님용 준비</h1>
        <div className="card">
          <ul>
            <li>인쇄하면 아래 장소 카드 8장만 나옵니다. 오려서 해당 장소에 붙입니다.</li>
            <li>안전한 범위를 미리 정하고 차도, 물가, 높은 곳은 피합니다.</li>
            <li>모둠당 휴대전화 1대로 방탈출의 "느루 대모험"을 엽니다.</li>
          </ul>
          <div className="actions"><Button onClick={() => window.print()}>장소 카드 인쇄</Button></div>
        </div>
        <div className="card">
          <h2>정답표</h2>
          <table className="answers">
            <thead><tr><th>장소</th><th>숫자</th><th>정답</th><th>조각</th></tr></thead>
            <tbody>
              {stations.map((s) => (
                <tr key={s.code}><td>{s.icon} {s.place}</td><td>{s.code}</td><td>{s.answer[0]}</td><td>{s.piece}</td></tr>
              ))}
            </tbody>
          </table>
          <p>1부 마지막 문장: <b>{final.answer}</b></p>
          <p>2부 정답: {DEEP_MISSIONS.map((m) => m.answers[0]).join(" / ")}</p>
        </div>
      </div>
      <div className="cards">
        {stations.map((s) => (
          <div className="place-card" key={s.code}>
            <span>{s.icon}</span>
            <p>느루의 기억이 여기 있어요</p>
            <p className="count">{s.place}</p>
            <strong>{s.code}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

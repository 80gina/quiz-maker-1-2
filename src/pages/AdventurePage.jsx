import { useState } from "react";
import Button from "../components/Button.jsx";
import Field from "../components/Field.jsx";
import MazeMap from "../components/MazeMap.jsx";
import MissionPanel from "../components/MissionPanel.jsx";
import { DrawBox, PhotoBox } from "../components/Observation.jsx";
import Talk from "../components/Talk.jsx";
import { ADVENTURE, DEEP_MISSIONS } from "../data/adventure.js";
import { useAdventure } from "../hooks/useAdventure.js";
import { isCorrect } from "../lib/quizRules.js";

const { intro, stations, final, ending } = ADVENTURE;

function Start({ game }) {
  const [team, setTeam] = useState("");
  const [place, setPlace] = useState("forest");
  const submit = (event) => {
    event.preventDefault();
    if (team.trim()) game.update({ team: team.trim(), place, phase: "intro" });
  };
  return (
    <form className="card stack" onSubmit={submit}>
      <p>1부에서 느루의 기억 8개를 찾고, 2부에서 뿌리의 미로를 지나 나무를 되살립니다. 약 60분.</p>
      <Field label="모둠 이름" name="team" maxLength={20} value={team} onChange={(e) => setTeam(e.target.value)} />
      <fieldset className="places">
        <legend>어디에서 하나요?</legend>
        <label><input type="radio" name="place" checked={place === "forest"} onChange={() => setPlace("forest")} />
          🌳 숲에서 (장소 카드를 찾아다니고 사진을 찍어요)</label>
        <label><input type="radio" name="place" checked={place === "class"} onChange={() => setPlace("class")} />
          🏫 교실에서 (카드와 사진 없이 기록만 해요)</label>
      </fieldset>
      <div className="actions"><Button type="submit">이야기 시작하기</Button></div>
    </form>
  );
}

function Station({ game, index, onBack }) {
  const { state } = game;
  const station = stations[index];
  const forest = state.place === "forest";
  const [code, setCode] = useState("");
  const [wrongCode, setWrongCode] = useState(false);
  const solved = state.done[index];
  const open = !forest || state.opened[index] || solved;
  const note = state.notes[index] ?? "";
  const image = state.images[index];
  const needsImage = station.draw || (station.photo && forest);
  const observed = note.trim() && (!needsImage || image);

  if (!open) {
    const submit = (event) => {
      event.preventDefault();
      if (code.trim() === station.code) game.put("opened", index, true);
      else setWrongCode(true);
    };
    return (
      <form className="card stack" onSubmit={submit}>
        <h2>{station.icon} {station.place}</h2>
        <p>이 장소를 찾아가 카드의 숫자 4개를 넣으세요.</p>
        <Field label="장소 카드 숫자" name="code" inputMode="numeric" maxLength={4} value={code}
          onChange={(e) => { setCode(e.target.value); setWrongCode(false); }} />
        {wrongCode && <p className="result result--no" role="alert">숫자가 달라요. 카드를 다시 확인해요.</p>}
        <div className="actions">
          <Button type="submit">미션 열기</Button>
          <Button variant="ghost" onClick={onBack}>지도로</Button>
        </div>
      </form>
    );
  }

  return (
    <div className="stack">
      <h2>{station.icon} {station.title}</h2>
      <Talk lines={station.story} />
      <div className="card stack">
        <h3>관찰 미션</h3>
        <p>{station.task}</p>
        {!forest && <p className="count">교실에서는 기억이나 상상으로 적어도 좋아요.</p>}
        {station.photo && <PhotoBox value={image} onChange={(v) => game.put("images", index, v)} />}
        {station.draw && <DrawBox value={image} onChange={(v) => game.put("images", index, v)} />}
        <Field label="관찰 기록" name="note" as="textarea" maxLength={200} placeholder={station.placeholder}
          value={note} onChange={(e) => game.put("notes", index, e.target.value)} />
      </div>
      {solved && <p className="card">🔓 풀었어요. 얻은 조각: <b>{station.piece}</b></p>}
      {!solved && !observed && <p className="count">관찰 기록{needsImage ? (station.draw ? "과 그림" : "과 사진") : ""}을 남기면 자물쇠가 나타나요.</p>}
      {!solved && observed && (
        <MissionPanel number={index + 1} total={stations.length} onHint={game.useHint}
          mission={{ title: "기억의 자물쇠", question: station.question, answers: station.answer, hint: station.hints.join(" ") }}
          onSolve={() => { game.put("done", index, true); onBack(); }} />
      )}
      <Button variant="ghost" onClick={onBack}>지도로 돌아가기</Button>
    </div>
  );
}

function Memories({ game }) {
  const { state } = game;
  const [selected, setSelected] = useState(null);
  const count = stations.filter((_, i) => state.done[i]).length;

  if (selected !== null) return <Station game={game} index={selected} onBack={() => setSelected(null)} />;

  return (
    <div className="game">
      <div className="game__side stack">
        <p className="count">1부 · {state.team} 모둠 · 기억 {count}/{stations.length}</p>
        <p className="letters">
          {stations.map((s, i) => <b key={s.code}>{state.done[i] ? s.piece : "?"}</b>)}
        </p>
        <div className="stations">
          {stations.map((s, i) => (
            <button type="button" key={s.code} className={state.done[i] ? "station station--done" : "station"}
              onClick={() => setSelected(i)}>
              <span>{state.done[i] ? "✅" : s.icon}</span>{s.place}
            </button>
          ))}
        </div>
        {count === stations.length && (
          <MissionPanel number={stations.length} total={stations.length} onHint={game.useHint}
            mission={{ title: "기억 맞추기", question: "조각 8개의 순서를 바꿔 바른 문장으로 느루에게 말해 주세요.", answers: [final.answer], hint: final.hints.join(" ") }}
            onSolve={() => game.update({ phase: "bridge" })} />
        )}
      </div>
      <MazeMap total={stations.length} step={count} />
    </div>
  );
}

function Deep({ game }) {
  const { state } = game;
  const mission = DEEP_MISSIONS[state.deep];
  if (!mission) return null;
  return (
    <div className="game">
      <div className="game__side stack">
        <p className="count">2부 · 뿌리의 미로</p>
        <MissionPanel key={mission.id} mission={mission} number={state.deep + 1} total={DEEP_MISSIONS.length}
          onHint={game.useHint} onSolve={() => {
            game.solveDeep();
            if (state.deep + 1 >= DEEP_MISSIONS.length) game.update({ finishedAt: Date.now(), phase: "end" });
          }} />
      </div>
      <MazeMap total={DEEP_MISSIONS.length} step={state.deep} />
    </div>
  );
}

function Ending({ game, onRestart }) {
  const { state } = game;
  const minutes = Math.max(1, Math.round((state.finishedAt - state.startedAt) / 60000));
  return (
    <div className="stack">
      <Talk lines={ending} />
      <div className="card certificate" role="status">
        <img src="/game/tree.webp" alt="다시 살아난 큰 나무" />
        <h2>느루 숲 지킴이 임명장</h2>
        <p className="certificate__team">{state.team} 모둠</p>
        <p>느루의 기억을 모두 찾고 뿌리의 미로를 지나 나무를 되살렸기에 숲 지킴이로 임명합니다.</p>
        <p className="count">걸린 시간 약 {minutes}분 · 힌트 {state.hints}번</p>
      </div>
      <div className="card">
        <h2>우리 모둠 숲 기록</h2>
        <div className="album">
          {stations.map((s, i) => (
            <figure key={s.code}>
              {state.images[i] && <img src={state.images[i]} alt={s.title} />}
              <figcaption><b>{s.icon} {s.title}</b><br />{state.notes[i]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="actions noprint">
        <Button onClick={() => window.print()}>인쇄하거나 PDF로 저장</Button>
        <Button variant="ghost" onClick={onRestart}>처음부터 다시</Button>
      </div>
    </div>
  );
}

export default function AdventurePage() {
  const game = useAdventure();
  const { state, full, reset, update } = game;
  const restart = () => {
    if (window.confirm("지금까지의 기록과 사진이 모두 지워져요. 다시 시작할까요?")) reset();
  };

  return (
    <section className="adventure">
      <h1>🌳 느루의 잃어버린 나이테</h1>
      {full && <p className="result result--no" role="alert">저장 공간이 부족해요. 새로 고치면 일부가 사라질 수 있어요.</p>}
      {state.phase === "start" && <Start game={game} />}
      {state.phase === "intro" && (
        <div className="stack">
          <Talk lines={intro} />
          <Button onClick={() => update({ phase: "memories", startedAt: Date.now() })}>출발!</Button>
        </div>
      )}
      {state.phase === "memories" && <Memories game={game} />}
      {state.phase === "bridge" && (
        <div className="stack">
          <Talk lines={[
            ["느루", "아… 이제 모두 생각났다. 고맙구나."],
            ["톡톡이", "그런데 뿌리가 아직 잠들어 있어요. 뿌리의 미로를 지나 마지막으로 깨워 주세요!"],
          ]} />
          <Button onClick={() => update({ phase: "deep" })}>2부: 뿌리의 미로로</Button>
        </div>
      )}
      {state.phase === "deep" && <Deep game={game} />}
      {state.phase === "end" && <Ending game={game} onRestart={restart} />}
      <div className="actions noprint">
        <Button to="/game" variant="ghost">다른 코스</Button>
        {state.phase !== "start" && state.phase !== "end" && <Button variant="ghost" onClick={restart}>처음부터</Button>}
      </div>
    </section>
  );
}

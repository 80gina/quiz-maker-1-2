// 뿌리 미로 그림(1024×1536) 위 문제 칸의 가운데 좌표
const SPOTS = [
  [248, 419], [600, 419], [810, 597], [269, 628], [492, 772], [229, 836],
  [812, 888], [472, 998], [266, 1157], [724, 1169], [511, 1316],
];

export const MAX_STATIONS = SPOTS.length;

export default function MazeMap({ total, step }) {
  return (
    <div className="maze">
      <img src="/game/maze.webp" alt="뿌리의 미로: 출발에서 도착까지 문제 칸을 차례로 지나는 지도" width="1024" height="1536" />
      {SPOTS.map(([x, y], index) => {
        const state = index >= total ? "off" : index < step ? "done" : index === step ? "now" : "locked";
        const label = { off: "", done: `✔ ${index + 1}`, now: `▶ ${index + 1}`, locked: `🔒 ${index + 1}` }[state];
        return (
          <span key={`${x}-${y}`} className={`maze__spot maze__spot--${state}`} aria-current={state === "now" ? "step" : undefined}
            style={{ left: `${(x / 1024) * 100}%`, top: `${(y / 1536) * 100}%` }}>
            {label}
          </span>
        );
      })}
    </div>
  );
}

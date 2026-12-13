const FACES = {
  느루: (
    <>
      <circle cx="23" cy="19" r="17" fill="#5c8a45" />
      <rect x="15" y="22" width="16" height="22" rx="5" fill="#8a5a2b" />
      <path d="M18 30h3M25 30h3M20 37q3 2 6 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  ),
  톡톡이: (
    <>
      <circle cx="21" cy="24" r="16" fill="#3b4a5a" />
      <path d="M10 12q11-12 22 0z" fill="#c8402f" />
      <circle cx="25" cy="21" r="4" fill="#fff" />
      <circle cx="26" cy="21" r="2" fill="#000" />
      <path d="M34 24l12 4-12 3z" fill="#e0a030" />
    </>
  ),
};

// 등장인물이 보낸 메시지들
export default function Talk({ lines }) {
  return (
    <div className="talk-list">
      {lines.map(([who, text]) => (
        <div className="talk" key={text}>
          <svg viewBox="0 0 46 46" width="46" height="46" aria-hidden="true">{FACES[who]}</svg>
          <p className="talk__bubble"><b>{who}</b>{text}</p>
        </div>
      ))}
    </div>
  );
}

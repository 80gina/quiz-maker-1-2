import { useEffect, useRef } from "react";
import Button from "./Button.jsx";

// 사진은 인터넷으로 보내지 않고, 작게 줄여 이 기기에만 둔다
function shrink(image) {
  const scale = Math.min(1, 480 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.7);
}

export function PhotoBox({ value, onChange }) {
  const input = useRef(null);
  const pick = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      onChange(shrink(image));
      URL.revokeObjectURL(url);
    };
    image.src = url;
  };

  return (
    <div className="stack">
      <Button variant="ghost" onClick={() => input.current.click()}>📷 사진 찍기</Button>
      <input ref={input} type="file" accept="image/*" capture="environment" onChange={pick} hidden />
      {value && <img className="photo" src={value} alt="찍은 사진" />}
    </div>
  );
}

const WIDTH = 500;
const HEIGHT = 300;

export function DrawBox({ value, onChange }) {
  const ref = useRef(null);
  const drawing = useRef(false);

  const paint = (image) => {
    const pen = ref.current.getContext("2d");
    pen.fillStyle = "#d9bd92";
    pen.fillRect(0, 0, WIDTH, HEIGHT);
    if (image) pen.drawImage(image, 0, 0, WIDTH, HEIGHT);
  };

  useEffect(() => {
    paint();
    if (!value) return;
    const image = new Image();
    image.onload = () => paint(image);
    image.src = value;
    // 처음 열 때 한 번만 저장된 그림을 불러온다
  }, []);

  const point = (event) => {
    const box = ref.current.getBoundingClientRect();
    return [(event.clientX - box.left) * (WIDTH / box.width), (event.clientY - box.top) * (HEIGHT / box.height)];
  };
  const start = (event) => {
    drawing.current = true;
    ref.current.setPointerCapture(event.pointerId);
    const pen = ref.current.getContext("2d");
    Object.assign(pen, { strokeStyle: "#5a3411", lineWidth: 5, lineCap: "round" });
    pen.beginPath();
    pen.moveTo(...point(event));
  };
  const move = (event) => {
    if (!drawing.current) return;
    const pen = ref.current.getContext("2d");
    pen.lineTo(...point(event));
    pen.stroke();
  };
  const finish = () => {
    if (!drawing.current) return;
    drawing.current = false;
    onChange(ref.current.toDataURL("image/jpeg", 0.7));
  };

  return (
    <div className="stack">
      <canvas ref={ref} className="drawing" width={WIDTH} height={HEIGHT} aria-label="뿌리를 그리는 칸"
        onPointerDown={start} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish} />
      <Button variant="ghost" onClick={() => { paint(); onChange(""); }}>지우고 다시 그리기</Button>
    </div>
  );
}

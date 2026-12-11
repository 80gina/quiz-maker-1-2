// 이름표 + 입력칸 + 오류 메시지 묶음. as 로 input, textarea, select 를 고른다
export default function Field({ label, name, error, as: Control = "input", children, ...rest }) {
  const errorId = `${name}-error`;
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Control id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} {...rest}>
        {children}
      </Control>
      {error && <p className="field__error" id={errorId}>{error}</p>}
    </div>
  );
}

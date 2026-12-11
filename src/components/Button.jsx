import { Link } from "react-router-dom";

// to 가 있으면 링크, 없으면 버튼이 된다
export default function Button({ to, variant = "primary", type = "button", children, ...rest }) {
  const className = `button button--${variant}`;
  if (to) return <Link to={to} className={className} {...rest}>{children}</Link>;
  return <button type={type} className={className} {...rest}>{children}</button>;
}

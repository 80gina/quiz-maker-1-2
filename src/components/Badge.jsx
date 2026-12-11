export default function Badge({ tone = "plain", children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

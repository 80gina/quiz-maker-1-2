import Button from "../components/Button.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function NotFoundPage() {
  return (
    <EmptyState message="404 · 없는 주소입니다.">
      <Button to="/">처음으로</Button>
    </EmptyState>
  );
}

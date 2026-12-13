import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./AuthProvider.jsx";
import Loading from "./Loading.jsx";

// 로그인하지 않으면 로그인 화면으로 보내고, 로그인한 뒤 원래 가려던 곳으로 돌려보낸다
export default function ProtectedRoute() {
  const { user, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <Loading label="로그인 확인 중입니다" />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

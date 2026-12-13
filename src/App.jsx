import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import QuizListPage from "./pages/QuizListPage.jsx";
import QuizDetailPage from "./pages/QuizDetailPage.jsx";
import QuizNewPage from "./pages/QuizNewPage.jsx";
import QuizEditPage from "./pages/QuizEditPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import GamePage from "./pages/GamePage.jsx";
import AdventurePage from "./pages/AdventurePage.jsx";
import TeacherPage from "./pages/TeacherPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/quizzes" element={<QuizListPage />} />
        <Route path="/quizzes/:id" element={<QuizDetailPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/quizzes/new" element={<QuizNewPage />} />
          <Route path="/quizzes/:id/edit" element={<QuizEditPage />} />
          <Route path="/game/teacher" element={<TeacherPage />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/game" element={<GamePage />} />
        <Route path="/game/adventure" element={<AdventurePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

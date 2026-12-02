import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import HomePage from "../pages/home/HomePage";
import LoginPage from "../pages/Login/LoginPage";
import RegisterPage from "../pages/Register/RegisterPage";

export default function AppRoute() {
  return (
    <Routes>
      {/* صفحات المصادقة (الهيدر والفوتر المصغّران) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* الصفحات العامة (الهيدر والفوتر الأساسيان) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/how-it-works" element={<HomePage />} />
        <Route path="/skills" element={<HomePage />} />
        <Route path="/hours-bank" element={<HomePage />} />
        <Route path="/seasons" element={<HomePage />} />
        <Route path="/membership" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
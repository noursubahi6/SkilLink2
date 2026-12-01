import { Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import HomePage from '../pages/home/HomePage';

function PlaceholderPage({ title }) {
  return (
    <div className="skillink-container py-section-y">
      <h1 className="text-2xl font-bold text-primary-blue">{title}</h1>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/how-it-works" element={<PlaceholderPage title="كيف يعمل؟" />} />
        <Route path="/skills" element={<PlaceholderPage title="استكشاف المهارات" />} />
        <Route path="/time-bank" element={<PlaceholderPage title="بنك الساعات" />} />
        <Route path="/seasons" element={<PlaceholderPage title="المواسم والمجموعات" />} />
        <Route path="/membership" element={<PlaceholderPage title="العضوية والباقات" />} />
        <Route path="/login" element={<PlaceholderPage title="تسجيل الدخول" />} />
        <Route path="/register" element={<PlaceholderPage title="إنشاء حساب" />} />
      </Route>
    </Routes>
  );
}
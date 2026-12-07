import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/home/HomePage";
import LoginPage from "../pages/login/LoginPage";
import RegisterPage from "../pages/register/Registerpage";
import ExploreSkillsPage from "../pages/skills/ExploreSkillsPage";
import ProfilePage from "../pages/profile/ProfilePage";
import MainLayout from "../components/layout/MainLayout";
import AuthLayout from "../components/layout/AuthLayout";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import MemberHomePage from "../pages/memberHome/MemberHomePage";
import DiscoverPartnersPage from "../pages/discover/DiscoverPartnersPage";
import PublicProfilePage from "../pages/profile/PublicProfilePage";
import SwapsRequestsPage from "../pages/requests/SwapsRequestsPage";
import AgreementDetailPage from "../pages/requests/AgreementDetailPage";
import DisputeDetailPage from "../pages/requests/DisputeDetailPage";
import PlansAndMembershipsPage from "../pages/membership/PlansAndMembershipsPage";
import CompanyRegisterPage from "../pages/companyRegister/CompanyRegisterPage";
import CompanyDashboardPage from "../pages/company/CompanyDashboardPage";
import HoursBankPage from "../pages/hoursBank/HoursBankPage";

function PlaceholderPage({ title, description }) {
  return (
    <div
      className="skillink-container py-section-y min-h-[45vh] bg-bg-neutral text-text-primary"
      dir="rtl"
    >
      <h1 className="text-2xl font-bold text-primary-blue mb-4">
        {title}
      </h1>

      {description && (
        <p className="text-sm text-text-secondary leading-8">
          {description}
        </p>
      )}
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* الصفحات العامة */}
        <Route path="/" element={<HomePage />} />

        <Route
          path="/how-it-works"
          element={
            <PlaceholderPage title="كيف يعمل؟" />
          }
        />

        {/* ميثاق الأمان */}
        <Route
          path="/safety-charter"
          element={
            <PlaceholderPage
              title="ميثاق الأمان والضمان"
              description="نعمل على توفير بيئة آمنة وموثوقة لتبادل المهارات والخبرات بين أعضاء المنصة."
            />
          }
        />

        {/* توافق مع الرابط القديم */}
        <Route
          path="/safety"
          element={
            <PlaceholderPage
              title="ميثاق الأمان والضمان"
              description="ميثاق الأمان والضمان لمنصة مهارة بمهارة."
            />
          }
        />

        {/* الأسئلة الشائعة */}
        <Route
          path="/faq"
          element={
            <PlaceholderPage title="الأسئلة الشائعة وقواعد التقييم" />
          }
        />

        {/* الشروط والخصوصية */}
        <Route
          path="/terms"
          element={
            <PlaceholderPage
              title="شروط الاستخدام وسياسة الخصوصية"
            />
          }
        />

        {/* الدعم الفني */}
        <Route
          path="/support"
          element={
            <PlaceholderPage
              title="تواصل مع فريق الدعم الفني"
              description="يمكنك التواصل معنا عبر البريد الإلكتروني support@maharah.community"
            />
          }
        />

        {/* صفحات العميل USER */}
        <Route element={<ProtectedRoute allowedRoles={["USER"]} />}>
          <Route path="/skills" element={<ExploreSkillsPage />} />
          <Route path="/disputes" element={<DisputeDetailPage />} />
          <Route
            path="/disputes/:disputeId"
            element={<DisputeDetailPage />}
          />
          <Route path="/requests" element={<SwapsRequestsPage />} />
          <Route
            path="/time-bank"
            element={<PlaceholderPage title="بنك الساعات" />}
          />
          <Route
            path="/seasons"
            element={<PlaceholderPage title="المواسم والمجموعات" />}
          />
          <Route
            path="/membership"
            element={<PlansAndMembershipsPage />}
          />
          <Route path="/dashboard" element={<MemberHomePage />} />
          <Route
            path="/agreements/:agreementId"
            element={<AgreementDetailPage />}
          />
          <Route path="/profile" element={<ProfilePage />} />
          <Route
            path="/users/:userId"
            element={<PublicProfilePage />}
          />
          <Route path="/discover" element={<DiscoverPartnersPage />} />
          <Route
            path="/profile/edit"
            element={<ProfilePage initialEditMode={true} />}
          />
        </Route>
        {/* الصفحات المشتركة بين العميل والشركة */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["USER", "COMPANY"]} />
          }
        >
          <Route
            path="/skills"
            element={<ExploreSkillsPage />}
          />

          <Route
            path="/requests"
            element={<SwapsRequestsPage />}
          />

          <Route
            path="/membership"
            element={<PlansAndMembershipsPage />}
          />

          <Route
            path="/discover"
            element={<DiscoverPartnersPage />}
          />

          <Route
            path="/time-bank"
            element={<HoursBankPage />}
          />

          <Route
            path="/hours-bank"
            element={<HoursBankPage />}
          />
        </Route>

        {/* صفحات العميل فقط */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["USER"]} />
          }
        >
          <Route
            path="/dashboard"
            element={<MemberHomePage />}
          />

          <Route
            path="/profile"
            element={<ProfilePage />}
          />

          <Route
            path="/profile/edit"
            element={<ProfilePage initialEditMode={true} />}
          />

          <Route
            path="/users/:userId"
            element={<PublicProfilePage />}
          />

          <Route
            path="/disputes"
            element={<DisputeDetailPage />}
          />

          <Route
            path="/disputes/:disputeId"
            element={<DisputeDetailPage />}
          />

          <Route
            path="/seasons"
            element={<PlaceholderPage title="المواسم والمجموعات" />}
          />

          <Route
            path="/agreements/:agreementId"
            element={<AgreementDetailPage />}
          />
        </Route>

        {/* صفحات الشركة */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["COMPANY"]} />
          }
        >
          <Route
            path="/company/dashboard"
            element={<CompanyDashboardPage />}
          />
        </Route>

        {/* صفحات الإدارة */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]} />
          }
        >
          <Route
            path="/admin"
            element={<PlaceholderPage title="لوحة الإدارة" />}
          />
        </Route>
      </Route>

      {/* صفحات تسجيل الدخول وإنشاء الحساب */}
      <Route element={<AuthLayout />}>
        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/register/company"
          element={<CompanyRegisterPage />}
        />

        {/* استعادة كلمة المرور */}
        <Route
          path="/forgot-password"
          element={
            <PlaceholderPage title="استعادة كلمة المرور" />
          }
        />
      </Route>

      {/* صفحة غير موجودة */}
      <Route
        path="*"
        element={
          <PlaceholderPage title="الصفحة غير موجودة" />
        }
      />
    </Routes>
  );
}
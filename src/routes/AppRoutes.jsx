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
        {/* الصفحات العامة */}
        <Route path="/" element={<HomePage />} />
        <Route path="/how-it-works" element={<PlaceholderPage title="كيف يعمل؟" />} />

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
        <Route element={<ProtectedRoute allowedRoles={["USER", "COMPANY"]} />}>
          <Route path="/skills" element={<ExploreSkillsPage />} />
          <Route path="/requests" element={<SwapsRequestsPage />} />
          <Route path="/membership" element={<PlansAndMembershipsPage />} />
        </Route>

        {/* صفحات العميل فقط */}
        <Route element={<ProtectedRoute allowedRoles={["USER"]} />}>
          <Route path="/dashboard" element={<MemberHomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/edit" element={<ProfilePage initialEditMode={true} />} />
          <Route path="/discover" element={<DiscoverPartnersPage />} />
          <Route path="/users/:userId" element={<PublicProfilePage />} />
          <Route path="/disputes" element={<DisputeDetailPage />} />
          <Route path="/disputes/:disputeId" element={<DisputeDetailPage />} />
          <Route path="/time-bank" element={<PlaceholderPage title="بنك الساعات" />} />
          <Route path="/seasons" element={<PlaceholderPage title="المواسم والمجموعات" />} />
          <Route path="/agreements/:agreementId" element={<AgreementDetailPage />} />
        </Route>

        {/* صفحات الشركة COMPANY */}
        <Route element={<ProtectedRoute allowedRoles={["COMPANY"]} />}>
          <Route path="/company/dashboard" element={<CompanyDashboardPage />} />
        </Route>

        {/* صفحات الإدارة ADMIN */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/admin" element={<PlaceholderPage title="لوحة الإدارة" />} />
        </Route>
      </Route>

      {/* صفحات تسجيل الدخول وإنشاء الحساب */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />

        {/* تسجيل حساب العميل */}
        <Route path="/register" element={<RegisterPage />} />

        {/* تسجيل حساب الشركة */}
        <Route path="/register/company" element={<CompanyRegisterPage />} />
      </Route>

      {/* صفحة غير موجودة */}
      <Route path="*" element={<PlaceholderPage title="الصفحة غير موجودة" />} />
    </Routes>
  );
}

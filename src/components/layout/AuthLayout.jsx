import { Outlet } from 'react-router-dom';
import AuthHeader  from '../shared/AuthHeader';
import AuthFooter  from '../shared/AuthFooter';


export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <AuthHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-8">
        <Outlet />
      </main>

      <AuthFooter />
    </div>
  );
}
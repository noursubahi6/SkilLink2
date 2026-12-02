import { Outlet } from 'react-router-dom';
import Header from '../shared/Header';
import Footer from '../shared/Footer';


export default function MainLayout() {
  return (
    <div className="min-h-dvh flex flex-col bg-bg-neutral text-text-primary">
      <Header />
      <main className="flex-1 w-full pt-[84px] lg:pt-[100px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
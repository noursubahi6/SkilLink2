import  { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useThemeStore } from './store/useThemeStore';

export default function App() {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <BrowserRouter>
      <div className="min-h-dvh bg-bg-neutral text-text-primary">
        <div className="skillink-container py-section-y">
          <h1 className="text-2xl font-bold text-primary-blue">
            تم تأسيس بنية Skil-Link بنجاح
          </h1>
        </div>
      </div>
    </BrowserRouter>
  );
}
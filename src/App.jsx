import  { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useThemeStore } from './store/useThemeStore';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
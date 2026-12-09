import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { useThemeStore } from "./store/useThemeStore";
import AppRoutes from "./routes/AppRoutes";
import faviconUrl from "./assets/logoo.svg";
import SplashScreen from "./components/ui/SplashScreen";

export default function App() {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  useEffect(() => {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = faviconUrl;
  }, []);

  return (
    <BrowserRouter>
    <SplashScreen />
      <AppRoutes />
    </BrowserRouter>
  );
}
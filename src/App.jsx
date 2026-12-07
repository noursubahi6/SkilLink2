import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { useThemeStore } from "./store/useThemeStore";
import AppRoutes from "./routes/AppRoutes";
import faviconUrl from "./assets/logoo.svg";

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
      <AppRoutes />
    </BrowserRouter>
  );
}
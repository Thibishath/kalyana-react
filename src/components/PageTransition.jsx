import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function PageTransition({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div
      key={pathname}
      style={{ animation: "pageFadeUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) both" }}
    >
      {children}
    </div>
  );
}

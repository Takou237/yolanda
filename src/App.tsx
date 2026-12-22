import { useEffect, useState } from "react";
import AdminApp from "./admin/AdminApp";
import PublicSite from "./components/PublicSite";
import { SiteContentProvider } from "./context/SiteContentContext";

function isAdminPath(pathname: string) {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(() => isAdminPath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setIsAdminRoute(isAdminPath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const exitAdminToSite = () => {
    window.history.pushState({}, "", "/");
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <SiteContentProvider>
      {isAdminRoute ? <AdminApp onExitToSite={exitAdminToSite} /> : <PublicSite />}
    </SiteContentProvider>
  );
}

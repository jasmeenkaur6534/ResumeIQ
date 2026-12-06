import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="shell">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />

      <main id="main" key={pathname} className="page-transition">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

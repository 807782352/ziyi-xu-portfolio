import { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import LanguageProvider from "./i18n/LanguageProvider";
import { useLanguage } from "./i18n/context";
import NavBar from "./pages/NavBar";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import Footer from "./pages/Footer";

/** Scrolls to the #section in the URL, or to the top when the page changes. */
function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) {
      window.scrollTo({ top: 0 });
      return;
    }
    // wait a frame so the target page has rendered
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location]);

  return null;
}

/** Keeps the tab title in the current language. */
function DocumentTitle() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = t.meta.title;
  }, [t]);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <DocumentTitle />
        <ScrollManager />
        <NavBar />
        <Routes>
          <Route path="/projects/:slug" element={<CaseStudy />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </Router>
    </LanguageProvider>
  );
}

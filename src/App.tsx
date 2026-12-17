import { useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import "@fontsource-variable/plus-jakarta-sans";
import "./styles/site.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ClientsPage from "./pages/ClientsPage";
import ServicesPage from "./pages/ServicesPage";
import BusinessPage from "./pages/BusinessPage";
import PricingPage from "./pages/PricingPage";
import PricingConfirmPage from "./pages/PricingConfirmPage";
import EngagePage from "./pages/EngagePage";
import ContactPage from "./pages/ContactPage";
import ErrorPage404 from "./pages/ErrorPage404";
import { usePageMeta } from "./lib/usePageMeta";

/**
 * On client-side navigation, start the new page at the top and move focus to
 * the main landmark so screen-reader and keyboard users land on the new
 * content (the default SPA behaviour leaves focus on the clicked link).
 */
function useRouteFocus() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) return;
    window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname, hash]);
}

function App() {
  usePageMeta();
  useRouteFocus();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/business" element={<BusinessPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/pricing/confirm" element={<PricingConfirmPage />} />
          <Route path="/engage" element={<EngagePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<ErrorPage404 />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;

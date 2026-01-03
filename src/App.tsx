import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { LeadProvider } from "./context/LeadContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import HowItWorks from "./pages/HowItWorks";
import Benefits from "./pages/Benefits";
import SuccessStory from "./pages/SuccessStory";
import { useEffect } from "react";

/* ------------------ Page Transition ------------------ */
function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------ Scroll To Top ------------------ */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // remove if you don't want smooth scroll
    });
  }, [pathname]);

  return null;
}

/* ------------------ App ------------------ */
export default function App() {
  return (
    <LeadProvider>
      <BrowserRouter>
        <ScrollToTop />

        <div className="min-h-screen flex flex-col">
          <Header />

          <main className="flex-grow">
            <Routes>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                }
              />

              <Route
                path="/products"
                element={
                  <PageTransition>
                    <Products />
                  </PageTransition>
                }
              />

              <Route
                path="/contact"
                element={
                  <PageTransition>
                    <Contact />
                  </PageTransition>
                }
              />

              <Route
                path="/how-it-works"
                element={
                  <PageTransition>
                    <HowItWorks />
                  </PageTransition>
                }
              />

              <Route
                path="/benefits"
                element={
                  <PageTransition>
                    <Benefits />
                  </PageTransition>
                }
              />

              <Route
                path="/success-story"
                element={
                  <PageTransition>
                    <SuccessStory />
                  </PageTransition>
                }
              />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </LeadProvider>
  );
}
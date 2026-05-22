import * as React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import CMSRouter from "./pages/admin/CMSRouter";

// Lazy pages
const Home       = React.lazy(() => import("./pages/Home"));
const Products   = React.lazy(() => import("./pages/Products"));
const Industries = React.lazy(() => import("./pages/Industries"));
const Engineering = React.lazy(() => import("./pages/Engineering"));

const Loader = () => (
  <div className="fixed inset-0 bg-primary flex items-center justify-center">
    <div className="w-16 h-1 bg-white/10 overflow-hidden relative">
      <div className="absolute inset-0 bg-secondary-container animate-[loading_1.5s_infinite]" />
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Toaster position="top-right" toastOptions={{ style: { fontFamily: "monospace", fontSize: 12 } }} />
      <Routes>
        {/* ── CMS Panel (no site shell) ── */}
        <Route path="/cms/*" element={<CMSRouter />} />

        {/* ── Public Site ── */}
        <Route
          path="/*"
          element={
            <div className="min-h-screen flex flex-col font-sans">
              <Navbar />
              <main className="flex-grow pt-20">
                <React.Suspense fallback={<Loader />}>
                  <Routes>
                    <Route path="/"            element={<Home />} />
                    <Route path="/products"    element={<Products />} />
                    <Route path="/industries"  element={<Industries />} />
                    <Route path="/engineering" element={<Engineering />} />
                  </Routes>
                </React.Suspense>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

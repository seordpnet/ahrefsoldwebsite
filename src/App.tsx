import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "motion/react";
import { Layout } from "./components/Layout";
import { Home } from "./vite-pages/Home";
import { Privacy } from "./vite-pages/Privacy";
import { TrustPage } from "./vite-pages/TrustPage";
import { BlogHub } from "./vite-pages/BlogHub";
import { ToolLandingPage } from "./vite-pages/ToolLandingPage";
import { DynamicPage } from "./vite-pages/DynamicPage";
import { CONSOLIDATED_REDIRECTS } from "./config/site";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HelmetProvider>
        <Router>
          <Layout>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Blog Hub & Individual Tool Pages */}
            <Route path="/blog" element={<BlogHub />} />
            <Route path="/tool/:slug" element={<ToolLandingPage />} />

            {/* Trust & Policy pages */}
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/how-it-works" element={<TrustPage slug="how-it-works" />} />
            <Route path="/limits" element={<TrustPage slug="limits" />} />
            <Route path="/refund-policy" element={<TrustPage slug="refund-policy" />} />
            <Route path="/about" element={<TrustPage slug="about" />} />
            <Route path="/contact" element={<TrustPage slug="contact" />} />
            <Route path="/terms" element={<TrustPage slug="terms" />} />
            <Route path="/dmca" element={<TrustPage slug="dmca" />} />

            {/* Consolidated duplicate URLs (synced with public/_redirects) */}
            {Object.entries(CONSOLIDATED_REDIRECTS).map(([fromSlug, toPath]) => (
              <Route key={fromSlug} path={`/${fromSlug}`} element={<Navigate to={toPath} replace />} />
            ))}

            {/* Pillar & supporting guide pages */}
            <Route path="/:slug" element={<DynamicPage />} />
          </Routes>
        </Layout>
      </Router>
    </HelmetProvider>
    </MotionConfig>
  );
}

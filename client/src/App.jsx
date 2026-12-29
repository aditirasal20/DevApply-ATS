import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Import Layout
import Layout from "./pages/Layout";

// Import Pages
import Home from "./pages/Home";
const Dashboard = lazy(() => import("./pages/Dashboard"));
const ResumeAnalyzer = lazy(() => import("./pages/ResumeAnalyzer"));
const CoverLetterGenerator = lazy(() => import("./pages/CoverLetterGenerator"));
const JobFitAnalyzer = lazy(() => import("./pages/JobFitAnalyzer"));
const ProjectBulletGenerator = lazy(() => import("./pages/ProjectBulletGenerator"));
import toast, { Toaster, resolveValue } from "react-hot-toast";
import NotFound from "./pages/NotFound";
import { PageLoader } from "./components/ui";
import { IconClose, IconFail, IconInfo, IconOk } from "./components/icons";
const Pricing = lazy(() => import("./pages/Pricing"));
const Usage = lazy(() => import("./pages/Usage"));

const App = () => {
  return (
    <>
    <Toaster position="bottom-right" gutter={12} toastOptions={{ duration: 4500 }}>
      {(t) => (
        <div className={`toast toast--${t.type} ${t.visible ? "is-visible" : ""}`}>
          {t.type === "success" ? <IconOk /> : t.type === "error" ? <IconFail /> : <IconInfo />}
          <div className="toast__text" {...t.ariaProps}>{resolveValue(t.message, t)}</div>
          <button type="button" className="toast__close" aria-label="Dismiss notification" onClick={() => toast.dismiss(t.id)}><IconClose size={16} /></button>
        </div>
      )}
    </Toaster>
    <Suspense fallback={<PageLoader full>Loading page...</PageLoader>}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/app" element={<Layout />}>
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="/app/dashboard" element={<Dashboard />} />
        <Route path="/app/resumeanalyzer" element={<ResumeAnalyzer />} />
        <Route path="/app/coverlettergenerator" element={<CoverLetterGenerator />} />
        <Route path="/app/projectbulletgenerator" element={<ProjectBulletGenerator />} />
        <Route path="/app/jobfitanalyzer" element={<JobFitAnalyzer />} />
        <Route path="/app/usage" element={<Usage />} />
        <Route path="/app/pricing" element={<Pricing />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
    </Suspense>
    </>
  );
};

export default App;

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
import { Toaster } from "react-hot-toast";
const Pricing = lazy(() => import("./pages/Pricing"));
const Usage = lazy(() => import("./pages/Usage"));

const App = () => {
  return (
    <>
    <Toaster position="top-right" toastOptions={{ duration: 4500 }} />
    <Suspense fallback={<div className="loading-state" role="status">Loading page...</div>}>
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
    </Routes>
    </Suspense>
    </>
  );
};

export default App;

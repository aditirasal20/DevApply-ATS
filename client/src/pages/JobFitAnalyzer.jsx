import UploadField from '../components/UploadField';
import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useAuth } from "@clerk/react";
import { IconArrowRight, IconBulb, IconCheck, IconClose, IconFail, IconOk, IconTarget } from "../components/icons";
import { ErrorBanner, Meter, PageHeader, PanelHead, Spinner } from "../components/ui";

export default function JobFitAnalyzer() {
  const { getToken } = useAuth();

  const [file, setFile] = useState(null); // Back to using a file!
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!file || !jd) {
      toast.error("Please upload a resume and paste the job description");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const token = await getToken();
      const BASE_URL = import.meta.env.VITE_API_URL;

      // ⭐ Use FormData to send both the file and the text
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jd);

      const { data } = await axios.post(
        `${BASE_URL}/api/job-fit`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Tell Express a file is coming
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        const payload = data.data;

        if (payload && typeof payload === "object") {
          setResult(payload);
        } else if (typeof payload === "string") {
          const cleanedString = payload.replace(/```json|```/g, "").trim();
          setResult(JSON.parse(cleanedString));
        } else {
          throw new Error("Unexpected response format from server");
        }

        toast.success("Job fit analysis complete!");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Analysis failed. Try again.");
      console.error("Job Fit Error:", err);
      toast.error(err.response?.data?.message || "Analysis failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "tone-green";
    if (score >= 60) return "tone-amber";
    return "tone-red";
  };

  return (
    <div className="app-page">
      <PageHeader index="05" section="Tools / Review" icon={IconTarget} title="Job Fit Analyzer" description="Upload your resume and paste a job description to see how well you match the role." />
      {error && <ErrorBanner>{error}</ErrorBanner>}

      <div className="panel compare">
        <div className="compare__pair">
          <div className="compare__side">
            <h3 className="step"><span>1</span>Upload Resume</h3>
            <UploadField file={file} onChange={setFile} disabled={loading} />
          </div>
          <span className="compare__seam" aria-hidden="true">vs</span>
          <div className="compare__side">
            <h3 className="step"><span>2</span>Paste Job Description</h3>
            <textarea aria-label="Job description" disabled={loading} rows={7} value={jd} onChange={(e) => setJd(e.target.value)} className="input" placeholder="Paste the full job description text here..." />
          </div>
        </div>
        <div className="panel__foot">
          <button onClick={handleAnalyze} disabled={loading || !file || !jd.trim()} aria-busy={loading} className="btn btn--primary btn--lg">
            {loading ? (<><Spinner /><span>Analyzing Fit...</span></>) : (<><span>Run Analysis (10 Credits)</span><IconArrowRight size={18} /></>)}
          </button>
        </div>
      </div>

      <p role="status" className="sr-only">{loading ? 'Analyzing your job fit. Please wait.' : result ? 'Your job fit analysis is ready below.' : ''}</p>
      {result && (
        <div className="fit reveal">
          <section className={`fit__score ${getScoreColor(result.score)}`}>
            <h2 className="label">Match Score</h2>
            <span className="figure figure--xl">{result.score}%</span>
            <Meter value={Math.max(0, Math.min(100, Number(result.score) || 0))} />
            <p>Based on keyword matching and semantic analysis</p>
          </section>
          <div className="fit__detail">
            <section className="panel tone-green">
              <PanelHead as="h3" title="Matched Skills" icon={IconOk} />
              <div className="panel__body tags">{result.matchedSkills?.map((skill, idx) => <span key={idx} className="tag"><IconCheck size={14} />{skill}</span>)}</div>
            </section>
            <section className="panel tone-red">
              <PanelHead as="h3" title="Missing Skills" icon={IconFail} />
              <div className="panel__body tags">{result.missingSkills?.map((skill, idx) => <span key={idx} className="tag"><IconClose size={14} />{skill}</span>)}</div>
            </section>
            <section className="panel fit__tips">
              <PanelHead as="h3" title="How to Improve Your Odds" icon={IconBulb} />
              <ol className="panel__body numbered">{result.suggestions?.map((suggestion, idx) => <li key={idx}>{suggestion}</li>)}</ol>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

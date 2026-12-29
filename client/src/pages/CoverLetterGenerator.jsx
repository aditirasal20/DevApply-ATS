import { copyResult, downloadResult } from '../utils/resultActions';
import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useAuth } from "@clerk/react";
import { IconArrowRight, IconBriefcase, IconDoc, IconLetter } from "../components/icons";
import { EmptyState, ErrorBanner, PageHeader, PanelHead, ResultActions, Spinner } from "../components/ui";
import Markdown from "react-markdown";

export default function CoverLetterGenerator() {
  const { getToken } = useAuth(); 
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jd, setJd] = useState("");
  const [tone, setTone] = useState("Professional");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

const handleGenerate = async () => {
  if (!jobTitle || !company || !jd) {
    toast.error("Fill all fields");
    return;
  }

  try {
    setLoading(true);
      setError("");

    const token = await getToken();
    const BASE_URL = import.meta.env.VITE_API_URL;

    const { data } = await axios.post(`${BASE_URL}/api/cover-letter`,
      {
        role: jobTitle,
        company,
        jd,
        tone,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (data.success) {
      setResult(data.data);
      toast.success("Cover letter generated!");
    }

  } catch (err) {
    setError(err.response?.data?.message || "Generation failed. Please try again.");
    toast.error(err.response?.data?.message || "Generation failed");
  }

  setLoading(false);
};

  const downloadLetter = () => downloadResult(result, `cover_letter_${company.replace(/\s+/g, "_")}_${Date.now()}.txt`);

  const copyToClipboard = () => copyResult(result);

  return (
    <div className="app-page">
      <PageHeader index="03" section="Tools / Writing" icon={IconLetter} title="Cover Letter Generator" description="Create a persuasive, job-specific cover letter in seconds." />
      {error && <ErrorBanner>{error}</ErrorBanner>}

      <div className="studio">
        <form className="panel studio__brief" onSubmit={event => { event.preventDefault(); handleGenerate(); }}>
          <PanelHead title="Job Details" icon={IconBriefcase} />
          <div className="panel__body form-stack">
            <div className="field">
              <label htmlFor="jobTitle" className="field__label">Target Role</label>
              <input type="text" id="jobTitle" aria-label="Target Role" disabled={loading} value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className="input" placeholder="e.g. Backend Engineer" />
            </div>
            <div className="field">
              <label htmlFor="company" className="field__label">Company Name</label>
              <input type="text" id="company" aria-label="Company Name" disabled={loading} value={company} onChange={(e) => setCompany(e.target.value)} className="input" placeholder="e.g. Google" />
            </div>
            <div className="field">
              <label htmlFor="jd" className="field__label">Job Description</label>
              <textarea rows="6" id="jd" aria-label="Job Description" disabled={loading} value={jd} onChange={(e) => setJd(e.target.value)} className="input" placeholder="Paste the full job description here. The AI will analyze it to match keywords and requirements." />
            </div>
            <div className="field">
              <span id="tone-label" className="field__label">Tone of Voice</span>
              <div className="segmented" role="group" aria-labelledby="tone-label">
                {["Professional", "Confident", "Enthusiastic", "Formal"].map((t) => (
                  <button key={t} type="button" aria-pressed={tone === t} disabled={loading} onClick={() => setTone(t)}>{t}</button>
                ))}
              </div>
            </div>
            <button type="submit" disabled={loading || !jobTitle.trim() || !company.trim() || !jd.trim()} aria-busy={loading} className="btn btn--primary btn--lg btn--block">
              {loading ? (<><Spinner /><span>Drafting Letter...</span></>) : (<><span>Generate Cover Letter (3 Credits)</span><IconArrowRight size={18} /></>)}
            </button>
          </div>
        </form>

        <div className="studio__desk">
          <p role="status" className="sr-only">{loading ? 'Generating your cover letter. Please wait.' : result ? 'Your cover letter is ready below.' : ''}</p>
          {result && <ResultActions onCopy={copyToClipboard} onDownload={downloadLetter} copyLabel="Copy Text" />}
          <div className={`sheet ${result ? "reveal" : "sheet--empty"}`}>
            {result ? (
              <article className="prose"><Markdown>{result}</Markdown></article>
            ) : (
              <EmptyState icon={IconDoc} busy={loading} title={loading ? "Drafting your letter..." : "Your letter will appear here"}>
                Fill in the details and click generate to create your tailored cover letter.
              </EmptyState>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

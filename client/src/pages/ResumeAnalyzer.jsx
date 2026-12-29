import UploadField from "../components/UploadField";
import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { IconArrowRight, IconBulb, IconCheck, IconClose, IconDoc, IconFail, IconOk, IconScan, IconWarn } from "../components/icons";
import { ErrorBanner, Meter, PageHeader, PanelHead, Spinner } from "../components/ui";
import { useAuth } from "@clerk/react";

export default function ResumeAnalyzer() {
  // Existing Resume Analyzer states
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [, setActivities] = useState([]);

  // ATS Scanner states
  const [atsLoading, setAtsLoading] = useState(false);
  const [atsResult, setAtsResult] = useState(null);
  const [atsError, setAtsError] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const { getToken } = useAuth();

  const fetchActivities = async () => {
    try {
      const token = await getToken();
      const BASE_URL = import.meta.env.VITE_API_URL;

      const res = await axios.get(`${BASE_URL}/api/activities`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setActivities(res.data.data);
    } catch (err) {
      console.error("Activities fetch failed", err);
    }
  };

  // Existing Resume Analyzer
  const handleAnalyze = async () => {
    if (!file) {
      toast.error("Please upload a resume PDF");
      return;
    }

    setLoading(true);
    setResult(null);
    setError("");

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const token = await getToken();
      const BASE_URL = import.meta.env.VITE_API_URL;

      const res = await axios.post(
        `${BASE_URL}/api/resume/analyze`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(res.data.data);
      fetchActivities();

      toast.success("Resume analyzed successfully!");
    } catch (error) {
      const status = error?.response?.status;
      const data = error?.response?.data;

      let msg = data?.message || "Failed to analyze resume.";

      if (status === 403 && data?.code === "SUBSCRIPTION_REQUIRED") {
        msg = "Please upgrade your plan to use Resume Analyzer.";
      } else if (status === 403 && data?.code === "INSUFFICIENT_CREDITS") {
        msg = "You don't have enough credits.";
      } else if (status === 401) {
        msg = "Please sign in again.";
      }

      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  // ATS Scanner API handler
  const handleATSAnalyze = async () => {
    if (!file) {
      toast.error("Please upload a resume PDF");
      return;
    }

    setAtsLoading(true);
    setAtsResult(null);
    setAtsError("");

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);

      const token = await getToken();
      const BASE_URL = import.meta.env.VITE_API_URL;

      const res = await axios.post(
        `${BASE_URL}/api/ats/analyze`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAtsResult(res.data.data);
      toast.success("ATS analysis completed!");
    } catch (error) {
      const status = error?.response?.status;

      const msg =
        error?.response?.data?.message ||
        (status === 401
          ? "Please sign in again."
          : "Failed to complete ATS analysis.");

      setAtsError(msg);
      toast.error(msg);
    } finally {
      setAtsLoading(false);
    }
  };

  return (
    <div className="app-page">
      <PageHeader index="02" section="Tools / Review" icon={IconDoc} title="Resume Analyzer" description="Get instant, AI-powered feedback on your resume's strengths, weaknesses, and ATS compatibility." />

      {error && <ErrorBanner>{error}</ErrorBanner>}

      <section className="panel console">
        <PanelHead title="Your resume" icon={IconDoc} />
        <div className="console__body">
          <UploadField file={file} onChange={setFile} disabled={loading || atsLoading} />
          <div className="console__action">
            <button onClick={handleAnalyze} disabled={!file || loading || atsLoading} aria-busy={loading} className="btn btn--primary btn--lg btn--block">
              {loading ? (<><Spinner /><span>Analyzing Resume...</span></>) : (<><span>Analyze Resume (5 Credits)</span><IconArrowRight size={18} /></>)}
            </button>
          </div>
        </div>
      </section>

      <p role="status" className="sr-only">
        {loading ? "Analyzing your resume. Please wait." : result ? "Your resume analysis is ready below." : ""}
      </p>

      {result && (
        <div className="report reveal">
          <Section title="Executive Summary" content={result.summary} icon={IconDoc} />
          <ListSection title="Strengths" items={result.strengths} icon={IconOk} color="green" />
          <ListSection title="Areas for Improvement" items={result.improvements} icon={IconWarn} color="amber" />
          <ListSection title="Missing Keywords" items={result.missing_keywords} icon={IconFail} color="red" />
          <ListSection title="ATS Optimization Steps" items={result.ats_optimization} icon={IconBulb} color="blue" />
        </div>
      )}

      <section className="panel scanner">
        <div className="scanner__intro band">
          <IconScan size={36} />
          <h2>ATS Resume Scanner</h2>
          <p>Check your resume's ATS readiness and job keyword match.</p>
        </div>
        <div className="scanner__form">
          <div className="field">
            <label htmlFor="jobDescription" className="field__label">
              Job Description<span className="field__optional">{" "} (Optional)</span>
            </label>
            <textarea id="jobDescription" value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} placeholder="Paste the job description here to check keyword matching..." rows={5} className="input" />
          </div>
          {atsError && <ErrorBanner>{atsError}</ErrorBanner>}
          <div className="form-actions">
            <button onClick={handleATSAnalyze} disabled={!file || atsLoading || loading} aria-busy={atsLoading} className="btn btn--primary btn--lg">
              {atsLoading ? (<><Spinner /><span>Scanning Resume...</span></>) : (<><IconScan size={18} /><span>Scan with ATS</span></>)}
            </button>
          </div>
        </div>
      </section>

      {atsResult && (
        <section className="ats reveal">
          <div className="success-banner">
            <IconOk size={24} />
            <div>
              <h2>ATS Scan Results</h2>
              <p>Your resume analysis was completed successfully.</p>
            </div>
          </div>

          <div className="score-strip">
            <ScoreCard title="ATS Readiness Score" score={atsResult.atsScore} maximum={100} />
            <ScoreCard title="Job Match Percentage" score={atsResult.jobMatch?.matchPercentage} maximum={100} unavailable={!atsResult.jobMatch} />
          </div>

          <div className="report">
            <ReportRow title="Score Breakdown">
              <dl className="breakdown">
                {[
                  { label: "Sections", value: atsResult.scoreBreakdown?.sections ?? 0, maximum: 40 },
                  { label: "Contact", value: atsResult.scoreBreakdown?.contact ?? 0, maximum: 30 },
                  { label: "Quality", value: atsResult.scoreBreakdown?.quality ?? 0, maximum: 30 },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="label">{item.label}</dt>
                    <dd>{item.value}/{item.maximum}</dd>
                  </div>
                ))}
              </dl>
            </ReportRow>

            {atsResult.jobMatch && (
              <>
                <KeywordSection title="Matched Keywords" items={atsResult.jobMatch.matchedKeywords} color="green" />
                <KeywordSection title="Missing Keywords" items={atsResult.jobMatch.missingKeywords} color="red" />
              </>
            )}

            <ReportRow title="Detected Resume Sections">
              <ul className="checklist">
                {Object.entries(atsResult.detectedSections || {}).map(([section, detected]) => (
                  <li key={section} className={detected ? "tone-green" : "tone-red"}>
                    {detected ? <IconOk size={18} /> : <IconFail size={18} />}
                    <span className="capitalize-first">{section}</span>
                    <span className="sr-only">{detected ? "Detected" : "Not detected"}</span>
                  </li>
                ))}
              </ul>
            </ReportRow>
          </div>

          {atsResult.sectionFeedback && (
            <div className="feedback">
              <div className="feedback__head">
                <h3>Section-wise Resume Feedback</h3>
                <p>Detailed suggestions to improve individual sections of your resume.</p>
              </div>
              <div className="feedback__grid">
                {Object.entries(atsResult.sectionFeedback).map(([section, feedback]) => (
                  <div key={section} className="feedback__cell tone-blue">
                    <h4 className="capitalize-first">
                      {section === "summary" ? "Professional Summary" : section === "skills" ? "Technical Skills" : section}
                    </h4>
                    <ul className="notes">
                      {Array.isArray(feedback) && feedback.length > 0 ? (
                        feedback.map((item, index) => <li key={index}>{item}</li>)
                      ) : (
                        <li className="notes__empty">No feedback available.</li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="report">
            {atsResult.formattingIssues?.length > 0 && (
              <ListSection title="Formatting Suggestions" items={atsResult.formattingIssues} icon={IconWarn} color="amber" />
            )}
            <ListSection title="Recommendations" items={atsResult.recommendations} icon={IconBulb} color="blue" />
          </div>

          <div className="footnote">
            <p>Extracted words: {atsResult.extractedWordCount ?? 0}</p>
            <p>ATS scores are rule-based estimates, not official scores from an employer's ATS.</p>
          </div>
        </section>
      )}
    </div>
  );
}

/* Reusable Score Card */
const ScoreCard = ({ title, score, maximum, unavailable = false }) => {
  const safeScore = typeof score === "number" ? Math.max(0, Math.min(score, maximum)) : 0;
  const percentage = (safeScore / maximum) * 100;
  return (
    <div className={`score ${unavailable ? "score--na" : ""}`}>
      <p className="label">{title}</p>
      <h3 className="figure">{unavailable ? "N/A" : `${safeScore}/${maximum}`}</h3>
      {!unavailable && <Meter value={percentage} />}
    </div>
  );
};

const ReportRow = ({ title, icon: Icon, color, as = "h3", children }) => {
  const Heading = as;
  return (
    <div className={`report__row ${color ? `tone-${color}` : ""}`}>
      <Heading className="report__label">{Icon && <Icon size={20} />}{title}</Heading>
      <div className="report__content">{children}</div>
    </div>
  );
};

/* Reusable Keyword Section */
const KeywordSection = ({ title, items = [], color }) => {
  const Mark = color === "green" ? IconCheck : IconClose;
  return (
    <ReportRow title={title} color={color} icon={color === "green" ? IconOk : IconFail}>
      {items.length > 0 ? (
        <div className="tags">{items.map((keyword) => <span key={keyword} className="tag"><Mark size={14} />{keyword}</span>)}</div>
      ) : (
        <p className="muted">No keywords found.</p>
      )}
    </ReportRow>
  );
};

/* Reusable Section Component */
const Section = ({ title, content, icon }) => (
  <ReportRow title={title} icon={icon} as="h2">
    <p className="report__summary">{content}</p>
  </ReportRow>
);

/* Reusable List Component */
const ListSection = ({ title, items, icon, color }) => (
  <ReportRow title={title} icon={icon} color={color} as="h2">
    <ul className="notes">
      {items?.map((item, idx) => <li key={idx}>{item}</li>)}
      {(!items || items.length === 0) && <li className="notes__empty">No items found.</li>}
    </ul>
  </ReportRow>
);

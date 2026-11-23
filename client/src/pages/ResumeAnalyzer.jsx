
import UploadField from "../components/UploadField";
import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import {
  FileText,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  SearchCheck,
} from "lucide-react";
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
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Header Section */}
        <div className="text-center md:text-left space-y-2">
          <h1 className="text-3xl font-bold text-text-light dark:text-white tracking-tight flex items-center justify-center md:justify-start gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <FileText className="text-primary" size={28} />
            </div>
            Resume Analyzer
          </h1>

          <p className="text-gray-500 dark:text-gray-400 max-w-2xl text-lg mt-2">
            Get instant, AI-powered feedback on your resume's strengths,
            weaknesses, and ATS compatibility.
          </p>
        </div>

        {/* Existing Error */}
        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}

        {/* Resume Upload Section */}
        <div className="glass-panel p-8 md:p-10 text-center">
          <UploadField
            file={file}
            onChange={setFile}
            disabled={loading || atsLoading}
          />

          <div className="mt-8 flex justify-center">
            <button
              onClick={handleAnalyze}
              disabled={!file || loading || atsLoading}
              className={`
                flex items-center gap-2 px-8 py-3.5 rounded-xl font-medium text-white transition-all transform shadow-3d hover-3d
                ${
                  loading || !file || atsLoading
                    ? "bg-gray-300 dark:bg-gray-600 cursor-not-allowed shadow-none"
                    : "bg-primary hover:bg-primary-dark"
                }
              `}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Analyzing Resume...</span>
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  <span>Analyze Resume (5 Credits)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Existing Resume Analyzer Results */}
        <p role="status" className="sr-only">
          {loading
            ? "Analyzing your resume. Please wait."
            : result
              ? "Your resume analysis is ready below."
              : ""}
        </p>

        {result && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            <div className="md:col-span-2">
              <Section
                title="Executive Summary"
                content={result.summary}
                icon={FileText}
                color="indigo"
              />
            </div>

            <ListSection
              title="Strengths"
              items={result.strengths}
              icon={CheckCircle2}
              color="green"
            />

            <ListSection
              title="Areas for Improvement"
              items={result.improvements}
              icon={AlertTriangle}
              color="amber"
            />

            <ListSection
              title="Missing Keywords"
              items={result.missing_keywords}
              icon={XCircle}
              color="red"
            />

            <ListSection
              title="ATS Optimization Steps"
              items={result.ats_optimization}
              icon={Sparkles}
              color="blue"
            />
          </div>
        )}

        {/* ATS Scanner Input Section */}
        <div className="glass-panel p-8 md:p-10 space-y-6">

          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <SearchCheck className="text-primary" size={26} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text-light dark:text-white">
                ATS Resume Scanner
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Check your resume's ATS readiness and job keyword match.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="jobDescription"
              className="block font-medium text-text-light dark:text-white"
            >
              Job Description
              <span className="text-gray-400 font-normal">
                {" "} (Optional)
              </span>
            </label>

            <textarea
              id="jobDescription"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here to check keyword matching..."
              rows={5}
              className="w-full p-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-text-light dark:text-white outline-none focus:ring-2 focus:ring-primary resize-y"
            />
          </div>

          {atsError && (
            <div className="error-banner" role="alert">
              {atsError}
            </div>
          )}

          <div className="flex justify-center">
            <button
              onClick={handleATSAnalyze}
              disabled={!file || atsLoading || loading}
              className={`
                flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-medium text-white transition-all shadow-3d hover-3d
                ${
                  !file || atsLoading || loading
                    ? "bg-gray-300 dark:bg-gray-600 cursor-not-allowed shadow-none"
                    : "bg-primary hover:bg-primary-dark"
                }
              `}
            >
              {atsLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Scanning Resume...</span>
                </>
              ) : (
                <>
                  <SearchCheck size={20} />
                  <span>Scan with ATS</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* ATS Results */}
        {atsResult && (
          <div className="glass-panel p-6 md:p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Results Header */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <CheckCircle2 className="text-primary" size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-text-light dark:text-white">
                  ATS Scan Results
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Your resume analysis was completed successfully.
                </p>
              </div>
            </div>

            {/* Score Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <ScoreCard
                title="ATS Readiness Score"
                score={atsResult.atsScore}
                maximum={100}
              />

              <ScoreCard
                title="Job Match Percentage"
                score={atsResult.jobMatch?.matchPercentage}
                maximum={100}
                unavailable={!atsResult.jobMatch}
              />
            </div>

            {/* Score Breakdown */}
            <div className="space-y-3">
              <h3 className="font-bold text-text-light dark:text-white">
                Score Breakdown
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    label: "Sections",
                    value: atsResult.scoreBreakdown?.sections ?? 0,
                    maximum: 40,
                  },
                  {
                    label: "Contact",
                    value: atsResult.scoreBreakdown?.contact ?? 0,
                    maximum: 30,
                  },
                  {
                    label: "Quality",
                    value: atsResult.scoreBreakdown?.quality ?? 0,
                    maximum: 30,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-gray-100 dark:bg-gray-900 p-4"
                  >
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {item.label}
                    </p>
                    <p className="text-xl font-bold text-text-light dark:text-white mt-1">
                      {item.value}/{item.maximum}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Matched and Missing Keywords */}
            {atsResult.jobMatch && (
              <>
                <KeywordSection
                  title="Matched Keywords"
                  items={atsResult.jobMatch.matchedKeywords}
                  color="green"
                />

                <KeywordSection
                  title="Missing Keywords"
                  items={atsResult.jobMatch.missingKeywords}
                  color="red"
                />
              </>
            )}

            {/* Detected Resume Sections */}
            <div className="space-y-3">
              <h3 className="font-bold text-text-light dark:text-white">
                Detected Resume Sections
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(atsResult.detectedSections || {}).map(
                  ([section, detected]) => (
                    <div
                      key={section}
                      className="flex items-center justify-between rounded-xl bg-gray-100 dark:bg-gray-900 p-3"
                    >
                      <span className="capitalize text-sm text-text-light dark:text-white">
                        {section}
                      </span>

                      {detected ? (
                        <CheckCircle2
                          size={18}
                          className="text-emerald-500"
                        />
                      ) : (
                        <XCircle
                          size={18}
                          className="text-rose-500"
                        />
                      )}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* NEW: Section-wise Resume Feedback */}
            {atsResult.sectionFeedback && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-text-light dark:text-white">
                    Section-wise Resume Feedback
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Detailed suggestions to improve individual sections of your resume.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(atsResult.sectionFeedback).map(
                    ([section, feedback]) => (
                      <div
                        key={section}
                        className="glass-panel p-5 space-y-3"
                      >
                        <div className="flex items-center gap-2">
                          <FileText size={19} className="text-primary" />

                          <h4 className="font-semibold capitalize text-text-light dark:text-white">
                            {section === "summary"
                              ? "Professional Summary"
                              : section === "skills"
                                ? "Technical Skills"
                                : section}
                          </h4>
                        </div>

                        <ul className="space-y-2">
                          {Array.isArray(feedback) && feedback.length > 0 ? (
                            feedback.map((item, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300"
                              >
                                <span className="text-primary mt-1">•</span>
                                <span className="leading-relaxed">
                                  {item}
                                </span>
                              </li>
                            ))
                          ) : (
                            <li className="text-sm text-gray-400">
                              No feedback available.
                            </li>
                          )}
                        </ul>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Formatting Issues */}
            {atsResult.formattingIssues?.length > 0 && (
              <ListSection
                title="Formatting Suggestions"
                items={atsResult.formattingIssues}
                icon={AlertTriangle}
                color="amber"
              />
            )}

            {/* Recommendations */}
            <ListSection
              title="Recommendations"
              items={atsResult.recommendations}
              icon={Sparkles}
              color="blue"
            />

            {/* Extracted Word Count */}
            <p className="text-xs text-gray-400">
              Extracted words: {atsResult.extractedWordCount ?? 0}
            </p>

            <p className="text-xs text-gray-400">
              ATS scores are rule-based estimates, not official scores from an employer's ATS.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* Reusable Score Card */

const ScoreCard = ({ title, score, maximum, unavailable = false }) => {
  const safeScore =
    typeof score === "number"
      ? Math.max(0, Math.min(score, maximum))
      : 0;

  const percentage = (safeScore / maximum) * 100;

  return (
    <div className="rounded-xl bg-gray-100 dark:bg-gray-900 p-5">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {title}
      </p>

      <h3 className="text-3xl font-bold text-primary mt-2">
        {unavailable ? "N/A" : `${safeScore}/${maximum}`}
      </h3>

      {!unavailable && (
        <div className="w-full h-2 bg-gray-300 dark:bg-gray-700 rounded-full mt-3 overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}
    </div>
  );
};

/* Reusable Keyword Section */

const KeywordSection = ({ title, items = [], color }) => {
  const styles = {
    green: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    red: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  };

  return (
    <div className="space-y-3">
      <h3 className="font-bold text-text-light dark:text-white">
        {title}
      </h3>

      <div className="flex flex-wrap gap-2">
        {items.length > 0 ? (
          items.map((keyword) => (
            <span
              key={keyword}
              className={`px-3 py-1.5 rounded-lg text-sm ${styles[color]}`}
            >
              {keyword}
            </span>
          ))
        ) : (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No keywords found.
          </p>
        )}
      </div>
    </div>
  );
};

/* Reusable Section Component */

const Section = ({ title, content, icon: IconComponent, color }) => {
  const ResultIcon = IconComponent;

  const colorStyles = {
    indigo: "text-primary bg-primary/10",
    green: "text-emerald-500 bg-emerald-500/10",
    amber: "text-amber-500 bg-amber-500/10",
    red: "text-rose-500 bg-rose-500/10",
    blue: "text-cyan-500 bg-cyan-500/10",
  };

  return (
    <div className="glass-panel p-6 h-full">
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`p-2 rounded-lg ${
            colorStyles[color] || "bg-gray-100 dark:bg-gray-800"
          }`}
        >
          <ResultIcon size={20} />
        </div>

        <h2 className="font-bold text-text-light dark:text-white text-lg">
          {title}
        </h2>
      </div>

      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
        {content}
      </p>
    </div>
  );
};

/* Reusable List Component */

const ListSection = ({ title, items, icon: IconComponent, color }) => {
  const ResultIcon = IconComponent;

  const colorStyles = {
    indigo: "text-primary bg-primary/10",
    green: "text-emerald-500 bg-emerald-500/10",
    amber: "text-amber-500 bg-amber-500/10",
    red: "text-rose-500 bg-rose-500/10",
    blue: "text-cyan-500 bg-cyan-500/10",
  };

  const bulletStyles = {
    indigo: "bg-primary",
    green: "bg-emerald-500",
    amber: "bg-amber-500",
    red: "bg-rose-500",
    blue: "bg-cyan-500",
  };

  return (
    <div className="p-6 rounded-2xl glass-panel h-full">
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`p-2 rounded-lg ${
            colorStyles[color] || "bg-gray-100 dark:bg-gray-800"
          }`}
        >
          <ResultIcon size={20} />
        </div>

        <h2 className="font-bold text-text-light dark:text-white text-lg">
          {title}
        </h2>
      </div>

      <ul className="space-y-3">
        {items?.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 text-gray-600 dark:text-gray-300 text-sm md:text-base"
          >
            <span
              className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                bulletStyles[color] || "bg-gray-400"
              }`}
            />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}

        {(!items || items.length === 0) && (
          <li className="text-gray-400 dark:text-gray-500 italic text-sm">
            No items found.
          </li>
        )}
      </ul>
    </div>
  );
};

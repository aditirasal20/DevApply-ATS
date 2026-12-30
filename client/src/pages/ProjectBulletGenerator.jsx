import { copyResult, downloadResult } from '../utils/resultActions';
import React, { useState } from "react";
import toast from "react-hot-toast";
import { IconArrowRight, IconBulb, IconCode, IconDoc } from "../components/icons";
import { EmptyState, ErrorBanner, PageHeader, PanelHead, ResultActions, Spinner } from "../components/ui";
import Markdown from "react-markdown";
import axios from "axios";
import { useAuth } from "@clerk/react"; // Use @clerk/nextjs if you are on Next.js

export default function ProjectBulletGenerator() {
  const { getToken } = useAuth(); // ⭐ Initialize Clerk auth

  const [title, setTitle] = useState("");
  const [stack, setStack] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!title || !stack || !description) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // ⭐ 1. Get the auth token
      const token = await getToken();
      const BASE_URL = import.meta.env.VITE_API_URL;

      // ⭐ 2. Make the real API call
      // (Assuming you kept the Vite proxy we set up earlier)
      const { data } = await axios.post(
        `${BASE_URL}/api/project-bullets`,
        {
          projectName: title, // Map frontend 'title' to backend 'projectName'
          techStack: stack, // Map frontend 'stack' to backend 'techStack'
          description: description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // ⭐ 3. Set the real AI response
      if (data.success) {
        setResult(data.data);
        toast.success("Project bullets generated!");
      }
    } catch (err) {
    setError(err.response?.data?.message || "Generation failed. Please try again.");
      console.error("Error calling backend:", err);
      toast.error(
        err.response?.data?.message || "Failed to generate bullets. Try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => copyResult(result);

  const downloadBullets = () => downloadResult(result, `project_bullets_${title.replace(/\s+/g, "_")}.txt`);

  return (
    <div className="app-page">
      <PageHeader index="04" section="Tools / Writing" icon={IconCode} title="Project Bullet Generator" description="Turn your side projects into impact-driven resume bullet points that recruiters love." />
      {error && <ErrorBanner>{error}</ErrorBanner>}

      <form className="panel bench" onSubmit={event => { event.preventDefault(); handleGenerate(); }}>
        <PanelHead title="Project Details" icon={IconDoc} />
        <div className="panel__body bench__fields">
          <div className="form-stack">
            <div className="field">
              <label htmlFor="title" className="field__label">Project Name</label>
              <input type="text" id="title" aria-label="Project Name" disabled={loading} value={title} onChange={(e) => setTitle(e.target.value)} className="input" placeholder="e.g. ResumeLint SaaS" />
            </div>
            <div className="field">
              <label htmlFor="stack" className="field__label">Tech Stack (comma separated)</label>
              <input type="text" id="stack" aria-label="Tech Stack (comma separated)" aria-describedby="stack-hint" disabled={loading} value={stack} onChange={(e) => setStack(e.target.value)} className="input input--mono" placeholder="e.g. React, Node.js, PostgreSQL, Redis" />
              <p id="stack-hint" className="field__hint">Mentioning specific tools helps the AI add technical keywords.</p>
            </div>
          </div>
          <div className="field">
            <label htmlFor="description" className="field__label">What did you build?</label>
            <textarea rows="5" id="description" aria-label="What did you build?" disabled={loading} value={description} onChange={(e) => setDescription(e.target.value)} className="input" placeholder="Briefly describe the core features and any challenges you solved (e.g., 'Built a real-time chat app using WebSockets that handles 10k concurrent users')." />
          </div>
        </div>
        <div className="panel__foot">
          <button type="submit" disabled={loading || !title.trim() || !stack.trim() || !description.trim()} aria-busy={loading} className="btn btn--primary btn--lg">
            {loading ? (<><Spinner /><span>Generating Bullets...</span></>) : (<><span>Generate Bullets (5 Credits)</span><IconArrowRight size={18} /></>)}
          </button>
        </div>
      </form>

      <p role="status" className="sr-only">{loading ? 'Generating your project bullets. Please wait.' : result ? 'Your project bullets are ready below.' : ''}</p>
      <section className={`output ${result ? "reveal" : ""}`}>
        <div className="output__bar">
          <span className="label"><IconCode size={18} />Output</span>
          {result && <ResultActions onCopy={copyToClipboard} onDownload={downloadBullets} />}
        </div>
        <div className="output__body">
          {result ? (
            <>
              <div className="output__entry">
                <div className="output__entry-head">
                  <h3>{title || "Project Title"}</h3>
                  <span>{stack || "Tech Stack"}</span>
                </div>
                <div className="prose prose--diff"><Markdown>{result}</Markdown></div>
              </div>
              <aside className="tip">
                <IconBulb size={22} />
                <p><strong>Pro Tip:</strong> Add metrics! Instead of "Optimized performance," say "Reduced load times by 40%."</p>
              </aside>
            </>
          ) : (
            <EmptyState icon={IconCode} busy={loading} title={loading ? "Generating your bullets..." : "Your bullets will appear here"}>
              We'll format them exactly as they should appear on your resume.
            </EmptyState>
          )}
        </div>
      </section>
    </div>
  );
}

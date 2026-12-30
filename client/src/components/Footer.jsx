import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconArrowOut, IconArrowRight } from './icons';
import Logo from './Logo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) { setStatus('Please enter a valid email address.'); return; }
    setStatus('Email signup is not connected yet. Follow us on Twitter or LinkedIn for updates.');
  };
  return <footer className="colophon">
    <div className="colophon__cta">
      <h2>Have a project in mind?<br />Let's get to work.</h2>
      <div className="colophon__cta-side">
        <p>Turn your projects into a stronger application.</p>
        <Link to="/app/projectbulletgenerator" className="btn btn--ink btn--lg">Start a project <IconArrowRight size={18} /></Link>
      </div>
    </div>
    <div className="colophon__grid">
      <div className="colophon__about"><Link to="/" className="brand"><Logo /></Link><p>The AI-powered career assistant helping developers land their dream jobs. Optimize resumes, generate cover letters, and track applications.</p></div>
      <div className="colophon__cell"><h3 className="label">Product</h3><ul>{[['Resume Analyzer','/app/resumeanalyzer'],['Cover Letter Generator','/app/coverlettergenerator'],['Project Bullet Enhancer','/app/projectbulletgenerator'],['Job Fit Scorer','/app/jobfitanalyzer'],['Pricing Plans','/app/pricing']].map(([label,path]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul></div>
      <div className="colophon__cell"><h3 className="label">Connect</h3><ul><li><a href="https://x.com/adityyaxb" target="_blank" rel="noreferrer">Twitter <IconArrowOut size={14} /></a></li><li><a href="https://www.linkedin.com/in/adityabhosale22/" target="_blank" rel="noreferrer">LinkedIn <IconArrowOut size={14} /></a></li></ul></div>
      <div className="colophon__cell colophon__news">
        <h3 className="label">Stay Updated</h3>
        <form onSubmit={handleSubscribe}>
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <div className="inline-field">
            <input id="newsletter-email" autoComplete="email" type="email" required placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} className="input" />
            <button className="btn btn--primary" type="submit">Subscribe</button>
          </div>
          <p role="status" className="field-status">{status}</p>
        </form>
      </div>
    </div>
    <div className="colophon__legal"><p>© {new Date().getFullYear()} ResumeLint. All rights reserved.</p><div><span title="Privacy policy is not published yet">Privacy — coming soon</span><span title="Terms are not published yet">Terms — coming soon</span></div></div>
  </footer>;
}

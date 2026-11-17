import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) { setStatus('Please enter a valid email address.'); return; }
    setStatus('Email signup is not connected yet. Follow us on Twitter or LinkedIn for updates.');
  };
  return <footer className="marketing-footer">
    <div className="marketing-section !py-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/15"><div><h2 className="section-title max-w-2xl">Have a project in mind?<br />Let's get to work.</h2><p className="section-copy mt-4">Turn your projects into a stronger application.</p></div><Link to="/app/projectbulletgenerator" className="button button-secondary self-start">Start a project <ArrowUpRight size={18} /></Link></div>
      <div className="footer-grid">
        <div><Link to="/" className="brand !text-white">DevApply.</Link><p className="mt-4">The AI-powered career assistant helping developers land their dream jobs. Optimize resumes, generate cover letters, and track applications.</p></div>
        <div><h3>Product</h3><ul>{[['Resume Analyzer','/app/resumeanalyzer'],['Cover Letter Generator','/app/coverlettergenerator'],['Project Bullet Enhancer','/app/projectbulletgenerator'],['Job Fit Scorer','/app/jobfitanalyzer'],['Pricing Plans','/app/pricing']].map(([label,path]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul></div>
        <div><h3>Connect</h3><ul><li><a href="https://x.com/adityyaxb" target="_blank" rel="noreferrer">Twitter ↗</a></li><li><a href="https://www.linkedin.com/in/adityabhosale22/" target="_blank" rel="noreferrer">LinkedIn ↗</a></li></ul></div>
        <div><h3>Stay Updated</h3><form onSubmit={handleSubscribe} className="space-y-3"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" autoComplete="email" type="email" required placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} className="w-full min-w-0 rounded-lg border border-white/25 px-3 py-3 text-sm bg-white/5 text-white placeholder:text-gray-400" /><button className="button button-primary w-full" type="submit">Subscribe</button><p role="status" className="text-xs">{status}</p></form></div>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-xs text-gray-400"><p>© {new Date().getFullYear()} DevApply. All rights reserved.</p><div className="flex gap-6"><span title="Privacy policy is not published yet">Privacy — coming soon</span><span title="Terms are not published yet">Terms — coming soon</span></div></div>
    </div>
  </footer>;
}

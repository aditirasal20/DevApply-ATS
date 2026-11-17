import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import heroBackground from '../assets/home-hero-background.jpg';

export default function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <img src={heroBackground} alt="" className="hero-art" />
    <div className="hero-inner">
      <p className="text-sm font-medium text-gray-600">The all-in-one AI career assistant</p>
      <h1 id="hero-title">Elevate your career<br /><span>with DevApply.</span></h1>
      <p className="section-copy">The AI-powered career assistant helping developers land their dream jobs. Optimize resumes, generate cover letters, and track applications.</p>
      <div className="flex flex-wrap gap-3"><Link className="button button-primary" to="/app/dashboard">Start building <ArrowUpRight size={18} /></Link><a className="button button-secondary" href="#ai-tools">Explore tools <ArrowDown size={16} /></a></div>
      <div className="hero-bottom"><span>Independent Studio · Working since 2025</span><a href="#ai-tools" className="inline-flex items-center gap-2">Scroll to explore <ArrowDown size={14} /></a></div>
    </div>
  </section>;
}

import { Link } from 'react-router-dom';
import { IconArrowDown, IconArrowRight } from './icons';

function ProofSheet() {
  return (
    <svg className="proof-art" viewBox="0 0 520 540" aria-hidden="true" focusable="false">
      {/* Back sheet */}
      <g transform="rotate(6 300 270)">
        <rect className="art-back" x="130" y="50" width="330" height="430" />
        <path className="art-back-line" d="M380 110h50M380 135h50M400 160h30M400 400h30M400 425h30" />
      </g>
      {/* Front sheet */}
      <g transform="rotate(-3 240 270)">
        <path className="art-shadow" d="M84 84h260l60 60v362H84z" />
        <path className="art-sheet" d="M70 70h260l60 60v362H70z" />
        <path className="art-fold" d="M330 70v60h60z" />
        <rect className="art-ink" x="108" y="112" width="150" height="20" />
        <rect className="art-soft" x="108" y="144" width="100" height="8" />
        <path className="art-rule" d="M108 176h244" />

        <rect className="art-mark" x="102" y="198" width="190" height="22" />
        <rect className="art-ink" x="108" y="205" width="170" height="8" />
        <rect className="art-soft" x="108" y="232" width="230" height="8" />
        <rect className="art-soft" x="108" y="252" width="160" height="8" />
        <path className="art-red" d="M104 258c50-6 110 4 172-4" />
        <path className="art-red" d="M190 282l10-12 10 12" />

        <path className="art-rule" d="M108 306h244" />
        <rect className="art-ink" x="108" y="328" width="90" height="10" />
        <rect className="art-soft" x="108" y="354" width="220" height="8" />
        <rect className="art-mark" x="102" y="368" width="150" height="22" />
        <rect className="art-ink" x="108" y="375" width="136" height="8" />
        <ellipse className="art-red" cx="178" cy="379" rx="96" ry="24" />

        <rect className="art-chip" x="108" y="432" width="62" height="24" />
        <rect className="art-chip" x="180" y="432" width="80" height="24" />
        <rect className="art-chip art-chip--open" x="270" y="432" width="62" height="24" />
      </g>
      {/* Margin annotations */}
      <g transform="translate(352 214)">
        <rect className="art-shadow" x="8" y="8" width="140" height="64" />
        <rect className="art-tag" x="0" y="0" width="140" height="64" />
        <path className="art-tag-line" d="M20 32l10 10 18-20M66 25h54M66 40h36" />
      </g>
      <g transform="translate(14 300)">
        <rect className="art-shadow" x="8" y="8" width="76" height="64" />
        <rect className="art-code" x="0" y="0" width="76" height="64" />
        <path className="art-code-line" d="M28 20L16 32l12 12M48 20l12 12-12 12" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero__grid">
      <div className="hero__copy">
        <p className="kicker">The all-in-one AI career assistant</p>
        <h1 id="hero-title">Elevate your career <span>with <mark>ResumeLint.</mark></span></h1>
        <p className="lede">The AI-powered career assistant helping developers land their dream jobs. Optimize resumes, generate cover letters, and track applications.</p>
        <div className="hero__actions">
          <Link className="btn btn--primary btn--lg" to="/app/dashboard">Start building <IconArrowRight size={18} /></Link>
          <a className="btn btn--outline btn--lg" href="#ai-tools">Explore tools <IconArrowDown size={18} /></a>
        </div>
      </div>
      <div className="hero__stage"><ProofSheet /></div>
    </div>
    <div className="hero__strip">
      <span>Independent Studio · Working since 2025</span>
      <a href="#ai-tools">Scroll to explore <IconArrowDown size={16} /></a>
    </div>
  </section>;
}

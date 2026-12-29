import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useClerk, useUser, UserButton } from "@clerk/react";
import { IconArrowRight, IconClose, IconMenu } from './icons';
import Logo from './Logo';

export default function Navbar() {
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const [open, setOpen] = useState(false);
  return <header className="masthead">
    <div className="masthead__row">
      <Link to="/" className="brand masthead__brand"><Logo /></Link>
      <nav aria-label="Main navigation" className="masthead__links">
        <Link to="/">Home</Link><a href="#ai-tools">Tools</a><a href="#pricing">Pricing</a>
      </nav>
      <div className="masthead__actions">
        {user
          ? <><span className="masthead__user"><UserButton /></span><Link to="/app/dashboard" className="masthead__cta masthead__cta--wide">Dashboard<IconArrowRight size={18} /></Link></>
          : <button onClick={() => openSignIn()} className="masthead__cta">Get Started<IconArrowRight size={18} /></button>}
        <button className="masthead__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <IconClose size={22} /> : <IconMenu size={22} />}</button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="masthead__menu" onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}><Link to="/" onClick={() => setOpen(false)}>Home</Link><a href="#ai-tools" onClick={() => setOpen(false)}>Tools</a><a href="#pricing" onClick={() => setOpen(false)}>Pricing</a><Link to="/app/dashboard">Dashboard</Link></nav>}
  </header>;
}

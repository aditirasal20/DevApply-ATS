import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useClerk, useUser, UserButton } from "@clerk/react";
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const [open, setOpen] = useState(false);
  return <header>
    <div className="marketing-nav">
      <Link to="/" className="brand">DevApply.</Link>
      <nav aria-label="Main navigation" className="marketing-links"><Link to="/">Home</Link><a href="#ai-tools">Tools</a><a href="#pricing">Pricing</a></nav>
      <div className="flex items-center gap-3">
        {user ? <><Link to="/app/dashboard" className="button button-primary hidden sm:inline-flex">Dashboard</Link><UserButton /></> : <button onClick={() => openSignIn()} className="button button-primary">Get Started</button>}
        <button className="icon-button md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-links md:hidden" onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}><Link to="/" onClick={() => setOpen(false)}>Home</Link><a href="#ai-tools" onClick={() => setOpen(false)}>Tools</a><a href="#pricing" onClick={() => setOpen(false)}>Pricing</a><Link to="/app/dashboard">Dashboard</Link></nav>}
  </header>;
}

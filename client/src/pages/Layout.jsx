import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { IconArrowLeft, IconClose, IconMenu } from '../components/icons';
import Logo, { LogoMark } from '../components/Logo';
import { PageLoader } from '../components/ui';
import Sidebar from '../components/Sidebar';
import { SignIn, useUser } from "@clerk/react";

export default function Layout() {
  const [sidebar, setSidebar] = useState(false);
  const { user, isLoaded } = useUser();
  const location = useLocation();
  const content = useRef(null);
  const menu = useRef(null);
  const closeSidebar = () => { setSidebar(false); menu.current?.focus(); };
  useEffect(() => { content.current?.scrollTo(0, 0); }, [location.pathname]);
  useEffect(() => {
    if (!sidebar) return;
    const close = (event) => {
      if (event.key === 'Escape') { setSidebar(false); menu.current?.focus(); }
      if (event.key === 'Tab') {
        const links = [...document.querySelectorAll('#workspace-navigation a, #workspace-navigation button')];
        const first = menu.current;
        const last = links.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    const resize = () => { if (window.innerWidth >= 768) setSidebar(false); };
    document.addEventListener('keydown', close);
    window.addEventListener('resize', resize);
    return () => { document.removeEventListener('keydown', close); window.removeEventListener('resize', resize); };
  }, [sidebar]);

  if (!isLoaded) return <PageLoader full>Loading your workspace...</PageLoader>;
  if (!user) return <div className="auth-page">
    <aside className="auth-page__side band">
      <Link to="/" className="brand"><Logo /></Link>
      <div className="auth-page__pitch">
        <LogoMark size={88} />
        <p className="auth-page__title">Your career, moving forward.</p>
        <p>The AI-powered career assistant helping developers land their dream jobs.</p>
      </div>
      <Link to="/" className="auth-page__back"><IconArrowLeft size={18} />Back to home</Link>
    </aside>
    <main className="auth-page__main"><SignIn /></main>
  </div>;

  return <div className="app-shell">
    <a href="#workspace" className="skip-link">Skip to workspace</a>
    <header className="app-bar">
      <Link to="/" className="brand" aria-label="ResumeLint home"><Logo size={34} /></Link>
      <span className="app-bar__tagline">Your career, moving forward.</span>
      <button ref={menu} className="app-bar__toggle" aria-label={sidebar ? 'Close navigation' : 'Open navigation'} aria-expanded={sidebar} aria-controls="workspace-navigation" onClick={() => setSidebar(!sidebar)}>{sidebar ? <IconClose size={22} /> : <IconMenu size={22} />}</button>
    </header>
    {sidebar && <button tabIndex={-1} className="app-nav-backdrop" aria-label="Close navigation" onClick={closeSidebar} />}
    <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
    <main id="workspace" tabIndex={-1} ref={content} className="app-content" inert={sidebar || undefined}><Outlet /></main>
  </div>;
}

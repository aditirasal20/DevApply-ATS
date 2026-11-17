import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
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

  if (!isLoaded) return <div className="loading-state" role="status">Loading your workspace...</div>;
  if (!user) return <div className="auth-page"><Link to="/" className="brand">DevApply.</Link><SignIn /><Link to="/" className="text-sm text-gray-600">Back to home</Link></div>;

  return <div className="app-shell">
    <a href="#workspace" className="skip-link">Skip to workspace</a>
    <header className="app-topbar">
      <Link to="/" className="brand" aria-label="DevApply home">DevApply.</Link>
      <span className="hidden md:block text-xs text-gray-500">Your career, moving forward.</span>
      <button ref={menu} className="icon-button md:hidden" aria-label={sidebar ? 'Close navigation' : 'Open navigation'} aria-expanded={sidebar} aria-controls="workspace-navigation" onClick={() => setSidebar(!sidebar)}>{sidebar ? <X size={20} /> : <Menu size={20} />}</button>
    </header>
    <div className="app-body">
      {sidebar && <button tabIndex={-1} className="sidebar-backdrop md:hidden" aria-label="Close navigation" onClick={closeSidebar} />}
      <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
      <main id="workspace" tabIndex={-1} ref={content} className="app-content" inert={sidebar || undefined}><Outlet /></main>
    </div>
  </div>;
}

import { NavLink } from 'react-router-dom';
import { Show, useClerk, useUser } from "@clerk/react";
import { IconChart, IconCode, IconDoc, IconGrid, IconLetter, IconLogout, IconPlan, IconTarget } from './icons';

const navItems = [
  { to: '/app/dashboard', label: 'Dashboard', icon: IconGrid },
  { to: '/app/resumeanalyzer', label: 'Resume Analyzer', icon: IconDoc },
  { to: '/app/coverlettergenerator', label: 'Cover Letter', icon: IconLetter },
  { to: '/app/projectbulletgenerator', label: 'Project Bullets', icon: IconCode },
  { to: '/app/jobfitanalyzer', label: 'Job Fit', icon: IconTarget },
  { to: '/app/usage', label: 'Usage', icon: IconChart },
  { to: '/app/pricing', label: 'Plans & pricing', icon: IconPlan },
];

export default function Sidebar({ sidebar, setSidebar }) {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();
  return (
    <aside id="workspace-navigation" className={`app-nav ${sidebar ? 'is-open' : ''}`}>
      <p className="app-nav__label label">WORKSPACE</p>
      <nav aria-label="Workspace navigation" className="app-nav__links">
        {navItems.map((item) => <NavLink key={item.to} to={item.to} onClick={() => setSidebar(false)} className={({ isActive }) => `app-nav__link ${isActive ? 'active' : ''}`}><item.icon size={18} /><span>{item.label}</span></NavLink>)}
      </nav>
      <div className="app-nav__account">
        <button className="app-nav__profile" onClick={() => { openUserProfile(); setSidebar(false); }} aria-label="Open your profile">
          <img src={user.imageUrl} alt="" width="34" height="34" />
          <span className="app-nav__who"><span className="app-nav__name">{user.fullName || user.firstName || 'Your account'}</span><span className="app-nav__plan"><Show when={{
            plan: "premium"
          }} fallback="Free">Premium</Show> account</span></span>
        </button>
        <button onClick={() => signOut()} aria-label="Sign out" title="Sign out" className="icon-btn icon-btn--bare"><IconLogout size={18} /></button>
      </div>
    </aside>
  );
}

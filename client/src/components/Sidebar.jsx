import { NavLink } from 'react-router-dom';
import { Show, useClerk, useUser } from "@clerk/react";
import { House, SquarePen, Hash, FileText, Target, BarChart3, LogOut, CreditCard } from 'lucide-react';

const navItems = [
  { to: '/app/dashboard', label: 'Dashboard', icon: House },
  { to: '/app/resumeanalyzer', label: 'Resume Analyzer', icon: FileText },
  { to: '/app/coverlettergenerator', label: 'Cover Letter', icon: SquarePen },
  { to: '/app/projectbulletgenerator', label: 'Project Bullets', icon: Hash },
  { to: '/app/jobfitanalyzer', label: 'Job Fit', icon: Target },
  { to: '/app/usage', label: 'Usage', icon: BarChart3 },
  { to: '/app/pricing', label: 'Plans & pricing', icon: CreditCard },
];

export default function Sidebar({ sidebar, setSidebar }) {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();
  return (
    <aside id="workspace-navigation" className={`app-sidebar ${sidebar ? 'is-open' : ''}`}>
      <p className="px-4 pb-5 pt-2 text-xs font-semibold tracking-wider text-gray-500">WORKSPACE</p>
      <nav aria-label="Workspace navigation" className="sidebar-nav">
        {navItems.map((item) => <NavLink key={item.to} to={item.to} onClick={() => setSidebar(false)} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}><item.icon size={18} /><span>{item.label}</span></NavLink>)}
      </nav>
      <div className="mt-6 pt-4 border-t border-gray-300/50 flex items-center gap-2">
        <button className="flex flex-1 min-w-0 gap-3 items-center text-left rounded-lg p-2 hover:bg-black/5" onClick={() => { openUserProfile(); setSidebar(false); }} aria-label="Open your profile">
          <img src={user.imageUrl} alt="" className="w-9 h-9 rounded-full" />
          <span className="min-w-0"><span className="block truncate text-sm font-medium">{user.fullName || user.firstName || 'Your account'}</span><span className="block text-xs text-gray-500"><Show when={{
            plan: "premium"
          }} fallback="Free">Premium</Show> account</span></span>
        </button>
        <button onClick={() => signOut()} aria-label="Sign out" className="p-3 rounded-lg text-gray-500 hover:bg-black/5"><LogOut size={18} /></button>
      </div>
    </aside>
  );
}

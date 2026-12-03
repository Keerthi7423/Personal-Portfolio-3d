import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Wrench,
  Briefcase,
  GraduationCap,
  User,
  Mail,
  Settings,
  X,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Skills', to: '/admin/skills', icon: Wrench },
  { label: 'Experience', to: '/admin/experience', icon: Briefcase },
  { label: 'Education', to: '/admin/education', icon: GraduationCap },
  { label: 'Profile', to: '/admin/profile', icon: User },
  { label: 'Messages', to: '/admin/messages', icon: Mail },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        aria-label="Admin Navigation"
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-bg-secondary border-r border-border/50 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="KKV Logo"
              className="h-8 w-auto object-contain"
            />
            <div>
              <span className="font-heading text-sm font-bold tracking-widest text-text-primary block leading-none">
                KKV
              </span>
              <span className="text-[11px] text-gold tracking-wider uppercase">
                Admin Panel
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-steel/60 lg:hidden cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
          {navItems.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald/10 text-emerald border border-emerald/30'
                    : 'text-text-secondary hover:text-text-primary hover:bg-steel/40 border border-transparent'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border/50 text-xs text-text-secondary">
          <p className="font-medium text-text-primary">Keerthi Kumar V</p>
          <p className="text-text-secondary/70 mt-0.5">Portfolio Command v1.0</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
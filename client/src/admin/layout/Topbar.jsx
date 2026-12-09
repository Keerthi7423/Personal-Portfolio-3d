import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ExternalLink, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';

const pageTitles = {
  '/admin': 'Dashboard',
  '/admin/projects': 'Projects',
  '/admin/skills': 'Skills',
  '/admin/experience': 'Experience',
  '/admin/education': 'Education',
  '/admin/profile': 'Profile & Resume',
  '/admin/messages': 'Messages Inbox',
  '/admin/settings': 'Settings',
};

const Topbar = ({ onMenuClick }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const currentTitle = pageTitles[location.pathname] || 'Admin Command';

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/admin/login', { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-bg-secondary/95 backdrop-blur-sm border-b border-border/50 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Hamburger + Dynamic Page Title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="p-2 rounded-lg bg-bg-card border border-border/60 text-text-secondary hover:text-text-primary lg:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="font-heading text-lg sm:text-xl font-semibold tracking-wide text-text-primary">
          {currentTitle}
        </h1>
      </div>

      {/* Right: View Site + Logout */}
      <div className="flex items-center gap-2.5">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-card border border-border/60 text-xs sm:text-sm text-text-secondary hover:text-emerald hover:border-emerald/40 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">View Site</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-steel/60 border border-border/60 text-xs sm:text-sm text-text-primary hover:border-red-500/50 hover:text-red-400 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
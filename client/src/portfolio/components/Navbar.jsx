import { useState } from 'react';
import { Menu, X, Download, RotateCcw } from 'lucide-react';
import { useProfile } from '../../api/hooks/useProfile';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = ({ onReplayIntro }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: profile } = useProfile();

  return (
    <header className="sticky top-0 z-40 bg-bg-primary/90 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="KKV Logo" className="h-9 w-auto object-contain" />
          <span className="font-heading text-base font-bold tracking-widest text-text-primary">
            KKV
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-secondary hover:text-emerald transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay Intro"
              className="p-2 rounded-lg bg-bg-card border border-border/60 text-text-secondary hover:text-gold hover:border-gold/50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          {profile?.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-bg-card border border-emerald/50 text-xs font-medium text-emerald hover:bg-emerald/10 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
          ) : (
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald text-bg-primary text-xs font-semibold hover:bg-emerald/90 transition-colors"
            >
              Hire Me
            </a>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-lg bg-bg-card border border-border/60 text-text-secondary hover:text-text-primary cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-bg-secondary border-b border-border/50 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-sm text-text-secondary hover:text-emerald"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;

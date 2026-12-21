import { Link } from 'react-router-dom';
import { Code2, Globe, Mail } from 'lucide-react';
import { useProfile } from '../../api/hooks/useProfile';

const Footer = () => {
  const { data: profile } = useProfile();

  return (
    <footer className="bg-bg-secondary border-t border-border/40 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="KKV" className="h-7 w-auto object-contain" />
          <span className="text-xs text-text-secondary">
            © {new Date().getFullYear()} {profile?.name || 'Keerthi Kumar V'}. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-4">
          {profile?.socials?.github && (
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-text-secondary hover:text-emerald transition-colors"
            >
              <Code2 className="w-4 h-4" />
            </a>
          )}
          {profile?.socials?.linkedin && (
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-text-secondary hover:text-emerald transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
          )}
          <a
            href="#contact"
            aria-label="Contact"
            className="text-text-secondary hover:text-emerald transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <Link
            to="/admin/login"
            className="text-xs text-text-secondary/60 hover:text-gold transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

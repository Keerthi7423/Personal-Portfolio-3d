import { useEffect, useState } from 'react';
import { User, Layers, Briefcase, Code2, Mail, ArrowRight, Download, RotateCcw, ChevronDown } from 'lucide-react';
import Hero3D from '../three/Hero3D';
import { useProfile } from '../../api/hooks/useProfile';

// Put these three files in public/home/
const BG = '/home/throne-bg.webp'; // throne room only, no character
const FACE = '/home/portrait.png'; // your photo, transparent background
const MASK = '/home/mask.png';     // your ORIGINAL mask, same canvas size and alignment as FACE

// x / y are % positions taken from your mockup
const links = [
  { label: 'ABOUT', sub: 'The Ruler', href: '#about', icon: User, x: 35, y: 17 },
  { label: 'SKILLS', sub: 'The Armory', href: '#skills', icon: Layers, x: 26, y: 30 },
  { label: 'EXPERIENCE', sub: 'The Chronicles', href: '#experience', icon: Briefcase, x: 23, y: 48 },
  { label: 'PROJECTS', sub: 'The Conquests', href: '#projects', icon: Code2, x: 65, y: 17 },
  { label: 'CONTACT', sub: 'Summon Me', href: '#contact', icon: Mail, x: 74, y: 30 },
];

const clip = { split: 'inset(0 50% 0 0)', mask: 'inset(0 0 0 0)', face: 'inset(0 100% 0 0)' };

const Hero = ({ onReplayIntro, start = true }) => {
  const { data: profile } = useProfile();
  const [mode, setMode] = useState('split');
  const [touched, setTouched] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Reveal your face 10s after the intro, unless the visitor already chose
  useEffect(() => {
    if (!start || touched) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setMode('face'), 10000);
    return () => clearTimeout(timer);
  }, [start, touched]);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTilt({
      x: (e.clientX / window.innerWidth - 0.5) * 12,
      y: (e.clientY / window.innerHeight - 0.5) * 8,
    });
  };

  const choose = (value) => {
    setTouched(true);
    setMode(value);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden bg-bg-primary"
    >
      <img src={BG} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 opacity-50 pointer-events-none">
        <Hero3D />
      </div>

      {/* Top bar */}
      <header className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/80 to-transparent">
        <img src="/logo.png" alt="KKV" className="h-12 w-auto" />
        <nav className="hidden lg:flex gap-10 text-sm text-text-primary">
          {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((id) => (
            <a key={id} href={`#${id}`} className="capitalize hover:text-emerald transition-colors">
              {id}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          {onReplayIntro && (
            <button type="button" onClick={onReplayIntro} title="Replay Intro" className="p-2 rounded-lg border border-border/60 text-text-secondary hover:text-gold cursor-pointer">
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          {profile?.resumeUrl && (
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-1.5 border border-emerald/60 text-sm text-emerald hover:bg-emerald/10">
              Resume <Download className="w-4 h-4" />
            </a>
          )}
        </div>
      </header>

      {/* Glowing ring */}
      <div className="hidden md:block absolute left-1/2 top-[14%] -translate-x-1/2 w-[55vw] aspect-square rounded-full border-2 border-emerald/60 shadow-[0_0_40px_rgba(46,255,139,0.45)]" />

      {/* Character: face underneath, mask on top */}
      <div
        className="absolute inset-x-0 bottom-0 h-[88%] flex justify-center transition-transform duration-200 ease-out"
        style={{ transform: `translate(${tilt.x}px, ${tilt.y}px)` }}
      >
        <div className="relative h-full">
          <img src={FACE} alt={profile?.name || 'Keerthi Kumar V'} className="h-full w-auto max-w-none" />
          <img
            src={MASK}
            alt=""
            className="absolute inset-0 h-full w-full transition-[clip-path] duration-1000 ease-in-out"
            style={{ clipPath: clip[mode] }}
          />
        </div>
      </div>

      {/* Orbit links (desktop) */}
      {links.map(({ label, sub, href, icon: Icon, x, y }) => (
        <a
          key={label}
          href={href}
          style={{ left: `${x}%`, top: `${y}%` }}
          className="hidden md:flex absolute z-20 -translate-x-1/2 -translate-y-1/2 w-28 h-28 flex-col items-center justify-center rounded-full bg-black/70 border border-emerald/50 hover:border-emerald hover:shadow-[0_0_25px_rgba(46,255,139,0.6)] transition-all"
        >
          <Icon className="w-5 h-5 text-gold mb-1" />
          <span className="text-xs font-bold text-text-primary">{label}</span>
          <span className="text-[9px] uppercase text-gold">{sub}</span>
        </a>
      ))}

      {/* Name and buttons */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center text-center gap-2 px-4 pt-24 pb-6 bg-gradient-to-t from-black via-black/70 to-transparent">
        <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-wider uppercase text-text-primary">
          {profile?.name || 'Keerthi Kumar V'}
        </h1>
        <p className="text-sm sm:text-lg tracking-[0.3em] uppercase text-gold">The Architect of the Empire</p>
        <p className="text-xs sm:text-sm tracking-[0.28em] uppercase text-text-primary">
          {profile?.title || 'Full-Stack MERN Developer'}
        </p>

        <a href="#projects" className="mt-2 inline-flex items-center gap-2 px-10 py-3 border border-emerald text-sm font-semibold tracking-widest uppercase text-gold shadow-[0_0_20px_rgba(46,255,139,0.4)] hover:bg-emerald/10">
          Enter The Empire <ArrowRight className="w-4 h-4" />
        </a>

        <div className="flex gap-2 mt-1">
          {[['split', 'Split'], ['mask', 'Mask'], ['face', 'My Face']].map(([value, text]) => (
            <button
              key={value}
              type="button"
              onClick={() => choose(value)}
              aria-pressed={mode === value}
              className={`px-3 py-1 rounded-full text-xs border cursor-pointer ${mode === value ? 'border-emerald text-emerald' : 'border-border/60 text-text-secondary'}`}
            >
              {text}
            </button>
          ))}
        </div>

        <div className="flex md:hidden flex-wrap justify-center gap-2 mt-2">
          {links.map(({ label, href }) => (
            <a key={label} href={href} className="px-3 py-1.5 rounded-full border border-emerald/40 text-[11px] text-text-primary">
              {label}
            </a>
          ))}
        </div>

        <ChevronDown className="w-5 h-5 text-emerald animate-bounce motion-reduce:animate-none" />
      </div>
    </section>
  );
};

export default Hero;
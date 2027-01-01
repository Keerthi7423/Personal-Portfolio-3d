import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Menu, RotateCcw, GraduationCap, Layers, Code2 } from 'lucide-react';
import WorkstationCanvas from '../three/WorkstationCanvas';
import Desk from '../three/Desk';
import Chair from '../three/Chair';
import Monitors from '../three/Monitors';
import Accessories from '../three/Accessories';
import GoldMarkers from '../three/GoldMarkers';
import { useProfile } from '../../api/hooks/useProfile';
import { useProjects } from '../../api/hooks/useProjects';

const techBadges = ['React', 'Next.js', 'JavaScript', 'Flutter', 'Node.js', 'MongoDB', 'AWS', 'Docker'];

const AUDIO_SRC = '/audio/(24 Bit)ACDC-Back In Black-06-Back In Black.mp3';

const Hero = ({ onReplayIntro }) => {
  const { data: profile } = useProfile();
  const { data: projects = [] } = useProjects();
  const featured = projects.find((p) => p.featured) || projects[0];
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Attempt immediate autoplay on load/refresh, with first-interaction fallback for browser policy
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          window.removeEventListener('pointerdown', tryPlay);
          window.removeEventListener('keydown', tryPlay);
        })
        .catch(() => {
          // Browser blocked unmuted autoplay until first user gesture
        });
    };

    tryPlay();
    window.addEventListener('pointerdown', tryPlay);
    window.addEventListener('keydown', tryPlay);
    return () => {
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('keydown', tryPlay);
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleMarkerSelect = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#070304] text-text-primary flex flex-col justify-between"
    >
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" />

      {/* 3D Workstation Canvas */}
      <div className="absolute inset-0 z-0">
        <WorkstationCanvas>
          <Desk />
          <Chair />
          <Monitors isPlaying={isPlaying} onToggleMusic={toggleMusic} />
          <Accessories />
          <GoldMarkers onSelect={handleMarkerSelect} />
        </WorkstationCanvas>
      </div>

      {/* Top Navigation */}
      <header className="relative z-20 px-6 lg:px-10 pt-5 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2.5 pointer-events-auto">
          <img src="/logo.png" alt="KKV Logo" className="h-9 w-auto object-contain" />
          <span className="font-heading text-base font-bold tracking-widest text-text-primary">
            KKV
          </span>
        </div>

        <div className="flex items-center gap-2.5 pointer-events-auto">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay Intro"
              className="p-2 rounded-lg bg-bg-card/80 border border-border/60 text-text-secondary hover:text-gold hover:border-gold/50 transition-colors cursor-pointer backdrop-blur-sm"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-bg-card/80 border border-border/70 text-xs font-medium text-text-primary hover:border-gold/60 transition-colors backdrop-blur-sm"
          >
            <Menu className="w-3.5 h-3.5 text-gold" />
            Menu
          </a>
          {profile?.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-bg-card/80 border border-gold/60 text-xs font-medium text-gold hover:bg-gold/10 transition-colors backdrop-blur-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
          )}
        </div>
      </header>

      {/* Main Overlay: Left Info Panel + Right Glass Panels */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-10 py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pointer-events-none">
        {/* Left Information Panel */}
        <div className="max-w-md space-y-4 pointer-events-auto">
          <p className="text-xs font-mono tracking-[0.25em] text-gold uppercase">
            &gt; PORTFOLIO.EXE
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-wider text-text-primary leading-tight">
            {profile?.name || 'KEERTHI KUMAR V'}
          </h1>

          <p className="text-sm font-semibold tracking-[0.22em] uppercase text-gold border-b border-gold/40 pb-3 inline-block">
            {profile?.title || 'FRONTEND DEVELOPER'}
          </p>

          <p className="text-sm text-text-secondary leading-relaxed">
            {profile?.tagline ||
              'Building modern, scalable and immersive web & mobile experiences with code, design and a lot of curiosity.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B80F17] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#D4121A] transition-colors shadow-lg"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={profile?.resumeUrl || '#contact'}
              target={profile?.resumeUrl ? '_blank' : undefined}
              rel={profile?.resumeUrl ? 'noreferrer' : undefined}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-bg-card/85 border border-gold/50 text-xs font-semibold tracking-wider uppercase text-text-primary hover:border-gold transition-colors backdrop-blur-sm"
            >
              <Download className="w-4 h-4 text-gold" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Right-Side Glass Panels */}
        <div className="w-full max-w-xs space-y-3.5 pointer-events-auto hidden md:block">
          {/* Currently Learning */}
          <div className="bg-bg-card/75 backdrop-blur-md border border-gold/35 rounded-xl p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-gold">
              <GraduationCap className="w-4 h-4" />
              Currently Learning
            </div>
            <p className="text-xs text-text-primary">
              System Design & Scalable Architecture
            </p>
            <div className="flex items-center gap-2.5">
              <div className="flex-1 h-2 rounded-full bg-bg-primary overflow-hidden border border-border/40">
                <div className="h-full w-[68%] bg-gradient-to-r from-[#D4121A] to-[#FF4D58] rounded-full" />
              </div>
              <span className="text-[11px] font-mono text-text-secondary">68%</span>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="bg-bg-card/75 backdrop-blur-md border border-gold/35 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-gold">
              <Layers className="w-4 h-4" />
              Tech Stack
            </div>
            <div className="grid grid-cols-4 gap-2">
              {techBadges.map((tech) => (
                <div
                  key={tech}
                  className="py-2 px-1 rounded-lg bg-bg-primary/80 border border-border/50 text-[10px] font-medium text-text-secondary text-center truncate"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          {/* Featured Project */}
          <div className="bg-bg-card/75 backdrop-blur-md border border-gold/35 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-gold">
              <Code2 className="w-4 h-4" />
              Featured Project
            </div>
            <p className="text-sm font-semibold text-text-primary">
              {featured?.title || 'Sports Dashboard'}
            </p>
            <p className="text-xs text-text-secondary line-clamp-2">
              {featured?.shortDescription ||
                'A 3D interactive UI with real-time data.'}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(featured?.techStack || ['React', 'Three.js', 'Tailwind']).slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 text-[10px] rounded bg-bg-primary/80 border border-border/50 text-text-secondary"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="relative z-10 pb-4 text-center pointer-events-none">
        <p className="text-xs tracking-[0.25em] text-text-secondary/70 uppercase">
          — Click a glowing part to explore —
        </p>
      </div>
    </section>
  );
};

export default Hero;

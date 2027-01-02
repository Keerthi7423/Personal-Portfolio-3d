import { Download, Send, Calendar, MapPin, GraduationCap, Code2, Monitor, Layers, Zap } from 'lucide-react';
import WorkstationCanvas from '../three/WorkstationCanvas';
import Desk from '../three/Desk';
import Chair from '../three/Chair';
import Monitors from '../three/Monitors';
import Accessories from '../three/Accessories';
import GoldMarkers from '../three/GoldMarkers';
import { useProfile } from '../../api/hooks/useProfile';

const capabilities = [
  {
    icon: Monitor,
    title: 'Web Development',
    desc: 'Responsive & scalable apps',
  },
  {
    icon: Layers,
    title: 'UI/UX Implementation',
    desc: 'Pixel-perfect & modern UIs',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    desc: 'Fast, clean & SEO friendly',
  },
];

const About = () => {
  const { data: profile } = useProfile();

  const portraitSrc =
    profile?.photoUrl || '/intro/Person_smiling_with_dark_background_8df7adab_2K.png';

  const stats =
    profile?.stats && profile.stats.length > 0
      ? profile.stats.slice(0, 3)
      : [
          { value: '10+', label: 'Projects Built' },
          { value: '15+', label: 'Technologies' },
          { value: '1000+', label: 'Hours of Coding' },
        ];

  const handleMarkerSelect = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden bg-[#070304] text-text-primary py-16 lg:py-20 flex items-center"
    >
      {/* Same 3D Workstation Canvas in Background */}
      <div className="absolute inset-0 z-0 opacity-85">
        <WorkstationCanvas>
          <Desk />
          <Chair />
          <Monitors />
          <Accessories />
          <GoldMarkers onSelect={handleMarkerSelect} />
        </WorkstationCanvas>
      </div>

      {/* Left Glass About Card */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-10">
        <div className="max-w-xl bg-bg-card/80 backdrop-blur-md border border-gold/45 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
          <div>
            <p className="text-xs font-mono tracking-[0.22em] text-gold uppercase">
              // 01 ABOUT ME
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary mt-1.5">
              I build things for the web.
            </h2>
          </div>

          {/* Profile Header */}
          <div className="flex items-center gap-4">
            <img
              src={portraitSrc}
              alt={profile?.name || 'Keerthi Kumar V'}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover object-top border border-gold/60 shrink-0"
            />
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold tracking-wider text-text-primary">
                {profile?.name || 'KEERTHI KUMAR V'}
              </h3>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mt-0.5">
                {profile?.title || 'FRONTEND DEVELOPER'}
              </p>
              <div className="inline-flex items-center gap-1.5 mt-1.5 text-xs text-emerald">
                <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
                Available for work
              </div>
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-text-secondary leading-relaxed">
            {profile?.bio ||
              "I'm a Full-Stack Developer who loves turning ideas into modern, scalable, and user-friendly web experiences. I enjoy building clean UIs, solving real problems, and constantly learning new technologies."}
          </p>

          {/* 4 Info Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-primary/70 border border-gold/30">
              <Calendar className="w-4 h-4 text-gold shrink-0" />
              <div>
                <p className="text-xs font-semibold text-text-primary">
                  {profile?.yearsOfExperience || 1}+ Years
                </p>
                <p className="text-[11px] text-text-secondary">Experience</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-primary/70 border border-gold/30">
              <MapPin className="w-4 h-4 text-gold shrink-0" />
              <div>
                <p className="text-xs font-semibold text-text-primary">
                  {profile?.location || 'Bengaluru, IN'}
                </p>
                <p className="text-[11px] text-text-secondary">Location</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-primary/70 border border-gold/30">
              <GraduationCap className="w-4 h-4 text-gold shrink-0" />
              <div>
                <p className="text-xs font-semibold text-text-primary">B.E. (CSE)</p>
                <p className="text-[11px] text-text-secondary">Graduated 2025</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-primary/70 border border-gold/30">
              <Code2 className="w-4 h-4 text-gold shrink-0" />
              <div>
                <p className="text-xs font-semibold text-text-primary">Open to</p>
                <p className="text-[11px] text-text-secondary">Full-time / Remote</p>
              </div>
            </div>
          </div>

          {/* 3 Capabilities */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {capabilities.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-3 rounded-xl bg-bg-primary/70 border border-border/60 text-center space-y-1"
              >
                <Icon className="w-4 h-4 text-gold mx-auto" />
                <p className="text-xs font-semibold text-text-primary">{title}</p>
                <p className="text-[10px] text-text-secondary">{desc}</p>
              </div>
            ))}
          </div>

          {/* 3 Stat Counters */}
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border/50 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                  {s.value}
                </p>
                <p className="text-[11px] text-text-secondary">{s.label}</p>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {profile?.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B80F17] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#D4121A] transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            )}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-bg-primary/80 border border-gold/50 text-xs font-semibold tracking-wider uppercase text-text-primary hover:border-gold transition-colors"
            >
              <Send className="w-4 h-4 text-gold" />
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

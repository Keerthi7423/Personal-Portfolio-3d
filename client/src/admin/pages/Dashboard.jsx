import { Link } from 'react-router-dom';
import {
  FolderKanban,
  Wrench,
  Mail,
  Briefcase,
  Plus,
  UserCog,
  Clock,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { useProjects } from '../../api/hooks/useProjects';
import { useSkills } from '../../api/hooks/useSkills';
import { useExperience } from '../../api/hooks/useExperience';
import { useEducation } from '../../api/hooks/useEducation';
import { useMessages } from '../../api/hooks/useMessages';

const Dashboard = () => {
  const { data: projects = [] } = useProjects();
  const { data: skills = [] } = useSkills();
  const { data: experiences = [] } = useExperience();
  const { data: educations = [] } = useEducation();
  const { data: msgRes, isLoading: loadingMsgs } = useMessages({ limit: 5 });

  const recentMessages = msgRes?.data || [];
  const unreadCount = msgRes?.unreadCount ?? 0;
  const totalMessages = msgRes?.total ?? 0;
  const featuredCount = projects.filter((p) => p.featured).length;

  const stats = [
    {
      title: 'Total Projects',
      value: projects.length,
      subtitle: `${featuredCount} featured on Home`,
      icon: FolderKanban,
      accent: 'emerald',
      to: '/admin/projects',
    },
    {
      title: 'Skills in Armory',
      value: skills.length,
      subtitle: 'Across 4 categories',
      icon: Wrench,
      accent: 'silver',
      to: '/admin/skills',
    },
    {
      title: 'Unread Messages',
      value: unreadCount,
      subtitle: `${totalMessages} total inquiries`,
      icon: Mail,
      accent: 'gold',
      to: '/admin/messages',
    },
    {
      title: 'Chronicles',
      value: experiences.length + educations.length,
      subtitle: `${experiences.length} work • ${educations.length} education`,
      icon: Briefcase,
      accent: 'silver',
      to: '/admin/experience',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-text-primary">
            Welcome back, Keerthi
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            Overview of your portfolio content and incoming inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/projects/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Add Project
          </Link>
          <Link
            to="/admin/profile"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-bg-card border border-border/70 text-sm text-text-primary hover:border-emerald/50 transition-colors"
          >
            <UserCog className="w-4 h-4 text-text-secondary" aria-hidden="true" />
            Edit Profile
          </Link>
        </div>
      </div>

      <section aria-label="Portfolio Statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </section>

      <section className="bg-bg-card border border-border/60 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border/50 flex items-center justify-between">
          <div>
            <h3 className="font-heading text-lg font-semibold text-text-primary">
              Recent Messages
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Latest submissions from your Contact form
            </p>
          </div>
          <Link
            to="/admin/messages"
            className="text-xs font-medium text-emerald hover:underline"
          >
            View All →
          </Link>
        </div>

        {loadingMsgs ? (
          <div className="p-6 text-sm text-text-secondary">Loading recent messages...</div>
        ) : recentMessages.length === 0 ? (
          <div className="p-6 text-sm text-text-secondary">No messages yet.</div>
        ) : (
          <div className="divide-y divide-border/40">
            {recentMessages.map((msg) => (
              <div
                key={msg._id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-bg-secondary/50 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-semibold text-text-primary truncate">
                      {msg.name}
                    </span>
                    {!msg.read && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-gold/15 text-gold border border-gold/40">
                        Unread
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary truncate mt-0.5">
                    {msg.subject}
                  </p>
                </div>

                <div className="flex items-center gap-3 text-xs text-text-secondary shrink-0">
                  <span className="hidden md:inline text-text-secondary/70">
                    {msg.email}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;

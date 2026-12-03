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

// Dummy data (Will be replaced with live API data in Week 4)
const dummyStats = [
  {
    title: 'Total Projects',
    value: 8,
    subtitle: '4 featured on Home',
    icon: FolderKanban,
    accent: 'emerald',
    to: '/admin/projects',
  },
  {
    title: 'Skills in Armory',
    value: 16,
    subtitle: 'Across 4 categories',
    icon: Wrench,
    accent: 'silver',
    to: '/admin/skills',
  },
  {
    title: 'Unread Messages',
    value: 3,
    subtitle: '12 total inquiries',
    icon: Mail,
    accent: 'gold',
    to: '/admin/messages',
  },
  {
    title: 'Chronicles',
    value: 5,
    subtitle: '3 work • 2 education',
    icon: Briefcase,
    accent: 'silver',
    to: '/admin/experience',
  },
];

const dummyRecentMessages = [
  {
    id: '1',
    name: 'Sarah Connor',
    email: 'sarah@techcorp.com',
    subject: 'Full-Stack MERN Opportunity',
    read: false,
    time: '2 hours ago',
  },
  {
    id: '2',
    name: 'Arjun Mehta',
    email: 'arjun@studio3d.io',
    subject: 'Freelance Three.js Collaboration',
    read: false,
    time: 'Yesterday',
  },
  {
    id: '3',
    name: 'Priya Nair',
    email: 'priya@recruiter.in',
    subject: 'Interview Schedule — Backend Role',
    read: true,
    time: '3 days ago',
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-text-primary">
            Welcome back, Keerthi
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            Overview of your portfolio content and incoming inquiries.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/projects"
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

      {/* KPI Stat Cards Grid */}
      <section aria-label="Portfolio Statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {dummyStats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </section>

      {/* Recent Messages Preview */}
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

        <div className="divide-y divide-border/40">
          {dummyRecentMessages.map((msg) => (
            <div
              key={msg.id}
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
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
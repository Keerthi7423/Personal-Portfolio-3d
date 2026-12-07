import { useState } from 'react';
import { Search, MailOpen, Mail, Trash2, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../../shared/Modal';
import ConfirmModal from '../components/ConfirmModal';

const initialMessages = [
  {
    _id: '1',
    name: 'Sarah Connor',
    email: 'sarah@techcorp.com',
    subject: 'Full-Stack MERN Opportunity',
    message: 'Hi Keerthi, loved your 3D portfolio! We have an opening for a Full-Stack MERN developer.',
    read: false,
    createdAt: '2 hours ago',
  },
  {
    _id: '2',
    name: 'Arjun Mehta',
    email: 'arjun@studio3d.io',
    subject: 'Freelance Three.js Collaboration',
    message: 'Would you be interested in collaborating on an interactive product showcase?',
    read: true,
    createdAt: 'Yesterday',
  },
];

const Messages = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'unread'
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = messages.filter((m) => {
    const matchesFilter = filter === 'all' || !m.read;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const toggleRead = (id) => {
    setMessages((prev) =>
      prev.map((m) => (m._id === id ? { ...m, read: !m.read } : m))
    );
    toast.success('Message status updated');
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setMessages((prev) => prev.filter((m) => m._id !== deleteTarget._id));
    toast.success('Message deleted');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-text-primary">Messages Inbox</h2>
        <p className="text-sm text-text-secondary mt-1">
          View, search, and manage inquiries from your Contact form.
        </p>
      </div>

      {/* Search + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or subject..."
            className="w-full bg-bg-card border border-border/70 rounded-lg pl-10 pr-4 py-2 text-sm text-text-primary focus:outline-none focus:border-emerald"
          />
        </div>

        <div className="flex gap-2">
          {['all', 'unread'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium capitalize cursor-pointer ${
                filter === tab
                  ? 'bg-emerald/15 text-emerald border border-emerald/40'
                  : 'bg-bg-card text-text-secondary border border-border/60'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Messages List */}
      <div className="bg-bg-card border border-border/60 rounded-xl divide-y divide-border/40">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-text-secondary">
            No messages found.
          </div>
        ) : (
          filtered.map((msg) => (
            <div
              key={msg._id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-bg-secondary/40 transition-colors"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-sm text-text-primary">{msg.name}</span>
                  {!msg.read && (
                    <span className="px-2 py-0.5 text-[10px] font-semibold uppercase rounded-full bg-gold/15 text-gold border border-gold/40">
                      Unread
                    </span>
                  )}
                  <span className="text-xs text-text-secondary/70">{msg.createdAt}</span>
                </div>
                <p className="text-sm text-text-primary">{msg.subject}</p>
                <p className="text-xs text-text-secondary truncate">{msg.email}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedMsg(msg)}
                  aria-label="Read message"
                  className="p-2 rounded-lg bg-bg-secondary border border-border/60 text-text-secondary hover:text-emerald cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleRead(msg._id)}
                  aria-label="Toggle read status"
                  className="p-2 rounded-lg bg-bg-secondary border border-border/60 text-text-secondary hover:text-gold cursor-pointer"
                >
                  {msg.read ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(msg)}
                  aria-label="Delete message"
                  className="p-2 rounded-lg bg-bg-secondary border border-border/60 text-text-secondary hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* View Message Modal */}
      <Modal
        isOpen={Boolean(selectedMsg)}
        onClose={() => setSelectedMsg(null)}
        title={selectedMsg?.subject || 'Message'}
      >
        {selectedMsg && (
          <div className="space-y-4">
            <div className="text-xs text-text-secondary space-y-1">
              <p><strong className="text-text-primary">From:</strong> {selectedMsg.name}</p>
              <p><strong className="text-text-primary">Email:</strong> {selectedMsg.email}</p>
            </div>
            <p className="text-sm text-text-primary leading-relaxed bg-bg-secondary p-4 rounded-lg border border-border/50">
              {selectedMsg.message}
            </p>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Message"
        message={`Are you sure you want to delete the message from ${deleteTarget?.name}?`}
      />
    </div>
  );
};

export default Messages;
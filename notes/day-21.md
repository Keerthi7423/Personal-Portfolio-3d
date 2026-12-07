# 📘 Day 21: Messages Inbox, Settings Page, Shared `Modal`, `ConfirmModal` & `react-hot-toast`

---

## 📑 Table of Contents
1. [Overview & Day 21 Goals](#1-overview--day-21-goals)
2. [Step-by-Step Implementation Guide](#2-step-by-step-implementation-guide)
   - Step 1: Install `react-hot-toast`
   - Step 2: Create `client/src/shared/Modal.jsx`
   - Step 3: Create `client/src/admin/components/ConfirmModal.jsx`
   - Step 4: Create `client/src/admin/pages/Messages.jsx`
   - Step 5: Create `client/src/admin/pages/Settings.jsx`
   - Step 6: Wire `<Toaster />`, `Messages`, & `Settings` in `client/src/App.jsx`
3. [Top Interview Questions & Deep Answers](#3-top-interview-questions--deep-answers)

---

## 1. Overview & Day 21 Goals

According to your 2-month plan for **Sunday (Week 3, Day 21)**:
> *"Sun (5-6h): Messages page, Settings page, shared Modal, Toast, ConfirmModal."*

Today completes **Week 3 (Admin Panel UI)**! Every single one of the 9 Admin Panel pages now has a complete, responsive UI ready to connect to your live backend in Week 4.

---

## 2. Step-by-Step Implementation Guide

### Step 1: Install `react-hot-toast`
In `client/`:
```powershell
npm install react-hot-toast
```

---

### Step 2: Create `client/src/shared/Modal.jsx`
Create folder `client/src/shared/` and file `Modal.jsx` (supports `Escape` key & backdrop click):

```jsx
import { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-black/75"
      />

      {/* Modal Box */}
      <div className="relative z-10 w-full max-w-lg bg-bg-card border border-border/70 rounded-xl shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border/50 flex items-center justify-between">
          <h3 className="font-heading text-lg font-semibold text-text-primary">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-steel/60 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
```

---

### Step 3: Create `client/src/admin/components/ConfirmModal.jsx`

```jsx
import Modal from '../../shared/Modal';

const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed? This action cannot be undone.',
  confirmText = 'Delete',
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p className="text-sm text-text-secondary">{message}</p>

      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-bg-secondary border border-border/70 text-sm text-text-secondary hover:text-text-primary cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors cursor-pointer"
        >
          {confirmText}
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
```

---

### Step 4: Create `client/src/admin/pages/Messages.jsx`

```jsx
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
```

---

### Step 5: Create `client/src/admin/pages/Settings.jsx`

```jsx
import { useState } from 'react';
import { Lock, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Settings = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.currentPassword || !form.newPassword) {
      toast.error('Please fill in all password fields.');
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }
    toast.success('Password updated! (Will connect to PUT /api/auth/password in Week 4)');
    setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const inputClass =
    'w-full bg-bg-secondary border border-border/70 rounded-lg px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-emerald';

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-text-primary">Settings</h2>
        <p className="text-sm text-text-secondary mt-1">Manage your admin security and session.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-bg-card border border-border/60 rounded-xl p-6 space-y-4">
        <h3 className="font-heading text-lg font-semibold text-text-primary">Change Password</h3>

        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
            Current Password
          </label>
          <input
            type="password"
            value={form.currentPassword}
            onChange={(e) => setForm({ ...form, currentPassword: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
            New Password
          </label>
          <input
            type="password"
            value={form.newPassword}
            onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
            Confirm New Password
          </label>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 cursor-pointer"
        >
          <Lock className="w-4 h-4" />
          Update Password
        </button>
      </form>

      <div className="bg-bg-card border border-border/60 rounded-xl p-6 flex items-center justify-between">
        <div>
          <h3 className="font-heading text-base font-semibold text-text-primary">Session</h3>
          <p className="text-xs text-text-secondary mt-0.5">Sign out of your Admin Command session.</p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/admin/login')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/40 text-red-400 text-sm font-medium hover:bg-red-500/20 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Settings;
```

---

### Step 6: Wire `<Toaster />`, `Messages`, & `Settings` in `client/src/App.jsx`
1. Import `Toaster` from `'react-hot-toast'`, `Messages`, and `Settings`.
2. Add `<Toaster position="top-right" toastOptions={{ style: { background: '#151C20', color: '#E6EAEA', border: '1px solid #4A5560' } }} />` inside `<BrowserRouter>`.
3. Replace the `messages` and `settings` placeholder routes with `<Messages />` and `<Settings />`.

---

## 3. Top Interview Questions & Deep Answers

### 🟢 Junior Level
#### Q1: Why use a shared `ConfirmModal` instead of `window.confirm()`?
> **Answer**: `window.confirm()` blocks the main browser thread, cannot be styled to match your brand's dark theme, and behaves inconsistently across mobile browsers. A custom React `ConfirmModal` is non-blocking, accessible (`role="dialog"`, `Escape` key), and matches the KKV design system.

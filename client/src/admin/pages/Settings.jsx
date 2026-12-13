import { useState } from 'react';
import { Lock, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axiosClient from '../../api/axiosClient';
import useAuthStore from '../../store/authStore';

const Settings = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.currentPassword || !form.newPassword) {
      toast.error('Please fill in all password fields.');
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      await axiosClient.put('/auth/password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      toast.success('Password updated successfully!');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/admin/login', { replace: true });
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
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 disabled:opacity-50 cursor-pointer"
        >
          <Lock className="w-4 h-4" />
          {isSubmitting ? 'Updating...' : 'Update Password'}
        </button>
      </form>

      <div className="bg-bg-card border border-border/60 rounded-xl p-6 flex items-center justify-between">
        <div>
          <h3 className="font-heading text-base font-semibold text-text-primary">Session</h3>
          <p className="text-xs text-text-secondary mt-0.5">Sign out of your Admin Command session.</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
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

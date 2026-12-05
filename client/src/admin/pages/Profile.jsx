import { useState } from 'react';
import { Save, Upload } from 'lucide-react';

const Profile = () => {
  const [form, setForm] = useState({
    name: 'Keerthi Kumar V',
    title: 'Full-Stack MERN Developer',
    tagline: "I don't follow trends. I rule the stack.",
    bio: 'Full-stack developer crafting high-performance APIs and interactive 3D web experiences.',
    email: 'keerthi@example.com',
    location: 'Bengaluru, India',
    github: 'https://github.com/Keerthi7423',
    linkedin: 'https://linkedin.com/in/keerthi',
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Profile saved (dummy):', form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const inputClass =
    'w-full bg-bg-secondary border border-border/70 rounded-lg px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-emerald';

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-text-primary">Profile & Resume</h2>
        <p className="text-sm text-text-secondary mt-1">
          Update your Hero & About details, profile photo, and downloadable PDF resume.
        </p>
      </div>

      {saved && (
        <div className="p-3 rounded-lg bg-emerald/10 border border-emerald/40 text-emerald text-sm">
          Profile changes saved! (Will sync to MongoDB + Cloudinary in Week 4)
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-bg-card border border-border/60 rounded-xl p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">Name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">Title</label>
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">Tagline</label>
          <input type="text" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className={inputClass} />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">Bio</label>
          <textarea rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className={inputClass} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">Location</label>
            <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">GitHub URL</label>
            <input type="url" value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">LinkedIn URL</label>
            <input type="url" value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} className={inputClass} />
          </div>
        </div>

        {/* Photo & Resume Upload */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border/40">
          <label className="flex items-center gap-3 p-3 rounded-lg bg-bg-secondary border border-border/70 hover:border-emerald/50 cursor-pointer">
            <Upload className="w-4 h-4 text-emerald shrink-0" />
            <span className="text-xs text-text-secondary">Upload Profile Photo (PNG/JPG)</span>
            <input type="file" accept="image/*" className="hidden" />
          </label>
          <label className="flex items-center gap-3 p-3 rounded-lg bg-bg-secondary border border-border/70 hover:border-emerald/50 cursor-pointer">
            <Upload className="w-4 h-4 text-gold shrink-0" />
            <span className="text-xs text-text-secondary">Upload Resume (PDF)</span>
            <input type="file" accept="application/pdf" className="hidden" />
          </label>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;

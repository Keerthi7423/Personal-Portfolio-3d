import { useEffect, useState } from 'react';
import { Save, Upload, ExternalLink } from 'lucide-react';
import { useProfile, useUpdateProfile } from '../../api/hooks/useProfile';

const Profile = () => {
  const { data: profile, isLoading, isError, error } = useProfile();
  const updateMutation = useUpdateProfile();

  const [form, setForm] = useState({
    name: '',
    title: '',
    tagline: '',
    bio: '',
    email: '',
    location: '',
    github: '',
    linkedin: '',
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || '',
        title: profile.title || '',
        tagline: profile.tagline || '',
        bio: profile.bio || '',
        email: profile.email || '',
        location: profile.location || '',
        github: profile.socials?.github || '',
        linkedin: profile.socials?.linkedin || '',
      });
    }
  }, [profile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('title', form.title);
    formData.append('tagline', form.tagline);
    formData.append('bio', form.bio);
    formData.append('email', form.email);
    formData.append('location', form.location);
    formData.append(
      'socials',
      JSON.stringify({ github: form.github, linkedin: form.linkedin })
    );
    if (photoFile) formData.append('photo', photoFile);
    if (resumeFile) formData.append('resume', resumeFile);

    updateMutation.mutate(formData, {
      onSuccess: () => {
        setPhotoFile(null);
        setResumeFile(null);
      },
    });
  };

  if (isLoading) {
    return <div className="text-sm text-text-secondary">Loading profile...</div>;
  }

  if (isError) {
    return (
      <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/40 text-red-400 text-sm">
        {error.message}
      </div>
    );
  }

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
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 rounded-lg bg-bg-secondary border border-border/70 hover:border-emerald/50 cursor-pointer">
              <Upload className="w-4 h-4 text-emerald shrink-0" />
              <span className="text-xs text-text-secondary truncate">
                {photoFile ? photoFile.name : 'Upload Profile Photo (PNG/JPG)'}
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
            {profile?.photoUrl && (
              <a
                href={profile.photoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-emerald hover:underline"
              >
                View current photo <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 rounded-lg bg-bg-secondary border border-border/70 hover:border-emerald/50 cursor-pointer">
              <Upload className="w-4 h-4 text-gold shrink-0" />
              <span className="text-xs text-text-secondary truncate">
                {resumeFile ? resumeFile.name : 'Upload Resume (PDF)'}
              </span>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
            {profile?.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-gold hover:underline"
              >
                View current resume <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {updateMutation.isPending ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;

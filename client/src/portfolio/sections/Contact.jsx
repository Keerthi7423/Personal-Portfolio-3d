import { useState } from 'react';
import { User, Mail, MessageSquare, Send, Copy, Check, Phone, MapPin, Download, Home } from 'lucide-react';
import toast from 'react-hot-toast';
import WorkstationCanvas from '../three/WorkstationCanvas';
import Desk from '../three/Desk';
import Chair from '../three/Chair';
import Monitors from '../three/Monitors';
import Accessories from '../three/Accessories';
import GoldMarkers from '../three/GoldMarkers';
import axiosClient from '../../api/axiosClient';
import { useProfile } from '../../api/hooks/useProfile';

const Contact = () => {
  const { data: profile } = useProfile();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (label, value) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    toast.success(`${label} copied!`);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill in your name, email, and message.');
      return;
    }

    setIsSending(true);
    try {
      await axiosClient.post('/messages', {
        name: form.name,
        email: form.email,
        subject: 'Portfolio Contact Inquiry',
        message: form.message,
      });
      toast.success('Message sent! Thank you for reaching out.');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      toast.error(err.message || 'Failed to send message');
    } finally {
      setIsSending(false);
    }
  };

  const handleMarkerSelect = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const emailVal = profile?.email || 'keerthi.kumar.v@gmail.com';
  const phoneVal = profile?.phone || '+91 98765 43210';
  const locationVal = profile?.location || 'Bengaluru, Karnataka, India';

  const inputClass =
    'w-full bg-bg-primary/75 border border-gold/30 rounded-lg pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-gold transition-colors';

  return (
    <section
      id="contact"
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

      {/* Right Glass Contact Card */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-10 flex justify-end">
        <div className="w-full max-w-xl bg-bg-card/80 backdrop-blur-md border border-gold/45 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
          <div>
            <p className="text-xs font-mono tracking-[0.22em] text-gold uppercase">
              // 05 CONTACT
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary mt-1.5">
              Let&apos;s build something together.
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary mt-1">
              Have an idea, a project, or an opportunity? I&apos;d love to hear from you.
            </p>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="relative">
              <User className="w-4 h-4 text-gold/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="relative">
              <Mail className="w-4 h-4 text-gold/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="relative">
              <MessageSquare className="w-4 h-4 text-gold/70 absolute left-3.5 top-3.5" />
              <textarea
                rows={3}
                placeholder="Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#B80F17] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#D4121A] transition-colors disabled:opacity-50 cursor-pointer shadow-lg"
            >
              <Send className="w-4 h-4" />
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          {/* Direct Contact Info with Copy */}
          <div className="space-y-2 pt-2 border-t border-border/50">
            {[
              { label: 'Email', value: emailVal, icon: Mail },
              { label: 'Phone', value: phoneVal, icon: Phone },
              { label: 'Location', value: locationVal, icon: MapPin },
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-bg-primary/70 border border-gold/25 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-text-primary truncate">{value}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(label, value)}
                  aria-label={`Copy ${label}`}
                  className="text-text-secondary hover:text-gold transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === label ? (
                    <Check className="w-3.5 h-3.5 text-emerald" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Status + Bottom Actions */}
          <div className="flex items-center justify-between text-xs text-text-secondary pt-1">
            <span className="inline-flex items-center gap-1.5 text-emerald">
              <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
              Open to new opportunities
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={profile?.resumeUrl || '#home'}
              target={profile?.resumeUrl ? '_blank' : undefined}
              rel={profile?.resumeUrl ? 'noreferrer' : undefined}
              className="inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-bg-primary/80 border border-gold/50 text-xs font-semibold tracking-wider uppercase text-text-primary hover:border-gold transition-colors"
            >
              <Download className="w-4 h-4 text-gold" />
              Download Resume
            </a>
            <a
              href="#home"
              className="inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#B80F17] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#D4121A] transition-colors"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

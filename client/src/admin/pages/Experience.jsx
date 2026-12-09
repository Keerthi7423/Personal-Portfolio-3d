import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import TagInput from '../components/TagInput';
import {
  useExperience,
  useCreateExperience,
  useDeleteExperience,
} from '../../api/hooks/useExperience';

const Experience = () => {
  const { data: items = [], isLoading } = useExperience();
  const createMutation = useCreateExperience();
  const deleteMutation = useDeleteExperience();
  const [form, setForm] = useState({
    company: '',
    role: '',
    startDate: '',
    endDate: '',
    current: false,
    techUsed: [],
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;
    createMutation.mutate(
      { ...form, endDate: form.current ? 'Present' : form.endDate },
      {
        onSuccess: () =>
          setForm({ company: '', role: '', startDate: '', endDate: '', current: false, techUsed: [] }),
      }
    );
  };

  const columns = [
    {
      header: 'Role & Company',
      render: (row) => (
        <div>
          <p className="font-semibold text-text-primary">{row.role}</p>
          <p className="text-xs text-text-secondary">{row.company}</p>
        </div>
      ),
    },
    {
      header: 'Duration',
      render: (row) => (
        <span className="text-xs text-text-secondary">
          {row.startDate} — {row.current ? 'Present' : row.endDate}
        </span>
      ),
    },
    {
      header: 'Tech Used',
      render: (row) => (
        <div className="flex flex-wrap gap-1.5">
          {row.techUsed.map((t) => (
            <span key={t} className="px-2 py-0.5 text-xs rounded bg-steel text-text-secondary">
              {t}
            </span>
          ))}
        </div>
      ),
    },
    {
      header: 'Actions',
      render: (row) => (
        <button
          type="button"
          onClick={() => deleteMutation.mutate(row._id)}
          aria-label={`Delete ${row.role}`}
          className="p-2 rounded-lg bg-bg-secondary border border-border/60 text-text-secondary hover:text-red-400 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      ),
    },
  ];

  const inputClass =
    'w-full bg-bg-secondary border border-border/70 rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-emerald';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-text-primary">Experience Chronicles</h2>
        <p className="text-sm text-text-secondary mt-1">Manage your work history and internships.</p>
      </div>

      <form onSubmit={handleAdd} className="bg-bg-card border border-border/60 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Company Name *"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Role / Title *"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Start Date (e.g. Jan 2025)"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="End Date (e.g. Dec 2025)"
            disabled={form.current}
            value={form.current ? 'Present' : form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            className={`${inputClass} disabled:opacity-50`}
          />
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-text-primary cursor-pointer">
          <input
            type="checkbox"
            checked={form.current}
            onChange={(e) => setForm({ ...form, current: e.target.checked })}
            className="w-4 h-4 accent-emerald"
          />
          I currently work here
        </label>

        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
            Technologies Used
          </label>
          <TagInput
            value={form.techUsed}
            onChange={(tags) => setForm({ ...form, techUsed: tags })}
            placeholder="Type tech and press Enter..."
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </form>

      {isLoading ? (
        <div className="text-sm text-text-secondary">Loading experience...</div>
      ) : (
        <DataTable columns={columns} data={items} emptyMessage="No experience entries yet." />
      )}
    </div>
  );
};

export default Experience;

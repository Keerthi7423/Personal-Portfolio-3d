import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import {
  useEducation,
  useCreateEducation,
  useDeleteEducation,
} from '../../api/hooks/useEducation';

const Education = () => {
  const { data: items = [], isLoading } = useEducation();
  const createMutation = useCreateEducation();
  const deleteMutation = useDeleteEducation();
  const [form, setForm] = useState({
    institution: '',
    degree: '',
    startYear: '',
    endYear: '',
    grade: '',
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.institution.trim() || !form.degree.trim()) return;
    createMutation.mutate(form, {
      onSuccess: () =>
        setForm({ institution: '', degree: '', startYear: '', endYear: '', grade: '' }),
    });
  };

  const columns = [
    {
      header: 'Degree & Institution',
      render: (row) => (
        <div>
          <p className="font-semibold text-text-primary">{row.degree}</p>
          <p className="text-xs text-text-secondary">{row.institution}</p>
        </div>
      ),
    },
    {
      header: 'Years',
      render: (row) => (
        <span className="text-xs text-text-secondary">
          {row.startYear} — {row.endYear || 'Present'}
        </span>
      ),
    },
    { header: 'Grade', accessor: 'grade' },
    {
      header: 'Actions',
      render: (row) => (
        <button
          type="button"
          onClick={() => deleteMutation.mutate(row._id)}
          aria-label={`Delete ${row.degree}`}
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
        <h2 className="font-heading text-2xl font-bold text-text-primary">Education</h2>
        <p className="text-sm text-text-secondary mt-1">Manage your degrees and academic milestones.</p>
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-bg-card border border-border/60 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <input
          type="text"
          placeholder="Institution / University *"
          value={form.institution}
          onChange={(e) => setForm({ ...form, institution: e.target.value })}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="Degree / Certification *"
          value={form.degree}
          onChange={(e) => setForm({ ...form, degree: e.target.value })}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="Grade (e.g. 8.7 CGPA)"
          value={form.grade}
          onChange={(e) => setForm({ ...form, grade: e.target.value })}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="Start Year (e.g. 2021)"
          value={form.startYear}
          onChange={(e) => setForm({ ...form, startYear: e.target.value })}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="End Year (e.g. 2025)"
          value={form.endYear}
          onChange={(e) => setForm({ ...form, endYear: e.target.value })}
          className={inputClass}
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Education
        </button>
      </form>

      {isLoading ? (
        <div className="text-sm text-text-secondary">Loading education...</div>
      ) : (
        <DataTable columns={columns} data={items} emptyMessage="No education entries yet." />
      )}
    </div>
  );
};

export default Education;

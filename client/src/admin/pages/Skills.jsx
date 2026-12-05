import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';

const initialSkills = [
  { _id: '1', name: 'React', category: 'Frontend', level: 90, order: 1 },
  { _id: '2', name: 'Three.js', category: 'Frontend', level: 75, order: 2 },
  { _id: '3', name: 'Node.js', category: 'Backend', level: 88, order: 1 },
  { _id: '4', name: 'MongoDB', category: 'Database', level: 85, order: 1 },
];

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

const Skills = () => {
  const [skills, setSkills] = useState(initialSkills);
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ name: '', category: 'Frontend', level: 80, order: 0 });

  const filteredSkills =
    filter === 'All' ? skills : skills.filter((s) => s.category === filter);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSkills((prev) => [
      ...prev,
      { ...form, _id: Date.now().toString(), level: Number(form.level), order: Number(form.order) },
    ]);
    setForm({ name: '', category: 'Frontend', level: 80, order: 0 });
  };

  const handleDelete = (id) => {
    setSkills((prev) => prev.filter((s) => s._id !== id));
  };

  const columns = [
    { header: 'Skill', accessor: 'name' },
    {
      header: 'Category',
      render: (row) => (
        <span className="px-2.5 py-0.5 text-xs rounded-md bg-steel text-text-secondary border border-border/50">
          {row.category}
        </span>
      ),
    },
    {
      header: 'Level',
      render: (row) => (
        <div className="flex items-center gap-3 min-w-[140px]">
          <div className="flex-1 h-2 bg-bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald rounded-full"
              style={{ width: `${row.level}%` }}
            />
          </div>
          <span className="text-xs text-text-secondary w-8">{row.level}%</span>
        </div>
      ),
    },
    { header: 'Order', accessor: 'order' },
    {
      header: 'Actions',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleDelete(row._id)}
          aria-label={`Delete ${row.name}`}
          className="p-2 rounded-lg bg-bg-secondary border border-border/60 text-text-secondary hover:text-red-400 hover:border-red-500/50 transition-colors cursor-pointer"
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
        <h2 className="font-heading text-2xl font-bold text-text-primary">Skills Armory</h2>
        <p className="text-sm text-text-secondary mt-1">
          Add and organize your technical skills by category.
        </p>
      </div>

      {/* Add Skill Form */}
      <form
        onSubmit={handleAdd}
        className="bg-bg-card border border-border/60 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
            Skill Name
          </label>
          <input
            type="text"
            placeholder="e.g. Docker"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={inputClass}
          >
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Database">Database</option>
            <option value="Tools">Tools</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
            Level ({form.level}%)
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={form.level}
            onChange={(e) => setForm({ ...form, level: e.target.value })}
            className="w-full accent-emerald cursor-pointer"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1.5">
            Order
          </label>
          <input
            type="number"
            min="0"
            value={form.order}
            onChange={(e) => setForm({ ...form, order: e.target.value })}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Skill
        </button>
      </form>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              filter === cat
                ? 'bg-emerald/15 text-emerald border border-emerald/40'
                : 'bg-bg-card text-text-secondary border border-border/60 hover:text-text-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <DataTable columns={columns} data={filteredSkills} emptyMessage="No skills in this category." />
    </div>
  );
};

export default Skills;

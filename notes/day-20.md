# 📘 Day 20: Skills, Experience, Education, & Profile Admin Pages

---

## 📑 Table of Contents
1. [Overview & Day 20 Goals](#1-overview--day-20-goals)
2. [Step-by-Step Implementation Guide](#2-step-by-step-implementation-guide)
   - Step 1: Create `client/src/admin/pages/Skills.jsx`
   - Step 2: Create `client/src/admin/pages/Experience.jsx`
   - Step 3: Create `client/src/admin/pages/Education.jsx`
   - Step 4: Create `client/src/admin/pages/Profile.jsx`
   - Step 5: Wire All 4 Pages in `client/src/App.jsx`
3. [Top Interview Questions & Deep Answers](#3-top-interview-questions--deep-answers)

---

## 1. Overview & Day 20 Goals

According to your 2-month plan for **Saturday (Week 3, Day 20)**:
> *"Sat (5-6h): Skills, Experience, Education, and Profile forms and tables."*

Because we built reusable **`DataTable`** and **`TagInput`** components on Day 19, building all 4 management pages today is fast, clean, and consistent!

---

## 2. Step-by-Step Implementation Guide

### Step 1: Create `client/src/admin/pages/Skills.jsx`

```jsx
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
```

---

### Step 2: Create `client/src/admin/pages/Experience.jsx`

```jsx
import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import TagInput from '../components/TagInput';

const initialExperience = [
  {
    _id: '1',
    company: 'Tech Solutions Inc.',
    role: 'Full-Stack MERN Intern',
    startDate: 'Jan 2025',
    endDate: 'Present',
    current: true,
    techUsed: ['React', 'Node.js', 'MongoDB'],
  },
];

const Experience = () => {
  const [items, setItems] = useState(initialExperience);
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
    setItems((prev) => [
      ...prev,
      { ...form, _id: Date.now().toString(), endDate: form.current ? 'Present' : form.endDate },
    ]);
    setForm({ company: '', role: '', startDate: '', endDate: '', current: false, techUsed: [] });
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
          onClick={() => setItems((prev) => prev.filter((i) => i._id !== row._id))}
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

      <DataTable columns={columns} data={items} emptyMessage="No experience entries yet." />
    </div>
  );
};

export default Experience;
```

---

### Step 3: Create `client/src/admin/pages/Education.jsx`

```jsx
import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';

const initialEducation = [
  {
    _id: '1',
    institution: 'Visvesvaraya Technological University',
    degree: 'B.E. Computer Science & Engineering',
    startYear: '2021',
    endYear: '2025',
    grade: '8.7 CGPA',
  },
];

const Education = () => {
  const [items, setItems] = useState(initialEducation);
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
    setItems((prev) => [...prev, { ...form, _id: Date.now().toString() }]);
    setForm({ institution: '', degree: '', startYear: '', endYear: '', grade: '' });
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
          onClick={() => setItems((prev) => prev.filter((i) => i._id !== row._id))}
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

      <DataTable columns={columns} data={items} emptyMessage="No education entries yet." />
    </div>
  );
};

export default Education;
```

---

### Step 4: Create `client/src/admin/pages/Profile.jsx`

```jsx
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
```

---

### Step 5: Wire All 4 Pages in `client/src/App.jsx`
Import `Skills`, `Experience`, `Education`, and `Profile`, and replace their placeholder routes inside `<Route path="/admin" element={<AdminLayout />}>`:
```jsx
<Route path="skills" element={<Skills />} />
<Route path="experience" element={<Experience />} />
<Route path="education" element={<Education />} />
<Route path="profile" element={<Profile />} />
```

---

## 3. Top Interview Questions & Deep Answers

### 🟢 Junior Level
#### Q1: Why did we reuse `DataTable` across Projects, Skills, Experience, and Education?
> **Answer**: Reusing `DataTable` follows the **DRY (Don't Repeat Yourself)** principle. Consistent table styling, responsive horizontal scrolling, and empty-state handling live in one component—updating the table design once updates all 5 admin sections automatically.

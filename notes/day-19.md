# 📘 Day 19: Reusable Admin Components — `DataTable`, `TagInput`, `ImageUploader` & `Projects` Page

---

## 📑 Table of Contents
1. [Overview & Day 19 Goals](#1-overview--day-19-goals)
2. [Component-Driven Architecture](#2-component-driven-architecture)
3. [Step-by-Step Implementation Guide](#3-step-by-step-implementation-guide)
   - Step 1: Create `client/src/admin/components/DataTable.jsx`
   - Step 2: Create `client/src/admin/components/TagInput.jsx`
   - Step 3: Create `client/src/admin/components/ImageUploader.jsx`
   - Step 4: Create `client/src/admin/pages/Projects.jsx`
   - Step 5: Upgrade `ProjectForm.jsx` & Wire `Projects.jsx` in `App.jsx`
4. [Line-by-Line Code Breakdown](#4-line-by-line-code-breakdown)
5. [Top Interview Questions & Deep Answers](#5-top-interview-questions--deep-answers)

---

## 1. Overview & Day 19 Goals

According to your 2-month plan for **Friday (Week 3, Day 19)**:
> *"Fri (2h): Projects table (DataTable), ImageUploader, TagInput components."*

### Key Milestones Today:
- Build **`DataTable.jsx`**: A generic, reusable table component we will reuse across Projects, Skills, Experience, Education, and Messages!
- Build **`TagInput.jsx`**: Interactive chip/pill input (type a tech like `Three.js`, press `Enter` or `,` to add, click `×` to remove).
- Build **`ImageUploader.jsx`**: Multi-image file picker with instant local browser previews (`URL.createObjectURL`) before uploading to Cloudinary in Week 4.
- Build **`Projects.jsx`**: Full Projects Manager page with `+ Add Project`, featured badges, and Edit/Delete actions.

---

## 2. Component-Driven Architecture

Instead of hardcoding table markup inside `Projects.jsx`, `DataTable` accepts:
- `columns`: Array of `{ header, accessor, render }`
- `data`: Array of row objects
- `emptyMessage`: Shown when `data.length === 0`

This means on Day 20, building the Skills, Experience, and Education tables takes **10 minutes** instead of an hour!

---

## 3. Step-by-Step Implementation Guide

### Step 1: Create `client/src/admin/components/DataTable.jsx`

```jsx
const DataTable = ({ columns, data, emptyMessage = 'No records found.' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-bg-card border border-border/60 rounded-xl p-10 text-center text-sm text-text-secondary">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="bg-bg-card border border-border/60 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border/50 bg-bg-secondary/60">
              {columns.map((col) => (
                <th
                  key={col.header}
                  className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-secondary whitespace-nowrap"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {data.map((row, rowIndex) => (
              <tr
                key={row._id || row.id || rowIndex}
                className="hover:bg-bg-secondary/40 transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col.header}
                    className="px-5 py-4 text-sm text-text-primary align-middle"
                  >
                    {col.render ? col.render(row) : row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
```

---

### Step 2: Create `client/src/admin/components/TagInput.jsx`

```jsx
import { useState } from 'react';
import { X } from 'lucide-react';

const TagInput = ({ value = [], onChange, placeholder = 'Type and press Enter...' }) => {
  const [input, setInput] = useState('');

  const addTag = (rawTag) => {
    const trimmed = rawTag.trim();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(input);
    } else if (e.key === 'Backspace' && !input && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  const removeTag = (tagToRemove) => {
    onChange(value.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="w-full bg-bg-secondary border border-border/70 rounded-lg px-3 py-2 flex flex-wrap items-center gap-2 focus-within:border-emerald transition-colors">
      {value.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-steel text-xs font-medium text-text-primary border border-border/60"
        >
          {tag}
          <button
            type="button"
            onClick={() => removeTag(tag)}
            aria-label={`Remove ${tag}`}
            className="text-text-secondary hover:text-red-400 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={value.length === 0 ? placeholder : ''}
        className="flex-1 min-w-[140px] bg-transparent text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none py-0.5"
      />
    </div>
  );
};

export default TagInput;
```

---

### Step 3: Create `client/src/admin/components/ImageUploader.jsx`

```jsx
import { useEffect } from 'react';
import { UploadCloud, X } from 'lucide-react';

const ImageUploader = ({ files = [], onChange, maxFiles = 5 }) => {
  const handleFileSelect = (e) => {
    const selected = Array.from(e.target.files || []);
    const combined = [...files, ...selected].slice(0, maxFiles);
    onChange(combined);
    e.target.value = ''; // Reset input so same file can be re-selected
  };

  const removeFile = (indexToRemove) => {
    onChange(files.filter((_, idx) => idx !== indexToRemove));
  };

  // Clean up object URLs on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      files.forEach((file) => {
        if (file instanceof File && file.preview) {
          URL.revokeObjectURL(file.preview);
        }
      });
    };
  }, [files]);

  return (
    <div className="space-y-3">
      {/* Dropzone / Picker */}
      <label className="flex flex-col items-center justify-center border-2 border-dashed border-border/70 rounded-xl p-6 bg-bg-secondary/50 hover:border-emerald/60 transition-colors cursor-pointer">
        <UploadCloud className="w-7 h-7 text-emerald mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-text-primary">
          Click to select project images
        </span>
        <span className="text-xs text-text-secondary mt-1">
          PNG, JPG, WEBP up to 5 MB ({files.length}/{maxFiles} selected)
        </span>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </label>

      {/* Previews Grid */}
      {files.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {files.map((file, index) => {
            const previewUrl =
              file instanceof File ? URL.createObjectURL(file) : file.url;

            return (
              <div
                key={index}
                className="relative group aspect-video rounded-lg overflow-hidden border border-border/60 bg-bg-secondary"
              >
                <img
                  src={previewUrl}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label="Remove image"
                  className="absolute top-1.5 right-1.5 p-1 rounded-md bg-black/75 text-text-primary hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
```

---

### Step 4: Create `client/src/admin/pages/Projects.jsx`

```jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import DataTable from '../components/DataTable';

const initialDummyProjects = [
  {
    _id: '123',
    title: 'KKV 3D Portfolio',
    slug: 'kkv-3d-portfolio',
    techStack: ['React', 'Three.js', 'Node.js', 'MongoDB'],
    featured: true,
    order: 1,
  },
  {
    _id: '124',
    title: 'AI Code Reviewer',
    slug: 'ai-code-reviewer',
    techStack: ['React', 'Express', 'Gemini API'],
    featured: false,
    order: 2,
  },
];

const Projects = () => {
  const [projects, setProjects] = useState(initialDummyProjects);

  const handleDelete = (id) => {
    setProjects((prev) => prev.filter((p) => p._id !== id));
  };

  const columns = [
    {
      header: 'Project',
      render: (row) => (
        <div>
          <p className="font-semibold text-text-primary">{row.title}</p>
          <p className="text-xs text-text-secondary">/{row.slug}</p>
        </div>
      ),
    },
    {
      header: 'Tech Stack',
      render: (row) => (
        <div className="flex flex-wrap gap-1.5">
          {row.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-xs rounded bg-steel text-text-secondary border border-border/50"
            >
              {tech}
            </span>
          ))}
        </div>
      ),
    },
    {
      header: 'Featured',
      render: (row) =>
        row.featured ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-gold/15 text-gold border border-gold/40">
            <Star className="w-3 h-3 fill-gold" /> Featured
          </span>
        ) : (
          <span className="text-xs text-text-secondary/60">—</span>
        ),
    },
    {
      header: 'Order',
      accessor: 'order',
    },
    {
      header: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Link
            to={`/admin/projects/${row._id}/edit`}
            aria-label={`Edit ${row.title}`}
            className="p-2 rounded-lg bg-bg-secondary border border-border/60 text-text-secondary hover:text-emerald hover:border-emerald/50 transition-colors"
          >
            <Pencil className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={() => handleDelete(row._id)}
            aria-label={`Delete ${row.title}`}
            className="p-2 rounded-lg bg-bg-secondary border border-border/60 text-text-secondary hover:text-red-400 hover:border-red-500/50 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-text-primary">
            Projects
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            Manage your portfolio conquests and featured case studies.
          </p>
        </div>

        <Link
          to="/admin/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Add Project
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={projects}
        emptyMessage="No projects yet. Click '+ Add Project' to create your first one!"
      />
    </div>
  );
};

export default Projects;
```

---

### Step 5: Wire `<Projects />` in `App.jsx` & Upgrade `ProjectForm.jsx`
1. In `client/src/App.jsx`, import `Projects` and replace the `/admin/projects` placeholder with:
   ```jsx
   <Route path="projects" element={<Projects />} />
   ```
2. In `ProjectForm.jsx`, you can now import `<TagInput />` and `<ImageUploader />` and manage `tags` + `images` state cleanly!

---

## 4. Line-by-Line Code Breakdown

### `e.target.value = ''` in `ImageUploader.jsx`
Browsers only fire `onChange` on `<input type="file" />` when the selected value changes. Resetting `e.target.value = ''` ensures that if a user removes an image and re-selects the exact same file, `onChange` still fires!

---

## 5. Top Interview Questions & Deep Answers

### 🟢 Junior Level

#### Q1: What is `URL.createObjectURL(file)` used for in React?
> **Answer**: `URL.createObjectURL(file)` creates a temporary local `blob:` URL pointing to a `File` or `Blob` in browser memory, allowing instant image previews in `<img>` tags before uploading anything to a server.

### 🟡 Mid-Level

#### Q2: Why should you call `URL.revokeObjectURL()` when a component unmounts?
> **Answer**: Each `createObjectURL()` call pins the file's memory in the browser's blob store until the document unloads. Calling `URL.revokeObjectURL()` frees that memory immediately when previews are no longer needed, preventing memory leaks in long-lived Single Page Applications.

# 📘 Day 24: Connecting Projects CRUD & Multi-Image Upload (TanStack Query + `FormData`)

---

## 📑 Table of Contents
1. [Overview & Day 24 Goals](#1-overview--day-24-goals)
2. [How `FormData` Sends Both Text Fields & Image Files](#2-how-formdata-sends-both-text-fields--image-files)
3. [Step-by-Step Implementation Guide](#3-step-by-step-implementation-guide)
   - Step 1: Create `client/src/api/hooks/useProjects.js`
   - Step 2: Connect `client/src/admin/pages/Projects.jsx`
   - Step 3: Connect `client/src/admin/pages/ProjectForm.jsx` (with `TagInput` & `ImageUploader`)
4. [Top Interview Questions & Deep Answers](#4-top-interview-questions--deep-answers)

---

## 1. Overview & Day 24 Goals

According to your 2-month plan for **Wednesday (Week 4, Day 24)**:
> *"Wed (2h): Connect Projects CRUD with image upload."*

### Key Milestones Today:
- Build **`useProjects.js`** custom TanStack Query hooks (`useQuery` + `useMutation`).
- Automatically refresh the Projects table after creating, editing, or deleting using **`queryClient.invalidateQueries()`**.
- Send `multipart/form-data` from `ProjectForm.jsx` so Multer + Cloudinary upload your screenshots live!

---

## 2. How `FormData` Sends Both Text Fields & Image Files

When uploading files, we cannot send raw JSON. Instead, we build a browser `FormData` object:
- Text/Boolean/Number fields: `formData.append('title', data.title)`
- Array fields (`techStack`): `tags.forEach((tag) => formData.append('techStack', tag))`
- File objects (`images`): `files.forEach((file) => { if (file instanceof File) formData.append('images', file); })`

Axios automatically sets `Content-Type: multipart/form-data; boundary=...` when passed a `FormData` instance!

---

## 3. Step-by-Step Implementation Guide

### Step 1: Create `client/src/api/hooks/useProjects.js`
Create folder `client/src/api/hooks/` and file `useProjects.js`:

```javascript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const res = await axiosClient.get('/projects');
      return res.data;
    },
  });
};

export const useCreateProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (formData) => axiosClient.post('/projects', formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project created!');
    },
    onError: (err) => toast.error(err.message),
  });
};

export const useUpdateProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, formData }) => axiosClient.put(`/projects/${id}`, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project updated!');
    },
    onError: (err) => toast.error(err.message),
  });
};

export const useDeleteProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.delete(`/projects/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project deleted!');
    },
    onError: (err) => toast.error(err.message),
  });
};
```

---

### Step 2: Connect `client/src/admin/pages/Projects.jsx`
Update `Projects.jsx` to use `useProjects()`, `useDeleteProject()`, and `<ConfirmModal />`:

```jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import DataTable from '../components/DataTable';
import ConfirmModal from '../components/ConfirmModal';
import { useProjects, useDeleteProject } from '../../api/hooks/useProjects';

const Projects = () => {
  const { data: projects = [], isLoading, isError, error } = useProjects();
  const deleteMutation = useDeleteProject();
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteMutation.mutate(deleteTarget._id);
    setDeleteTarget(null);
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
          {(row.techStack || []).map((tech) => (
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
    { header: 'Order', accessor: 'order' },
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
            onClick={() => setDeleteTarget(row)}
            aria-label={`Delete ${row.title}`}
            className="p-2 rounded-lg bg-bg-secondary border border-border/60 text-text-secondary hover:text-red-400 hover:border-red-500/50 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  if (isLoading) {
    return <div className="text-sm text-text-secondary">Loading projects...</div>;
  }

  if (isError) {
    return (
      <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/40 text-red-400 text-sm">
        {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-text-primary">Projects</h2>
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

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Project"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This will also remove its images from Cloudinary.`}
      />
    </div>
  );
};

export default Projects;
```

---

### Step 3: Connect `client/src/admin/pages/ProjectForm.jsx`
In `ProjectForm.jsx`:
1. Import `useState`, `TagInput`, `ImageUploader`, and `{ useProjects, useCreateProject, useUpdateProject }`.
2. Find the editing project from `projects.find((p) => p._id === id)` and `reset(...)` + set `tags` and `files`.
3. Inside `onSubmit(data)`, build `FormData`, append fields + `tags` + `files`, and call `createMutation.mutateAsync(formData)` or `updateMutation.mutateAsync({ id, formData })`, then `navigate('/admin/projects')`!

---

## 4. Top Interview Questions & Deep Answers

### 🟢 Junior Level
#### Q1: Why shouldn't you manually set `Content-Type: application/json` when sending `FormData` with Axios?
> **Answer**: `FormData` requires `multipart/form-data` with a unique boundary string generated by the browser. Leaving `Content-Type` unset allows Axios/browser to automatically attach the exact `multipart/form-data; boundary=...` header so Multer can parse the binary stream.

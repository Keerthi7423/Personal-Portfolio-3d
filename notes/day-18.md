# 📘 Day 18: React Hook Form + Zod — Add/Edit Project Form

---

## 📑 Table of Contents
1. [Overview & Day 18 Goals](#1-overview--day-18-goals)
2. [Why React Hook Form + Zod Instead of `useState`?](#2-why-react-hook-form--zod-instead-of-usestate)
3. [How `zodResolver` Connects Schema Validation to Forms](#3-how-zodresolver-connects-schema-validation-to-forms)
4. [Step-by-Step Implementation Guide](#4-step-by-step-implementation-guide)
   - Step 1: Install `react-hook-form`, `zod`, and `@hookform/resolvers`
   - Step 2: Create `client/src/admin/pages/ProjectForm.jsx`
   - Step 3: Wire `/admin/projects/new` and `/admin/projects/:id/edit` in `client/src/App.jsx`
5. [Line-by-Line Code Breakdown](#5-line-by-line-code-breakdown)
6. [How Companies & Enterprises Build Production Forms](#6-how-companies--enterprises-build-production-forms)
7. [Top Interview Questions & Deep Answers](#7-top-interview-questions--deep-answers)

---

## 1. Overview & Day 18 Goals

According to your 2-month plan for **Thursday (Week 3, Day 18)**:
> *"Thu (2h): Learn React Hook Form + Zod. Build the Add/Edit Project form."*

### Key Milestones Today:
- Install **`react-hook-form`**, **`zod`**, and **`@hookform/resolvers`**.
- Define a strict **Zod validation schema** matching our backend `Project.js` Mongoose contract.
- Build **`ProjectForm.jsx`** supporting **both** Add mode (`/admin/projects/new`) and Edit mode (`/admin/projects/:id/edit`) with pre-populated dummy data.
- Display clean, accessible inline validation error messages.

---

## 2. Why React Hook Form + Zod Instead of `useState`?

If you build a 10-field form using `useState` for every input:
1. **Re-render on every keystroke**: Typing 100 characters in `longDescription` triggers 100 full component re-renders.
2. **Messy manual validation**: Writing 20 `if (!title) ...` checks inside `handleSubmit` is repetitive and error-prone.

With **React Hook Form + Zod**:
- **Uncontrolled Inputs via `ref`**: `register('title')` attaches a DOM `ref` directly to `<input>`. Typing causes **zero re-renders** until validation/submission!
- **Declarative Schema Validation**: Zod defines all rules (required, min/max length, URL format, number coercion) in one clean schema object.

---

## 3. How `zodResolver` Connects Schema Validation to Forms

```
User clicks "Save Project"
         │
         ▼
[ handleSubmit(onSubmit) ]
         │
         ▼
[ zodResolver(projectSchema) ]
         │
         ├──► Invalid? Populates `errors` object (e.g. errors.title.message)
         │             Stops submit & highlights fields in red
         │
         └──► Valid?   Passes clean, coerced `data` directly to `onSubmit(data)`
```

---

## 4. Step-by-Step Implementation Guide

### Step 1: Install Packages
In your terminal inside `client/`:
```powershell
npm install react-hook-form zod @hookform/resolvers
```

---

### Step 2: Create `client/src/admin/pages/ProjectForm.jsx`
Inside `client/src/admin/pages/`, create `ProjectForm.jsx`:

```jsx
import { useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save } from 'lucide-react';

// 1. Zod Validation Schema (Matches backend Project.js rules)
const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Project title is required')
    .max(100, 'Title cannot exceed 100 characters'),
  shortDescription: z
    .string()
    .trim()
    .min(1, 'Short description is required')
    .max(250, 'Short description cannot exceed 250 characters'),
  longDescription: z.string().optional().default(''),
  techStackText: z.string().optional().default(''),
  liveUrl: z
    .string()
    .trim()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), {
      message: 'Live URL must start with http:// or https://',
    }),
  githubUrl: z
    .string()
    .trim()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), {
      message: 'GitHub URL must start with http:// or https://',
    }),
  featured: z.boolean().default(false),
  order: z.coerce.number().int().min(0, 'Order must be 0 or greater').default(0),
});

// Dummy project for Edit mode preview (Replaced by API in Week 4)
const dummyEditProject = {
  title: 'KKV 3D Portfolio',
  shortDescription:
    'Dark royal industrial full-stack portfolio with interactive 3D hero and custom admin panel.',
  longDescription:
    'Built with React, Three.js, Express, and MongoDB Atlas with httpOnly JWT auth.',
  techStackText: 'React, Three.js, Node.js, Express, MongoDB',
  liveUrl: 'https://keerthi.dev',
  githubUrl: 'https://github.com/Keerthi7423/Personal-Portfolio-3d',
  featured: true,
  order: 1,
};

const ProjectForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: '',
      shortDescription: '',
      longDescription: '',
      techStackText: '',
      liveUrl: '',
      githubUrl: '',
      featured: false,
      order: 0,
    },
  });

  // Pre-fill form when editing an existing project
  useEffect(() => {
    if (isEditMode) {
      reset(dummyEditProject);
    }
  }, [isEditMode, reset]);

  const onSubmit = (data) => {
    // Convert comma-separated techStackText into clean array for backend
    const payload = {
      ...data,
      techStack: data.techStackText
        ? data.techStackText.split(',').map((t) => t.trim()).filter(Boolean)
        : [],
    };
    delete payload.techStackText;

    console.log(isEditMode ? 'Updating Project:' : 'Creating Project:', payload);
    navigate('/admin/projects');
  };

  const inputBase =
    'w-full bg-bg-secondary border border-border/70 rounded-lg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:border-emerald transition-colors';

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/projects"
            className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-emerald transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Projects
          </Link>
          <h2 className="font-heading text-2xl font-bold text-text-primary">
            {isEditMode ? 'Edit Project' : 'Add New Project'}
          </h2>
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-bg-card border border-border/60 rounded-xl p-6 space-y-5"
      >
        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
          >
            Project Title *
          </label>
          <input
            id="title"
            type="text"
            placeholder="e.g. KKV 3D Portfolio"
            {...register('title')}
            className={inputBase}
          />
          {errors.title && (
            <p className="text-xs text-red-400 mt-1.5">{errors.title.message}</p>
          )}
        </div>

        {/* Short Description */}
        <div>
          <label
            htmlFor="shortDescription"
            className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
          >
            Short Description * (Max 250 chars)
          </label>
          <textarea
            id="shortDescription"
            rows={2}
            placeholder="Brief 1-2 sentence summary for project cards..."
            {...register('shortDescription')}
            className={inputBase}
          />
          {errors.shortDescription && (
            <p className="text-xs text-red-400 mt-1.5">
              {errors.shortDescription.message}
            </p>
          )}
        </div>

        {/* Long Description */}
        <div>
          <label
            htmlFor="longDescription"
            className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
          >
            Long Description
          </label>
          <textarea
            id="longDescription"
            rows={5}
            placeholder="Detailed architecture, challenges solved, and features..."
            {...register('longDescription')}
            className={inputBase}
          />
        </div>

        {/* Tech Stack (Upgraded to TagInput on Day 19) */}
        <div>
          <label
            htmlFor="techStackText"
            className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
          >
            Tech Stack (Comma-separated)
          </label>
          <input
            id="techStackText"
            type="text"
            placeholder="React, Three.js, Node.js, MongoDB"
            {...register('techStackText')}
            className={inputBase}
          />
        </div>

        {/* URLs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="liveUrl"
              className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
            >
              Live Demo URL
            </label>
            <input
              id="liveUrl"
              type="url"
              placeholder="https://keerthi.dev"
              {...register('liveUrl')}
              className={inputBase}
            />
            {errors.liveUrl && (
              <p className="text-xs text-red-400 mt-1.5">{errors.liveUrl.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="githubUrl"
              className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
            >
              GitHub Repo URL
            </label>
            <input
              id="githubUrl"
              type="url"
              placeholder="https://github.com/Keerthi7423/..."
              {...register('githubUrl')}
              className={inputBase}
            />
            {errors.githubUrl && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.githubUrl.message}
              </p>
            )}
          </div>
        </div>

        {/* Featured & Order */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border/40">
          <div className="flex items-center gap-3">
            <input
              id="featured"
              type="checkbox"
              {...register('featured')}
              className="w-4 h-4 accent-emerald rounded cursor-pointer"
            />
            <label htmlFor="featured" className="text-sm text-text-primary cursor-pointer">
              Feature on Home Page
            </label>
          </div>

          <div>
            <label
              htmlFor="order"
              className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2"
            >
              Display Order
            </label>
            <input
              id="order"
              type="number"
              min={0}
              {...register('order')}
              className={inputBase}
            />
            {errors.order && (
              <p className="text-xs text-red-400 mt-1.5">{errors.order.message}</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 flex items-center justify-end gap-3">
          <Link
            to="/admin/projects"
            className="px-4 py-2.5 rounded-lg bg-bg-secondary border border-border/70 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            {isEditMode ? 'Update Project' : 'Create Project'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;
```

---

### Step 3: Wire Routes in `client/src/App.jsx`
1. Import `ProjectForm` at the top:
   ```jsx
   import ProjectForm from './admin/pages/ProjectForm';
   ```
2. Inside `<Route path="/admin" element={<AdminLayout />}>`, add:
   ```jsx
   <Route path="projects/new" element={<ProjectForm />} />
   <Route path="projects/:id/edit" element={<ProjectForm />} />
   ```

---

## 5. Line-by-Line Code Breakdown

### `z.coerce.number()`
HTML `<input type="number" />` always returns a `String` (e.g. `"2"`) via `element.value`. Using `z.coerce.number()` automatically converts `"2"` into the JavaScript number `2` before validation and submission!

### `reset(dummyEditProject)` in Edit Mode
`defaultValues` in `useForm()` only runs on the initial mount. When editing an existing record (where data arrives asynchronously from an API in Week 4), calling `reset(fetchedData)` updates all form fields cleanly in one batch.

---

## 6. How Companies & Enterprises Build Production Forms

1. **Shared Zod Schemas (Isomorphic Validation)**:
   In full-stack JS monorepos, teams share the exact same Zod schema between backend request validation and frontend React Hook Form validation so rules never drift out of sync.
2. **Dirty Field Tracking**:
   `formState.dirtyFields` tells you exactly which fields the user modified so `PUT/PATCH` requests only send changed fields.

---

## 7. Top Interview Questions & Deep Answers

### 🟢 Junior Level

#### Q1: How does `register('title')` in React Hook Form work under the hood?
> **Answer**: `register('title')` returns an object containing `{ name, ref, onChange, onBlur }`. Spreading `{...register('title')}` onto an `<input>` attaches React Hook Form's internal `ref` directly to the DOM input element, allowing it to read values directly from the DOM without triggering React state re-renders on every keystroke.

#### Q2: Why do we use `z.coerce.number()` instead of `z.number()` for HTML number inputs?
> **Answer**: Browser DOM `<input>` elements always store `.value` as a string (even when `type="number"`). `z.number()` would reject `"5"` as invalid, whereas `z.coerce.number()` casts the string to a number first and then validates numeric constraints like `.min(0)`.

---

### 🟡 Mid-Level

#### Q3: What is the difference between controlled and uncontrolled form components in React?
> **Answer**:
> - **Controlled**: React state (`useState`) is the single source of truth; every keystroke calls `setState` and re-renders the component.
> - **Uncontrolled (React Hook Form)**: The DOM node itself holds the input state, accessed via `ref` only when validating or submitting. This eliminates unnecessary re-renders in large forms.

#### Q4: How do you reuse a single Form component for both "Create" and "Edit" flows?
> **Answer**: Check for an `:id` route parameter using `useParams()`. If `id` is absent (`isEditMode = false`), render empty `defaultValues`. If `id` is present (`isEditMode = true`), fetch the existing record and call `useForm`'s `reset(record)` to populate the form, switching the submit handler between `POST` and `PUT`.

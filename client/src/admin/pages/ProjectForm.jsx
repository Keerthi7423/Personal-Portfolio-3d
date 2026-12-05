import { useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save } from 'lucide-react';

// Zod Validation Schema (Matches backend Project.js rules)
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

  useEffect(() => {
    if (isEditMode) {
      reset(dummyEditProject);
    }
  }, [isEditMode, reset]);

  const onSubmit = (data) => {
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

        {/* URLs */}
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
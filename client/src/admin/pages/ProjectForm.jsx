import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Save } from 'lucide-react';
import TagInput from '../components/TagInput';
import ImageUploader from '../components/ImageUploader';
import {
  useProjects,
  useCreateProject,
  useUpdateProject,
} from '../../api/hooks/useProjects';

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

const ProjectForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const { data: projects = [] } = useProjects();
  const createMutation = useCreateProject();
  const updateMutation = useUpdateProject();

  const [tags, setTags] = useState([]);
  const [files, setFiles] = useState([]);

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
      liveUrl: '',
      githubUrl: '',
      featured: false,
      order: 0,
    },
  });

  useEffect(() => {
    if (isEditMode && projects.length > 0) {
      const existing = projects.find((p) => p._id === id);
      if (existing) {
        reset({
          title: existing.title || '',
          shortDescription: existing.shortDescription || '',
          longDescription: existing.longDescription || '',
          liveUrl: existing.liveUrl || '',
          githubUrl: existing.githubUrl || '',
          featured: Boolean(existing.featured),
          order: existing.order ?? 0,
        });
        setTags(existing.techStack || []);
        setFiles(existing.images || []);
      }
    }
  }, [isEditMode, id, projects, reset]);

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('shortDescription', data.shortDescription);
    formData.append('longDescription', data.longDescription || '');
    formData.append('liveUrl', data.liveUrl || '');
    formData.append('githubUrl', data.githubUrl || '');
    formData.append('featured', data.featured);
    formData.append('order', data.order);
    tags.forEach((tag) => formData.append('techStack', tag));
    files.forEach((file) => {
      if (file instanceof File) formData.append('images', file);
    });

    if (isEditMode) {
      await updateMutation.mutateAsync({ id, formData });
    } else {
      await createMutation.mutateAsync(formData);
    }
    navigate('/admin/projects');
  };

  const isBusy =
    isSubmitting || createMutation.isPending || updateMutation.isPending;

  const inputBase =
    'w-full bg-bg-secondary border border-border/70 rounded-lg px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:border-emerald transition-colors';

  return (
    <div className="max-w-3xl space-y-6">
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

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-bg-card border border-border/60 rounded-xl p-6 space-y-5"
      >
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

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
            Tech Stack
          </label>
          <TagInput
            value={tags}
            onChange={setTags}
            placeholder="Type tech (e.g. React) and press Enter..."
          />
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
            Project Screenshots (Up to 5)
          </label>
          <ImageUploader files={files} onChange={setFiles} maxFiles={5} />
        </div>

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

        <div className="pt-4 flex items-center justify-end gap-3">
          <Link
            to="/admin/projects"
            className="px-4 py-2.5 rounded-lg bg-bg-secondary border border-border/70 text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isBusy}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            {isBusy
              ? 'Saving...'
              : isEditMode
              ? 'Update Project'
              : 'Create Project'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;

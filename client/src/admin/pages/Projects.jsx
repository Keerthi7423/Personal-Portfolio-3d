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

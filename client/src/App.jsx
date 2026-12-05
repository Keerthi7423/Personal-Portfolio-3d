import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './admin/pages/Login';
import AdminLayout from './admin/layout/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import ProjectForm from './admin/pages/ProjectForm';

const PlaceholderPage = ({ title }) => (
  <div className="bg-bg-card border border-border/60 rounded-xl p-6">
    <h2 className="font-heading text-xl text-text-primary">{title}</h2>
    <p className="text-sm text-text-secondary mt-2">
      This section will be built next in Week 3.
    </p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Portfolio Placeholder */}
        <Route
          path="/"
          element={
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
              <h1 className="font-heading text-3xl text-emerald">
                KKV PORTFOLIO
              </h1>
              <Link
                to="/admin/login"
                className="text-sm text-gold underline"
              >
                Go to Admin Login →
              </Link>
            </div>
          }
        />

        {/* Admin Login (Outside Layout) */}
        <Route path="/admin/login" element={<Login />} />

        {/* Admin Panel (Nested inside AdminLayout) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route
            path="projects"
            element={
              <div className="bg-bg-card border border-border/60 rounded-xl p-6 space-y-4">
                <h2 className="font-heading text-xl text-text-primary">
                  Projects Manager
                </h2>
                <p className="text-sm text-text-secondary">
                  The Projects table will be built on Day 19. Meanwhile, test your Day 18 ProjectForm:
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/admin/projects/new"
                    className="px-4 py-2 rounded-lg bg-emerald text-bg-primary text-sm font-semibold hover:bg-emerald/90 transition-colors"
                  >
                    + Add New Project
                  </Link>
                  <Link
                    to="/admin/projects/123/edit"
                    className="px-4 py-2 rounded-lg bg-bg-secondary border border-border/70 text-sm text-text-primary hover:border-emerald/50 transition-colors"
                  >
                    Test Edit Project
                  </Link>
                </div>
              </div>
            }
          />
          <Route path="projects/new" element={<ProjectForm />} />
          <Route path="projects/:id/edit" element={<ProjectForm />} />
          <Route path="skills" element={<PlaceholderPage title="Skills Armory" />} />
          <Route path="experience" element={<PlaceholderPage title="Experience Chronicles" />} />
          <Route path="education" element={<PlaceholderPage title="Education" />} />
          <Route path="profile" element={<PlaceholderPage title="Profile & Resume" />} />
          <Route path="messages" element={<PlaceholderPage title="Messages Inbox" />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
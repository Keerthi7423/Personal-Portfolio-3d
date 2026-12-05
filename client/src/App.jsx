import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './admin/pages/Login';
import AdminLayout from './admin/layout/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import ProjectForm from './admin/pages/ProjectForm';
import Projects from './admin/pages/Projects';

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
          <Route path="projects" element={<Projects />} />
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
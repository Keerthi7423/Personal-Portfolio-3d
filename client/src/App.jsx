import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import IntroScreen from './portfolio/components/IntroScreen';
import Footer from './portfolio/components/Footer';
import Hero from './portfolio/sections/Hero';
import About from './portfolio/sections/About';
import Contact from './portfolio/sections/Contact';
import Login from './admin/pages/Login';
import AdminLayout from './admin/layout/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import ProjectForm from './admin/pages/ProjectForm';
import Projects from './admin/pages/Projects';
import Skills from './admin/pages/Skills';
import Experience from './admin/pages/Experience';
import Education from './admin/pages/Education';
import Profile from './admin/pages/Profile';
import Messages from './admin/pages/Messages';
import Settings from './admin/pages/Settings';
import ProtectedRoute from './admin/components/ProtectedRoute';

const PlaceholderPage = ({ title }) => (
  <div className="bg-bg-card border border-border/60 rounded-xl p-6">
    <h2 className="font-heading text-xl text-text-primary">{title}</h2>
    <p className="text-sm text-text-secondary mt-2">
      This section will be built next in Week 3.
    </p>
  </div>
);

function App() {
  const [showIntro, setShowIntro] = useState(
    () => !sessionStorage.getItem('kkv_intro_played')
  );

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#151C20',
            color: '#E6EAEA',
            border: '1px solid #4A5560',
          },
        }}
      />
      <Routes>
        {/* Public Portfolio */}
        <Route
          path="/"
          element={
            <>
              {showIntro && (
                <IntroScreen onComplete={() => setShowIntro(false)} />
              )}
              <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary">
                <main className="flex-1">
                  <Hero
                    onReplayIntro={() => {
                      sessionStorage.removeItem('kkv_intro_played');
                      setShowIntro(true);
                    }}
                  />
                  <About />
                  <Contact />
                </main>
                <Footer />
              </div>
            </>
          }
        />

        {/* Admin Login (Outside Layout) */}
        <Route path="/admin/login" element={<Login />} />

        {/* Admin Panel (Protected & Nested inside AdminLayout) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/new" element={<ProjectForm />} />
            <Route path="projects/:id/edit" element={<ProjectForm />} />
            <Route path="skills" element={<Skills />} />
            <Route path="experience" element={<Experience />} />
            <Route path="education" element={<Education />} />
            <Route path="profile" element={<Profile />} />
            <Route path="messages" element={<Messages />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
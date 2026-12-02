import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './admin/pages/Login';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Portfolio Placeholder */}
        <Route
          path="/"
          element={
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
              <h1 className="font-heading text-3xl text-emerald-glow">
                EMPIRE OF KEERTHI
              </h1>
              <Link
                to="/admin/login"
                className="text-sm text-royal-gold underline"
              >
                Go to Admin Login →
              </Link>
            </div>
          }
        />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <div className="min-h-screen flex items-center justify-center font-heading text-2xl text-mist">
              Admin Dashboard (Coming on Day 16–17!)
            </div>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
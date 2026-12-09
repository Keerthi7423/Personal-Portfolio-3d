# 📘 Day 23: Connecting Auth — Zustand Store, `ProtectedRoute` & Live Login/Logout

---

## 📑 Table of Contents
1. [Overview & Day 23 Goals](#1-overview--day-23-goals)
2. [Why Zustand for Global Auth State?](#2-why-zustand-for-global-auth-state)
3. [How `ProtectedRoute` Prevents Unauthorized Access](#3-how-protectedroute-prevents-unauthorized-access)
4. [Step-by-Step Implementation Guide](#4-step-by-step-implementation-guide)
   - Step 1: Install `zustand`
   - Step 2: Create `client/src/store/authStore.js`
   - Step 3: Create `client/src/admin/components/ProtectedRoute.jsx`
   - Step 4: Connect `Login.jsx` to Live `POST /api/auth/login`
   - Step 5: Connect Logout in `Topbar.jsx` & `Settings.jsx`
   - Step 6: Wrap `/admin` in `<ProtectedRoute />` inside `App.jsx`
5. [Top Interview Questions & Deep Answers](#5-top-interview-questions--deep-answers)

---

## 1. Overview & Day 23 Goals

According to your 2-month plan for **Tuesday (Week 4, Day 23)**:
> *"Tue (2h): Connect login. Zustand auth store. ProtectedRoute wrapper."*

### Key Milestones Today:
- Install **Zustand** for lightweight global auth state.
- Call `GET /api/auth/me` on app load so refreshing `/admin` keeps you logged in via your `httpOnly` cookie!
- Protect all `/admin/*` routes with `<ProtectedRoute />`.
- Connect `Login.jsx` to `POST /api/auth/login` and `Topbar.jsx` / `Settings.jsx` to `POST /api/auth/logout`.

---

## 2. Why Zustand for Global Auth State?

Because our JWT lives inside an **`httpOnly` cookie**, JavaScript cannot read `document.cookie` to check if the user is logged in.
Instead, `authStore` calls `GET /api/auth/me` once, stores `{ admin, isAuthenticated }` in memory, and makes it instantly available to `Login`, `ProtectedRoute`, `Topbar`, and `Settings` without prop drilling or Redux boilerplate!

---

## 3. How `ProtectedRoute` Prevents Unauthorized Access

```
User visits /admin/projects
         │
         ▼
  [ ProtectedRoute ]
         │
         ├──► isCheckingAuth === true? ──► Show loading spinner (prevents flash!)
         │
         ├──► isAuthenticated === false? ──► <Navigate to="/admin/login" replace />
         │
         └──► isAuthenticated === true?  ──► Render <Outlet /> (AdminLayout + Page)
```

---

## 4. Step-by-Step Implementation Guide

### Step 1: Install `zustand`
In `client/`:
```powershell
npm install zustand
```

---

### Step 2: Create `client/src/store/authStore.js`
Create folder `client/src/store/` and file `authStore.js`:

```javascript
import { create } from 'zustand';
import axiosClient from '../api/axiosClient';

const useAuthStore = create((set) => ({
  admin: null,
  isAuthenticated: false,
  isCheckingAuth: true,

  // Verify existing httpOnly cookie on page refresh
  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const res = await axiosClient.get('/auth/me');
      set({
        admin: res.data,
        isAuthenticated: true,
        isCheckingAuth: false,
      });
    } catch {
      set({
        admin: null,
        isAuthenticated: false,
        isCheckingAuth: false,
      });
    }
  },

  // Login with email & password
  login: async (email, password) => {
    const res = await axiosClient.post('/auth/login', { email, password });
    set({
      admin: res.admin,
      isAuthenticated: true,
      isCheckingAuth: false,
    });
    return res;
  },

  // Logout & clear cookie
  logout: async () => {
    try {
      await axiosClient.post('/auth/logout');
    } finally {
      set({
        admin: null,
        isAuthenticated: false,
        isCheckingAuth: false,
      });
    }
  },
}));

export default useAuthStore;
```

---

### Step 3: Create `client/src/admin/components/ProtectedRoute.jsx`

```jsx
import { useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

const ProtectedRoute = () => {
  const { isAuthenticated, isCheckingAuth, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-emerald border-t-transparent rounded-full animate-spin" />
          <p className="text-xs uppercase tracking-widest text-text-secondary">
            Verifying Session...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
```

---

### Step 4: Connect `Login.jsx` to Live `POST /api/auth/login`
In `client/src/admin/pages/Login.jsx`:
1. Import `toast` from `'react-hot-toast'` and `useAuthStore` from `'../../store/authStore'`.
2. Replace `handleSubmit` with:
```jsx
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back, Keerthi!');
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };
```

---

### Step 5: Connect Logout in `Topbar.jsx` & `Settings.jsx`
In `Topbar.jsx`:
```jsx
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';
// inside Topbar:
const logout = useAuthStore((state) => state.logout);

const handleLogout = async () => {
  await logout();
  toast.success('Logged out');
  navigate('/admin/login', { replace: true });
};
```

---

### Step 6: Wrap `/admin` in `<ProtectedRoute />` inside `client/src/App.jsx`
Import `ProtectedRoute`:
```jsx
import ProtectedRoute from './admin/components/ProtectedRoute';
```
Wrap `<Route path="/admin" element={<AdminLayout />}>`:
```jsx
{/* Protected Admin Panel */}
<Route element={<ProtectedRoute />}>
  <Route path="/admin" element={<AdminLayout />}>
    {/* all child admin routes stay the same */}
  </Route>
</Route>
```

---

## 5. Top Interview Questions & Deep Answers

### 🟢 Junior Level
#### Q1: Why do we use `<Navigate to="/admin/login" replace />` instead of `navigate('/admin/login')`?
> **Answer**: `replace` replaces the current history entry instead of pushing a new one, so clicking the browser's Back button doesn't bounce the user back into the protected route they were just kicked out of.

### 🟡 Mid-Level
#### Q2: How does your React app know the user is logged in after a page refresh if the JWT is in an `httpOnly` cookie?
> **Answer**: JavaScript cannot read `httpOnly` cookies directly. On mount, `ProtectedRoute` dispatches `checkAuth()`, which sends `GET /api/auth/me` with `withCredentials: true`. The browser automatically attaches the `httpOnly` cookie, and if Express verifies it, returns `200 OK` with the admin user, restoring `isAuthenticated: true` in Zustand.

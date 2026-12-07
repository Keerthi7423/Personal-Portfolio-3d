# 📘 Day 22: Axios Client (`withCredentials`) & TanStack Query Setup

---

## 📑 Table of Contents
1. [Overview & Day 22 Goals](#1-overview--day-22-goals)
2. [Why Axios + `withCredentials: true`?](#2-why-axios--withcredentials-true)
3. [Why TanStack Query (React Query) Instead of `useEffect` + `useState`?](#3-why-tanstack-query-react-query-instead-of-useeffect--usestate)
4. [Step-by-Step Implementation Guide](#4-step-by-step-implementation-guide)
   - Step 1: Install `axios` and `@tanstack/react-query`
   - Step 2: Create `client/.env`
   - Step 3: Create `client/src/api/axiosClient.js`
   - Step 4: Configure `QueryClientProvider` in `client/src/main.jsx`
5. [Top Interview Questions & Deep Answers](#5-top-interview-questions--deep-answers)

---

## 1. Overview & Day 22 Goals

According to your 2-month plan for **Monday (Week 4, Day 22)**:
> *"Mon (2h): Axios client (withCredentials) + TanStack Query setup."*

Welcome to **Week 4: Connect to API + Deploy**! This week we replace all dummy data with live MongoDB + Cloudinary data from your Express backend.

---

## 2. Why Axios + `withCredentials: true`?

By default, browsers **do not** send cookies (`httpOnly` JWT cookies) on cross-origin requests (`localhost:5173` $\rightarrow$ `localhost:5000`).
Setting **`withCredentials: true`** on our Axios instance instructs the browser to:
1. **Receive** the `Set-Cookie: token=...` header from `POST /api/auth/login`.
2. **Automatically attach** that `httpOnly` cookie on every protected request (`POST /api/projects`, `DELETE /api/skills/:id`, etc.).

---

## 3. Why TanStack Query Instead of `useEffect` + `useState`?

| Feature | Manual `useEffect` | TanStack Query (`useQuery` / `useMutation`) |
| :--- | :--- | :--- |
| **Caching** | Refetches from scratch on every page visit | Caches responses in memory; instant navigation |
| **Loading / Error States** | Must write `isLoading`, `error`, `try/catch` everywhere | Built-in `isLoading`, `isError`, `error` |
| **Cache Invalidation** | Must manually refetch lists after creating/deleting | `queryClient.invalidateQueries(['projects'])` auto-refreshes! |

---

## 4. Step-by-Step Implementation Guide

### Step 1: Install Packages
In `client/`:
```powershell
npm install axios @tanstack/react-query
```

### Step 2: Create `client/.env`
```env
VITE_API_URL=http://localhost:5000/api
```
*(In Vite, all client-exposed environment variables MUST start with `VITE_`.)*

### Step 3: Create `client/src/api/axiosClient.js`
```javascript
import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // Crucial: sends/receives httpOnly JWT cookies
});

// Response interceptor: extract clean backend error messages
axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message ||
      'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
```

### Step 4: Configure `QueryClientProvider` in `client/src/main.jsx`
```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './index.css';
import App from './App.jsx';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // Cache data for 1 minute
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
);
```

---

## 5. Top Interview Questions & Deep Answers

### 🟢 Junior Level
#### Q1: Why must Vite environment variables start with `VITE_`?
> **Answer**: Vite bundles frontend code that runs publicly in the user's browser. Requiring the `VITE_` prefix prevents developers from accidentally leaking secret server-side environment variables (like database passwords) into the public JavaScript bundle.

### 🟡 Mid-Level
#### Q2: What does `queryClient.invalidateQueries()` do in TanStack Query?
> **Answer**: After a mutation (`POST`, `PUT`, `DELETE`) succeeds, `invalidateQueries(['projects'])` marks cached queries matching that key as stale and automatically triggers a background refetch so the UI stays synchronized with the database without manual state updates.

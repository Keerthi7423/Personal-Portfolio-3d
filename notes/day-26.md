# 📘 Day 26: Connecting Profile (Photo + Resume Upload), Messages Inbox & Live Dashboard

---

## 📑 Table of Contents
1. [Overview & Day 26 Goals](#1-overview--day-26-goals)
2. [Step-by-Step Implementation Guide](#2-step-by-step-implementation-guide)
   - Step 1: Create `client/src/api/hooks/useProfile.js`
   - Step 2: Create `client/src/api/hooks/useMessages.js`
   - Step 3: Connect `Profile.jsx` (Photo + Resume PDF Upload)
   - Step 4: Connect `Messages.jsx` (Search, Filter, Read Toggle, Delete)
   - Step 5: Connect `Dashboard.jsx` to Live Counts & Recent Messages
3. [Top Interview Questions & Deep Answers](#3-top-interview-questions--deep-answers)

---

## 1. Overview & Day 26 Goals

According to your 2-month plan for **Friday (Week 4, Day 26)**:
> *"Fri (2h): Connect Profile, resume upload, Messages. Add loading, empty, and error states everywhere."*

---

## 2. Step-by-Step Implementation Guide

### Step 1: Create `client/src/api/hooks/useProfile.js`
```javascript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useProfile = () =>
  useQuery({
    queryKey: ['profile'],
    queryFn: async () => (await axiosClient.get('/profile')).data,
  });

export const useUpdateProfile = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (formData) => axiosClient.put('/profile', formData),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      toast.success('Profile updated!');
    },
    onError: (err) => toast.error(err.message),
  });
};
```

---

### Step 2: Create `client/src/api/hooks/useMessages.js`
```javascript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useMessages = ({ page = 1, limit = 10, search = '', read } = {}) =>
  useQuery({
    queryKey: ['messages', { page, limit, search, read }],
    queryFn: async () => {
      const params = { page, limit };
      if (search) params.search = search;
      if (read !== undefined) params.read = read;
      return await axiosClient.get('/messages', { params });
    },
  });

export const useToggleMessageRead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.put(`/messages/${id}/read`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages'] });
      toast.success('Message status updated');
    },
    onError: (err) => toast.error(err.message),
  });
};

export const useDeleteMessage = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.delete(`/messages/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages'] });
      toast.success('Message deleted');
    },
    onError: (err) => toast.error(err.message),
  });
};
```

---

### Step 3: Connect `Profile.jsx`
In `Profile.jsx`:
1. Fetch `const { data: profile, isLoading, isError, error } = useProfile();` and `const updateMutation = useUpdateProfile();`.
2. Populate `form` in `useEffect` when `profile` loads.
3. Track `photoFile` and `resumeFile` in `useState(null)`.
4. On submit, build `FormData`, append `name`, `title`, `tagline`, `bio`, `email`, `location`, `JSON.stringify({ github, linkedin })` as `socials`, plus `photoFile` (`'photo'`) and `resumeFile` (`'resume'`) if selected, then call `updateMutation.mutate(formData)`.

---

### Step 4: Connect `Messages.jsx`
In `Messages.jsx`:
1. Call `useMessages({ search, read: filter === 'unread' ? false : undefined })`.
2. Render loading state (`isLoading`), error state (`isError`), and empty state (`messages.length === 0`).
3. Wire `toggleRead` to `toggleMutation.mutate(id)` and `handleDelete` to `deleteMutation.mutate(deleteTarget._id)`.

---

### Step 5: Connect `Dashboard.jsx`
Replace `dummyStats` and `dummyRecentMessages` in `Dashboard.jsx` with live counts from `useProjects()`, `useSkills()`, `useMessages({ limit: 5 })`, `useExperience()`, and `useEducation()`!

---

## 3. Top Interview Questions & Deep Answers

### 🟢 Junior Level
#### Q1: Why do we include `{ page, limit, search, read }` inside `queryKey: ['messages', { page, limit, search, read }]`?
> **Answer**: TanStack Query caches responses by `queryKey`. Including filter and pagination parameters in the key ensures each combination is cached separately and automatically triggers a fresh fetch whenever the user types in the search box or switches tabs.

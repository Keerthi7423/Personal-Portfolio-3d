# 📘 Day 25: Connecting Skills, Experience, & Education to Live API

---

## 📑 Table of Contents
1. [Overview & Day 25 Goals](#1-overview--day-25-goals)
2. [Step-by-Step Implementation Guide](#2-step-by-step-implementation-guide)
   - Step 1: Create `client/src/api/hooks/useSkills.js`
   - Step 2: Create `client/src/api/hooks/useExperience.js`
   - Step 3: Create `client/src/api/hooks/useEducation.js`
   - Step 4: Connect `Skills.jsx`, `Experience.jsx`, & `Education.jsx`
3. [Top Interview Questions & Deep Answers](#3-top-interview-questions--deep-answers)

---

## 1. Overview & Day 25 Goals

According to your 2-month plan for **Thursday (Week 4, Day 25)**:
> *"Thu (2h): Connect Skills, Experience, Education."*

---

## 2. Step-by-Step Implementation Guide

### Step 1: Create `client/src/api/hooks/useSkills.js`
```javascript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useSkills = () =>
  useQuery({
    queryKey: ['skills'],
    queryFn: async () => (await axiosClient.get('/skills')).data,
  });

export const useCreateSkill = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => axiosClient.post('/skills', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['skills'] });
      toast.success('Skill added!');
    },
    onError: (err) => toast.error(err.message),
  });
};

export const useDeleteSkill = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.delete(`/skills/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['skills'] });
      toast.success('Skill deleted!');
    },
    onError: (err) => toast.error(err.message),
  });
};
```

### Step 2: Create `client/src/api/hooks/useExperience.js`
```javascript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useExperience = () =>
  useQuery({
    queryKey: ['experience'],
    queryFn: async () => (await axiosClient.get('/experience')).data,
  });

export const useCreateExperience = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => axiosClient.post('/experience', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['experience'] });
      toast.success('Experience added!');
    },
    onError: (err) => toast.error(err.message),
  });
};

export const useDeleteExperience = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.delete(`/experience/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['experience'] });
      toast.success('Experience deleted!');
    },
    onError: (err) => toast.error(err.message),
  });
};
```

### Step 3: Create `client/src/api/hooks/useEducation.js`
```javascript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useEducation = () =>
  useQuery({
    queryKey: ['education'],
    queryFn: async () => (await axiosClient.get('/education')).data,
  });

export const useCreateEducation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => axiosClient.post('/education', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['education'] });
      toast.success('Education added!');
    },
    onError: (err) => toast.error(err.message),
  });
};

export const useDeleteEducation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.delete(`/education/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['education'] });
      toast.success('Education deleted!');
    },
    onError: (err) => toast.error(err.message),
  });
};
```

### Step 4: Connect `Skills.jsx`, `Experience.jsx`, & `Education.jsx`
In each of the 3 pages:
1. Replace `useState(initial...)` with `const { data: items = [], isLoading } = useSkills()` (or `useExperience()` / `useEducation()`).
2. Replace `setItems(...)` in `handleAdd` with `createMutation.mutate(payload)`.
3. Replace `setItems(...)` in `handleDelete` with `deleteMutation.mutate(id)`.

---

## 3. Top Interview Questions & Deep Answers

### 🟢 Junior Level
#### Q1: Why do we use separate `queryKey` values (`['skills']`, `['experience']`, `['education']`)?
> **Answer**: TanStack Query stores all cached data in a key-value map. Unique `queryKey` arrays prevent data collisions and ensure invalidating `['skills']` only refetches skills without unnecessarily refetching projects or education.

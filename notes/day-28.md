# 📘 Day 28: Production Deployment — Render (Backend), Vercel (Admin), Cross-Domain Cookies & Real Content

---

## 📑 Table of Contents
1. [Overview & Day 28 Goals (Month 1 Complete!)](#1-overview--day-28-goals-month-1-complete)
2. [Critical Production Fixes Before Deploying](#2-critical-production-fixes-before-deploying)
   - [A. Cross-Domain `httpOnly` Cookies (`sameSite: 'none'`)](#a-cross-domain-httponly-cookies-samesite-none)
   - [B. `app.set('trust proxy', 1)` for Render](#b-appsettrust-proxy-1-for-render)
   - [C. `client/vercel.json` for SPA Routing](#c-clientverceljson-for-spa-routing)
3. [Step-by-Step Deployment Guide](#3-step-by-step-deployment-guide)
   - Step 1: Apply Production Cookie & Proxy Fixes
   - Step 2: Deploy Backend to Render
   - Step 3: Deploy Frontend/Admin to Vercel
   - Step 4: Connect `CLIENT_URL` on Render
   - Step 5: Add Your Real Content!
4. [Top Interview Questions & Deep Answers](#4-top-interview-questions--deep-answers)

---

## 1. Overview & Day 28 Goals (Month 1 Complete!)

According to your 2-month plan for **Sunday (Week 4, Day 28)**:
> *"Sun (5-6h): Deploy backend (Render/Railway) and admin (Vercel). Fix production CORS and cookie settings. Add your REAL content: projects, skills, bio, experience. MONTH 1 DONE."*

---

## 2. Critical Production Fixes Before Deploying

### A. Cross-Domain `httpOnly` Cookies (`sameSite: 'none'`)
On `localhost`, frontend and backend share `localhost`. In production, Vercel (`*.vercel.app`) and Render (`*.onrender.com`) are **different domains**.
Browsers block `sameSite: 'strict'` cookies across different domains. In `server/controllers/authController.js`:
```javascript
const isProd = process.env.NODE_ENV === 'production';

const options = {
    expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'strict'
};
```
*(Also apply `secure: isProd, sameSite: isProd ? 'none' : 'strict'` inside `logout` so clearing the cookie works in production too!)*

### B. `app.set('trust proxy', 1)` for Render
Render runs your Node server behind a reverse proxy. Add `app.set('trust proxy', 1);` right after `const app = express();` in `server/server.js` so `express-rate-limit` reads the real client IP instead of Render's proxy IP.

### C. `client/vercel.json` for SPA Routing
Create `client/vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
Without this, refreshing `https://your-site.vercel.app/admin/projects` returns a 404 from Vercel!

---

## 3. Step-by-Step Deployment Guide

### Step 1: Apply Production Fixes & Push to `main`
1. Update `authController.js`, `server.js`, and create `client/vercel.json`.
2. Merge your work to `main` and push to GitHub.

### Step 2: Deploy Backend to **Render**
1. Go to [render.com](https://render.com/) $\rightarrow$ **New +** $\rightarrow$ **Web Service** $\rightarrow$ Connect your GitHub repo.
2. Settings:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
3. Add **Environment Variables** (from `server/.env` + `NODE_ENV=production`).
4. Deploy and copy your live Render URL (e.g. `https://kkv-portfolio-api.onrender.com`).

### Step 3: Deploy Frontend/Admin to **Vercel**
1. Go to [vercel.com](https://vercel.com/) $\rightarrow$ **Add New Project** $\rightarrow$ Import your GitHub repo.
2. Settings:
   - **Root Directory**: `client`
   - **Framework Preset**: `Vite`
3. Add Environment Variable:
   - `VITE_API_URL` = `https://kkv-portfolio-api.onrender.com/api`
4. Deploy and copy your live Vercel URL (e.g. `https://kkv-portfolio.vercel.app`).

### Step 4: Connect `CLIENT_URL` on Render
1. Go back to Render $\rightarrow$ **Environment** $\rightarrow$ set `CLIENT_URL` = `https://kkv-portfolio.vercel.app` (no trailing slash!).
2. Render auto-restarts. Now test logging in at `https://kkv-portfolio.vercel.app/admin/login`!

### Step 5: Add Your Real Content!
Log into your live Admin Panel and add your real:
- Profile bio, photo, and PDF resume
- Projects (with screenshots!)
- Skills, Experience, and Education

---

## 4. Top Interview Questions & Deep Answers

### 🟡 Mid-Level
#### Q1: Why did we need `sameSite: 'none'` and `secure: true` when deploying frontend on Vercel and backend on Render?
> **Answer**: Vercel and Render sit on different top-level domains (`vercel.app` vs `onrender.com`). Browsers treat requests between them as cross-site. `sameSite: 'strict'` withholds cookies on cross-site requests, breaking authentication. Setting `sameSite: 'none'` allows cross-site cookies, and browsers strictly require `secure: true` (HTTPS) whenever `sameSite: 'none'` is used.

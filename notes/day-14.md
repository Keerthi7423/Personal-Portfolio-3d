# 📘 Day 14: Backend Wrap-Up — Password Change, Full Postman Regression, & Backend README

---

## 📑 Table of Contents
1. [Overview & Day 14 Goals](#1-overview--day-14-goals)
2. [Final Endpoint: `PUT /api/auth/password` (Password Rotation)](#2-final-endpoint-put-apiauthpassword-password-rotation)
3. [Full End-to-End Postman Regression Checklist](#3-full-end-to-end-postman-regression-checklist)
4. [Writing a Production-Grade `server/README.md`](#4-writing-a-production-grade-serverreadme)
5. [Side Task: Converting Your 2D Mask to 3D (Meshy / Tripo3D)](#5-side-task-converting-your-2d-mask-to-3d-meshy--tripo3d)
6. [How Companies & Enterprises Sign Off on a Backend Release](#6-how-companies--enterprises-sign-off-on-a-backend-release)
7. [Top Interview Questions & Deep Answers](#7-top-interview-questions--deep-answers)

---

## 1. Overview & Day 14 Goals

According to your 2-month plan for **Sunday (Week 2, Day 14)**:
> *"Sun (5-6h): Test every endpoint again in Postman. Fix bugs. Write the backend README. Push. BACKEND IS DONE. Side task: pick the final mask concept and run it through Meshy/Tripo."*

Today marks the **completion of the entire Backend** (Weeks 1 & 2)! Starting Week 3 (Day 15), we move to the Frontend & Admin Panel (`client/`).

---

## 2. Final Endpoint: `PUT /api/auth/password` (Password Rotation)

In Section 6 of your plan, the Admin Settings page needs a **Change Password** endpoint:
- **Route**: `PUT /api/auth/password`
- **Access**: Private (`protect` middleware)
- **Security Flow**:
  1. Require both `currentPassword` and `newPassword`.
  2. Fetch the admin with `.select('+password')`.
  3. Verify `currentPassword` matches the stored bcrypt hash using `admin.matchPassword()`.
  4. Assign `admin.password = newPassword` and call `await admin.save()` (which triggers the `AdminSchema.pre('save')` bcrypt hash hook!).
  5. Issue a fresh JWT cookie via `sendTokenResponse()`.

### Code to Add in `server/controllers/authController.js`:
```javascript
// @desc    Update admin password
// @route   PUT /api/auth/password
// @access  Private
const updatePassword = asyncHandler(async (req, res, next) => {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
        return next(
            new ErrorResponse('Please provide both currentPassword and newPassword', 400)
        );
    }

    const admin = await Admin.findById(req.admin.id).select('+password');

    // Verify current password
    const isMatch = await admin.matchPassword(currentPassword);
    if (!isMatch) {
        return next(new ErrorResponse('Current password is incorrect', 401));
    }

    admin.password = newPassword;
    await admin.save(); // Triggers pre('save') bcrypt hashing

    sendTokenResponse(admin, 200, res);
});
```

### Code to Add in `server/routes/authRoutes.js`:
```javascript
const { register, login, getMe, logout, updatePassword } = require('../controllers/authController');

router.put('/password', protect, updatePassword);
```

---

## 3. Full End-to-End Postman Regression Checklist

Test every single endpoint in Postman before declaring the backend done:

### 🔐 Auth (`/api/auth`)
- [ ] `POST /api/auth/register` $\rightarrow$ Returns `403` (locked after first admin)
- [ ] `POST /api/auth/login` $\rightarrow$ Returns `200` + `httpOnly` cookie
- [ ] `GET /api/auth/me` $\rightarrow$ Returns `200` when logged in, `401` when logged out
- [ ] `PUT /api/auth/password` $\rightarrow$ Updates password & verifies old password fails
- [ ] `POST /api/auth/logout` $\rightarrow$ Clears cookie (`200`)

### 👤 Profile (`/api/profile`)
- [ ] `GET /api/profile` $\rightarrow$ Public `200`
- [ ] `PUT /api/profile` (with `form-data` `photo` + `resume` PDF) $\rightarrow$ `200` with Cloudinary URLs

### 🚀 Projects (`/api/projects`)
- [ ] `GET /api/projects` & `GET /api/projects?featured=true` $\rightarrow$ `200`
- [ ] `GET /api/projects/:slug` $\rightarrow$ `200` (and `404` for unknown slug)
- [ ] `POST /api/projects` (with `form-data` images) $\rightarrow$ `201` with auto-generated `slug`
- [ ] `PUT /api/projects/:id` $\rightarrow$ `200`
- [ ] `DELETE /api/projects/:id` $\rightarrow$ `200` + Cloudinary images removed

### 🛡️ Skills (`/api/skills`)
- [ ] `GET /api/skills` & `GET /api/skills?category=Frontend` $\rightarrow$ `200`
- [ ] `POST / PUT / DELETE` $\rightarrow$ Protected (`401` if logged out, `200/201` if logged in)

### 📜 Experience (`/api/experience`) & Education (`/api/education`)
- [ ] `GET` public $\rightarrow$ `200`
- [ ] `POST / PUT / DELETE` $\rightarrow$ Protected (`401` if logged out, `200/201` if logged in)

### 📬 Messages (`/api/messages`)
- [ ] `POST /api/messages` $\rightarrow$ Public `201` + Email alert sent
- [ ] `GET /api/messages?page=1&limit=5&search=...` $\rightarrow$ Protected `200` with `unreadCount`
- [ ] `PUT /api/messages/:id/read` $\rightarrow$ Protected `200` toggles read status
- [ ] `DELETE /api/messages/:id` $\rightarrow$ Protected `200`

---

## 4. Writing a Production-Grade `server/README.md`

Recruiters always check `README.md` on GitHub. A strong backend README documents:
1. **Overview & Tech Stack**
2. **Project Folder Structure**
3. **Environment Variables Template** (`.env.example` — NEVER real secrets!)
4. **Setup & Run Instructions** (`npm install`, `npm run dev`)
5. **Complete API Endpoint Reference Table**

---

## 5. Side Task: Converting Your 2D Mask to 3D (Meshy / Tripo3D)

1. Pick your cleanest, symmetrical front-facing mask image.
2. Go to **[meshy.ai](https://www.meshy.ai/)** or **[tripo3d.ai](https://www.tripo3d.ai/)** (both offer free credits).
3. Choose **Image to 3D** $\rightarrow$ Upload your mask image $\rightarrow$ Generate.
4. Download the generated 3D model as **`.glb`** format and save it safely for Week 6 (when we load it into Three.js / React Three Fiber)!

---

## 6. How Companies & Enterprises Sign Off on a Backend Release

1. **Regression Testing**: Before merging a feature branch into `main`, teams run automated integration tests (Jest + Supertest) against all endpoints to ensure new changes didn't break old routes.
2. **Environment Variable Parity (`.env.example`)**: Teams maintain a committed `.env.example` file listing every required key without values so new developers can spin up the project in minutes.
3. **Security Audit (`npm audit`)**: Running `npm audit` checks installed packages for known CVEs before deploying.

---

## 7. Top Interview Questions & Deep Answers

### 🟢 Junior Level

#### Q1: Why do we use `admin.save()` instead of `Admin.findByIdAndUpdate()` when updating a password?
> **Answer**: `findByIdAndUpdate()` bypasses Mongoose `pre('save')` middleware hooks by default. If you used `findByIdAndUpdate({ password: newPassword })`, the plain-text password would be saved directly into MongoDB without being hashed by bcrypt! Calling `admin.password = newPassword; await admin.save();` triggers the `pre('save')` hook so bcrypt hashes it automatically.

#### Q2: Why should you include a `.env.example` file in Git instead of `.env`?
> **Answer**: `.env` contains live secrets (database passwords, JWT keys, API secrets) and must never be committed. `.env.example` contains only the variable names with placeholder values (e.g. `MONGO_URI=your_mongo_uri`), documenting what configuration is needed for anyone cloning the repo.

---

### 🟡 Mid-Level

#### Q3: Why is requiring `currentPassword` mandatory on a "Change Password" endpoint even though the user is already authenticated?
> **Answer**: If a user leaves their laptop unlocked or their session cookie is temporarily hijacked, an attacker could lock the legitimate owner out of their account by changing the password. Requiring `currentPassword` (re-authentication) ensures only the person who actually knows the current secret can rotate credentials.

---

### 🔴 Senior Level

#### Q4: After a user changes their password, what should happen to any active JWTs on other devices, and how do you implement that?
> **Answer**: If a password was changed because an account was compromised, previously issued JWTs on other devices would otherwise remain valid until expiration. To invalidate old tokens:
> 1. Store a `passwordChangedAt` timestamp (or `tokenVersion` integer) on the `Admin` model.
> 2. In the `protect` middleware, compare the token's `iat` (Issued At) claim with `passwordChangedAt`. If `iat < passwordChangedAt`, reject the token with `401 Unauthorized`, forcing all other devices to log in again with the new password.

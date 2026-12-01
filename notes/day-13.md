# 📘 Day 13: Resume PDF & Photo Upload, Message Search, & Email Notifications

---

## 📑 Table of Contents
1. [Overview & Day 13 Goals](#1-overview--day-13-goals)
2. [Multi-Field File Uploads (`upload.fields`) & PDF `resource_type: 'raw'`](#2-multi-field-file-uploads-uploadfields--pdf-resource_type-raw)
3. [Full-Text Search with MongoDB `$or` + `$regex` (and ReDoS Safety)](#3-full-text-search-with-mongodb-or--regex-and-redos-safety)
4. [Email Notifications with Nodemailer & Graceful Degradation](#4-email-notifications-with-nodemailer--graceful-degradation)
5. [Step-by-Step Implementation Guide](#5-step-by-step-implementation-guide)
   - Step 1: Install `nodemailer`
   - Step 2: Add Email Config to `server/.env`
   - Step 3: Create `server/utils/sendEmail.js`
   - Step 4: Update `Profile.js`, `profileRoutes.js`, & `profileController.js` (Photo + Resume PDF Upload)
   - Step 5: Update `messageController.js` (Search + Email Alert)
6. [Line-by-Line Code Breakdown](#6-line-by-line-code-breakdown)
7. [Postman Testing Matrix](#7-postman-testing-matrix)
8. [How Companies & Enterprises Maintain Notifications & Search](#8-how-companies--enterprises-maintain-notifications--search)
9. [Top Interview Questions & Deep Answers](#9-top-interview-questions--deep-answers)

---

## 1. Overview & Day 13 Goals

According to your 2-month plan for **Saturday (Week 2, Day 13)**:
> *"Sat (5-6h): Resume PDF upload, project featured flag and order field, message pagination + search, email notification with Nodemailer/Resend."*

### Key Milestones Today:
- Upgrade `PUT /api/profile` to accept **both** a profile photo (`image`) and a resume (`PDF`) in a single `multipart/form-data` request using `upload.fields()`.
- Track `photoPublicId` and `resumePublicId` in `Profile.js` so replacing your photo or resume automatically deletes the old file from Cloudinary.
- Add **case-insensitive search** (`?search=...`) to `GET /api/messages` alongside pagination and `?read=` filtering.
- Build `server/utils/sendEmail.js` with **Nodemailer** so every time a recruiter submits the Contact form (`POST /api/messages`), you receive an instant email alert!

---

## 2. Multi-Field File Uploads (`upload.fields`) & PDF `resource_type: 'raw'`

On Day 12, we used `upload.array('images', 5)` because all files were images under one field name (`images`).
For the Profile editor, we have **two different field names** with different rules:
1. `photo`: 1 image file (`image/jpeg`, `image/png`, `image/webp`)
2. `resume`: 1 PDF file (`application/pdf`)

Multer handles this with `upload.fields()`:
```javascript
upload.fields([
    { name: 'photo', maxCount: 1 },
    { name: 'resume', maxCount: 1 }
])
```
This populates `req.files` as an object:
- `req.files.photo` $\rightarrow$ `[ { buffer, mimetype, ... } ]`
- `req.files.resume` $\rightarrow$ `[ { buffer, mimetype, ... } ]`

> 💡 **Cloudinary Note for PDFs**:
> Upload PDFs with `resourceType = 'raw'` (or `'auto'`). Using `'raw'` ensures Cloudinary stores the exact downloadable PDF binary without trying to rasterize it into an image.

---

## 3. Full-Text Search with MongoDB `$or` + `$regex` (and ReDoS Safety)

When your Admin Inbox has 100+ messages, you want to search across **name**, **email**, **subject**, and **message**:

```javascript
if (req.query.search) {
    // Escape regex special characters to prevent ReDoS attacks
    const safeSearch = req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const searchRegex = new RegExp(safeSearch, 'i'); // 'i' = case-insensitive

    query.$or = [
        { name: searchRegex },
        { email: searchRegex },
        { subject: searchRegex },
        { message: searchRegex }
    ];
}
```

### Why Escape Special Characters?
If a user types `++++++` or `(a+)+$` into the search bar and you pass it raw into `new RegExp()`, it can cause **Regular Expression Denial of Service (ReDoS)**—freezing Node's single thread! Escaping special characters guarantees safe, fast literal matching.

---

## 4. Email Notifications with Nodemailer & Graceful Degradation

When a recruiter submits `POST /api/messages`:
1. Save the message to MongoDB **first**.
2. Attempt to send the email notification via `sendEmail()`.
3. Wrap `sendEmail()` in a `try/catch` block:
   - If Gmail SMTP is down or credentials aren't set yet, **log a warning**—do **NOT** fail the HTTP request!
   - The visitor still gets `201 Created` and their message is safely stored in your Admin Inbox.

---

## 5. Step-by-Step Implementation Guide

### Step 1: Install `nodemailer`
In your `server/` terminal:
```powershell
npm install nodemailer
```

---

### Step 2: Add Email Config to `server/.env`
Open [`server/.env`](file:///d:/Projects/Personal%20Portfolio/server/.env) and add:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_16_char_gmail_app_password
EMAIL_TO=your_gmail@gmail.com
```

> ⚠️ **Important for Gmail**: Gmail blocks normal account passwords in apps. To get `EMAIL_PASS`:
> 1. Enable **2-Step Verification** in your Google Account.
> 2. Search **"App Passwords"** in Google Account Security.
> 3. Generate a 16-character App Password for `"Portfolio Server"` and paste it into `EMAIL_PASS`.

---

### Step 3: Create `server/utils/sendEmail.js`
Inside `server/utils/`, create `sendEmail.js`:

```javascript
const nodemailer = require('nodemailer');

const sendEmail = async ({ subject, html, text }) => {
    // Skip gracefully if email credentials are not configured yet
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.warn('⚠️ Email credentials not set in .env. Skipping email notification.');
        return null;
    }

    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: Number(process.env.EMAIL_PORT) || 587,
        secure: false, // true for 465, false for 587 (STARTTLS)
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const mailOptions = {
        from: `"Portfolio Empire" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO || process.env.EMAIL_USER,
        subject,
        text,
        html
    };

    const info = await transporter.sendMail(mailOptions);
    return info;
};

module.exports = sendEmail;
```

---

### Step 4: Update Profile for Photo & Resume PDF Upload

#### A. In `server/models/Profile.js`:
Add `photoPublicId` and `resumePublicId` right below `photoUrl` and `resumeUrl`:
```javascript
photoUrl: {
    type: String,
    default: ''
},
photoPublicId: {
    type: String,
    default: ''
},
resumeUrl: {
    type: String,
    default: ''
},
resumePublicId: {
    type: String,
    default: ''
},
```

#### B. In `server/routes/profileRoutes.js`:
```javascript
const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
    .get(getProfile)
    .put(
        protect,
        upload.fields([
            { name: 'photo', maxCount: 1 },
            { name: 'resume', maxCount: 1 }
        ]),
        updateProfile
    );

module.exports = router;
```

#### C. In `server/controllers/profileController.js`:
Import `uploadToCloudinary` and `deleteFromCloudinary` at the top, and update `updateProfile`:

```javascript
const { uploadToCloudinary, deleteFromCloudinary } = require('../utils/cloudinaryHelper');

// @desc    Update or initialize profile (supports photo & resume PDF upload)
// @route   PUT /api/profile
// @access  Admin (Private)
const updateProfile = asyncHandler(async (req, res, next) => {
    const existingProfile = await Profile.findOne();
    const updateData = { ...req.body };

    // Parse JSON strings if sent via multipart/form-data
    if (typeof updateData.socials === 'string') {
        updateData.socials = JSON.parse(updateData.socials);
    }
    if (typeof updateData.stats === 'string') {
        updateData.stats = JSON.parse(updateData.stats);
    }

    // Handle Profile Photo Upload
    if (req.files && req.files.photo && req.files.photo[0]) {
        if (existingProfile?.photoPublicId) {
            await deleteFromCloudinary(existingProfile.photoPublicId, 'image');
        }
        const photoResult = await uploadToCloudinary(
            req.files.photo[0].buffer,
            'portfolio/profile',
            'image'
        );
        updateData.photoUrl = photoResult.url;
        updateData.photoPublicId = photoResult.publicId;
    }

    // Handle Resume PDF Upload
    if (req.files && req.files.resume && req.files.resume[0]) {
        if (existingProfile?.resumePublicId) {
            await deleteFromCloudinary(existingProfile.resumePublicId, 'raw');
        }
        const resumeResult = await uploadToCloudinary(
            req.files.resume[0].buffer,
            'portfolio/resume',
            'raw'
        );
        updateData.resumeUrl = resumeResult.url;
        updateData.resumePublicId = resumeResult.publicId;
    }

    const profile = await Profile.findOneAndUpdate(
        {},
        updateData,
        {
            new: true,
            upsert: true,
            runValidators: true,
            setDefaultsOnInsert: true
        }
    );

    res.status(200).json({
        success: true,
        data: profile
    });
});
```

---

### Step 5: Update `server/controllers/messageController.js`

1. Import `sendEmail` at the top:
   ```javascript
   const sendEmail = require('../utils/sendEmail');
   ```

2. Add `?search=` support inside `getMessages`:
   ```javascript
   const query = {};
   if (req.query.read !== undefined) {
       query.read = req.query.read === 'true';
   }

   // Case-insensitive search across name, email, subject, and message
   if (req.query.search) {
       const safeSearch = req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
       const searchRegex = new RegExp(safeSearch, 'i');
       query.$or = [
           { name: searchRegex },
           { email: searchRegex },
           { subject: searchRegex },
           { message: searchRegex }
       ];
   }
   ```

3. Trigger email alert inside `createMessage` (after `Message.create`):
   ```javascript
   // Send email notification (non-blocking / graceful failure)
   try {
       await sendEmail({
           subject: `📬 New Portfolio Message: ${newMessage.subject}`,
           text: `From: ${newMessage.name} (${newMessage.email})\n\n${newMessage.message}`,
           html: `
               <h2>New Message from Your Portfolio</h2>
               <p><strong>Name:</strong> ${newMessage.name}</p>
               <p><strong>Email:</strong> ${newMessage.email}</p>
               <p><strong>Subject:</strong> ${newMessage.subject}</p>
               <hr />
               <p>${newMessage.message}</p>
           `
       });
   } catch (emailErr) {
       console.error(`⚠️ Email notification failed: ${emailErr.message}`);
   }
   ```

---

## 6. Line-by-Line Code Breakdown

### `typeof updateData.socials === 'string'`
When a frontend sends JSON via `application/json`, `req.body.socials` is already an Object.
When a frontend sends files + fields via `multipart/form-data`, HTTP encodes all text fields as **strings**. Parsing JSON strings ensures `socials` and `stats` save cleanly into Mongoose subdocuments regardless of content type!

---

## 7. Postman Testing Matrix

1. **Test Resume PDF & Photo Upload (`PUT /api/profile`)**:
   - Log in first (`POST /api/auth/login`).
   - Switch Body to **`form-data`**.
   - Add `photo` (File: PNG/JPG), `resume` (File: PDF), and `location` (Text: `Bengaluru, India`).
   - Click **Send** $\rightarrow$ `200 OK` with both `photoUrl` and `resumeUrl` populated!

2. **Test Message Search (`GET /api/messages?search=Sarah&page=1&limit=5`)**:
   - Expect: `200 OK` returning only messages matching `"Sarah"`.

3. **Test Contact Form Email Alert (`POST /api/messages`)**:
   - Submit a test message $\rightarrow$ `201 Created`, and check your Gmail inbox for the notification!

---

## 8. How Companies & Enterprises Maintain Notifications & Search

1. **Asynchronous Message Queues (BullMQ / SQS / RabbitMQ)**:
   SMTP servers can take 1–3 seconds to respond. In high-traffic apps, the API pushes an email job onto a Redis queue and returns `201 Created` in 20ms while a background worker sends the email.
2. **HTML Injection / XSS in Email Templates**:
   User-supplied fields (`name`, `message`) inside HTML emails should be escaped before rendering so malicious HTML tags aren't executed in email clients.
3. **MongoDB Atlas Search / Text Indexes**:
   For millions of documents, `$regex` without anchors scans collections. Enterprises create MongoDB `$text` indexes or use Atlas Search (Lucene) for sub-10ms full-text search.

---

## 9. Top Interview Questions & Deep Answers

### 🟢 Junior Level

#### Q1: Why do we use `upload.fields()` instead of `upload.array()` for the Profile update route?
> **Answer**: `upload.array('images', 5)` expects multiple files under a single field name. `upload.fields([{ name: 'photo', maxCount: 1 }, { name: 'resume', maxCount: 1 }])` accepts distinct file fields with individual count limits, separating the profile image from the resume PDF inside `req.files.photo` and `req.files.resume`.

#### Q2: What is the difference between SMTP port `587` and `465` in Nodemailer?
> **Answer**: Port `465` uses implicit SSL/TLS from the start (`secure: true`). Port `587` is the modern standard submission port that starts unencrypted and upgrades to TLS via `STARTTLS` (`secure: false`).

---

### 🟡 Mid-Level

#### Q3: Why should email sending errors in a contact form be caught separately instead of letting the central error handler return a `500`?
> **Answer**: Saving the message to MongoDB is the **critical path**; sending an email notification is a **non-critical side effect**. If the SMTP provider is temporarily down or rate-limited, failing the whole request tells the recruiter their message wasn't received—even though it was saved! Catching the email error separately ensures graceful degradation.

#### Q4: What is a ReDoS attack, and how do you prevent it when building search APIs with `$regex`?
> **Answer**: Regular Expression Denial of Service (ReDoS) occurs when an attacker supplies a specially crafted input string with nested quantifiers or unescaped regex metacharacters that causes catastrophic backtracking in the regex engine, blocking Node's event loop. Escaping regex special characters (`/[.*+?^${}()|[\]\\]/g`) before constructing `new RegExp()` neutralizes the attack.

---

### 🔴 Senior Level

#### Q5: How would you make email notifications reliable at scale if the SMTP server goes down for 10 minutes?
> **Answer**: Decouple the HTTP request from email delivery using a **Dead-Letter Queue (DLQ) and Retry Pattern**:
> 1. The API saves the message to MongoDB and enqueues an `email.send` job into **BullMQ (Redis)** or **AWS SQS**.
> 2. A background worker processes the job. If SMTP fails, the queue automatically retries with **exponential backoff** (e.g., 10s, 1m, 5m, 15m).
> 3. After max retries, failed jobs move to a Dead-Letter Queue and trigger an alert so zero recruiter messages are ever lost.

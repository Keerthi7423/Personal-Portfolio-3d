# 🛡️ Personal Portfolio — Backend REST API

Production-grade MERN backend powering Keerthi Kumar V's 3D Personal Portfolio and Private Admin Panel.

---

## 🛠️ Tech Stack

- **Runtime & Framework**: Node.js + Express 5
- **Database & ODM**: MongoDB Atlas + Mongoose 9
- **Authentication**: JWT (`jsonwebtoken`) stored in `httpOnly` cookies + `bcryptjs` password hashing
- **File Uploads & CDN**: Multer (`memoryStorage`) + Cloudinary (multi-image & PDF resume uploads)
- **Email Alerts**: Nodemailer (SMTP notifications on contact form submission)
- **Security**:
  - `helmet` (secure HTTP headers)
  - `cors` (domain whitelist with `credentials: true`)
  - `express-rate-limit` (tiered limiters for API, login, and contact form)
  - `express-mongo-sanitize` (Express 5-compatible NoSQL injection protection)
  - Central error handler (`errorHandler`) + `asyncHandler` wrapper

---

## 📁 Folder Structure

```plaintext
server/
├── config/             # Database (db.js) & Cloudinary config
├── controllers/        # Route business logic
├── middleware/         # auth, asyncHandler, error, rateLimit, upload
├── models/             # Mongoose schemas (Admin, Profile, Project, Skill, Experience, Education, Message)
├── routes/             # Express routers
├── utils/              # ErrorResponse, cloudinaryHelper, sendEmail
├── .env.example        # Environment variable template
└── server.js           # Express app entry point
```

---

## 🚀 Setup & Run Locally

1. **Install dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Fill in your `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_*`, and `EMAIL_*` values inside `.env`.

3. **Run the development server**
   ```bash
   npm run dev
   ```
   *(Or `npm start` for production.)*

---

## 📡 API Endpoints Reference

### 🔐 Auth (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public (1-time) | Register single admin account (auto-locks after 1st admin) |
| `POST` | `/api/auth/login` | Public (Rate-limited) | Login and set `httpOnly` JWT cookie |
| `GET` | `/api/auth/me` | Private | Get currently authenticated admin |
| `PUT` | `/api/auth/password` | Private | Update admin password |
| `POST` | `/api/auth/logout` | Private | Clear auth cookie |

### 👤 Profile (`/api/profile`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/profile` | Public | Fetch About/Hero profile, socials, and stats |
| `PUT` | `/api/profile` | Private | Update profile (`multipart/form-data` supports `photo` & `resume` PDF) |

### 🚀 Projects (`/api/projects`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/projects` | Public | List all projects (supports `?featured=true`) |
| `GET` | `/api/projects/:slug` | Public | Fetch single project by SEO slug |
| `POST` | `/api/projects` | Private | Create project with auto-slug & up to 5 images |
| `PUT` | `/api/projects/:id` | Private | Update project by ID |
| `DELETE` | `/api/projects/:id` | Private | Delete project & remove Cloudinary images |

### 🛡️ Skills (`/api/skills`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/skills` | Public | List all skills (supports `?category=Frontend\|Backend\|Database\|Tools`) |
| `GET` | `/api/skills/:id` | Public | Fetch single skill by ID |
| `POST` | `/api/skills` | Private | Add new skill |
| `PUT` | `/api/skills/:id` | Private | Update skill by ID |
| `DELETE` | `/api/skills/:id` | Private | Delete skill by ID |

### 📜 Experience (`/api/experience`) & 🎓 Education (`/api/education`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/experience` & `/api/education` | Public | List all timeline entries |
| `GET` | `/api/experience/:id` & `/api/education/:id` | Public | Fetch single entry by ID |
| `POST` | `/api/experience` & `/api/education` | Private | Create timeline entry |
| `PUT` | `/api/experience/:id` & `/api/education/:id` | Private | Update timeline entry |
| `DELETE` | `/api/experience/:id` & `/api/education/:id` | Private | Delete timeline entry |

### 📬 Messages (`/api/messages`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/messages` | Public (Rate-limited) | Submit contact form & trigger email notification |
| `GET` | `/api/messages` | Private | Admin inbox (supports `?page=`, `?limit=`, `?read=`, `?search=`) |
| `PUT` | `/api/messages/:id/read` | Private | Toggle read/unread status |
| `DELETE` | `/api/messages/:id` | Private | Delete message by ID |

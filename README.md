# 🎯 MERN Portfolio Website

A professional, dynamic portfolio website for a web development agency built with the **MERN stack** — MongoDB, Express, React (Vite), and Node.js. Features a clean public site with dark/light mode, smooth animations, and a WordPress-like admin dashboard with full CRUD.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** (tested on v24)
- **MongoDB Atlas** free account ([create one](https://www.mongodb.com/atlas))

### 1. Clone & install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
- Set `MONGO_URI` to your Atlas connection string
- Set `JWT_SECRET` to a random string (generate with: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)
- Leave `EMAIL_USER` / `EMAIL_PASS` empty to log emails to the console

### 3. Seed sample data (optional but recommended)

```bash
cd backend
npm run seed
```

This creates:
| Email | Password | Role |
|---|---|---|
| `admin@example.com` | `admin123` | admin |
| `editor@example.com` | `editor123` | editor |

Plus sample projects, services with pricing tiers, blog posts, pages, and site settings.

### 4. Run in development

```bash
# Terminal 1 — backend
cd backend
npm run dev        # starts on http://localhost:5000

# Terminal 2 — frontend
cd frontend
npm run dev        # starts on http://localhost:5173
```

Open **http://localhost:5173** — the public site loads immediately. Navigate to `/dashboard/login` for the admin panel.

---

## 📁 Project Structure

```
Manik Hossain/
├── backend/
│   ├── config/          # DB, email setup
│   ├── controllers/     # Route logic (auth, projects, services, etc.)
│   ├── middleware/       # JWT auth, RBAC, error handling, file uploads
│   ├── models/          # Mongoose schemas (User, Project, Service, Page, Post, etc.)
│   ├── routes/          # Express route definitions
│   ├── seeds/           # Database seed script
│   ├── utils/           # JWT helpers, validators, slugify, paginate
│   ├── uploads/         # Local image storage (Multer)
│   └── server.js        # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Public/         # Navbar, Footer, Hero, ProjectCard, etc.
│   │   │   └── Dashboard/      # Sidebar, RichTextEditor
│   │   ├── pages/
│   │   │   ├── public/         # Home, Portfolio, Services, Pricing, Contact, About, Blog
│   │   │   └── dashboard/      # Overview, Projects, Services, Pages, Posts, Media, Users, Settings, Pricing, Inbox
│   │   ├── hooks/              # useAuth, useTheme
│   │   ├── store/              # Redux (auth, theme slices)
│   │   └── utils/              # Axios instance, helpers
│   ├── dist/                   # Production build output
│   └── vite.config.js          # Vite + Tailwind + API proxy
│
└── README.md
```

---

## 🔧 Tech Stack

| Layer | Tech |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS v4, Redux Toolkit, Framer Motion, React Hook Form, TipTap (rich text), Axios, Lucide icons, Sonner (toasts) |
| **Backend** | Express 5, Mongoose 9, JWT, bcryptjs, Multer (local uploads), Nodemailer, Joi validation, Helmet, CORS, rate limiting |
| **Database** | MongoDB Atlas (free tier) |
| **Styling** | Tailwind CSS with dark mode via `class` strategy, glassmorphism utilities |

---

## 🌐 API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Login → JWT |
| GET | `/api/auth/profile` | ✓ | Current user |
| GET | `/api/projects` | — | List projects (public: published only) |
| POST | `/api/projects` | admin/editor | Create project |
| PUT | `/api/projects/:id` | admin/editor | Update project |
| DELETE | `/api/projects/:id` | admin | Delete project |
| GET/POST/PUT/DELETE | `/api/services[/:id]` | varies | Full CRUD + tier management |
| GET/POST/PUT/DELETE | `/api/pages[/:id]` | varies | Full CRUD |
| GET/POST/PUT/DELETE | `/api/posts[/:id]` | varies | Full CRUD + view counter |
| POST | `/api/media/upload` | admin/editor | Upload images (multipart) |
| GET/PUT/DELETE | `/api/media/:id` | auth | Browse / edit / delete media |
| POST | `/api/contact` | — | Submit contact form |
| GET/PUT/DELETE | `/api/contact/messages[/:id]` | admin/editor | Inbox management |
| GET/PUT | `/api/settings` | public/admin | Site settings |
| GET/PUT | `/api/pricing` | public/admin | Aggregated pricing |

---

## 🎨 Features

### Public Website
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark / light mode toggle (persists across sessions)
- ✅ Glassmorphism card effects
- ✅ Framer Motion animations (scroll reveals, page transitions)
- ✅ Portfolio grid with bottom-to-top image scroll on hover
- ✅ Project metadata (tech badges, device icons, CMS label)
- ✅ Dynamic pricing table (3 tiers per service, grouped by category)
- ✅ Contact form with validation + newsletter checkbox
- ✅ Blog with search, pagination, tag display
- ✅ About / team page
- ✅ Privacy Policy & Terms (CMS-editable from dashboard)
- ✅ SEO meta tags on every page

### Admin Dashboard
- ✅ JWT authentication with role-based access (Admin / Editor / Viewer)
- ✅ Projects — full CRUD, tech stack multi-select, device checkboxes, featured toggle
- ✅ Services — full CRUD with dynamic pricing tiers (add/remove/edit)
- ✅ Pages — full CRUD with TipTap rich text editor, SEO fields, template selector
- ✅ Posts — full CRUD with TipTap, tags, category, excerpt
- ✅ Media Library — drag-and-drop upload, grid view, bulk actions, alt text editing
- ✅ Users — create/edit/delete, role management, password generator
- ✅ Contact Inbox — read/archive/delete messages, status filters
- ✅ Settings — General, Appearance (color picker), SEO, Social Links tabs
- ✅ Pricing Management — inline bulk edit of all service tier prices
- ✅ Collapsible sidebar, mobile-responsive, dark/light mode

---

## 🚢 Deployment

### Frontend → Vercel / Netlify
```bash
cd frontend
npm run build        # outputs to dist/
```
Deploy the `dist/` folder. Set `VITE_API_URL` to your backend URL.

### Backend → Render / Railway / Heroku
```bash
cd backend
# Ensure MONGO_URI, JWT_SECRET, CLIENT_URL are set in the hosting dashboard
npm start
```

### Database → MongoDB Atlas
Create a free M50 cluster, whitelist the backend's IP, and use the connection string.

---

## 📝 Notes

- **Image storage** is local (`backend/uploads/`). Swap the Multer config for Cloudinary or S3 when ready for production.
- **Email** logs to the console when `EMAIL_USER` / `EMAIL_PASS` are not set. Configure SendGrid SMTP for real email delivery.
- The bundle warning (~1MB) is expected with TipTap + Framer Motion. Add `React.lazy()` code splitting per route to reduce initial load.
- All API validation happens server-side (Joi). Client forms use React Hook Form for UX.

---

**Built by Manik Hossain** · August 2026
npm run seed
# 🎯 MANIKHOSSAIN.IN — MERN PORTFOLIO + WORDPRESS-STYLE DASHBOARD SPEC

> ⚠️ **Before you build from this**: sections marked `[FILL IN]` need your real content
> (projects, services, pricing, payment provider). I don't have web access in this chat
> so I couldn't pull your actual site content — swap the placeholders once you send it,
> or send it now and I'll regenerate this with real data.

---

## PROJECT OVERVIEW

A personal portfolio + freelance/agency site for **Manik Hossain** (manikhossain.in), built on the
**MERN stack** (MongoDB, Express, React, Node.js). Public side showcases projects, services, and
pricing. Admin side is a **WordPress-clone dashboard**: same sidebar structure, same
Pages/Posts/Media/Users mental model, same "Add New → Edit → Publish" workflow — but customized
for Projects, Services, and Orders/Invoices as first-class content types alongside standard
Pages and Posts.

**Core WordPress-parity requirements (explicitly requested):**
- Sidebar nav laid out like `wp-admin`: Dashboard, Posts, Pages, Projects, Services, Media,
  Comments→(repurposed as **Inquiries**), Orders, Users, Settings
- **Media Library** works two ways, exactly like WordPress:
  1. Upload from device (drag-drop, like WP's "Upload files" tab)
  2. **Insert from URL** — paste a link to an image hosted elsewhere and it's added to the
     library as a reference (WP's "Insert from URL" tab in the media modal)
- **Orders/Invoices** section — since you confirmed this means **real paid orders** (Stripe/PayPal),
  this behaves like WooCommerce's Orders screen: order list, status (Pending/Paid/Refunded/Failed),
  customer info, amount, linked service/package, and a detail view per order
- Every content type (Pages, Posts, Projects, Services) has: Draft/Published/Scheduled status,
  a real WYSIWYG editor, SEO fields (meta title/description), and a "Quick Edit" style inline
  edit affordance like WP's list tables

---

## 📊 ARCHITECTURE DIAGRAM

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         CLIENT — FRONTEND (REACT)                        │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────┐  ┌─────────────────────────┐  ┌──────────────┐ │
│  │   PUBLIC SITE       │  │  WP-STYLE ADMIN (wp-admin)│  │   AUTH       │ │
│  │  - Home             │  │  - Dashboard (at a glance)│  │  - Login     │ │
│  │  - Portfolio        │  │  - Posts (Blog)          │  │  - Profile   │ │
│  │  - Services         │  │  - Pages                 │  │  - Logout    │ │
│  │  - Pricing          │  │  - Projects (custom type)│  │              │ │
│  │  - About            │  │  - Services (custom type)│  │              │ │
│  │  - Blog             │  │  - Media Library         │  │              │ │
│  │  - Contact          │  │  - Inquiries (contact fm)│  │              │ │
│  │  - Privacy/Terms    │  │  - Orders (paid, Stripe/ │  │              │ │
│  │                     │  │    PayPal)                │  │              │ │
│  │                     │  │  - Users & Roles          │  │              │ │
│  │                     │  │  - Settings               │  │              │ │
│  └─────────────────────┘  └──────────────────────────┘  └──────────────┘ │
│                    ┌───────────────┬─────────────────┐                   │
│         ┌──────────▼───────────────▼─────────────────▼──────┐            │
│         │   REACT COMPONENTS & STATE (Redux Toolkit / RTK Q) │            │
│         │  React Router · Framer Motion · Tailwind CSS       │            │
│         │  React Hook Form · Axios · TipTap (WYSIWYG)        │            │
│         └──────────────────────────┬──────────────────────────┘          │
└────────────────────────────────────┼──────────────────────────────────────┘
                                HTTP/HTTPS (REST)
┌────────────────────────────────────▼──────────────────────────────────────┐
│                   SERVER — BACKEND (NODE.JS + EXPRESS)                    │
├─────────────────────────────────────────────────────────────────────────┤
│  /api/auth   /api/projects   /api/services   /api/pages   /api/posts     │
│  /api/users  /api/media      /api/inquiries  /api/orders  /api/settings  │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │ MIDDLEWARE: JWT auth · RBAC (Admin/Editor/Viewer) · Multer upload   │  │
│  │ Fetch-from-URL for media · Joi/Zod validation · Helmet · CORS       │  │
│  │ Rate limiting · Stripe/PayPal webhooks · Nodemailer                 │  │
│  └────────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────┬──────────────────────────────────────┘
                              TCP/IP (Mongoose)
┌────────────────────────────────────▼──────────────────────────────────────┐
│                          MONGODB — COLLECTIONS                            │
│  users · projects · services · pages · posts · media · inquiries         │
│  orders · settings                                                        │
└─────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────┐
│  EXTERNAL SERVICES: Cloudinary/S3 (uploads) · Stripe & PayPal (orders) │
│  SendGrid/Nodemailer (email) · Google Analytics                        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🏗️ TECH STACK

### Frontend
- React 18, React Router v6, Redux Toolkit + RTK Query
- Tailwind CSS, Framer Motion (animations)
- React Hook Form, Axios
- **TipTap** — WYSIWYG editor for Pages/Posts/Projects/Services (mirrors WP's block-ish feel
  without going full Gutenberg)
- React Dropzone (upload) + a custom **"Insert from URL"** tab component for the media modal
- Lucide React icons, Sonner (toasts)

### Backend
- Node.js + Express, MongoDB + Mongoose
- JWT + bcryptjs (auth), Multer (uploads), Cloudinary or S3 (storage)
- **Stripe SDK + PayPal SDK** (orders/checkout + webhooks)
- Joi/Zod (validation), Helmet, CORS, express-rate-limit, Morgan
- Nodemailer/SendGrid (order confirmations, contact replies, invite emails)

---

## 📐 FOLDER STRUCTURE

```
portfolio-website/
├── frontend/
│   src/
│   ├── components/
│   │   ├── public/          (Navbar, Footer, Hero, ProjectCard, ServiceCard, PricingCard)
│   │   └── admin/           (Sidebar, ListTable, MediaModal, RichTextEditor, OrderDetail, ...)
│   ├── pages/
│   │   ├── public/          (Home, Portfolio, Services, Pricing, Contact, About, Blog, Post)
│   │   └── admin/           (AdminDashboard, Posts, Pages, Projects, Services, Media,
│   │                          Inquiries, Orders, Users, Settings)
│   ├── hooks/ (useAuth, useTheme)
│   ├── store/ (authSlice, themeSlice, api/ — RTK Query slices per resource)
│   ├── utils/ (api.js, validators.js)
│   └── App.jsx
│
├── backend/
│   ├── config/ (database.js, cloudinary.js, email.js, stripe.js, paypal.js)
│   ├── models/ (User, Project, Service, Page, Post, Media, Inquiry, Order, Settings)
│   ├── routes/ (auth, projects, services, pages, posts, users, media, inquiries, orders, settings)
│   ├── controllers/ (one per route file)
│   ├── middleware/ (authMiddleware, roleMiddleware, uploadMiddleware, errorHandler)
│   ├── utils/ (jwt.js, logger.js)
│   ├── seeds/ (seedDatabase.js)
│   └── server.js
│
└── README.md
```

---

## 💾 MONGODB SCHEMAS

### User
```js
{
  _id, email (unique), password (hashed), name,
  role: enum['admin','editor','viewer'],
  avatar, bio, createdAt, updatedAt
}
```

### Project (custom post type, WP-style)
```js
{
  _id, title, slug (unique), shortDescription, description (HTML),
  images: [{ url, altText, order }],
  techStack: [String], cmsUsed, devices: [String],
  projectUrl, githubUrl, category,
  status: enum['draft','published','archived'],
  featured: Boolean, createdBy (ref User), createdAt, updatedAt
}
```

### Service
```js
{
  _id, name, slug, category, description, longDescription (HTML), image,
  tiers: [{ name, price, currency, features: [String], deliverables: [String], timeline }],
  status: enum['active','inactive'], createdAt, updatedAt
}
```

### Page / Post
```js
// Page
{ _id, title, slug, content (HTML), metaTitle, metaDescription, featuredImage,
  template, status: enum['draft','published','scheduled'], publishedAt, scheduledFor,
  author (ref User), createdAt, updatedAt }

// Post — same shape plus: excerpt, category, tags: [String], views: Number
```

### Media (WordPress-style — supports both upload AND external URL)
```js
{
  _id, filename, originalName, url,
  source: enum['upload','external_url'],   // ← key field: how it got into the library
  publicId,        // Cloudinary/S3 id, null if source === 'external_url'
  size, mimeType,  // best-effort for external_url (may be unknown)
  uploadedBy (ref User), uploadedAt, tags: [String], altText
}
```

### Inquiry (was "ContactMessage" — renamed to match WP's Comments-adjacent mental model)
```js
{
  _id, name, email, phone, serviceType, message,
  status: enum['new','read','archived'], ip, userAgent, createdAt
}
```

### Order (new — real paid orders, Stripe/PayPal)
```js
{
  _id, orderNumber (unique, e.g. "MH-1024"),
  customer: { name, email, phone },
  items: [{ serviceId (ref Service), tierName, price, currency }],
  amountTotal, currency,
  provider: enum['stripe','paypal'],
  providerRef: String,           // Stripe payment_intent id / PayPal order id
  status: enum['pending','paid','failed','refunded','cancelled'],
  invoiceUrl,                    // generated PDF or Stripe-hosted invoice link
  notes,                         // internal admin notes
  createdAt, updatedAt
}
```

### Settings
```js
{
  siteTitle, tagline, logo, favicon, primaryColor, secondaryColor, font,
  googleAnalyticsId, socialLinks: { twitter, linkedin, github, instagram, facebook },
  emailConfig: { fromEmail, fromName },
  paymentConfig: { stripePublicKey, paypalClientId },  // secrets stay server-side in .env
  updatedAt
}
```

---

## 📡 API ENDPOINTS

```
/api/auth        POST /register  POST /login  POST /logout  GET/PUT /profile
/api/projects    GET /  GET /:id  GET /slug/:slug  POST /  PUT /:id  DELETE /:id
/api/services    GET /  GET /:id  POST /  PUT /:id  DELETE /:id
                 POST /:id/tiers  DELETE /:id/tiers/:tierId
/api/pages       GET /  GET /:id  GET /slug/:slug  POST /  PUT /:id  DELETE /:id
/api/posts       GET /  GET /:id  GET /slug/:slug  POST /  PUT /:id  DELETE /:id
/api/media       GET /              — list library
                 POST /upload       — multipart upload (WP "Upload files" tab)
                 POST /from-url     — { url, altText, tags } → fetch/validate, save (WP "Insert from URL")
                 PUT /:id  DELETE /:id
/api/inquiries   GET /  GET /:id  PUT /:id (mark read/archived)  DELETE /:id
                 POST / — public contact form submit
/api/orders      GET /  GET /:id  PUT /:id (status/notes)
                 POST /checkout/stripe   POST /checkout/paypal
                 POST /webhooks/stripe   POST /webhooks/paypal
/api/users       GET /  GET /:id  POST /  PUT /:id  DELETE /:id  PUT /:id/role
/api/settings    GET /  PUT /
```

---

## 📊 ADMIN DASHBOARD — WORDPRESS PARITY SPEC

### Sidebar (mirrors `wp-admin` order deliberately)
```
🏠 Dashboard            (At a Glance: counts, recent activity — like WP home widget)
📝 Posts                (Blog — All Posts / Add New / Categories / Tags)
📄 Pages                (All Pages / Add New)
💼 Projects             (All Projects / Add New)   ← custom post type
🛠️ Services            (All Services / Add New)   ← custom post type
🖼️ Media               (Library / Add New — upload OR insert from URL)
📬 Inquiries            (contact form submissions — WP "Comments" slot, repurposed)
🧾 Orders               (paid orders — Stripe/PayPal, like WooCommerce Orders)
👥 Users                (All Users / Add New / Your Profile)
⚙️ Settings             (General / Appearance / SEO / Email / Payments / Social)
```

### List tables (every content type: Posts, Pages, Projects, Services)
- Same WP list-table pattern: checkbox column, Title (bold, links to edit), Author, Status
  badge, Date, hover row-actions (**Edit | Quick Edit | Trash | View**)
- Bulk actions dropdown + Apply button (bulk delete / bulk status change)
- Screen-top filters: status tabs (**All | Published | Drafts | Trash**), search box
- Pagination bottom-right, "Items per page" control

### Edit screen (every content type)
- Title field (large, top)
- **TipTap WYSIWYG** editor (bold/italic/headings/lists/links/image-insert-from-media-library/
  code block) — visually similar to Gutenberg's classic block feel, not full block editor
- Right sidebar "Publish" box: Status (Draft/Published/Scheduled), **Publish/Update button**,
  **Preview** link, Visibility
- **Featured Image** box below Publish — click opens the Media Library modal
- SEO box: meta title, meta description (character counters, like Yoast)
- Type-specific boxes:
  - **Projects**: tech stack tags, devices checkboxes, project/GitHub URL, image gallery
    (reorder via drag, delete per-image)
  - **Services**: pricing tiers repeater (Add Tier / Delete Tier), category
  - **Posts**: categories, tags, excerpt

### Media Library (exact WP behavior, two intake paths)
- Grid view, hover shows quick actions (Edit / Delete / Copy URL)
- "Add New" opens a modal with **two tabs**, same as WordPress:
  1. **Upload Files** — drag-drop zone + progress bars
  2. **Insert from URL** — paste an external image URL, optional alt text/caption, "Insert into
     library" button → saved with `source: 'external_url'` so the library always shows where an
     asset actually lives
- Edit-media screen: preview, filename, alt text, caption, "Copy URL" button, Delete
- Attachment details reusable anywhere a Featured Image or gallery image is picked

### Inquiries (contact form inbox)
- List: Name, Email, Service Type, message preview, date, status badge (New/Read/Archived)
- Row click → detail panel with full message + Reply button (opens email compose) + Archive/Delete

### Orders (paid — Stripe/PayPal), WooCommerce-style
- List: Order #, Customer, Items/Service, Total, Payment method (Stripe/PayPal icon), Status
  badge (Pending/Paid/Failed/Refunded), Date
- Filters: status tabs, date range, search by customer/order #
- Order detail: customer info, line items, totals, payment provider reference id, internal
  notes field, status-change dropdown, "Resend invoice email" button
- Stripe/PayPal webhooks auto-update status to Paid/Failed/Refunded on payment events

### Users
- List: Avatar, Name, Email, Role badge, Registered date
- Add New / Edit: name, email, role select (Admin/Editor/Viewer), password reset, avatar
- "Your Profile" screen for the logged-in admin (like WP's own profile page)

### Settings (tabbed, like WP Settings menu)
- General (site title, tagline, timezone)
- Appearance (logo, favicon, colors, font, dark-mode default)
- SEO (global keywords, GA ID, Search Console verification, robots.txt editor)
- Email (from name/email, SendGrid key, test-email button)
- **Payments** (Stripe publishable key, PayPal client id — secret keys stay in backend `.env`,
  never exposed to this screen)
- Social (Twitter/LinkedIn/GitHub/Instagram/Facebook)

---

## 🔐 ROLES & SECURITY

```
Admin  : full CRUD everywhere, manage users, settings, view/refund orders
Editor : CRUD on Posts/Pages/Projects/Services + Media, no user mgmt, no settings, no orders
Viewer : read-only everywhere
```
JWT auth · bcryptjs password hashing · Helmet · CORS allowlist · express-rate-limit ·
Joi/Zod validation on every write endpoint · Stripe/PayPal webhook signature verification ·
env vars for all secrets · HTTPS enforced in production.

---

## 🚀 IMPLEMENTATION PHASES

**Phase 1** — Backend auth + Project/Media CRUD, minimal admin shell, public Home/Portfolio
**Phase 2** — Services/Pages/Posts CRUD, Inquiries inbox, Users management, Settings
**Phase 3** — Orders: Stripe + PayPal checkout + webhooks + admin Orders screen
**Phase 4** — Polish: animations, SEO, dark/light mode, responsive QA, deploy

---

## [FILL IN] — YOUR REAL CONTENT

Replace this section with your actual details so the seed data / initial pages match
manikhossain.in:

- **Name / brand / tagline**: _______
- **Short bio**: _______
- **Contact email / socials**: _______
- **Projects** (title, 1-line description, tech stack, live URL, GitHub URL) — list them:
  1. _______
  2. _______
- **Services + rough pricing tiers**: _______
- **Pages needed beyond Home/About/Portfolio/Services/Pricing/Contact**: _______
- **Payment**: Stripe / PayPal / both, fixed packages vs custom quote — _______

---

**Status:** Spec locked for Phase 1 backend scaffolding — code build starts next.

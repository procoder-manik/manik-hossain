import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Public/Navbar.jsx';
import Footer from './components/Public/Footer.jsx';
import DashboardLayout from './components/DashboardLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

/* ── Public pages ─────────────────────────────────────────── */
import Home from './pages/public/Home.jsx';
import Portfolio from './pages/public/Portfolio.jsx';
import Services from './pages/public/Services.jsx';
import Pricing from './pages/public/Pricing.jsx';
import Contact from './pages/public/Contact.jsx';
import About from './pages/public/About.jsx';
import Blog from './pages/public/Blog.jsx';
import SinglePost from './pages/public/SinglePost.jsx';
import StaticPage from './pages/public/StaticPage.jsx';

/* ── Auth pages ───────────────────────────────────────────── */
import LoginPage from './pages/dashboard/LoginPage.jsx';

/* ── Dashboard pages ──────────────────────────────────────── */
import DashboardOverview from './pages/dashboard/DashboardOverview.jsx';
import ProjectsPage from './pages/dashboard/ProjectsPage.jsx';
import ProjectFormPage from './pages/dashboard/ProjectFormPage.jsx';
import ServicesPage from './pages/dashboard/ServicesPage.jsx';
import ServiceFormPage from './pages/dashboard/ServiceFormPage.jsx';
import PagesPage from './pages/dashboard/PagesPage.jsx';
import PageFormPage from './pages/dashboard/PageFormPage.jsx';
import PostsPage from './pages/dashboard/PostsPage.jsx';
import PostFormPage from './pages/dashboard/PostFormPage.jsx';
import MediaPage from './pages/dashboard/MediaPage.jsx';
import UsersPage from './pages/dashboard/UsersPage.jsx';
import ContactInbox from './pages/dashboard/ContactInbox.jsx';
import SettingsPage from './pages/dashboard/SettingsPage.jsx';
import PricingPage from './pages/dashboard/PricingPage.jsx';

/* ── Layout wrapper: Navbar + Footer for public pages ──────── */
function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* ── Public site ──────────────────────────────────── */}
      <Route element={<PublicLayout><Home /></PublicLayout>} path="/" />
      <Route element={<PublicLayout><Portfolio /></PublicLayout>} path="/portfolio" />
      <Route element={<PublicLayout><Services /></PublicLayout>} path="/services" />
      <Route element={<PublicLayout><Pricing /></PublicLayout>} path="/pricing" />
      <Route element={<PublicLayout><Contact /></PublicLayout>} path="/contact" />
      <Route element={<PublicLayout><About /></PublicLayout>} path="/about" />
      <Route element={<PublicLayout><Blog /></PublicLayout>} path="/blog" />
      <Route element={<PublicLayout><SinglePost /></PublicLayout>} path="/blog/:slug" />
      <Route element={<PublicLayout><StaticPage /></PublicLayout>} path="/privacy" />
      <Route element={<PublicLayout><StaticPage /></PublicLayout>} path="/terms" />
      <Route element={<PublicLayout><StaticPage /></PublicLayout>} path="/page/:slug" />

      {/* ── Auth ─────────────────────────────────────────── */}
      <Route path="/dashboard/login" element={<LoginPage />} />

      {/* ── Dashboard (protected) ────────────────────────── */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardOverview />} />
          <Route path="/dashboard/projects" element={<ProjectsPage />} />
          <Route path="/dashboard/projects/new" element={<ProjectFormPage />} />
          <Route path="/dashboard/projects/edit/:id" element={<ProjectFormPage />} />
          <Route path="/dashboard/services" element={<ServicesPage />} />
          <Route path="/dashboard/services/new" element={<ServiceFormPage />} />
          <Route path="/dashboard/services/edit/:id" element={<ServiceFormPage />} />
          <Route path="/dashboard/pages" element={<PagesPage />} />
          <Route path="/dashboard/pages/new" element={<PageFormPage />} />
          <Route path="/dashboard/pages/edit/:id" element={<PageFormPage />} />
          <Route path="/dashboard/posts" element={<PostsPage />} />
          <Route path="/dashboard/posts/new" element={<PostFormPage />} />
          <Route path="/dashboard/posts/edit/:id" element={<PostFormPage />} />
          <Route path="/dashboard/media" element={<MediaPage />} />
          <Route path="/dashboard/users" element={<ProtectedRoute roles={['admin']} />}>
            <Route element={<UsersPage />} />
          </Route>
          <Route path="/dashboard/inbox" element={<ContactInbox />} />
          <Route path="/dashboard/pricing" element={<PricingPage />} />
          <Route path="/dashboard/settings" element={<ProtectedRoute roles={['admin']} />}>
            <Route element={<SettingsPage />} />
          </Route>
        </Route>
      </Route>

      {/* ── 404 ──────────────────────────────────────────── */}
      <Route element={<PublicLayout><div className="py-20 text-center"><h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">404</h1><p className="text-gray-500">Page not found.</p></div></PublicLayout>} path="*" />
    </Routes>
  );
}

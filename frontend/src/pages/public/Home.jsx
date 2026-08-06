import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/Public/Hero.jsx';
import ProjectCard from '../../components/Public/ProjectCard.jsx';
import ServiceCard from '../../components/Public/ServiceCard.jsx';
import api from '../../utils/api';
import { motion } from 'framer-motion';
import { ArrowRight, Quote, Download, Star, Send } from 'lucide-react';

/* ── Platform logos strip ─────────────────────────────────── */
const PLATFORMS = [
  'WordPress', 'Shopify', 'Squarespace', 'Wix', 'Webflow',
  'HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Express',
];

/* ── Static pricing plans (mirrors manikhossain.in) ──────── */
const PLANS = [
  {
    name: 'Basic Plan',
    price: '$75 – $300',
    timeline: 'One time',
    description: 'Only Portfolio website, Landing page, Business Website – Design and Development (Max 1 – 10 pages Website)',
  },
  {
    name: 'Full Web Development Plan',
    price: '$300 – $950',
    timeline: 'One time',
    description: 'Basic + Ecommerce Functionality + Product and Content Upload + One Page SEO + 3 Month SEO Services (Max 11 – 20 pages Website)',
  },
  {
    name: 'SEO Package',
    price: '$125 – $750',
    timeline: 'Per month',
    description: 'Website Maintenance + One Page SEO + Technical SEO + Off Page SEO',
  },
];

/* ── Testimonials ────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    name: 'Bilal Rajpot',
    text: 'This guy is exceptional, I mean he made the delivery in few hours that I was expecting to take 2 days at least. Highly recommended. Great Communication skills and unmatched skills when it comes to the web.',
  },
  {
    name: 'Tre Vordye',
    text: 'Bloody awesome work, very professional and my website has already got bookings now and only been live for a few days — bloody mint, will definitely recommend.',
  },
  {
    name: 'Kajol598',
    text: "Manik did an awesome job making the website I wanted. He fixed everything that went wrong, and I'm really happy with his work. I highly suggest working with him, and I'll definitely hire him again. He's the best web designer on Fiverr!",
  },
];

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/api/projects?featured=true&limit=4').then((r) => setProjects(r.data.data)).catch(() => {});
    api.get('/api/services?limit=3').then((r) => setServices(r.data.data.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <>
      <Hero />

      {/* ── About Preview ──────────────────────────────────── */}
      <section id="about" className="py-20">
        <div className="section-container max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider mb-2 block">About Me</span>
              <p className="text-gray-500 dark:text-gray-400 italic text-sm mb-4">
                <Quote className="inline h-4 w-4 mr-1" /> Failure Is The Condiment That Gives Success
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Hi there! I'm <span className="gradient-text">Manik Hossain</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                A passionate web designer, WordPress expert, and SEO specialist dedicated to transforming ideas into impactful online experiences. With over <strong className="text-gray-900 dark:text-white">5 years of expertise</strong> and <strong className="text-gray-900 dark:text-white">550+ websites</strong> delivered globally, I thrive on helping businesses and individuals build, optimize, and scale their digital presence.
              </p>
              <p className="text-gray-500 dark:text-gray-400 italic text-sm mb-6">
                "A website should be more than a digital placeholder—it's your story, your brand, and your growth engine. Let's make it unforgettable." – <strong>Manik Hossain</strong>
              </p>
              <a
                href="https://manikhossain.in/wp-content/uploads/2026/06/Manik-Hossain-CV-new.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors"
              >
                <Download className="h-4 w-4" /> DOWNLOAD C.V
              </a>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex justify-center">
              <img
                src="https://manikhossain.in/wp-content/uploads/2025/05/ManikHossain-.png"
                alt="Manik Hossain — Web Designer & WordPress Expert"
                className="w-72 md:w-80 rounded-2xl shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Platform logos ─────────────────────────────────── */}
      <section className="py-8 border-y border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
        <div className="section-container">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {PLATFORMS.map((p) => (
              <span key={p} className="text-xs md:text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ───────────────────────────────────────── */}
      {services.length > 0 && (
        <section className="py-20">
          <div className="section-container">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center">
              I Offer Wide Range Of Top Notch Services
            </h2>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 italic mb-10">
              "Knowledge is the blueprint—persistence builds the empire." – Manik Hossain
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((s) => (
                <ServiceCard key={s._id} service={s} onClick={() => {}} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/services" className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:gap-3 transition-all">
                View all services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Portfolio ──────────────────────────────────────── */}
      {projects.length > 0 && (
        <section className="py-20 bg-gray-100/50 dark:bg-gray-900/50">
          <div className="section-container">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">See Some Of My Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {projects.map((p) => (
                <ProjectCard key={p._id} project={p} onSelect={() => {}} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-700 font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                More Projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Pricing ────────────────────────────────────────── */}
      <section className="py-20">
        <div className="section-container">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Pricing List For My Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`glass rounded-2xl p-6 flex flex-col ${i === 1 ? 'ring-2 ring-purple-500 dark:ring-purple-400 shadow-xl' : ''}`}
              >
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{plan.name}</h3>
                <p className="text-2xl font-extrabold gradient-text mb-1">{plan.price}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{plan.timeline}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex-1">{plan.description}</p>
                <Link
                  to="/contact"
                  className="mt-6 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium bg-purple-600 text-white hover:bg-purple-700 transition-colors"
                >
                  HIRE ME <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────── */}
      <section className="py-20 bg-gray-100/50 dark:bg-gray-900/50">
        <div className="section-container">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">What Client Says About Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">"{t.text}"</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">– {t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Blog CTA ───────────────────────────────────────── */}
      <section className="py-20">
        <div className="section-container text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">My Latest Blog &amp; News</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Tips, insights and stories from my work in web design and SEO.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:gap-3 transition-all">
            Read the blog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── Contact CTA ────────────────────────────────────── */}
      <section className="py-20 bg-purple-600">
        <div className="section-container text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Let's Make Something Together
          </h2>
          <p className="text-purple-200 mb-8 max-w-lg mx-auto">Start a Conversation</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-white text-purple-600 font-semibold hover:bg-purple-50 transition-colors"
          >
            <Send className="h-4 w-4" /> HIRE ME NOW!
          </Link>
        </div>
      </section>
    </>
  );
}

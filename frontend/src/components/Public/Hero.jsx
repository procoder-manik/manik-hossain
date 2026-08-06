import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Sparkles } from 'lucide-react';

const STATS = [
  { value: '5+', label: 'Years Experience' },
  { value: '550+', label: 'Websites Built' },
  { value: '185+', label: 'Happy Clients' },
];

export default function Hero() {
  const playIntro = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Subtle animated gradient bg */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-50 via-white to-sky-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-purple-400/20 dark:bg-purple-600/10 blur-3xl -z-10" />

      <div className="section-container text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/40 px-3 py-1 rounded-full mb-6">
            <Sparkles className="h-3.5 w-3.5" /> Web Designer ⁕ WordPress Expert ⁕ SEO Specialist
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight max-w-4xl mx-auto">
            Hello, I'm{' '}
            <span className="gradient-text">Manik Hossain</span>, Web Designer, WordPress Expert &amp; SEO Specialist
          </h1>
          <p className="mt-6 text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            With 5+ Years of Crafting Digital Success, I've Built 550+ Websites for 185+ Happy Clients Worldwide. From
            Code to CMS, Let's Create a Site That Looks Stunning, Ranks Higher, and Converts Visitors into Customers.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={playIntro}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors"
            >
              <Play className="h-4 w-4 fill-current" /> PLAY SHORT INTRO
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-700 font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              HIRE ME <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto"
        >
          {STATS.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-6">
              <p className="text-3xl md:text-4xl font-extrabold gradient-text">{s.value}</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

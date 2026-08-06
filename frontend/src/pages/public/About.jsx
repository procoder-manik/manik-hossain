import { motion } from 'framer-motion';
import { Code2, Palette, Rocket, Award, MapPin, Phone, Mail, Globe } from 'lucide-react';

const PERSONAL_INFO = [
  { label: 'Name', value: 'Manik Hossain' },
  { label: 'Nationality', value: 'Bangladeshi' },
  { label: 'Age', value: '25 Years' },
  { label: 'Freelance', value: 'Available' },
  { label: 'Address', value: 'Mirjapur, BRTC Road, Dinajpur -5200' },
  { label: 'Phone', value: '+88016500-43801' },
  { label: 'Email', value: 'contact@manikhossain.in' },
  { label: 'Language', value: 'Bengali, English, Hindi, Urdu' },
];

const EDUCATION = [
  { period: '2019 – 2024', title: 'BBA – Dept. of Finance And Banking', school: 'Hajee Mohammad Danesh Science & Technology University, Dinajpur-5200' },
  { period: 'Jan 2019 – Dec 2019', title: 'Web Design & Development', school: 'Learning & Earning Development Project | ICT Division' },
  { period: 'Jan 2019 – June 2019', title: 'WordPress Website Development', school: 'Learn Freelancing with Fun (LFWF) Academy' },
  { period: 'July 2019 – Dec 2019', title: 'Web Development', school: 'Sorobindu.com' },
];

const SKILLS = [
  { name: 'HTML', level: 90 },
  { name: 'CSS3', level: 85 },
  { name: 'JavaScript', level: 85 },
  { name: 'PHP', level: 70 },
  { name: 'WordPress', level: 90 },
  { name: 'Squarespace', level: 85 },
  { name: 'Shopify', level: 80 },
  { name: 'Wix', level: 70 },
  { name: 'Webflow', level: 70 },
  { name: 'On-Page SEO', level: 90 },
  { name: 'Technical SEO', level: 85 },
  { name: 'Off-Page SEO', level: 80 },
];

const EXPERIENCE = [
  { period: '2024', role: 'Web Designer and WordPress Expert', company: 'seoshut.com', desc: 'Designing and optimizing WordPress/WooCommerce solutions including multivendor and dropshipping platforms, blogs, news sites, and publications.' },
  { period: '2023 – Oct 2024', role: 'Web Designer and SEO Specialist', company: 'www.atech.com.bd + letzmarket.com', desc: 'Crafting visually appealing sites that rank well, blending design finesse with SEO strategies.' },
  { period: '2022 – 2023', role: 'Web Designer, WordPress, WooCommerce, and Shopify Expert', company: 'biditlab.com', desc: 'Managed multivendor WooCommerce sites, dropshipping sites, blogs, news, magazines, and publications.' },
  { period: '2021 – June 2022', role: 'WordPress Instructor', company: 'sorobindu.com', desc: 'Teaching WordPress creation, customization, and management. Handled almost 500 students and completed 5 batches of nearly 400 students.' },
  { period: '2020 – 2021', role: 'Web Designer and Developer', company: 'lfwfacademy.com', desc: 'Designing user-friendly websites, collaborating with cross-functional teams, using HTML/CSS/JS, improving performance and SEO.' },
];

const WHAT_I_OFFER = [
  { icon: Code2, title: 'Custom Web Design', desc: 'Responsive, user-centric sites built with HTML, CSS, JavaScript, and PHP.' },
  { icon: Palette, title: 'WordPress & Shopify Mastery', desc: 'From blogs to multivendor eCommerce platforms.' },
  { icon: Rocket, title: 'Technical SEO', desc: 'Speed optimization, mobile-first design, and keyword strategies.' },
  { icon: Award, title: 'End-to-End Solutions', desc: 'Design, development, SEO, and ongoing maintenance.' },
];

export default function About() {
  return (
    <section className="py-16">
      <div className="section-container max-w-5xl">
        {/* Introduction */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider mb-2 block">Introduction</span>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">About Manik Hossain</h1>
          <blockquote className="text-gray-500 dark:text-gray-400 italic text-sm mb-4">"Failure Is The Condiment That Gives Success"</blockquote>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            Hi there! I'm <strong className="text-gray-900 dark:text-white">Manik Hossain</strong>, a passionate web designer, WordPress expert, and SEO specialist based in Dinajpur, Bangladesh, dedicated to transforming ideas into impactful online experiences. With over <strong className="text-gray-900 dark:text-white">5 years of expertise</strong> and <strong className="text-gray-900 dark:text-white">550+ websites</strong> delivered globally, I thrive on helping businesses and individuals build, optimize, and scale their digital presence.
          </p>
          <p className="text-gray-500 dark:text-gray-400 italic text-sm">
            "A website should be more than a digital placeholder—it's your story, your brand, and your growth engine. Let's make it unforgettable." – <strong>Manik Hossain</strong>
          </p>
        </motion.div>

        {/* Personal Info + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2">
            <div className="glass rounded-2xl p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Personal Info</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PERSONAL_INFO.map((info) => (
                  <div key={info.label} className="flex gap-2 text-sm">
                    <span className="font-semibold text-gray-900 dark:text-white">{info.label}:</span>
                    <span className="text-gray-600 dark:text-gray-400">{info.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex justify-center">
            <img src="https://manikhossain.in/wp-content/uploads/2025/05/ManikHossain-.png" alt="Manik Hossain" className="w-52 h-52 object-cover rounded-2xl shadow-lg" />
          </motion.div>
        </div>

        {/* My Journey */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">My Journey</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            My career began at the intersection of creativity and analytics. While pursuing my BBA, I discovered web design through the ICT Division's Learning &amp; Earning Development Project, then mastered WordPress, Shopify, and SEO. I now collaborate with agencies worldwide. My finance background helps me optimize budgets and timelines, ensuring every project maximizes ROI.
          </p>
        </motion.div>

        {/* Education */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Education</h2>
          <div className="space-y-6">
            {EDUCATION.map((edu, i) => (
              <div key={i} className="glass rounded-2xl p-5 flex flex-col sm:flex-row gap-4">
                <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 whitespace-nowrap sm:min-w-[160px]">{edu.period}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{edu.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{edu.school}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Skills</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILLS.map((s) => (
              <div key={s.name} className="glass rounded-2xl p-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-900 dark:text-white">{s.name}</span>
                  <span className="text-purple-600 dark:text-purple-400 font-semibold">{s.level}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-purple-600 dark:bg-purple-400 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Work Experience */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Work Experience</h2>
          <div className="space-y-6">
            {EXPERIENCE.map((exp, i) => (
              <div key={i} className="glass rounded-2xl p-5 flex flex-col sm:flex-row gap-4">
                <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 whitespace-nowrap sm:min-w-[160px]">{exp.period}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{exp.role}</h3>
                  <p className="text-xs text-purple-600 dark:text-purple-400 mb-1">{exp.company}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* What I Offer */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">What I Offer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHAT_I_OFFER.map((item) => (
              <div key={item.title} className="glass rounded-2xl p-5 text-center">
                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Me */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Why Choose Me</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            {['550+ Projects Delivered', 'Unlimited Revisions', 'Client-Centric Approach', 'Global Clientele'].map((item) => (
              <div key={item} className="glass rounded-2xl p-5">
                <p className="font-semibold text-gray-900 dark:text-white">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

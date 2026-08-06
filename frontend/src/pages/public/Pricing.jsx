import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const PLANS = [
  {
    name: 'Basic Plan',
    price: '$75 – $300',
    timeline: 'One time',
    description: 'Only Portfolio website, Landing page, Business Website – Design and Development (Max 1 – 10 pages Website)',
    features: [
      'Portfolio / Landing / Business Website',
      'Up to 10 pages',
      'Mobile responsive design',
      'Basic on-page SEO',
      'Contact form & social links',
    ],
  },
  {
    name: 'Full Web Development Plan',
    price: '$300 – $950',
    timeline: 'One time',
    description: 'Basic + Ecommerce Functionality + Product and Content Upload + One Page SEO + 3 Month SEO Services (Max 11 – 20 pages Website)',
    features: [
      'All Basic plan features included',
      'Ecommerce functionality',
      'Product and content upload',
      'One page SEO',
      '3 months SEO services',
      'Up to 20 pages',
    ],
    highlighted: true,
  },
  {
    name: 'SEO Package',
    price: '$125 – $750',
    timeline: 'Per month',
    description: 'Website Maintenance + One Page SEO + Technical SEO + Off Page SEO',
    features: [
      'Website maintenance',
      'One page SEO',
      'Technical SEO',
      'Off page SEO',
      'Monthly performance report',
    ],
  },
];

export default function Pricing() {
  return (
    <section className="py-16">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Pricing List For My Services</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Transparent pricing for every budget. Choose the plan that fits.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {PLANS.map((plan) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`glass rounded-2xl p-6 flex flex-col ${plan.highlighted ? 'ring-2 ring-purple-500 dark:ring-purple-400 shadow-xl' : ''}`}
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{plan.name}</h2>
              <div className="mb-2">
                <span className="text-3xl font-extrabold gradient-text">{plan.price}</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{plan.timeline}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">{plan.description}</p>

              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>

              <a
                href="/contact"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium bg-purple-600 text-white hover:bg-purple-700 transition-colors"
              >
                HIRE ME
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-gray-500 dark:text-gray-400 mt-10"
        >
          Not sure which plan is right? Get in touch and I'll help you figure it out — no obligation.
        </motion.p>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const SERVICE_GROUPS = [
  {
    title: 'Web Design & Development Services',
    link: 'https://manikhossain.in/services/web-design-development-services/',
    items: [
      { name: 'Custom Website Design', desc: 'From sleek portfolios to dynamic business sites, I craft pixel-perfect designs that align with your brand and captivate your audience.' },
      { name: 'Website Redesign & Modernization', desc: 'Revitalize outdated sites with fresh designs, improved UX, and mobile responsiveness to boost engagement and conversions.' },
      { name: 'Website Migration', desc: 'Seamlessly transfer your site to new platforms (WordPress, Shopify, etc.) without downtime or data loss.' },
    ],
  },
  {
    title: 'WordPress & E-Commerce Services',
    link: 'https://manikhossain.in/services/wordpress-e-commerce-services/',
    items: [
      { name: 'WordPress Development', desc: 'Build scalable, secure WordPress sites with custom themes, plugins, and functionality tailored to your needs.' },
      { name: 'WooCommerce & Shopify Stores', desc: 'Launch high-converting eCommerce sites with integrated payment gateways, product management, and inventory systems.' },
      { name: 'Multivendor & Dropshipping Platforms', desc: 'Create robust marketplaces or automated dropshipping stores that streamline operations and maximize sales.' },
      { name: 'Shopify & WooCommerce Integration', desc: 'Design feature-rich online stores with secure checkout, product filters, and SEO-friendly structures.' },
      { name: 'Ongoing Maintenance & Support', desc: 'Proactive updates, security patches, and performance monitoring to keep your site running smoothly.' },
      { name: 'Website Security Audits', desc: 'Protect your site from vulnerabilities with malware scans, SSL implementation, and firewall configurations.' },
    ],
  },
  {
    title: 'SEO & Optimization Services',
    link: 'https://manikhossain.in/services/seo-optimization-services/',
    items: [
      { name: 'One-Page SEO', desc: 'Laser-focused optimization for critical pages. Boost rankings, refine meta tags, headers, and content structure.' },
      { name: 'Off-Page SEO', desc: 'Build authority, trust, and visibility beyond your website through strategic link building, brand mentions, and social engagement.' },
      { name: 'Technical SEO Audits', desc: 'Identify and fix crawl errors, broken links, and indexing issues to boost search engine rankings.' },
      { name: 'Website Speed Optimization', desc: 'Achieve lightning-fast load times with caching and code optimization for better UX and SEO.' },
      { name: 'Mobile-First & AMP Design', desc: 'Ensure flawless performance on all devices while leveraging Accelerated Mobile Pages for superior speed.' },
      { name: 'Keyword Research', desc: 'Data-backed insights to uncover high-impact keywords. Analyze search trends, competition, and intent to fuel content that ranks.' },
      { name: 'SEO-Driven Content Writing', desc: 'Craft product descriptions, blogs, and metadata that rank higher and convert visitors.' },
    ],
  },
];

export default function Services() {
  return (
    <section className="py-16">
      <div className="section-container max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">I Offer Wide Range Of Top Notch Services</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 italic">
            "Knowledge is the blueprint—persistence builds the empire." – Manik Hossain
          </p>
        </motion.div>

        <div className="space-y-10">
          {SERVICE_GROUPS.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-purple-600 dark:text-purple-400 text-lg">{String.fromCharCode(65 + gi)}.</span> {group.title}
              </h2>
              <ol className="space-y-3 ml-6 list-decimal">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{item.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                  </li>
                ))}
              </ol>
              <a
                href={group.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 mt-4 text-xs font-medium text-purple-600 dark:text-purple-400 hover:underline"
              >
                Learn more <ExternalLink className="h-3 w-3" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Seed script — run with:  npm run seed  (from backend/)
 *
 * Creates an admin + editor user, real portfolio projects, services (matching
 * the live site manikhossain.in), pages, blog posts and the settings singleton.
 *
 * Default logins (change these!):
 *   admin@manikhossain.in / admin123   (role: admin)
 *   editor@example.com    / editor123  (role: editor)
 */
require('dotenv').config();
const connectDB = require('../config/database');
const User = require('../models/User');
const Project = require('../models/Project');
const Service = require('../models/Service');
const Page = require('../models/Page');
const Post = require('../models/Post');
const Settings = require('../models/Settings');

// Real screenshots hosted on the live portfolio site.
const WP = 'https://manikhossain.in/wp-content/uploads/2025/05';

const run = async () => {
  await connectDB();

  console.log('Clearing existing collections...');
  await Promise.all([
    User.deleteMany({}),
    Project.deleteMany({}),
    Service.deleteMany({}),
    Page.deleteMany({}),
    Post.deleteMany({}),
    Settings.deleteMany({}),
  ]);

  // ------------------------------------------------------------------
  // Users
  // ------------------------------------------------------------------
  const admin = await User.create({
    name: 'Manik Hossain',
    email: 'admin@manikhossain.in',
    password: 'admin123',
    role: 'admin',
    bio: 'Web Designer, WordPress Expert & SEO Specialist with 5+ years of experience.',
  });
  const editor = await User.create({
    name: 'Editor User',
    email: 'editor@example.com',
    password: 'editor123',
    role: 'editor',
    bio: 'Content manager for the portfolio.',
  });

  // ------------------------------------------------------------------
  // Projects  (mirrors the Portfolio section of manikhossain.in)
  // ------------------------------------------------------------------
  await Project.insertMany([
    {
      title: 'Wild West OZ Rentals',
      shortDescription: 'High-converting car rental website with an easy online booking flow.',
      description:
        '<p>A custom WordPress build for Wild West OZ Rentals featuring their vehicle fleet, transparent pricing and a frictionless online booking system. The design emphasises trust and quick decisions so visitors can reserve a car in minutes.</p>',
      images: [
        { filename: 'wildwestozrentals-1024x666.jpg', url: `${WP}/wildwestozrentals-1024x666.jpg`, altText: 'Wild West OZ Rentals website', order: 1 },
        { filename: 'wildwestozrentals.jpg', url: `${WP}/wildwestozrentals.jpg`, altText: 'Wild West OZ Rentals homepage', order: 2 },
      ],
      techStack: ['WordPress', 'PHP', 'JavaScript'],
      cmsUsed: 'WordPress',
      devices: ['Desktop', 'Tablet', 'Mobile'],
      projectUrl: '',
      githubUrl: '',
      category: 'Business',
      status: 'published',
      featured: true,
      createdBy: admin._id,
    },
    {
      title: 'Afan Officequip AE — Landing Page',
      shortDescription: 'Conversion-focused landing page for an office equipment supplier.',
      description:
        '<p>A clean, fast landing page for Afan Officequip AE built with hand-coded HTML5, CSS3 and JavaScript. Laser-focused sections, mobile-first layout and on-page SEO made sure the page loads instantly and ranks for high-intent keywords.</p>',
      images: [
        { filename: 'afan-officequip-ae-landing-page-1024x666.jpg', url: `${WP}/afan-officequip-ae-landing-page-1024x666.jpg`, altText: 'Afan Officequip AE landing page', order: 1 },
        { filename: 'afan-officequip-ae-landing-page.jpg', url: `${WP}/afan-officequip-ae-landing-page.jpg`, altText: 'Afan Officequip AE hero section', order: 2 },
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript'],
      cmsUsed: 'Custom',
      devices: ['Desktop', 'Tablet', 'Mobile'],
      projectUrl: '',
      githubUrl: '',
      category: 'Landing Page',
      status: 'published',
      featured: true,
      createdBy: admin._id,
    },
    {
      title: 'Royal Class Rentals',
      shortDescription: 'Premium rental website with an elegant design and smooth booking experience.',
      description:
        '<p>WordPress website for Royal Class Rentals focused on a premium look and a clear path to booking. Includes vehicle showcases, availability info and a mobile-first layout that drives enquiries from every device.</p>',
      images: [
        { filename: 'royalclassrentals-1024x666.jpg', url: `${WP}/royalclassrentals-1024x666.jpg`, altText: 'Royal Class Rentals website', order: 1 },
        { filename: 'royalclassrentals.jpg', url: `${WP}/royalclassrentals.jpg`, altText: 'Royal Class Rentals homepage', order: 2 },
      ],
      techStack: ['WordPress', 'PHP', 'MySQL'],
      cmsUsed: 'WordPress',
      devices: ['Desktop', 'Tablet', 'Mobile'],
      projectUrl: '',
      githubUrl: '',
      category: 'Business',
      status: 'published',
      featured: true,
      createdBy: editor._id,
    },
    {
      title: 'E-Commerce Store Development',
      shortDescription: 'Complete online storefront built to turn visitors into customers.',
      description:
        '<p>A full e-commerce storefront designed and developed to convert. Secure checkout, product management, and SEO-friendly structure so the store ranks, loads fast and sells.</p>',
      images: [
        { filename: '2368-1024x666.png', url: `${WP}/2368-1024x666.png`, altText: 'E-commerce store homepage', order: 1 },
        { filename: '2368.png', url: `${WP}/2368.png`, altText: 'E-commerce store product grid', order: 2 },
      ],
      techStack: ['WordPress', 'WooCommerce', 'PHP'],
      cmsUsed: 'WordPress',
      devices: ['Desktop', 'Tablet', 'Mobile'],
      projectUrl: '',
      githubUrl: '',
      category: 'E-Commerce',
      status: 'published',
      featured: true,
      createdBy: editor._id,
    },
  ]);

  // ------------------------------------------------------------------
  // Services (3 real categories from the live site, with pricing tiers)
  // ------------------------------------------------------------------
  await Service.insertMany([
    {
      name: 'Web Design & Development Services',
      category: 'Web Design & Development Services',
      relatedCMS: 'WordPress',
      description: 'Custom Website Design, Website Redesign & Modernization, Website Migration.',
      longDescription:
        '<h3>Custom Website Design</h3><p>From sleek portfolios to dynamic business sites, I craft pixel-perfect designs that align with your brand and captivate your audience.</p><h3>Website Redesign &amp; Modernization</h3><p>Revitalize outdated sites with fresh designs, improved UX, and mobile responsiveness to boost engagement and conversions.</p><h3>Website Migration</h3><p>Seamlessly transfer your site to new platforms (WordPress, Shopify, etc.) without downtime or data loss.</p>',
      image: `${WP}/ManikHossain-.png`,
      status: 'active',
      tiers: [
        {
          name: 'Basic Plan',
          price: 75,
          currency: 'USD',
          timeline: 'One time',
          features: [
            'Portfolio website, Landing page, Business Website – Design and Development',
            'Max 1 – 10 pages website',
            'Mobile responsive',
            'Basic on-page SEO setup',
            'Contact form & social links',
          ],
          deliverables: ['Design', 'Development', 'Launch'],
        },
      ],
    },
    {
      name: 'WordPress & E-Commerce Services',
      category: 'WordPress & E-Commerce Services',
      relatedCMS: 'WordPress',
      description: 'WordPress Development, WooCommerce & Shopify Stores, Multivendor & Dropshipping, Maintenance & Security.',
      longDescription:
        '<h3>WordPress Development</h3><p>Build scalable, secure WordPress sites with custom themes, plugins, and functionality tailored to your needs.</p><h3>WooCommerce &amp; Shopify Stores</h3><p>Launch high-converting eCommerce sites with integrated payment gateways, product management, and inventory systems.</p><h3>Multivendor &amp; Dropshipping Platforms</h3><p>Create robust marketplaces or automated dropshipping stores that streamline operations and maximize sales.</p><h3>Shopify &amp; WooCommerce Integration</h3><p>Design feature-rich online stores with secure checkout, product filters, and SEO-friendly structures.</p><h3>Ongoing Maintenance &amp; Support</h3><p>Proactive updates, security patches, and performance monitoring to keep your site running smoothly.</p><h3>Website Security Audits</h3><p>Protect your site from vulnerabilities with malware scans, SSL implementation, and firewall configurations.</p>',
      image: `${WP}/ManikHossain-.png`,
      status: 'active',
      tiers: [
        {
          name: 'Full Web Development Plan',
          price: 300,
          currency: 'USD',
          timeline: 'One time',
          features: [
            'Basic plan features + Ecommerce functionality',
            'Product and content upload',
            'One page SEO',
            '3 months SEO services',
            'Max 11 – 20 pages website',
          ],
          deliverables: ['Design', 'Development', 'Product upload', 'SEO setup', 'Launch'],
        },
      ],
    },
    {
      name: 'SEO & Optimization Services',
      category: 'SEO & Optimization Services',
      relatedCMS: '',
      description: 'On-Page SEO, Off-Page SEO, Technical SEO Audits, Speed Optimization, Keyword Research.',
      longDescription:
        '<h3>One-Page SEO</h3><p>Laser-focused optimization for critical pages. Boost rankings, refine meta tags, headers, and content structure, and ensure mobile-friendly speed to drive instant conversions.</p><h3>Off-Page SEO</h3><p>Build authority, trust, and visibility beyond your website through strategic link building, brand mentions, and social engagement.</p><h3>Technical SEO Audits</h3><p>Identify and fix crawl errors, broken links, and indexing issues to boost search engine rankings.</p><h3>Website Speed Optimization</h3><p>Achieve lightning-fast load times with caching and code optimization for better UX and SEO.</p><h3>Mobile-First &amp; AMP Design</h3><p>Ensure flawless performance on all devices while leveraging Accelerated Mobile Pages for superior speed.</p><h3>Keyword Research</h3><p>Data-backed insights to uncover high-impact keywords. Analyze search trends, competition, and intent to fuel content that ranks and resonates.</p><h3>SEO-Driven Content Writing</h3><p>Craft product descriptions, blogs, and metadata that rank higher and convert visitors.</p>',
      image: `${WP}/ManikHossain-.png`,
      status: 'active',
      tiers: [
        {
          name: 'SEO Package',
          price: 125,
          currency: 'USD',
          timeline: 'Per month',
          features: [
            'Website maintenance',
            'One page SEO',
            'Technical SEO',
            'Off page SEO',
            'Monthly performance report',
          ],
          deliverables: ['Audit', 'Optimization', 'Monthly report'],
        },
      ],
    },
  ]);

  // ------------------------------------------------------------------
  // Pages (privacy, terms, about — editable from the dashboard)
  // ------------------------------------------------------------------
  await Page.insertMany([
    {
      title: 'Privacy Policy',
      slug: 'privacy-policy',
      template: 'blank',
      status: 'published',
      metaTitle: 'Privacy Policy — Manik Hossain',
      metaDescription: 'How Manik Hossain collects, uses and protects your data.',
      author: admin._id,
      content:
        '<p><strong>Last updated:</strong> 2025</p><p>This privacy policy explains what data we collect when you use this website, how it is used, and the choices you have. We only collect information that you provide to us (via our contact form, newsletter, etc.) and standard analytics data.</p><p><strong>Contact:</strong> For any privacy-related question, email <a href="mailto:admin@manikhossain.in">admin@manikhossain.in</a>. You may request deletion of your personal data at any time by contacting us.</p>',
    },
    {
      title: 'Terms & Conditions',
      slug: 'terms',
      template: 'blank',
      status: 'published',
      metaTitle: 'Terms & Conditions — Manik Hossain',
      metaDescription: 'The terms governing use of this website and services.',
      author: admin._id,
      content:
        '<p><strong>Last updated:</strong> 2025</p><p>By using this website and our services you agree to these terms. All content is provided for informational purposes. Project quotes are valid for 30 days unless stated otherwise.</p><p>We are not liable for indirect or consequential damages arising from use of our services.</p><p><strong>Contact:</strong> admin@manikhossain.in</p>',
    },
    {
      title: 'About Manik Hossain',
      slug: 'about',
      template: 'about',
      status: 'published',
      metaTitle: 'About Manik Hossain — Web Designer & WordPress Expert',
      metaDescription: 'Meet Manik Hossain — web designer, WordPress expert and SEO specialist from Dinajpur, Bangladesh.',
      author: admin._id,
      content:
        '<p>Hi there! I\'m <strong>Manik Hossain</strong>, a passionate web designer, WordPress expert, and SEO specialist dedicated to transforming ideas into impactful online experiences. With over <strong>5 years of expertise</strong> and <strong>550+ websites</strong> delivered globally, I thrive on helping businesses and individuals build, optimize, and scale their digital presence.</p><blockquote><p>"A website should be more than a digital placeholder—it\'s your story, your brand, and your growth engine. Let\'s make it unforgettable."</p></blockquote>',
    },
  ]);

  // ------------------------------------------------------------------
  // Blog posts
  // ------------------------------------------------------------------
  await Post.insertMany([
    {
      title: '5 Signs Your Website Is Costing You Customers',
      excerpt: 'Slow load times, confusing navigation and weak mobile design quietly kill conversions. Here is how to spot them.',
      content:
        '<p>Your website is your hardest-working salesperson — or your most expensive one. In this post we cover the five most common conversion killers and how to fix them.</p><h2>1. It takes more than 3 seconds to load</h2><p>Every extra second of load time costs you visitors. Compress images, enable caching and cut unnecessary scripts.</p><h2>2. The navigation is a maze</h2><p>If a visitor cannot find what they need in three clicks, they leave. Keep your menu flat and descriptive.</p><h2>3. It is not mobile friendly</h2><p>Most traffic is on phones. If your site is hard to use on mobile, you are invisible to half your audience.</p><h2>4. No clear call to action</h2><p>Tell visitors exactly what to do next — call, quote, or buy. A page without a next step converts nobody.</p><h2>5. Weak SEO fundamentals</h2><p>Title tags, meta descriptions and heading structure matter. Get the basics right and the rankings follow.</p>',
      category: 'Web Design',
      tags: ['performance', 'ux', 'conversion'],
      status: 'published',
      author: admin._id,
      metaTitle: '5 Signs Your Website Is Costing You Customers',
      metaDescription: 'A practical checklist to find and fix the conversion killers on your website.',
    },
    {
      title: 'WordPress vs Shopify: Which One Should You Choose?',
      excerpt: 'Both platforms are excellent — but the right choice depends on what you sell and how you plan to grow.',
      content:
        '<p>Choosing between WordPress and Shopify is one of the most common questions I hear. The short answer: it depends on your goals.</p><h2>Choose Shopify if...</h2><p>You are building a product-focused store and want the lowest maintenance path to launching. Shopify handles hosting, security and payments out of the box.</p><h2>Choose WordPress + WooCommerce if...</h2><p>You need full control over design, content types, and integrations — and you are happy to manage hosting and updates yourself.</p><p>As a rule: speed to launch favours Shopify; flexibility favours WordPress. Still unsure? Get in touch and I will help you decide.</p>',
      category: 'E-Commerce',
      tags: ['shopify', 'wordpress', 'comparison'],
      status: 'published',
      author: admin._id,
      metaTitle: 'WordPress vs Shopify: Which One Should You Choose?',
      metaDescription: 'A no-nonsense comparison to help you pick the right platform for your business.',
    },
    {
      title: 'Why Technical SEO Should Come Before More Traffic',
      excerpt: 'If Google cannot crawl and index your pages, no amount of content will rank. Technical SEO is the foundation.',
      content:
        '<p>Many business owners chase traffic before fixing the fundamentals. Technical SEO is the foundation every ranking strategy is built on.</p><h2>Start with crawlability</h2><p>Make sure search engines can find and read your pages. Fix broken links, submit an XML sitemap and tidy your robots.txt.</p><h2>Speed and Core Web Vitals</h2><p>Page speed is a ranking factor and a conversion factor. Optimise images, use caching and trim render-blocking code.</p><h2>Structured data</h2><p>Schema markup helps search engines understand your content and win rich results — more clicks without more traffic.</p><p>Get the technical layer right and every SEO dollar you spend afterwards works much harder.</p>',
      category: 'SEO',
      tags: ['technical-seo', 'seo', 'speed'],
      status: 'published',
      author: admin._id,
      metaTitle: 'Why Technical SEO Should Come Before More Traffic',
      metaDescription: 'Technical SEO is the foundation of every ranking strategy. Fix crawlability, speed and structured data first.',
    },
  ]);

  // ------------------------------------------------------------------
  // Settings singleton
  // ------------------------------------------------------------------
  await Settings.create({
    siteTitle: 'Manik Hossain',
    tagline: 'Web Designer ⁕ WordPress & Woocommerce Expert ⁕ SEO Specialist',
    primaryColor: '#6d28d9',
    secondaryColor: '#0ea5e9',
    font: 'Inter',
    description: 'Web Designer, WordPress Expert & SEO Specialist with 5+ years of experience building 550+ websites for 185+ happy clients worldwide.',
    keywords: ['web design', 'wordpress', 'woocommerce', 'shopify', 'seo', 'web developer', 'manik hossain'],
    contactInfo: {
      email: 'admin@manikhossain.in',
      phone: '+88016500-43801',
      address: 'Mirjapur, BRTC Road, Dinajpur -5200, Bangladesh',
    },
    socialLinks: {
      twitter: '',
      linkedin: 'https://www.linkedin.com/in/pro-coder-manik/',
      github: '',
      instagram: 'https://www.instagram.com/pro_coder_manik/',
      facebook: 'https://www.facebook.com/ProCoderManik',
      youtube: '',
      fiverr: 'https://www.fiverr.com/s/6Y6WK4B',
      upwork: 'https://www.upwork.com/freelancers/~01d223d12ed999fd3c?mp_source=share',
    },
  });

  console.log('\n✅ Seeding complete!\n');
  console.log('Logins:');
  console.log('  admin@manikhossain.in / admin123   (admin)');
  console.log('  editor@example.com / editor123     (editor)');
  process.exit(0);
};

run().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});

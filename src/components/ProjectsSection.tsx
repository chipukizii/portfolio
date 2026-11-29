import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, X, CheckCircle2, ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  subtitle: string;
  category: 'Inventory & POS' | 'E-Commerce' | 'Web Portals';
  description: string;
  challenge: string;
  architecture: string;
  highlights: string[];
  tags: string[];
  link: string;
  github?: string;
  image: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: 'Majiix Water Management & POS',
    subtitle: '🚧 In Progress — NestJS, TypeScript, Prisma & PostgreSQL · UI/UX Learning Phase',
    category: 'Inventory & POS',
    featured: true,
    description:
      'An active learning project: building a water business POS while mastering NestJS as a new framework with TypeScript, PostgreSQL & Prisma ORM. Intentionally showcases growth in UI/UX design and modular backend architecture — not yet complete.',
    challenge:
      'Water depots lose revenue from manual stock counts, unrecorded bottle losses, and no real-time visibility into daily margins across cashiers. Personally, the challenge is also navigating NestJS and production UI/UX patterns as a first-time user of both.',
    architecture:
      'NestJS modular backend with TypeScript, Prisma ORM on PostgreSQL for type-safe relational queries, role-based JWT auth (Admin / Cashier), and phone-camera barcode scanning via ZXing.',
    highlights: [
      'Phone-camera barcode scanning for bottle check-in/out (ZXing library)',
      'Real-time stock threshold alerts at 100, 50, 10, and 5 units remaining',
      'ACID-safe POS checkout — walk-in sales with instant stock deduction',
      'Role-based dashboard: Owner sees gross margin & staff list; Cashier handles intake & sales',
      'UI/UX still evolving — actively learning responsive layout, component design & user flows',
      'NestJS modules, guards, and pipes being adopted progressively — in-progress, not production-complete'
    ],
    tags: ['NestJS', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'UI/UX'],
    link: 'https://majiixs.vercel.app/',
    image: '/projects/majiix.jpg'
  },
  {
    title: 'Smart Pharmacy Management',
    subtitle: 'Multi-Batch Pharmaceutical Inventory & Order System',
    category: 'Inventory & POS',
    featured: true,
    description:
      'Inventory management system for pharmacies to track stock levels, manage supplier orders, monitor expiries, and generate financial and operational reports.',
    challenge:
      'Pharmacies risk revenue loss and compliance issues from expired stock, untracked batch movements, and slow manual inventory audits.',
    architecture:
      'React frontend paired with a Django REST API backend and PostgreSQL database for relational batch tracking, stock alerts, and audit reporting.',
    highlights: [
      'Real-time stock level tracking with low-stock & expiry notifications',
      'End-to-end supplier order management and dispensing workflows',
      'Automated sales & inventory reports for pharmacy owners'
    ],
    tags: ['React', 'Django', 'PostgreSQL', 'REST API'],
    link: 'https://smartpharmacy.co.ke/',
    image: '/projects/pharmacy.png'
  },
  {
    title: 'TechStore',
    subtitle: 'Full-Stack Electronics E-Commerce Storefront',
    category: 'E-Commerce',
    description:
      'Full-featured online shopping platform with searchable product catalog, dynamic cart management, order tracking, and secure checkout.',
    challenge:
      'Retail electronics customers needed a fast, mobile-friendly storefront with reliable cart persistence and streamlined checkout.',
    architecture:
      'Django full-stack MVC architecture with relational product/order models, session-backed cart management, and responsive frontend templates.',
    highlights: [
      'Dynamic product catalog with category filtering and search',
      'Persistent shopping cart, quantity updates, and secure checkout flow',
      'Admin dashboard for inventory, pricing, and order fulfillment'
    ],
    tags: ['Django', 'JavaScript', 'HTML/CSS', 'Full Stack'],
    link: 'https://techstore-n8fs.onrender.com/',
    image: '/projects/rotich.png'
  },
  {
    title: 'Simoti High School',
    subtitle: 'Institutional School Portal & Academic Hub',
    category: 'Web Portals',
    description:
      'Informational portal for a high school featuring news updates, legendary teachers showcase, events calendar, and downloadable academic resources.',
    challenge:
      'Parents, students, and alumni lacked a centralized digital hub for announcements, term dates, staff profiles, and learning materials.',
    architecture:
      'Django-powered CMS and relational database allowing school administrators to publish announcements, events, and academic resources effortlessly.',
    highlights: [
      'Dynamic news feed, events calendar, and faculty directory',
      'Centralized academic resources and student information portal',
      'Mobile-responsive layout accessible on low-bandwidth connections'
    ],
    tags: ['Django', 'HTML/CSS/JS', 'PostgreSQL', 'Full Stack'],
    link: 'https://simoti-high-p60x.onrender.com/',
    image: '/projects/simoti.png'
  }
];

const categories = ['All', 'Inventory & POS', 'E-Commerce', 'Web Portals'] as const;

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 bg-zinc-100/70 dark:bg-zinc-900 relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4 font-heading">
            Featured <span className="text-amber-500">Projects</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-sans">
            Production systems and full-stack applications solving real inventory, commerce, and institutional workflows. Click any project for architecture &amp; case study details.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold font-mono transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20'
                    : 'bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 2x2 Grid of Best 4 Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => setSelectedProject(project)}
              className="group bg-white dark:bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50 transition-all duration-300 shadow-sm dark:shadow-none hover:shadow-xl dark:hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] hover:-translate-y-1 flex flex-col cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-black/15 to-transparent" />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-zinc-950/75 text-amber-400 backdrop-blur-md border border-amber-500/30">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-500 text-zinc-950">
                      Flagship
                    </span>
                  )}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-zinc-900/60 backdrop-blur-sm text-white hover:bg-amber-500 hover:text-zinc-950 transition-all"
                  title="Open Live Site"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white font-heading group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-amber-600 dark:text-amber-500 mt-1 mb-3">
                  {project.subtitle}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-5 leading-relaxed flex-1 font-sans">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-medium font-mono text-amber-700 dark:text-amber-500/80 bg-amber-500/10 rounded-full border border-amber-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold">
                  <span className="text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 group-hover:text-amber-500 transition-colors">
                    <Layers className="w-3.5 h-3.5 text-amber-500" />
                    Read Case Study
                  </span>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                  >
                    Live Demo <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="relative h-52 sm:h-60 overflow-hidden bg-zinc-900">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-zinc-950/70 text-white hover:bg-amber-500 hover:text-zinc-950 transition"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="text-xs font-mono text-amber-400 uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white font-heading mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold mb-1.5">
                    The Challenge
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold mb-1.5">
                    Architecture &amp; Stack
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {selectedProject.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold mb-2">
                    Key Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-mono rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-3">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[160px] py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Live App
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

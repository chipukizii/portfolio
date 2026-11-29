import React from 'react';
import { motion } from 'framer-motion';
import { Server, Layout, Database } from 'lucide-react';

const skillCategories = [
  {
    title: 'Backend & APIs',
    icon: <Server className="w-5 h-5 text-amber-500" />,
    description: 'Designing scalable REST APIs, authentication, and transactional business logic.',
    items: [
      { name: 'Python', badge: 'Core' },
      { name: 'Django / DRF', badge: 'Core' },
      { name: 'Flask', badge: 'Microservices' },
      { name: 'PHP / Laravel', badge: 'Core' },
      { name: 'NestJS', badge: 'Learning' },
      { name: 'REST APIs', badge: 'Architecture' }
    ]
  },
  {
    title: 'Frontend & UI',
    icon: <Layout className="w-5 h-5 text-amber-500" />,
    description: 'Building fast, accessible, responsive interfaces with modern type safety.',
    items: [
      { name: 'TypeScript', badge: 'Core' },
      { name: 'React', badge: 'Core' },
      { name: 'Next.js', badge: 'Full Stack' },
      { name: 'JavaScript (ES6+)', badge: 'Core' },
      { name: 'Tailwind CSS', badge: 'Styling' },
      { name: 'HTML5 / CSS3', badge: 'Web' }
    ]
  },
  {
    title: 'Databases, ORM & DevOps',
    icon: <Database className="w-5 h-5 text-amber-500" />,
    description: 'Relational data modeling, migrations, cloud deployment, and version control.',
    items: [
      { name: 'PostgreSQL', badge: 'Core' },
      { name: 'Prisma ORM', badge: 'Type-Safe' },
      { name: 'MongoDB', badge: 'NoSQL' },
      { name: 'Git & GitHub', badge: 'Workflow' },
      { name: 'Vercel & Render', badge: 'Cloud' },
      { name: 'cPanel', badge: 'Hosting & DNS' }
    ]
  }
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 bg-white dark:bg-zinc-950 relative overflow-hidden transition-colors duration-300"
    >
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4 font-heading">
            Technical <span className="text-amber-500">Toolkit</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-sans">
            Grounded in traditional Python, Django &amp; React engineering, and expanding into NestJS &amp; TypeScript — backed by PostgreSQL &amp; Prisma ORM.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-7 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-amber-500/40 transition-all shadow-sm dark:shadow-none flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10">{category.icon}</div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white font-heading">
                  {category.title}
                </h3>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 font-sans leading-relaxed">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2.5 mt-auto">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {skill.name}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400">
                      {skill.badge}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

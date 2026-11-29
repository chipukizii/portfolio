import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Globe, Database, Monitor } from 'lucide-react';

/* ── Animated counter hook ── */
function useCountUp(target: number, duration = 2000, startCounting: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!startCounting) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [startCounting, target, duration]);
  return count;
}

const stats = [
  { label: 'Years Experience', value: 3, suffix: '+' },
  { label: 'Projects Completed', value: 10, suffix: '+' },
  { label: 'Happy Clients', value: 6, suffix: '+' },
];

const features = [
  {
    icon: <Globe className="w-6 h-6 text-amber-500" />,
    title: 'Systems Design',
    description:
      'Designing scalable architectures — microservices, REST APIs, DB schemas, and cloud-ready infrastructure — not just writing code.',
  },
  {
    icon: <Monitor className="w-6 h-6 text-amber-500" />,
    title: 'IT Support & Infrastructure',
    description:
      'Hands-on IT support experience from internship at Ardhi Sasa — hardware troubleshooting, network setup, and user systems administration.',
  },
  {
    icon: <Code2 className="w-6 h-6 text-amber-500" />,
    title: 'Full-Stack Engineering',
    description:
      'End-to-end development across Python (Django, Flask), PHP / Laravel, NestJS, React, and TypeScript — from API to polished UI.',
  },
  {
    icon: <Database className="w-6 h-6 text-amber-500" />,
    title: 'Data & Backend',
    description:
      'PostgreSQL, Prisma ORM, RESTful APIs, authentication systems, payment integrations, and efficient database design.',
  },
];

/* ── Stat item with animated counter ── */
function StatItem({
  stat,
  startCounting,
  delay,
}: {
  stat: (typeof stats)[0];
  startCounting: boolean;
  delay: number;
}) {
  const count = useCountUp(stat.value, 1800, startCounting);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={startCounting ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group transition-all duration-300 hover:-translate-y-1 hover:drop-shadow-[0_0_16px_rgba(245,158,11,0.35)]"
    >
      <h3 className="text-3xl font-bold text-zinc-900 dark:text-white mb-1 font-heading transition-colors duration-300 group-hover:text-amber-500">
        {count}
        {stat.suffix}
      </h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-300 group-hover:text-amber-500">
        {stat.label}
      </p>
    </motion.div>
  );
}

export function AboutSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(statsRef, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-zinc-950 relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* ── Left: Bio + Stats ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-6 font-heading">
              About <span className="text-amber-500">Me</span>
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-5 font-sans">
              I'm a <strong className="text-zinc-900 dark:text-white">full-stack software engineer</strong> with
              3+ years building scalable web applications, APIs, and backend systems. My stack spans{' '}
              <span className="text-amber-500 font-medium">Python (Django, Flask)</span>,{' '}
              <span className="text-amber-500 font-medium">PHP / Laravel</span>, and{' '}
              <span className="text-amber-500 font-medium">React &amp; NestJS with TypeScript</span> — from
              architecture to deployed product.
            </p>

            <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-5 font-sans">
              Beyond writing code, I think in <strong className="text-zinc-900 dark:text-white">systems</strong> —
              designing RESTful and microservice architectures, database schemas, authentication flows, and
              payment integrations that hold up under real-world load.
            </p>

            <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-5 font-sans">
              My foundation includes <strong className="text-zinc-900 dark:text-white">IT support & infrastructure</strong> experience
              from my internship at <span className="text-amber-500 font-medium">Ardhi Sasa</span> — hardware
              troubleshooting, network configuration, and enterprise systems administration — giving me a
              ground-up understanding of how technology stacks fit together in the real world.
            </p>

            <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-8 font-sans">
              I also stress-tested <span className="text-amber-500 font-medium">Ubuntu Voice</span> during the{' '}
              <strong className="text-zinc-900 dark:text-white">Andela Bug Hunt Challenge</strong> — sharpening my
              eye for edge-case bugs, low-bandwidth resilience, and user privacy so every POS, school portal,
              or pharmacy API I ship holds up in production.
            </p>

            {/* Animated Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-8 border-t border-zinc-200 dark:border-zinc-800 pt-8"
            >
              {stats.map((stat, index) => (
                <StatItem
                  key={index}
                  stat={stat}
                  startCounting={isInView}
                  delay={index * 0.15}
                />
              ))}
            </div>
          </motion.div>

          {/* ── Right: Feature Cards ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40 transition-colors group shadow-sm dark:shadow-none"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-amber-500/10 group-hover:bg-amber-500/20 transition-colors shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-1 font-heading">
                      {feature.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 font-sans text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

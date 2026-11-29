import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Layers, Zap, GitBranch, ShieldCheck, Bug } from 'lucide-react';

const experiences = [
  {
    icon: <Bug className="w-5 h-5" />,
    role: 'Andela Bug Hunt Challenge — Ubuntu Voice',
    company: 'Andela & OpenAI Hackathon Platform (2026)',
    period: '2026',
    badge: 'QA & Bug Hunt',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    dot: 'bg-emerald-500',
    highlights: [
      'Participated in the Andela Bug Hunt Challenge for Ubuntu Voice — an AI-assisted peace-tech and emergency response platform built for low-bandwidth environments and conflict-affected communities.',
      'Stress-tested incident reporting flows, privacy protections, and local emergency information retrieval to uncover edge-case, UX, and reliability bugs before wider rollout.',
      'Delivered actionable reproduction steps and severity assessments that sharpen real-world software quality, user safety, and resilience under constrained network conditions.',
    ],
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    role: 'Application Security & Threat Modelling',
    company: 'Ongoing Practice — All Client Projects',
    period: '2026 — Present',
    badge: 'Security',
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
    dot: 'bg-rose-500',
    highlights: [
      'Threat-model every system before writing a line: identify attack surfaces, privilege boundaries, and data exposure risks at design time, not post-launch.',
      'Enforce JWT short-lived tokens, refresh-token rotation, bcrypt hashing, and rate-limiting on all authentication endpoints to prevent brute-force and replay attacks.',
      'Acknowledge and design around human-factor vulnerabilities — OTP sharing, weak passwords, phishing — through enforced session timeouts, audit logs, and user-education prompts baked into the UI.',
      'Apply OWASP Top-10 mitigations (SQL injection via parameterised queries, XSS via output encoding, CSRF tokens, secure HTTP headers) across Django, Next.js, and NestJS projects.',
    ],
  },
  {
    icon: <GitBranch className="w-5 h-5" />,
    role: 'Systems Design & Scalable Architecture',
    company: 'Architecture Practice — Production Systems',
    period: '2025 — Present',
    badge: 'Architecture',
    color: 'text-sky-500',
    bg: 'bg-sky-500/10',
    dot: 'bg-sky-500',
    highlights: [
      'Design systems end-to-end: capacity estimation, component decomposition, API contracts, and data-flow diagrams before any implementation begins.',
      'Apply horizontal scaling strategies — stateless services behind load balancers (Nginx / cloud ALBs), session externalisation to Redis, and auto-scaling policies.',
      'Implement database scalability patterns: read replicas for query offloading, range-based and hash sharding for large datasets, and connection pooling (PgBouncer / Prisma pool) to handle concurrent load.',
      'Design for resilience: circuit breakers, idempotent retry queues, graceful degradation paths, and health-check endpoints that keep services observable under failure.',
    ],
  },
  {
    icon: <Zap className="w-5 h-5" />,
    role: 'Full-Stack Software Engineer',
    company: 'Independent / Client Systems',
    period: '2023 — Present',
    badge: 'Current',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    dot: 'bg-amber-500',
    highlights: [
      'Engineered Majiix Water Management & POS using NestJS, TypeScript, Prisma ORM, and PostgreSQL — features include barcode camera scanning, real-time revenue analytics, and inventory tracking.',
      'Delivered Smart Pharmacy Management System with React, Django REST Framework, and PostgreSQL — multi-batch stock tracking, expiry alerts, automated reporting, and role-based staff access.',
      'Built e-commerce and institutional portals (TechStore, Simoti High School) with Django, secure authentication, cart/checkout flows, and fully responsive UIs.',
      'Provided on-site IT support, hardware troubleshooting, and network setup during internship at Ardhi Sasa — plus 1+ yr managing live hosting, DNS, and SSL via cPanel.',
    ],
  },
  {
    icon: <Layers className="w-5 h-5" />,
    role: 'Backend API & Integration Developer',
    company: 'Freelance & Contract Projects',
    period: '2022 — 2023',
    badge: 'Python & APIs',
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    dot: 'bg-violet-500',
    highlights: [
      'Designed and shipped RESTful APIs using Django REST Framework, Flask, and Laravel (PHP) — backed by PostgreSQL and MongoDB with optimised query patterns.',
      'Implemented role-based access control (Admin / Staff / User), payment gateway workflows, and third-party API integrations with strict data integrity and input validation.',
    ],
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 bg-zinc-50 dark:bg-zinc-950 relative transition-colors duration-300 border-t border-zinc-200/70 dark:border-zinc-900"
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4 font-heading">
            Engineering <span className="text-amber-500">Experience</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-sans">
            From writing the first API to designing for scale, security, and resilience — a track record
            built in production.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800 hidden md:block" />

          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative md:pl-16"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-3.5 top-7 w-5 h-5 rounded-full border-2 border-white dark:border-zinc-950 ${exp.bg} hidden md:flex items-center justify-center`}
                >
                  <div className={`w-2 h-2 rounded-full ${exp.dot}`} />
                </div>

                <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40 transition-all shadow-sm dark:shadow-none">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
                    <div className="flex items-start gap-3.5">
                      <div className={`p-2.5 rounded-xl ${exp.bg} ${exp.color} shrink-0 mt-0.5`}>
                        {exp.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white font-heading">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 mt-0.5">
                          <Briefcase className="w-3.5 h-3.5 text-amber-500" />
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 self-start md:self-auto">
                      <span
                        className={`px-3 py-1 text-xs font-mono font-semibold rounded-full border ${exp.bg} ${exp.color} border-current/20`}
                      >
                        {exp.badge}
                      </span>
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300 font-sans">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${exp.dot}`} />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

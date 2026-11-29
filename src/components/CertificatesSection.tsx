import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ShieldCheck } from 'lucide-react';

const certificates = [
  {
    num: 1,
    title: 'AI Safari: Agentic Frameworks & AI Automation',
    issuer: 'Power Learn Project (PLP)',
    date: '2026',
    id: 'PLP-AISAFARI-2026',
    color: 'from-violet-500/20 to-amber-500/10',
    accent: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
    dot: 'bg-violet-500',
    learnings: [
      'Agentic frameworks (LangChain, CrewAI)',
      'Multi-agent systems & orchestration',
      'Workflow & API automation',
      'Prompt chaining & guardrails',
    ],
  },
  {
    num: 2,
    title: 'Web Programming with Python and JavaScript',
    issuer: 'Edx Harvard (CS50W)',
    date: 'Mar 2026',
    id: 'HX-CS50W-2026-03-09-GK-7890',
    color: 'from-red-500/20 to-amber-500/10',
    accent: 'bg-red-500/10 text-red-600 dark:text-red-400',
    dot: 'bg-red-500',
    learnings: [
      'Full-stack Django & ORM',
      'Relational database & systems design',
      'JavaScript SPA & async APIs',
      'Auth, sessions & CSRF security',
    ],
  },
  {
    num: 3,
    title: 'Anthropic Certified Prompt Engineer with Claude',
    issuer: 'Anthropic',
    date: 'Mar 2026',
    id: 'v8cn473d4u9o',
    color: 'from-orange-500/20 to-amber-500/10',
    accent: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    dot: 'bg-orange-500',
    learnings: [
      'Prompt engineering patterns',
      'Chain-of-thought & few-shot',
      'Structured XML outputs',
      'Hallucination mitigation',
    ],
  },
  {
    num: 4,
    title: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    date: 'Mar 2026',
    id: 'kc9o6knwwvx9',
    color: 'from-sky-500/20 to-amber-500/10',
    accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    dot: 'bg-sky-500',
    learnings: [
      'MCP server & client architecture',
      'Custom tools & resources',
      'SSE & stdio transports',
      'Multi-server systems design',
    ],
  },
  {
    num: 5,
    title: 'Introduction to Generative AI and Agents',
    issuer: 'Microsoft',
    date: 'Jan 2026',
    id: null,
    color: 'from-blue-500/20 to-amber-500/10',
    accent: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    dot: 'bg-blue-500',
    learnings: [
      'LLM & transformer fundamentals',
      'AI agent perception & memory',
      'Azure OpenAI integrations',
      'Responsible AI principles',
    ],
  },
  {
    num: 6,
    title: 'Certified Python Basic',
    issuer: 'HackerRank',
    date: 'Nov 2025',
    id: null,
    color: 'from-green-500/20 to-amber-500/10',
    accent: 'bg-green-500/10 text-green-600 dark:text-green-400',
    dot: 'bg-green-500',
    learnings: [
      'Object-Oriented Programming (OOP)',
      'Data structures & algorithms',
      'Functions & error handling',
      'Modular Python scripting',
    ],
  },
];

export function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="py-24 bg-zinc-100/70 dark:bg-zinc-950 relative overflow-hidden transition-colors duration-300"
    >
      {/* BG blobs */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-amber-500/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-500/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4 font-heading">
            Licenses &amp; <span className="text-amber-500">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40 transition-all duration-300 shadow-sm dark:shadow-none overflow-hidden flex flex-col"
            >
              {/* Top gradient band */}
              <div className={`h-1 w-full bg-gradient-to-r ${cert.color}`} />

              <div className="p-6 flex-1 flex flex-col">
                {/* Number badge + Award icon */}
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm font-mono ${cert.accent} border border-current/20`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {cert.num}
                  </motion.div>
                  <div className={`p-2 rounded-xl ${cert.accent} border border-current/10`}>
                    <Award className="w-5 h-5" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-1 font-heading leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-sm text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 mb-4 font-sans">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  {cert.issuer}
                </p>

                {/* Simple bullet points inside card (max 4) */}
                <ul className="space-y-1.5 mb-5">
                  {cert.learnings.slice(0, 4).map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300 font-sans"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cert.dot}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Date + ID */}
                <div className="mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800/80 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    Issued {cert.date}
                  </div>
                  {cert.id && (
                    <div className="text-xs text-zinc-400 font-mono truncate">
                      ID: {cert.id}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

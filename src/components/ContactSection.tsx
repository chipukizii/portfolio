import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, MessageCircle, ArrowRight, Copy, Check } from 'lucide-react';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('koechgilton@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-white dark:bg-zinc-900 relative transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-5 text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-full">
            Available for Interviews &amp; Projects
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-6 font-heading">
            Let&apos;s Work <span className="text-amber-500">Together</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto font-sans">
            Looking for a dedicated Full-Stack or Backend Engineer? Reach out directly via email or WhatsApp to discuss roles, contract builds, or technical collaborations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="https://wa.me/254111823630"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-amber-500 text-zinc-950 font-bold rounded-full hover:bg-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:-translate-y-1 font-sans"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="mailto:koechgilton@gmail.com"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-zinc-900 dark:bg-zinc-950 text-white font-semibold rounded-full border border-zinc-700 hover:border-amber-500 transition-all hover:-translate-y-1 font-sans"
            >
              <Mail className="w-5 h-5 text-amber-400" />
              Email Me
            </a>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-amber-500 transition-all text-sm font-mono"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-amber-500" />
                  <span>koechgilton@gmail.com</span>
                </>
              )}
            </button>
          </div>

          <div className="flex justify-center gap-8">
            <a
              href="https://www.linkedin.com/in/gilton-koech-8263b7365"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-500 transition-colors group"
            >
              <div className="p-4 bg-zinc-100 dark:bg-zinc-950 rounded-full border border-zinc-200 dark:border-zinc-800 group-hover:border-amber-500 transition-colors">
                <Linkedin className="w-6 h-6" />
              </div>
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
            <a
              href="https://github.com/chipukizii"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-500 transition-colors group"
            >
              <div className="p-4 bg-zinc-100 dark:bg-zinc-950 rounded-full border border-zinc-200 dark:border-zinc-800 group-hover:border-amber-500 transition-colors">
                <Github className="w-6 h-6" />
              </div>
              <span className="text-sm font-medium">GitHub</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

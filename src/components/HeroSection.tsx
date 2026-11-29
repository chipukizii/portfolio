import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Download, ArrowDown, Copy, Check, Volume2 } from 'lucide-react';
import { SoftwareEngineeringSkeleton } from './SoftwareEngineeringSkeleton';

const ROLE_TITLE = 'SOFTWARE ENGINEER';
const BADGE_1 = 'Open to Backend & Full-Stack Roles';
const BADGE_2 = 'Remote & Onsite';

function playKeystrokeSound(ctx: AudioContext | null, onBlocked?: () => void) {
  if (!ctx) return;
  if (ctx.state !== 'running') {
    onBlocked?.();
    ctx.resume().catch(() => {});
    return;
  }
  try {
    const now = ctx.currentTime;

    // Short mechanical click transient (bandpass noise)
    const bufferSize = Math.floor(ctx.sampleRate * 0.025);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800 + Math.random() * 600;
    filter.Q.value = 2.2;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.08, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    // Subtle key bottom-out thud
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160 + Math.random() * 40, now);
    osc.frequency.exponentialRampToValueAtTime(60, now + 0.02);

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.06, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.022);
  } catch {
    // Ignore audio errors if blocked or unsupported
  }
}

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const [roleText, setRoleText] = useState('');
  const [badge1Text, setBadge1Text] = useState('');
  const [badge2Text, setBadge2Text] = useState('');
  const [typingStage, setTypingStage] = useState<'role' | 'badge1' | 'badge2' | 'done'>('role');
  const [runId, setRunId] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioBlockedRef = useRef(false);

  const ensureAudioContext = useCallback(async () => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      try {
        await audioCtxRef.current.resume();
      } catch {
        // Ignore if browser still blocks until gesture
      }
    }
    return audioCtxRef.current;
  }, []);

  // Unlock Web Audio on first user interaction; if initial load was muted by browser autoplay, replay once with sound
  useEffect(() => {
    ensureAudioContext();
    const unlock = async () => {
      const ctx = await ensureAudioContext();
      if (ctx && ctx.state === 'running' && audioBlockedRef.current && window.scrollY < 350) {
        audioBlockedRef.current = false;
        setRunId((n) => n + 1);
      }
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [ensureAudioContext]);

  // Letter-by-letter typing: SOFTWARE ENGINEER → Open to... → Remote & Onsite
  useEffect(() => {
    setRoleText('');
    setBadge1Text('');
    setBadge2Text('');
    setTypingStage('role');

    let i0 = 0; // SOFTWARE ENGINEER
    let i1 = 0; // badge1
    let i2 = 0; // badge2
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const markBlocked = () => { audioBlockedRef.current = true; };

    const typeNext = () => {
      if (cancelled) return;

      if (i0 < ROLE_TITLE.length) {
        i0 += 1;
        setRoleText(ROLE_TITLE.slice(0, i0));
        if (ROLE_TITLE[i0 - 1] !== ' ') playKeystrokeSound(audioCtxRef.current, markBlocked);
        timer = setTimeout(typeNext, 55);
      } else if (i1 < BADGE_1.length) {
        if (i1 === 0) setTypingStage('badge1');
        i1 += 1;
        setBadge1Text(BADGE_1.slice(0, i1));
        if (BADGE_1[i1 - 1] !== ' ') playKeystrokeSound(audioCtxRef.current, markBlocked);
        timer = setTimeout(typeNext, 42);
      } else if (i2 < BADGE_2.length) {
        if (i2 === 0) setTypingStage('badge2');
        i2 += 1;
        setBadge2Text(BADGE_2.slice(0, i2));
        if (BADGE_2[i2 - 1] !== ' ') playKeystrokeSound(audioCtxRef.current, markBlocked);
        timer = setTimeout(typeNext, 50);
      } else {
        setTypingStage('done');
      }
    };

    timer = setTimeout(typeNext, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [runId]);

  const handleReplayBadges = async () => {
    audioBlockedRef.current = false;
    await ensureAudioContext();
    setRunId((n) => n + 1);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('koechgilton@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Subtle background orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-amber-600/8 rounded-full blur-[100px]" />
      </div>

      {/* Two-column grid */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-28 pb-16">
        {/* LEFT: Text content */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onClick={handleReplayBadges}
            title="Click to replay typing animation with keyboard sound"
            className="flex flex-col items-center lg:items-start gap-3 mb-6 cursor-pointer select-none w-full"
          >
            {/* Row 1: SOFTWARE ENGINEER label — types first */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-3.5 py-1 text-xs font-bold tracking-[0.2em] text-zinc-700 dark:text-zinc-200 uppercase bg-zinc-200/70 dark:bg-zinc-800/80 rounded-full border border-zinc-300/80 dark:border-zinc-700 font-mono min-h-[28px]">
                {roleText}
                {typingStage === 'role' && (
                  <span className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-amber-500 animate-pulse" />
                )}
              </span>
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"
                title="Replay with keyboard sound"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Row 2: status badges — appear after ENGINEER finishes */}
            {(badge1Text.length > 0 || typingStage === 'badge1' || typingStage === 'badge2' || typingStage === 'done') && (
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 rounded-full border border-emerald-500/25 font-mono min-h-[30px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span>
                    {badge1Text}
                    {typingStage === 'badge1' && (
                      <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-emerald-500 animate-pulse" />
                    )}
                  </span>
                </span>
                {(badge2Text.length > 0 || typingStage === 'badge2' || typingStage === 'done') && (
                  <span className="inline-flex items-center px-3.5 py-1.5 text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-500 uppercase bg-amber-500/10 rounded-full border border-amber-500/20 font-mono min-h-[30px]">
                    {badge2Text}
                    {typingStage === 'badge2' && (
                      <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-amber-500 animate-pulse" />
                    )}
                  </span>
                )}
              </div>
            )}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-zinc-900 dark:text-white mb-6 font-heading tracking-tight leading-tight"
          >
            Gilton{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">
              Koech
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 max-w-xl mb-8 leading-relaxed font-sans font-medium"
          >
            Full-Stack & Backend Software Engineer building production systems with{' '}
            <span className="text-zinc-900 dark:text-white font-semibold">Python (Django, Flask)</span>,{' '}
            <span className="text-zinc-900 dark:text-white font-semibold">PHP (Laravel)</span>, and{' '}
            <span className="text-zinc-900 dark:text-white font-semibold">TypeScript (NestJS, React)</span>,
            backed by PostgreSQL &amp; Prisma ORM.
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
          >
            <a
              href="https://drive.google.com/file/d/1d3k6yuZlmho-nvu8sIgGAZlUgyo9AGnN/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-amber-500 text-zinc-950 font-semibold rounded-full hover:bg-amber-400 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>

            <button
              onClick={handleCopyEmail}
              className="px-5 py-3.5 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-800 rounded-full hover:border-amber-500/50 hover:bg-white/80 dark:hover:bg-zinc-900 transition-all flex items-center gap-2 text-sm font-medium"
              title="Copy koechgilton@gmail.com"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-amber-500" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-3 mt-6"
          >
            <a
              href="https://www.linkedin.com/in/gilton-koech-8263b7365"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-800 rounded-full hover:text-zinc-900 dark:hover:text-white hover:border-amber-500/50 hover:bg-white/80 dark:hover:bg-zinc-900 transition-all hover:-translate-y-0.5 shadow-sm"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/chipukizii"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-800 rounded-full hover:text-zinc-900 dark:hover:text-white hover:border-amber-500/50 hover:bg-white/80 dark:hover:bg-zinc-900 transition-all hover:-translate-y-0.5 shadow-sm"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 ml-1">
              koechgilton@gmail.com
            </span>
          </motion.div>
        </div>

        {/* RIGHT: Skeleton diagram panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex items-center justify-center w-full h-full min-h-[280px] lg:min-h-[420px] relative mt-10 lg:mt-0"
        >
          <div className="absolute inset-0 rounded-3xl bg-zinc-100/60 dark:bg-zinc-900/40 border border-zinc-200/60 dark:border-zinc-800/40 backdrop-blur-sm shadow-xl" />
          <SoftwareEngineeringSkeleton />
        </motion.div>
      </div>

      {/* Scroll arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="relative z-10 flex justify-center pb-8 animate-bounce text-zinc-500 dark:text-zinc-400"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}

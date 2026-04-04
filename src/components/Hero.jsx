'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const floatVariants = {
  animate: (custom) => ({
    y: [0, custom.y, 0],
    x: [0, custom.x, 0],
    scale: [1, custom.scale, 1],
    transition: {
      duration: custom.duration,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background layer */}
      <div className="absolute inset-0 grid-pattern" />

      {/* Hero gradient sweep */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Animated orbs */}
      <motion.div
        className="absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 65%)' }}
        custom={{ y: -30, x: 20, scale: 1.15, duration: 9 }}
        variants={floatVariants}
        animate="animate"
      />
      <motion.div
        className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 65%)' }}
        custom={{ y: 25, x: -15, scale: 1.2, duration: 11 }}
        variants={floatVariants}
        animate="animate"
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 60%)' }}
        custom={{ y: 15, x: 10, scale: 1.1, duration: 13 }}
        variants={floatVariants}
        animate="animate"
      />

      {/* Floating data nodes */}
      {[
        { top: '20%', left: '8%', size: 'w-2 h-2', color: 'bg-accent-blue', delay: 0 },
        { top: '35%', right: '10%', size: 'w-1.5 h-1.5', color: 'bg-accent-cyan', delay: 0.5 },
        { top: '65%', left: '12%', size: 'w-1 h-1', color: 'bg-accent-violet', delay: 1 },
        { top: '75%', right: '15%', size: 'w-2 h-2', color: 'bg-accent-blue-light', delay: 0.3 },
        { top: '15%', right: '22%', size: 'w-1 h-1', color: 'bg-accent-teal', delay: 0.8 },
      ].map((dot, i) => (
        <motion.div
          key={i}
          className={`absolute ${dot.size} ${dot.color} rounded-full opacity-60`}
          style={{ top: dot.top, left: dot.left, right: dot.right }}
          animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.5, 1] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: dot.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Main content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-20"
      >
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-blue/20 bg-accent-blue/5 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.2em] text-accent-blue-light uppercase">
              Meraqi, Inc.
            </span>
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-display font-black leading-[0.9] tracking-tight mb-6">
            <span className="block text-[clamp(4rem,10vw,9rem)] text-ink-primary">
              Launching
            </span>
            <span className="block text-[clamp(4rem,10vw,9rem)] text-gradient-blue">
              TAM
            </span>
          </h1>
        </motion.div>

        {/* Thin divider line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-8 section-separator max-w-xl"
        />

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl md:text-2xl text-ink-secondary leading-relaxed max-w-2xl mx-auto mb-12 font-light"
        >
          Meraqi's first flagship product — an{' '}
          <span className="text-ink-primary font-medium">intelligent diligence engine</span>{' '}
          that transforms financial analysis from weeks of manual effort into{' '}
          <span className="text-ink-primary font-medium">fast, explainable insight</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#tam"
            onClick={(e) => { e.preventDefault(); document.querySelector('#tam')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-blue-dim to-accent-violet text-white font-semibold rounded-full hover:shadow-glow-blue transition-all duration-300 hover:scale-[1.02]"
          >
            Explore TAM
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="flex items-center gap-2 px-8 py-4 border border-line-strong text-ink-primary font-semibold rounded-full hover:border-accent-blue/30 hover:bg-accent-blue/5 transition-all duration-300"
          >
            Request Access
          </a>
        </motion.div>

        {/* Stat bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex items-center justify-center gap-8 mt-16 flex-wrap"
        >
          {[
            { label: 'Faster diligence', value: '10×' },
            { label: 'Manual effort reduced', value: '80%' },
            { label: 'Built for M&A', value: '✓' },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-3">
              {i > 0 && <div className="w-px h-6 bg-line hidden sm:block" />}
              <div className="text-center">
                <div className="text-2xl font-display font-black text-gradient-blue">{stat.value}</div>
                <div className="text-xs text-ink-muted mt-0.5 tracking-wide">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <span className="text-[10px] text-ink-muted tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 border border-line-strong rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-0.5 h-1.5 bg-accent-blue rounded-full" />
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent pointer-events-none" />
    </section>
  );
}

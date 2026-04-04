'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Linkedin, ExternalLink } from 'lucide-react';

// ───────────────────────────────────────────────
// UPDATE THIS ARRAY WITH REAL FOUNDER DATA
// ───────────────────────────────────────────────
const founders = [
  {
    name: 'Founder Name',
    title: 'Co-Founder & CEO',
    bio: 'Background in financial advisory and enterprise software. Previously led diligence operations at a leading M&A advisory firm before founding Meraqi to solve the analytical bottlenecks he experienced firsthand.',
    expertise: 'Product · Strategy',
    linkedIn: 'https://www.linkedin.com/in/placeholder',
    initials: 'FN',
    gradient: 'from-accent-blue to-accent-violet',
    glowColor: 'rgba(99,102,241,0.2)',
    borderColor: 'rgba(99,102,241,0.15)',
  },
  {
    name: 'Founder Name',
    title: 'Co-Founder & CTO',
    bio: 'Deep expertise in applied AI, machine learning, and financial systems architecture. Built production AI infrastructure at scale. Passionate about making complex systems explainable and auditable.',
    expertise: 'Engineering · AI',
    linkedIn: 'https://www.linkedin.com/in/placeholder',
    initials: 'FN',
    gradient: 'from-accent-violet to-accent-cyan',
    glowColor: 'rgba(139,92,246,0.2)',
    borderColor: 'rgba(139,92,246,0.15)',
  },
  {
    name: 'Founder Name',
    title: 'Co-Founder & COO',
    bio: 'Operational and finance background spanning investment banking and private equity. Understands the deal room deeply — and knows exactly what TAM needs to be to earn the trust of transaction professionals.',
    expertise: 'Finance · Operations',
    linkedIn: 'https://www.linkedin.com/in/placeholder',
    initials: 'FN',
    gradient: 'from-accent-cyan to-accent-teal',
    glowColor: 'rgba(34,211,238,0.15)',
    borderColor: 'rgba(34,211,238,0.12)',
  },
];

export default function Founders() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section id="founders" ref={ref} className="relative section-padding overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-surface/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-6 h-px bg-accent-blue" />
            <span className="text-xs font-semibold tracking-[0.2em] text-accent-blue-light uppercase">
              The Founders
            </span>
            <div className="w-6 h-px bg-accent-blue" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink-primary tracking-tight mb-6"
          >
            Built by founders who{' '}
            <span className="text-gradient-blue">know the problem</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-ink-secondary max-w-2xl mx-auto"
          >
            The team behind Meraqi brings together deep expertise in financial advisory,
            AI engineering, and operational finance — the exact combination required to
            build TAM right.
          </motion.p>
        </div>

        {/* Founder cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {founders.map((founder, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.3, ease: 'easeOut' } }}
              className="group relative rounded-2xl border bg-bg-card overflow-hidden cursor-default transition-all duration-300"
              style={{ borderColor: founder.borderColor }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${founder.glowColor} 0%, transparent 60%)` }}
              />

              {/* Top accent bar */}
              <div className={`h-px w-full bg-gradient-to-r ${founder.gradient} opacity-50`} />

              <div className="relative z-10 p-7">
                {/* Avatar */}
                <div className="mb-6 flex items-end justify-between">
                  <div className="relative">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${founder.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <span className="font-display font-black text-white text-xl tracking-wide">
                        {founder.initials}
                      </span>
                    </div>
                    {/* Online indicator */}
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-bg-card border-2 border-bg-card flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <motion.a
                    href={founder.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-xl border border-line bg-bg-surface flex items-center justify-center hover:border-accent-blue/30 hover:bg-accent-blue/8 transition-all duration-200 group/link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Linkedin size={15} className="text-ink-muted group-hover/link:text-accent-blue-light transition-colors" />
                  </motion.a>
                </div>

                {/* Name & title */}
                <h3 className="font-display font-bold text-ink-primary text-xl mb-1 leading-tight">
                  {founder.name}
                </h3>
                <p className="text-sm text-ink-secondary mb-4 font-medium">{founder.title}</p>

                {/* Bio */}
                <p className="text-ink-secondary text-sm leading-relaxed mb-5">{founder.bio}</p>

                {/* Expertise tags */}
                <div className="flex flex-wrap gap-2">
                  {founder.expertise.split(' · ').map((tag, j) => (
                    <span
                      key={j}
                      className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full border border-line bg-bg-surface text-ink-muted uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* LinkedIn CTA */}
                <motion.a
                  href={founder.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center gap-2 text-xs font-semibold text-ink-muted hover:text-accent-blue-light transition-colors group/cta"
                  whileHover={{ x: 2 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Linkedin size={12} />
                  <span>Connect on LinkedIn</span>
                  <ExternalLink size={10} className="opacity-0 group-hover/cta:opacity-100 transition-opacity" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-14 text-center"
        >
          <p className="text-ink-muted text-sm max-w-xl mx-auto">
            Meraqi was founded with a clear conviction: that the professionals responsible for
            the most consequential financial decisions in the world deserve better tools.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

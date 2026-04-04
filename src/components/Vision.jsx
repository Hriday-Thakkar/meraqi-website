'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const milestones = [
  {
    phase: 'Now',
    label: 'TAM',
    body: 'Launching TAM — our intelligent diligence engine for financial analysis and M&A workflows.',
    active: true,
  },
  {
    phase: 'Next',
    label: 'Deeper Intelligence',
    body: 'Expanding TAM\'s capabilities into predictive modeling, cross-deal learning, and enterprise integrations.',
    active: false,
  },
  {
    phase: 'Future',
    label: 'Intelligent Systems Suite',
    body: 'Meraqi\'s broader platform of AI-native analytical products for high-value business decisions — beyond a single workflow.',
    active: false,
  },
];

export default function Vision() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  return (
    <section id="vision" ref={ref} className="relative section-padding overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />

      {/* Parallax background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }} />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <div className="w-6 h-px bg-accent-violet" />
              <span className="text-xs font-semibold tracking-[0.2em] text-accent-violet uppercase">
                The Vision
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink-primary tracking-tight mb-6"
            >
              TAM is the first step.
              <br />
              <span className="text-gradient-violet">Meraqi is the vision.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-5 text-ink-secondary leading-relaxed"
            >
              <p className="text-lg">
                We believe the most consequential business decisions in the world — acquisitions,
                investments, strategic pivots — deserve better tools than spreadsheets and gut feel.
              </p>
              <p className="text-lg">
                Meraqi is building intelligent systems that make complex analysis faster, more
                reliable, and more explainable. TAM is the proof of concept — and the foundation
                of what comes next.
              </p>
              <p className="text-lg">
                We are building the infrastructure for how high-stakes analysis gets done in the
                next decade. This is the beginning.
              </p>
            </motion.div>

            {/* Vision statement */}
            <motion.blockquote
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 pl-6 border-l-2 border-accent-violet"
            >
              <p className="text-xl font-display font-semibold text-ink-primary leading-snug">
                "Intelligent systems for the decisions that matter most."
              </p>
              <p className="text-sm text-ink-muted mt-2">Meraqi, Inc.</p>
            </motion.blockquote>
          </div>

          {/* Right: roadmap timeline */}
          <div className="relative">
            <div className="absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-accent-blue via-accent-violet to-ink-faint" />

            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2">
                    <div
                      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-display font-bold text-xs transition-all duration-300 ${
                        m.active
                          ? 'border-accent-blue bg-accent-blue/15 text-accent-blue-light shadow-glow-blue-sm'
                          : 'border-line bg-bg-card text-ink-muted'
                      }`}
                    >
                      {m.active && (
                        <div className="absolute inset-0 rounded-full border border-accent-blue/30 animate-ping opacity-30" />
                      )}
                      {m.phase}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`p-5 rounded-2xl border transition-all duration-300 ${
                      m.active
                        ? 'border-accent-blue/25 bg-accent-blue/6 shadow-glow-blue'
                        : 'border-line bg-bg-card opacity-60'
                    }`}
                  >
                    <h3
                      className={`font-display font-bold text-lg mb-2 ${
                        m.active ? 'text-ink-primary' : 'text-ink-secondary'
                      }`}
                    >
                      {m.label}
                    </h3>
                    <p className="text-ink-secondary text-sm leading-relaxed">{m.body}</p>
                    {m.active && (
                      <div className="mt-3 inline-flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                        <span className="text-xs text-accent-cyan font-semibold">Launching Now</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

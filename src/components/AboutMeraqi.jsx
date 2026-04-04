'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers, Cpu, TrendingUp, Shield } from 'lucide-react';

const pillars = [
  {
    icon: Cpu,
    title: 'Intelligent Systems',
    body: 'We build AI-native platforms that don\'t just automate — they reason, explain, and adapt to complex analytical workflows.',
  },
  {
    icon: Layers,
    title: 'High-Value Decisions',
    body: 'Our products are designed for scenarios where the stakes are high and the cost of error is measured in deals and dollars.',
  },
  {
    icon: TrendingUp,
    title: 'Transaction-Grade Quality',
    body: 'Every output is traceable, explainable, and audit-ready. We build tools that professionals trust in live transactions.',
  },
  {
    icon: Shield,
    title: 'First Principles Rigor',
    body: 'We don\'t bolt AI onto legacy workflows. We rethink how analytical work gets done from the ground up.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function AboutMeraqi() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section id="about" ref={ref} className="relative section-padding overflow-hidden">
      {/* Separator */}
      <div className="section-separator max-w-7xl mx-auto mb-20" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-6 h-px bg-accent-blue" />
              <span className="text-xs font-semibold tracking-[0.2em] text-accent-blue-light uppercase">
                About Meraqi
              </span>
            </div>
            <h2 className="font-display font-black text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-ink-primary mb-6 tracking-tight">
              Intelligent systems for complex{' '}
              <span className="text-gradient-blue">business decisions</span>
            </h2>
            <p className="text-lg text-ink-secondary leading-relaxed mb-6">
              Meraqi, Inc. is building a new generation of analytical platforms — tools that bring
              the rigor of structured finance together with the speed and clarity of modern AI.
            </p>
            <p className="text-lg text-ink-secondary leading-relaxed">
              We focus on workflows where the decisions are high-stakes, the data is complex, and
              the margin for error is zero. TAM is our first product — and the proof of our thesis.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
              <span className="text-sm text-ink-secondary font-medium">
                TAM is Meraqi's first flagship product, now launching.
              </span>
            </div>
          </motion.div>

          {/* Right: Abstract visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-accent-blue/10"
              />
              {/* Middle ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 rounded-full border border-dashed border-accent-violet/10"
              />
              {/* Center content */}
              <div className="absolute inset-16 rounded-full glass glow-border flex items-center justify-center">
                <div className="text-center">
                  <div className="font-display font-black text-4xl text-gradient-blue mb-1">M</div>
                  <div className="text-xs text-ink-muted tracking-[0.3em] uppercase font-semibold">Meraqi</div>
                </div>
              </div>
              {/* Orbital dots */}
              {[0, 90, 180, 270].map((deg, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    background: ['#6366F1', '#22D3EE', '#8B5CF6', '#14B8A6'][i],
                    top: '50%',
                    left: '50%',
                    transformOrigin: '0 0',
                  }}
                  animate={{
                    rotate: [deg, deg + 360],
                    x: [Math.cos((deg * Math.PI) / 180) * 120 - 6, Math.cos(((deg + 360) * Math.PI) / 180) * 120 - 6],
                    y: [Math.sin((deg * Math.PI) / 180) * 120 - 6, Math.sin(((deg + 360) * Math.PI) / 180) * 120 - 6],
                  }}
                  transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'linear' }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Pillars grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="relative p-6 rounded-2xl bg-bg-card border border-line hover:border-accent-blue/20 transition-all duration-300 group cursor-default spotlight-card"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center mb-4 group-hover:bg-accent-blue/15 transition-colors">
                  <Icon size={18} className="text-accent-blue-light" />
                </div>
                <h3 className="font-semibold text-ink-primary mb-2 text-sm">{pillar.title}</h3>
                <p className="text-ink-secondary text-sm leading-relaxed">{pillar.body}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, FileX, AlertTriangle, RefreshCw, Users, TrendingDown } from 'lucide-react';

const painPoints = [
  {
    icon: Clock,
    stat: '4–8 weeks',
    label: 'Average time spent on a full diligence cycle',
    color: 'text-red-400',
    bg: 'bg-red-400/8',
    border: 'border-red-400/15',
  },
  {
    icon: FileX,
    stat: '60%+',
    label: 'Of analyst time spent cleaning and reconciling data',
    color: 'text-orange-400',
    bg: 'bg-orange-400/8',
    border: 'border-orange-400/15',
  },
  {
    icon: AlertTriangle,
    stat: 'Buried',
    label: 'Critical anomalies hidden in fragmented spreadsheets and PDFs',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/8',
    border: 'border-yellow-400/15',
  },
  {
    icon: RefreshCw,
    stat: 'Manual',
    label: 'Every revision requires starting the process over from scratch',
    color: 'text-amber-400',
    bg: 'bg-amber-400/8',
    border: 'border-amber-400/15',
  },
  {
    icon: Users,
    stat: '5–10×',
    label: 'Analyst hours needed as deal complexity scales up',
    color: 'text-red-300',
    bg: 'bg-red-300/8',
    border: 'border-red-300/15',
  },
  {
    icon: TrendingDown,
    stat: 'Zero',
    label: 'Traceability from output to source in most diligence tools today',
    color: 'text-rose-400',
    bg: 'bg-rose-400/8',
    border: 'border-rose-400/15',
  },
];

export default function TheProblem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section id="problem" ref={ref} className="relative section-padding overflow-hidden">
      {/* Dark background shift */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-surface/40 to-transparent" />
      <div className="absolute inset-0 grid-pattern-dense opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-6 h-px bg-red-400/60" />
            <span className="text-xs font-semibold tracking-[0.2em] text-red-400/80 uppercase">
              The Problem
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink-primary mb-6 tracking-tight"
          >
            Due diligence is broken.
            <br />
            <span className="text-ink-secondary font-light">And everyone knows it.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-ink-secondary leading-relaxed"
          >
            Financial due diligence has not fundamentally changed in decades. Analysts spend weeks
            buried in spreadsheets, chasing inconsistencies, building models by hand, and producing
            outputs that can't be traced back to their sources. The process is slow, expensive, and
            fragile — and the stakes couldn't be higher.
          </motion.p>
        </div>

        {/* Pain points grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {painPoints.map((point, i) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={`relative p-6 rounded-2xl border ${point.border} ${point.bg} backdrop-blur-sm group cursor-default`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${point.bg} border ${point.border}`}>
                    <Icon size={18} className={point.color} />
                  </div>
                  <div>
                    <div className={`font-display font-black text-2xl ${point.color} mb-1`}>
                      {point.stat}
                    </div>
                    <p className="text-ink-secondary text-sm leading-relaxed">{point.label}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-block px-8 py-5 rounded-2xl border border-line bg-bg-card">
            <p className="text-ink-secondary text-lg leading-relaxed max-w-2xl">
              High-stakes decisions deserve tools that match the complexity of the work.{' '}
              <span className="text-ink-primary font-semibold">TAM was built to close that gap.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

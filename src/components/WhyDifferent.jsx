'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';

const differentiators = [
  {
    title: 'Built for financial due diligence',
    body: 'TAM is not a general-purpose analytics tool adapted for finance. It was purpose-built for M&A, transaction advisory, and financial diligence workflows from day one.',
    color: '#6366F1',
  },
  {
    title: 'Explainability over black boxes',
    body: 'Every insight, flag, and output comes with a clear explanation. TAM tells you what it found, why it matters, and how confident it is.',
    color: '#22D3EE',
  },
  {
    title: 'Full source traceability',
    body: 'Every number traces back to its origin. No mystery metrics, no untraceable calculations. TAM creates an audit trail for every insight.',
    color: '#8B5CF6',
  },
  {
    title: 'Structured financial reasoning',
    body: 'TAM understands financial statements the way an experienced analyst does — not just extracting data, but interpreting what it means in context.',
    color: '#14B8A6',
  },
  {
    title: 'Designed for transaction professionals',
    body: 'The UI, outputs, and workflow are designed for people who live in deal rooms — not data scientists or software teams.',
    color: '#EC4899',
  },
  {
    title: 'Speed without sacrificing rigor',
    body: 'Faster doesn\'t mean shallower. TAM accelerates the workflow while maintaining the depth and precision that high-stakes decisions require.',
    color: '#F59E0B',
  },
];

const comparison = {
  labels: ['TAM', 'Generic Analytics', 'Manual Process'],
  rows: [
    { feature: 'Built for M&A / diligence', values: [true, false, false] },
    { feature: 'Anomaly detection', values: [true, false, false] },
    { feature: 'Explainable outputs', values: [true, false, false] },
    { feature: 'Source traceability', values: [true, false, false] },
    { feature: 'Transaction-grade quality', values: [true, false, true] },
    { feature: 'AI-powered reasoning', values: [true, false, false] },
    { feature: 'Fast deployment', values: [true, true, false] },
  ],
};

export default function WhyDifferent() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section id="why" ref={ref} className="relative section-padding overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-surface/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-6 h-px bg-accent-blue" />
            <span className="text-xs font-semibold tracking-[0.2em] text-accent-blue-light uppercase">
              Why TAM is Different
            </span>
            <div className="w-6 h-px bg-accent-blue" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink-primary tracking-tight"
          >
            Not another AI tool.
            <br />
            <span className="text-gradient-blue">A purpose-built diligence engine.</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: differentiators */}
          <div className="space-y-4">
            {differentiators.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="group flex gap-4 p-5 rounded-2xl border border-line bg-bg-card hover:border-opacity-30 transition-all duration-300 cursor-default"
                style={{ '--accent': d.color }}
              >
                <div
                  className="w-1 rounded-full flex-shrink-0 transition-all duration-300"
                  style={{
                    background: d.color,
                    minHeight: '100%',
                    opacity: 0.7,
                  }}
                />
                <div>
                  <h3 className="font-semibold text-ink-primary mb-1.5 text-sm">{d.title}</h3>
                  <p className="text-ink-secondary text-sm leading-relaxed">{d.body}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: comparison table */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="sticky top-28"
          >
            <div className="rounded-2xl border border-line bg-bg-card overflow-hidden shadow-card">
              {/* Table header */}
              <div className="grid grid-cols-4 border-b border-line bg-bg-card2">
                <div className="p-4 col-span-1" />
                {comparison.labels.map((label, i) => (
                  <div
                    key={i}
                    className={`p-4 text-center text-xs font-semibold tracking-wide ${
                      i === 0
                        ? 'text-accent-blue-light border-x border-accent-blue/15 bg-accent-blue/5'
                        : 'text-ink-muted'
                    }`}
                  >
                    {label}
                    {i === 0 && (
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse mx-auto mt-1" />
                    )}
                  </div>
                ))}
              </div>

              {/* Table rows */}
              {comparison.rows.map((row, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.07 }}
                  className="grid grid-cols-4 border-b border-line last:border-0 hover:bg-white/[0.015] transition-colors"
                >
                  <div className="p-4 text-xs text-ink-secondary font-medium col-span-1 flex items-center">
                    {row.feature}
                  </div>
                  {row.values.map((val, j) => (
                    <div
                      key={j}
                      className={`p-4 flex items-center justify-center ${
                        j === 0 ? 'border-x border-accent-blue/10 bg-accent-blue/[0.03]' : ''
                      }`}
                    >
                      {val ? (
                        <CheckCircle
                          size={16}
                          className={j === 0 ? 'text-accent-blue-light' : 'text-green-400/50'}
                        />
                      ) : (
                        <XCircle size={16} className="text-ink-faint" />
                      )}
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>

            <p className="mt-4 text-xs text-ink-muted text-center">
              TAM is the only platform built specifically for financial due diligence and transaction analysis.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap, Eye, GitBranch, BarChart3, MessageSquare, FileSearch } from 'lucide-react';

const capabilities = [
  { icon: FileSearch, label: 'Document Ingestion', desc: 'Ingest financial documents, statements, and supporting data at scale.' },
  { icon: BarChart3, label: 'Structured Analysis', desc: 'Auto-structure raw data into clean, analyzable financial models.' },
  { icon: Zap, label: 'Anomaly Detection', desc: 'Surface patterns, red flags, and inconsistencies before they surface in a deal room.' },
  { icon: Eye, label: 'Explainable Outputs', desc: 'Every insight is explained — not a black box. Understand the reasoning.' },
  { icon: GitBranch, label: 'Source Traceability', desc: 'Every number traces back to its original source. Full audit lineage.' },
  { icon: MessageSquare, label: 'Conversational Layer', desc: 'Ask questions in plain language and get structured, referenced answers.' },
];

export default function IntroducingTAM() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section id="tam" ref={ref} className="relative section-padding overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px section-separator" />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Product reveal header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-blue/25 bg-accent-blue/8 backdrop-blur-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
              <span className="text-xs font-semibold tracking-[0.2em] text-accent-blue-light uppercase">
                Introducing TAM
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-tight mb-6"
          >
            <span className="text-ink-primary">The intelligent </span>
            <span className="text-gradient-blue">diligence engine</span>
            <br />
            <span className="text-ink-primary">built for modern finance</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-xl text-ink-secondary leading-relaxed max-w-2xl mx-auto"
          >
            TAM is not a dashboard. It is a structured intelligence layer that sits between your
            raw financial data and your final diligence deliverable — doing the work that used to
            take weeks in a fraction of the time.
          </motion.p>
        </div>

        {/* Central product mock */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-20 max-w-4xl mx-auto"
        >
          <div className="relative rounded-2xl border border-line bg-bg-card overflow-hidden shadow-[0_4px_60px_rgba(0,0,0,0.6)]">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-5 py-4 border-b border-line bg-bg-card2">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <div className="flex-1 flex items-center justify-center">
                <div className="px-4 py-1 rounded-md bg-bg-surface border border-line text-xs text-ink-muted font-mono">
                  TAM — Transaction Analysis Module
                </div>
              </div>
            </div>

            {/* Mock interface */}
            <div className="p-6 grid grid-cols-3 gap-4 min-h-[280px]">
              {/* Left panel */}
              <div className="col-span-1 space-y-3">
                <div className="text-xs text-ink-muted font-semibold tracking-wider uppercase mb-2">Documents</div>
                {['Q4_Financials.xlsx', 'AuditReport_2023.pdf', 'WC_Analysis.csv', 'Revenue_Bridge.xlsx'].map((file, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    className={`px-3 py-2 rounded-lg border text-xs font-mono ${
                      i === 0
                        ? 'border-accent-blue/30 bg-accent-blue/8 text-accent-blue-light'
                        : 'border-line bg-bg-surface text-ink-muted'
                    }`}
                  >
                    {file}
                  </motion.div>
                ))}
              </div>

              {/* Center panel */}
              <div className="col-span-2 space-y-3">
                <div className="text-xs text-ink-muted font-semibold tracking-wider uppercase mb-2">Analysis Output</div>

                {/* Metric cards */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Revenue CAGR', value: '14.2%', trend: '↑' },
                    { label: 'EBITDA Margin', value: '28.7%', trend: '↑' },
                    { label: 'Anomalies', value: '3 flags', trend: '!' },
                  ].map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="p-3 rounded-lg bg-bg-surface border border-line"
                    >
                      <div className="text-xs text-ink-muted mb-1">{m.label}</div>
                      <div className={`font-display font-bold text-lg ${i === 2 ? 'text-yellow-400' : 'text-ink-primary'}`}>
                        {m.value}
                      </div>
                      <div className={`text-xs ${i === 2 ? 'text-yellow-400' : 'text-green-400'}`}>{m.trend}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Anomaly alert */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.9 }}
                  className="p-3 rounded-lg border border-yellow-400/20 bg-yellow-400/5 flex items-start gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 flex-shrink-0 animate-pulse" />
                  <div>
                    <div className="text-xs font-semibold text-yellow-400 mb-0.5">Anomaly Detected</div>
                    <div className="text-xs text-ink-muted">
                      Revenue recognition pattern in Q3 diverges from stated accounting policy. Source: Q4_Financials.xlsx, Sheet 3, Row 47.
                    </div>
                  </div>
                </motion.div>

                {/* Progress bar */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 1.1 }}
                  className="p-3 rounded-lg bg-bg-surface border border-line"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-ink-muted">Analysis Progress</span>
                    <span className="text-xs text-accent-blue-light font-semibold">87%</span>
                  </div>
                  <div className="h-1 bg-bg-card2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: '87%' } : {}}
                      transition={{ duration: 1.5, delay: 1.2, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Glow under card */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-accent-blue/10 blur-3xl rounded-full" />
        </motion.div>

        {/* 6 capability highlights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group flex gap-4 p-5 rounded-2xl border border-line hover:border-accent-blue/20 bg-bg-card hover:bg-bg-card2 transition-all duration-300 cursor-default spotlight-card"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-blue/8 border border-accent-blue/15 flex items-center justify-center flex-shrink-0 group-hover:bg-accent-blue/15 transition-colors">
                  <Icon size={18} className="text-accent-blue-light" />
                </div>
                <div>
                  <h3 className="font-semibold text-ink-primary text-sm mb-1">{cap.label}</h3>
                  <p className="text-ink-secondary text-sm leading-relaxed">{cap.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

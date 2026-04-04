'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Upload, Cpu, Search, FileText, Eye, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    number: '01',
    title: 'Ingest',
    headline: 'Upload your documents',
    body: 'Connect financial files — spreadsheets, PDFs, data exports. TAM ingests and normalizes everything without manual data entry.',
    color: '#6366F1',
    glow: 'rgba(99,102,241,0.15)',
  },
  {
    icon: Cpu,
    number: '02',
    title: 'Structure',
    headline: 'TAM interprets the data',
    body: 'Our models parse financial statements, identify line items, understand context, and build a structured analytical foundation.',
    color: '#8B5CF6',
    glow: 'rgba(139,92,246,0.15)',
  },
  {
    icon: Search,
    number: '03',
    title: 'Detect',
    headline: 'Surface anomalies and risks',
    body: 'TAM identifies patterns, inconsistencies, and red flags across your dataset — flagging what matters most before it surfaces in the deal room.',
    color: '#22D3EE',
    glow: 'rgba(34,211,238,0.12)',
  },
  {
    icon: FileText,
    number: '04',
    title: 'Generate',
    headline: 'Produce diligence-ready outputs',
    body: 'Get structured, professional outputs — quality of earnings, working capital analysis, margin bridges, and more — ready for review.',
    color: '#14B8A6',
    glow: 'rgba(20,184,166,0.12)',
  },
  {
    icon: Eye,
    number: '05',
    title: 'Explain',
    headline: 'Explore with full explainability',
    body: 'Every insight is explained in plain language and traced back to its source. No black boxes. No guesswork. Full audit confidence.',
    color: '#F59E0B',
    glow: 'rgba(245,158,11,0.1)',
  },
  {
    icon: Rocket,
    number: '06',
    title: 'Decide',
    headline: 'Move with speed and confidence',
    body: 'Your team gets to conclusions faster, with greater rigor and less manual effort. TAM doesn\'t replace judgment — it amplifies it.',
    color: '#EC4899',
    glow: 'rgba(236,72,153,0.12)',
  },
];

export default function HowTAMWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section id="how-it-works" ref={ref} className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-surface/30 to-transparent" />
      <div className="section-separator absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-6 h-px bg-accent-cyan" />
            <span className="text-xs font-semibold tracking-[0.2em] text-accent-cyan uppercase">
              How TAM Works
            </span>
            <div className="w-6 h-px bg-accent-cyan" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink-primary tracking-tight mb-6"
          >
            From raw documents to{' '}
            <span className="text-gradient-blue">decision-ready insight</span>
            <br />in six steps
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connector line — desktop */}
          <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2 bg-gradient-to-b from-accent-blue/30 via-accent-violet/20 to-transparent" />

          <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30, y: 20 }}
                  animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group relative p-6 rounded-2xl border border-line bg-bg-card hover:border-opacity-30 transition-all duration-300 cursor-default spotlight-card overflow-hidden"
                  style={{ '--hover-border': step.color }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                    style={{ background: `radial-gradient(circle at 20% 50%, ${step.glow} 0%, transparent 60%)` }}
                  />

                  <div className="relative z-10 flex items-start gap-5">
                    {/* Step number + icon */}
                    <div className="flex-shrink-0">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center border relative overflow-hidden"
                        style={{
                          borderColor: `${step.color}25`,
                          background: `${step.color}10`,
                        }}
                      >
                        <Icon size={20} style={{ color: step.color }} />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="text-xs font-mono font-bold tracking-wider"
                          style={{ color: step.color }}
                        >
                          {step.number}
                        </span>
                        <span
                          className="text-xs font-semibold tracking-widest uppercase"
                          style={{ color: step.color }}
                        >
                          {step.title}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-ink-primary text-lg mb-2 leading-tight">
                        {step.headline}
                      </h3>
                      <p className="text-ink-secondary text-sm leading-relaxed">{step.body}</p>
                    </div>
                  </div>

                  {/* Bottom accent line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                    className="absolute bottom-0 left-6 right-6 h-px origin-left"
                    style={{ background: `linear-gradient(90deg, ${step.color}40, transparent)` }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Connector summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 flex items-center justify-center gap-4 flex-wrap"
        >
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              {i > 0 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}}
                  transition={{ delay: 0.9 + i * 0.06 }}
                  className="w-8 h-px origin-left"
                  style={{ background: `linear-gradient(90deg, ${steps[i-1].color}60, ${step.color}60)` }}
                />
              )}
              <div
                className="px-3 py-1.5 rounded-full text-xs font-semibold border"
                style={{ color: step.color, borderColor: `${step.color}25`, background: `${step.color}08` }}
              >
                {step.title}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

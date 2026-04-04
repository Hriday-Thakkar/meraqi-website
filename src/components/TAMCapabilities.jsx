'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  FileSearch, AlertTriangle, Eye, GitBranch, Zap, BarChart3,
  PieChart, TrendingUp, MessageSquare, Database, Shield, Clock
} from 'lucide-react';

const capabilities = [
  {
    icon: FileSearch,
    title: 'AI Document Understanding',
    body: 'Parse and interpret financial statements, PDFs, and spreadsheets with structured extraction of every key data point.',
    tag: 'Core',
    color: '#6366F1',
  },
  {
    icon: AlertTriangle,
    title: 'Financial Anomaly Detection',
    body: 'Automatically identify statistical outliers, unusual patterns, and inconsistencies that warrant further investigation.',
    tag: 'Intelligence',
    color: '#F59E0B',
  },
  {
    icon: Eye,
    title: 'Explainable Risk Flags',
    body: 'Every risk flag is explained in plain language — what it is, why it matters, and where it came from.',
    tag: 'Transparency',
    color: '#22D3EE',
  },
  {
    icon: GitBranch,
    title: 'Source Lineage Tracing',
    body: 'Trace every number, metric, and insight back to its exact source cell, document, and page.',
    tag: 'Audit',
    color: '#14B8A6',
  },
  {
    icon: Zap,
    title: 'Faster Diligence Workflows',
    body: 'Compress weeks of manual effort into hours. TAM handles the structure work so your team can focus on judgment.',
    tag: 'Efficiency',
    color: '#EC4899',
  },
  {
    icon: BarChart3,
    title: 'Quality of Earnings Support',
    body: 'Automated QoE analysis including revenue adjustments, normalization, and one-time item identification.',
    tag: 'M&A',
    color: '#8B5CF6',
  },
  {
    icon: TrendingUp,
    title: 'Working Capital Analysis',
    body: 'Analyze working capital trends, seasonality, and normalization for accurate deal modeling.',
    tag: 'M&A',
    color: '#6366F1',
  },
  {
    icon: PieChart,
    title: 'Margin & Bridge Analysis',
    body: 'Generate gross margin and EBITDA bridge analyses with full explanation of drivers and variances.',
    tag: 'Analytics',
    color: '#22D3EE',
  },
  {
    icon: Database,
    title: 'Intelligent Data Structuring',
    body: 'Transform inconsistent, fragmented data into clean, normalized analytical datasets ready for modeling.',
    tag: 'Core',
    color: '#14B8A6',
  },
  {
    icon: MessageSquare,
    title: 'Conversational Analysis',
    body: 'Ask TAM questions about the data in plain English and receive structured, sourced, referenced answers.',
    tag: 'AI',
    color: '#8B5CF6',
  },
  {
    icon: Shield,
    title: 'Decision-Ready Outputs',
    body: 'Export professional, audit-ready diligence outputs suitable for deal committees and transaction advisors.',
    tag: 'Output',
    color: '#EC4899',
  },
  {
    icon: Clock,
    title: 'Real-Time Progress Tracking',
    body: 'Monitor analysis status, review insights as they emerge, and collaborate with your team in real time.',
    tag: 'Workflow',
    color: '#F59E0B',
  },
];

const tagColors = {
  Core: 'text-accent-blue-light border-accent-blue/20 bg-accent-blue/6',
  Intelligence: 'text-yellow-400 border-yellow-400/20 bg-yellow-400/6',
  Transparency: 'text-accent-cyan border-accent-cyan/20 bg-accent-cyan/6',
  Audit: 'text-teal-400 border-teal-400/20 bg-teal-400/6',
  Efficiency: 'text-pink-400 border-pink-400/20 bg-pink-400/6',
  'M&A': 'text-violet-400 border-violet-400/20 bg-violet-400/6',
  Analytics: 'text-cyan-400 border-cyan-400/20 bg-cyan-400/6',
  AI: 'text-purple-400 border-purple-400/20 bg-purple-400/6',
  Output: 'text-rose-400 border-rose-400/20 bg-rose-400/6',
  Workflow: 'text-amber-400 border-amber-400/20 bg-amber-400/6',
};

export default function TAMCapabilities() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [hovered, setHovered] = useState(null);

  return (
    <section id="capabilities" ref={ref} className="relative section-padding overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-6 h-px bg-accent-violet" />
            <span className="text-xs font-semibold tracking-[0.2em] text-accent-violet uppercase">
              Capabilities
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink-primary tracking-tight mb-6"
          >
            Everything you need.
            <br />
            <span className="text-gradient-violet">Built for the deal.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-ink-secondary leading-relaxed"
          >
            TAM is a complete analytical intelligence suite for financial due diligence. Every
            capability is designed to eliminate bottlenecks, increase precision, and deliver
            outputs you can stand behind.
          </motion.p>
        </div>

        {/* Capability grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon;
            const isHovered = hovered === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.05 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="relative p-5 rounded-2xl border border-line bg-bg-card transition-all duration-300 cursor-default overflow-hidden group"
                style={{
                  borderColor: isHovered ? `${cap.color}25` : undefined,
                  transform: isHovered ? 'translateY(-4px)' : undefined,
                }}
              >
                {/* Hover glow */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 30% 40%, ${cap.color}12 0%, transparent 65%)`,
                      }}
                    />
                  )}
                </AnimatePresence>

                <div className="relative z-10">
                  {/* Tag */}
                  <span className={`inline-block text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full border mb-3 ${tagColors[cap.tag] || ''}`}>
                    {cap.tag}
                  </span>

                  {/* Icon */}
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 transition-all duration-300"
                    style={{
                      background: `${cap.color}10`,
                      border: `1px solid ${cap.color}20`,
                    }}
                  >
                    <Icon size={16} style={{ color: cap.color }} />
                  </div>

                  <h3 className="font-semibold text-ink-primary text-sm mb-2 leading-snug">{cap.title}</h3>
                  <p className="text-ink-secondary text-xs leading-relaxed">{cap.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

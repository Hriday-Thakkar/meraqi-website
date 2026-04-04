'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  BarChart3,
  Clock,
  Database,
  Eye,
  FileSearch,
  GitBranch,
  MessageSquare,
  PieChart,
  Shield,
  TrendingUp,
  Zap,
} from 'lucide-react';

const capabilities = [
  {
    icon: FileSearch,
    title: 'AI Document Understanding',
    body: 'Parse and interpret financial statements, PDFs, and spreadsheets with structured extraction of every key data point.',
    tag: 'Core',
    color: '#60A5FA',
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
    color: '#2DD4BF',
  },
  {
    icon: GitBranch,
    title: 'Source Lineage Tracing',
    body: 'Trace every number, metric, and insight back to its exact source cell, document, and page.',
    tag: 'Audit',
    color: '#5EEAD4',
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
    color: '#A78BFA',
  },
  {
    icon: TrendingUp,
    title: 'Working Capital Analysis',
    body: 'Analyze working capital trends, seasonality, and normalization for accurate deal modeling.',
    tag: 'M&A',
    color: '#60A5FA',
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
    color: '#2DD4BF',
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
    color: '#FB7185',
  },
  {
    icon: Clock,
    title: 'Real-Time Progress Tracking',
    body: 'Monitor analysis status, review insights as they emerge, and collaborate with your team in real time.',
    tag: 'Workflow',
    color: '#FBBF24',
  },
];

const tagStyles = {
  Core: 'text-accent-blue-light border-accent-blue/25 bg-accent-blue/8',
  Intelligence: 'text-yellow-300 border-yellow-400/20 bg-yellow-400/8',
  Transparency: 'text-accent-cyan border-accent-cyan/25 bg-accent-cyan/8',
  Audit: 'text-teal-300 border-teal-400/20 bg-teal-400/8',
  Efficiency: 'text-pink-300 border-pink-400/20 bg-pink-400/8',
  'M&A': 'text-violet-300 border-violet-400/20 bg-violet-400/8',
  Analytics: 'text-cyan-300 border-cyan-400/20 bg-cyan-400/8',
  AI: 'text-purple-300 border-purple-400/20 bg-purple-400/8',
  Output: 'text-rose-300 border-rose-400/20 bg-rose-400/8',
  Workflow: 'text-amber-300 border-amber-400/20 bg-amber-400/8',
};

const desktopNodePositions = [
  { x: 50, y: 14 },
  { x: 73, y: 19 },
  { x: 89, y: 34 },
  { x: 95, y: 54 },
  { x: 88, y: 75 },
  { x: 71, y: 88 },
  { x: 50, y: 92 },
  { x: 29, y: 88 },
  { x: 12, y: 75 },
  { x: 5, y: 54 },
  { x: 11, y: 34 },
  { x: 27, y: 19 },
];

export default function TAMCapabilities() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const positions = useMemo(() => desktopNodePositions.slice(0, capabilities.length), []);
  const activeCapability = capabilities[activeIndex];
  const ActiveIcon = activeCapability.icon;

  useEffect(() => {
    if (reduceMotion) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % capabilities.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <section id="capabilities" ref={ref} className="relative section-padding overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-blue opacity-50 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-cyan opacity-40 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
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

        <div className="hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto mt-12 h-[62rem] max-w-[82rem] xl:h-[60rem]"
          >
            <motion.div
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-[60%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5"
            />
            <motion.div
              animate={reduceMotion ? {} : { rotate: -360 }}
              transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
              className="absolute left-1/2 top-[60%] h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-blue/10"
            />
            <div className="absolute left-1/2 top-[60%] h-[18rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-cyan/10 bg-white/[0.02] backdrop-blur-sm" />

            <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
              {positions.map((position, index) => {
                const isActive = index === activeIndex;
                const capability = capabilities[index];

                return (
                  <line
                    key={capability.title}
                    x1="50%"
                    y1="60%"
                    x2={`${position.x}%`}
                    y2={`${position.y}%`}
                    stroke={isActive ? capability.color : 'rgba(186,230,253,0.10)'}
                    strokeWidth={isActive ? '1.5' : '1'}
                    strokeDasharray={isActive ? '6 6' : '4 10'}
                    opacity={isActive ? '0.9' : '0.55'}
                  />
                );
              })}
            </svg>

            <div className="absolute left-1/2 top-[60%] w-[26rem] -translate-x-1/2 -translate-y-1/2">
              <motion.div
                key={activeCapability.title}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-[2rem] border border-white/10 bg-bg-card/80 p-8 shadow-card backdrop-blur-xl overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-80"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${activeCapability.color}18 0%, transparent 55%)`,
                  }}
                />
                <div className="relative z-10 text-center">
                  <div
                    className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border"
                    style={{
                      borderColor: `${activeCapability.color}30`,
                      background: `${activeCapability.color}15`,
                    }}
                  >
                    <ActiveIcon size={28} style={{ color: activeCapability.color }} />
                  </div>

                  <span className={`inline-block text-[10px] font-semibold tracking-[0.22em] px-3 py-1 rounded-full border mb-5 ${tagStyles[activeCapability.tag] || ''}`}>
                    {activeCapability.tag}
                  </span>

                  <div className="text-xs uppercase tracking-[0.32em] text-ink-muted mb-3">
                    TAM capability network
                  </div>
                  <h3 className="font-display font-bold text-2xl text-ink-primary mb-4">
                    {activeCapability.title}
                  </h3>
                  <p className="text-ink-secondary leading-relaxed max-w-sm mx-auto">
                    {activeCapability.body}
                  </p>

                  <div className="mt-8 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                    <span>Hover any node</span>
                    <div className="w-10 h-px bg-gradient-to-r from-transparent via-accent-blue/60 to-transparent" />
                    <span>{String(activeIndex + 1).padStart(2, '0')} / {capabilities.length}</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {capabilities.map((capability, index) => {
              const position = positions[index];
              const Icon = capability.icon;
              const isActive = index === activeIndex;

              return (
                <motion.button
                  key={capability.title}
                  type="button"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.22 + index * 0.04 }}
                  whileHover={{ scale: 1.04, y: -4 }}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className="group absolute w-[clamp(10rem,10.5vw,11.5rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border bg-bg-card/70 px-4 py-4 text-left backdrop-blur-md transition-all duration-300"
                  style={{
                    left: `${position.x}%`,
                    top: `${position.y}%`,
                    borderColor: isActive ? `${capability.color}45` : 'rgba(186,230,253,0.10)',
                    boxShadow: isActive ? `0 0 0 1px ${capability.color}22, 0 18px 35px rgba(0,0,0,0.35)` : undefined,
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle at 50% 20%, ${capability.color}18 0%, transparent 65%)`,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: `${capability.color}25`,
                          background: `${capability.color}14`,
                        }}
                      >
                        <Icon size={16} style={{ color: capability.color }} />
                      </div>
                      <span className={`text-[10px] font-semibold tracking-[0.18em] px-2 py-1 rounded-full border ${tagStyles[capability.tag] || ''}`}>
                        {capability.tag}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-ink-primary leading-snug">
                      {capability.title}
                    </div>
                  </div>

                  {isActive && (
                    <motion.div
                      layoutId="capability-pulse"
                      className="absolute -inset-px rounded-2xl"
                      style={{ border: `1px solid ${capability.color}40` }}
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        <div className="grid gap-4 lg:hidden">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            const isActive = activeIndex === index;

            return (
              <motion.button
                key={capability.title}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.06 + index * 0.04 }}
                onClick={() => setActiveIndex(index)}
                className="relative overflow-hidden rounded-[1.4rem] border border-line bg-bg-card/80 p-5 text-left"
                style={{
                  borderColor: isActive ? `${capability.color}35` : undefined,
                }}
              >
                <div
                  className="absolute inset-0 opacity-70"
                  style={{
                    background: isActive ? `radial-gradient(circle at 100% 0%, ${capability.color}14 0%, transparent 48%)` : 'transparent',
                  }}
                />
                <div className="relative z-10 flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border"
                    style={{
                      borderColor: `${capability.color}25`,
                      background: `${capability.color}12`,
                    }}
                  >
                    <Icon size={18} style={{ color: capability.color }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className={`text-[10px] font-semibold tracking-[0.18em] px-2 py-1 rounded-full border ${tagStyles[capability.tag] || ''}`}>
                        {capability.tag}
                      </span>
                      {isActive && (
                        <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                          Active
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-ink-primary text-base mb-2">{capability.title}</h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">{capability.body}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

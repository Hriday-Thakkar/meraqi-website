'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, TrendingUp, Building2, Users, BarChart2, Globe } from 'lucide-react';

const audiences = [
  {
    icon: Briefcase,
    title: 'Transaction Advisory Teams',
    body: 'Deliver sharper, faster diligence packages to clients. Reduce manual effort and increase the depth of every engagement.',
    tags: ['QoE', 'Deliverables', 'Efficiency'],
    color: '#6366F1',
    glow: 'rgba(99,102,241,0.12)',
  },
  {
    icon: TrendingUp,
    title: 'Private Equity Firms',
    body: 'Move faster through deal evaluation. Identify risks early, support investment committee presentations, and reduce deal team burnout.',
    tags: ['Deal Sourcing', 'IC Prep', 'Risk'],
    color: '#8B5CF6',
    glow: 'rgba(139,92,246,0.12)',
  },
  {
    icon: Building2,
    title: 'M&A Advisory',
    body: 'Support sell-side and buy-side mandates with AI-powered financial analysis that holds up to institutional scrutiny.',
    tags: ['Buy-Side', 'Sell-Side', 'Analysis'],
    color: '#22D3EE',
    glow: 'rgba(34,211,238,0.1)',
  },
  {
    icon: Users,
    title: 'Corporate Development Teams',
    body: 'Evaluate acquisition targets and strategic partnerships with the analytical depth of a specialist diligence firm.',
    tags: ['M&A Strategy', 'Targets', 'Valuation'],
    color: '#14B8A6',
    glow: 'rgba(20,184,166,0.1)',
  },
  {
    icon: BarChart2,
    title: 'Financial Analysts & Deal Teams',
    body: 'Spend less time on mechanical data work and more time on the analysis that requires human judgment. TAM handles the structure.',
    tags: ['Productivity', 'Accuracy', 'Speed'],
    color: '#EC4899',
    glow: 'rgba(236,72,153,0.1)',
  },
  {
    icon: Globe,
    title: 'Consulting Firms',
    body: 'Bring TAM into client engagements as a competitive advantage. Deliver richer outputs on tighter timelines.',
    tags: ['Engagements', 'Delivery', 'Client Value'],
    color: '#F59E0B',
    glow: 'rgba(245,158,11,0.1)',
  },
];

export default function UseCases() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section id="use-cases" ref={ref} className="relative section-padding overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-6 h-px bg-accent-teal" />
            <span className="text-xs font-semibold tracking-[0.2em] text-accent-teal uppercase">
              Who TAM Is For
            </span>
            <div className="w-6 h-px bg-accent-teal" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink-primary tracking-tight mb-6"
          >
            Built for professionals who{' '}
            <span className="text-gradient-blue">can't afford to be slow</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-ink-secondary max-w-2xl mx-auto"
          >
            TAM serves the people who operate at the intersection of high-stakes decisions and
            complex financial data. If your work lives in the deal room, TAM was made for you.
          </motion.p>
        </div>

        {/* Audience cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {audiences.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
                className="group relative p-7 rounded-2xl border border-line bg-bg-card overflow-hidden cursor-default transition-all duration-300"
              >
                {/* Background glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 30% 30%, ${a.glow} 0%, transparent 60%)` }}
                />

                {/* Border glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: `inset 0 0 0 1px ${a.color}20` }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${a.color}10`,
                      border: `1px solid ${a.color}20`,
                    }}
                  >
                    <Icon size={22} style={{ color: a.color }} />
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-bold text-ink-primary text-lg mb-3 leading-tight">
                    {a.title}
                  </h3>
                  <p className="text-ink-secondary text-sm leading-relaxed mb-5">{a.body}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {a.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="text-[10px] font-semibold tracking-wide px-2 py-1 rounded-full border"
                        style={{
                          color: `${a.color}CC`,
                          borderColor: `${a.color}20`,
                          background: `${a.color}08`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'TAM', href: '#tam' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Team', href: '#founders' },
  { label: 'Contact', href: '#contact' },
];

const handleNavClick = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-bg-primary overflow-hidden">
      {/* Subtle top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/20 to-transparent" />
      <div className="absolute inset-0 grid-pattern-dense opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-blue to-accent-violet flex items-center justify-center shadow-glow-blue-sm">
                <span className="text-white font-display font-black text-base">M</span>
              </div>
              <div>
                <div className="font-display font-black text-ink-primary tracking-wide text-base">MERAQI</div>
                <div className="text-[10px] text-ink-muted tracking-widest font-medium uppercase leading-none">Inc.</div>
              </div>
            </div>

            <p className="text-ink-secondary text-sm leading-relaxed mb-6 max-w-xs">
              Intelligent systems for the decisions that matter most. Building the future of
              financial analysis — one product at a time.
            </p>

            {/* TAM badge */}
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-accent-blue/15 bg-accent-blue/5">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
              <span className="text-xs font-semibold text-accent-blue-light">TAM is now launching</span>
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-ink-muted uppercase mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-sm text-ink-secondary hover:text-ink-primary animated-underline transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-ink-muted uppercase mb-5">
              Contact
            </h4>
            <div className="space-y-4">
              <a
                href="mailto:hello@meraqi.com"
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-bg-card border border-line flex items-center justify-center group-hover:border-accent-blue/30 group-hover:bg-accent-blue/8 transition-all duration-200">
                  <Mail size={14} className="text-ink-muted group-hover:text-accent-blue-light transition-colors" />
                </div>
                <span className="text-sm text-ink-secondary group-hover:text-ink-primary animated-underline transition-colors">
                  hello@meraqi.com
                </span>
              </a>

              <div>
                <div className="text-xs text-ink-muted font-semibold tracking-wider uppercase mb-3">
                  Follow along
                </div>
                <div className="flex gap-3">
                  {[
                    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-9 h-9 rounded-xl border border-line bg-bg-card flex items-center justify-center hover:border-accent-blue/30 hover:bg-accent-blue/8 transition-all duration-200 group"
                      >
                        <Icon size={15} className="text-ink-muted group-hover:text-accent-blue-light transition-colors" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue-light hover:text-accent-cyan transition-colors group"
                >
                  Request TAM Access
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-muted">
            © {year} Meraqi, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-ink-muted">
              Intelligent systems for complex decisions.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

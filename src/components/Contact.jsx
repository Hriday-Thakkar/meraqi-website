'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Mail, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with real form submission logic
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="relative section-padding overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />

      {/* Background accent */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 65%)' }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-cyan/25 bg-accent-cyan/6">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
              <span className="text-xs font-semibold tracking-[0.2em] text-accent-cyan uppercase">
                Get in Touch
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-[clamp(2.5rem,6vw,5rem)] leading-[1.0] text-ink-primary tracking-tight mb-6"
          >
            Want to launch TAM
            <br />
            <span className="text-gradient-blue">in your business?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl text-ink-secondary max-w-2xl mx-auto leading-relaxed"
          >
            Let's discuss how TAM can fit into your diligence workflow. Whether you're exploring
            access, partnership, or enterprise integration — we want to hear from you.
          </motion.p>
        </div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-8">
              <div>
                <h3 className="font-display font-bold text-ink-primary text-2xl mb-4">
                  Three reasons to reach out
                </h3>
                <div className="space-y-4">
                  {[
                    { title: 'Request Early Access', body: 'Be among the first firms to run TAM on your diligence workflow.' },
                    { title: 'Explore Integration', body: 'Discuss how TAM connects into your existing tools and team structure.' },
                    { title: 'Partnership Inquiry', body: 'Join Meraqi\'s ecosystem as an advisory partner or technology collaborator.' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 rounded-lg bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-accent-blue-light font-bold text-xs">{i + 1}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-ink-primary text-sm mb-1">{item.title}</div>
                        <div className="text-ink-secondary text-sm">{item.body}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct email */}
              <div className="p-5 rounded-2xl border border-line bg-bg-card">
                <div className="flex items-center gap-3 mb-2">
                  <Mail size={16} className="text-accent-blue-light" />
                  <span className="text-sm font-semibold text-ink-secondary">Direct contact</span>
                </div>
                <a
                  href="mailto:hello@meraqi.com"
                  className="font-display font-bold text-ink-primary text-lg hover:text-accent-blue-light transition-colors animated-underline"
                >
                  hello@meraqi.com
                </a>
                <p className="text-xs text-ink-muted mt-2">We respond to every serious inquiry within 24 hours.</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative p-7 rounded-2xl border border-line bg-bg-card shadow-card overflow-hidden">
              {/* Top gradient */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent" />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle size={48} className="text-green-400 mb-4" />
                  <h3 className="font-display font-bold text-xl text-ink-primary mb-2">Message received</h3>
                  <p className="text-ink-secondary text-sm max-w-xs">
                    Thank you for reaching out. We'll be in touch within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted tracking-wider uppercase mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-xl border border-line bg-bg-surface text-ink-primary placeholder:text-ink-faint text-sm focus:outline-none focus:border-accent-blue/40 focus:ring-1 focus:ring-accent-blue/20 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted tracking-wider uppercase mb-2">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@firm.com"
                      className="w-full px-4 py-3 rounded-xl border border-line bg-bg-surface text-ink-primary placeholder:text-ink-faint text-sm focus:outline-none focus:border-accent-blue/40 focus:ring-1 focus:ring-accent-blue/20 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted tracking-wider uppercase mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your firm and how you'd like to use TAM..."
                      className="w-full px-4 py-3 rounded-xl border border-line bg-bg-surface text-ink-primary placeholder:text-ink-faint text-sm focus:outline-none focus:border-accent-blue/40 focus:ring-1 focus:ring-accent-blue/20 transition-all duration-200 resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-accent-blue-dim to-accent-violet text-white font-semibold rounded-xl hover:shadow-glow-blue transition-all duration-300 text-sm"
                  >
                    <Send size={15} />
                    Send Message
                    <ArrowRight size={14} className="ml-1" />
                  </motion.button>
                  <p className="text-xs text-ink-muted text-center">
                    No spam, ever. We handle your data with the same rigor TAM handles financial data.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Sparkles } from 'lucide-react';

const RAW_FEEDBACK = [
  { emoji: '😞', page: '/pricing', text: 'Which plan do I need for 2 sites?', tilt: -2 },
  { emoji: '🤩', page: '/', text: 'Setup took 2 minutes, nice', tilt: 1.5 },
  { emoji: '😐', page: '/pricing', text: 'Starter vs Pro is unclear', tilt: -1 },
  { emoji: '🙂', page: '/features', text: 'Love the exit survey idea', tilt: 2 },
  { emoji: '😞', page: '/pricing', text: 'Is this monthly or yearly?', tilt: -1.5 },
  { emoji: '😐', page: '/signup', text: 'Why do you need my phone number?', tilt: 1 },
  { emoji: '😞', page: '/pricing', text: 'Too many plans to compare', tilt: -0.5 },
];

const MOOD = [
  { emoji: '🤩', count: 14, color: 'bg-emerald-500' },
  { emoji: '🙂', count: 9, color: 'bg-emerald-300' },
  { emoji: '😐', count: 7, color: 'bg-amber-300' },
  { emoji: '😞', count: 8, color: 'bg-rose-400' },
];
const TOTAL = MOOD.reduce((sum, m) => sum + m.count, 0);

// Endpoints on the left edge of the connector, one per visible comment
const CONNECTOR_YS = [25, 85, 145, 205, 265, 325, 385];

export default function AiDigest() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="relative py-24 sm:py-28 bg-gray-50/70 border-y border-gray-100 overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgba(16,185,129,0.18) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="max-w-2xl mb-14 text-center lg:text-left mx-auto lg:mx-0"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full mb-5">
            <Sparkles className="w-3.5 h-3.5" /> Weekly AI audit email
          </p>
          <h2 className="text-3xl sm:text-[42px] font-bold text-gray-900 tracking-tight leading-[1.1] mb-5">
            {TOTAL} scattered answers in.{' '}
            <span className="text-emerald-600">One copy fix out.</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Every week, on the day you choose, Reacly&apos;s AI reads the answers and one-tap reasons,
            finds the page that&apos;s hurting, reads its live copy, and emails you the change to make.
            Nothing to log in to.
          </p>
        </motion.div>

        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_112px_minmax(0,1.15fr)] items-center gap-8 lg:gap-0">
          {/* Raw feedback pile */}
          <div className="relative min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400 mb-4 text-center lg:text-left">
              What visitors said this week
            </p>
            <div className="relative space-y-2.5 max-w-md mx-auto lg:max-w-none lg:mx-0 lg:mr-2">
              {RAW_FEEDBACK.map((f, i) => (
                <motion.div
                  key={f.text}
                  initial={reduce ? false : { opacity: 0, x: -24, rotate: 0 }}
                  whileInView={{ opacity: 1, x: 0, rotate: f.tilt }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: 0.08 * i, ease }}
                  className="flex min-w-0 items-center gap-3 bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                  style={{ marginLeft: `${(i % 3) * 14}px` }}
                >
                  <span className="text-lg shrink-0" aria-hidden>{f.emoji}</span>
                  <span className="text-sm text-gray-700 truncate">&ldquo;{f.text}&rdquo;</span>
                  <code className="ml-auto text-[11px] text-gray-400 font-mono shrink-0">{f.page}</code>
                </motion.div>
              ))}
              <div className="absolute -bottom-2 inset-x-0 h-20 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none" />
            </div>
            <p className="relative mt-3 text-sm text-gray-500 text-center lg:text-left">
              + {TOTAL - RAW_FEEDBACK.length} more responses
            </p>
          </div>

          {/* Connector: desktop draws converging lines, mobile shows a simple step */}
          <div className="hidden lg:block relative h-[410px] mt-6" aria-hidden>
            <svg viewBox="0 0 112 410" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" fill="none">
              {CONNECTOR_YS.map((y, i) => (
                <motion.path
                  key={y}
                  d={`M0 ${y} C 60 ${y}, 52 205, 112 205`}
                  stroke="url(#digest-line)"
                  strokeWidth="1.5"
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, delay: 0.6 + i * 0.05, ease }}
                />
              ))}
              <defs>
                <linearGradient id="digest-line" x1="0" x2="112" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#d1d5db" />
                  <stop offset="1" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>
            <motion.div
              initial={reduce ? false : { scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4, delay: 1.1, ease }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-emerald-200 shadow-[0_0_0_6px_rgba(16,185,129,0.08)] flex items-center justify-center"
            >
              <Sparkles className="w-5 h-5 text-emerald-500" />
            </motion.div>
          </div>
          <div className="lg:hidden flex items-center justify-center gap-2 text-sm font-medium text-emerald-700" aria-hidden>
            <Sparkles className="w-4 h-4" /> AI reads all {TOTAL}
            <span className="text-emerald-400">↓</span>
          </div>

          {/* The digest email */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: reduce ? 0 : 1.2, ease }}
            className="w-full max-w-xl mx-auto lg:mx-0 lg:justify-self-end bg-white rounded-2xl border border-gray-200 shadow-[0_24px_60px_-20px_rgba(6,78,59,0.25)] overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center text-sm shrink-0">R</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900 truncate">Your weekly AI audit — acme.co</p>
                <p className="text-xs text-gray-500">Reacly · Monday, 8:00 AM</p>
              </div>
              <span className="hidden sm:inline text-[11px] font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full shrink-0">
                {TOTAL} responses
              </span>
            </div>

            <div className="p-6 space-y-5">
              <DigestRow label="How visitors felt" delay={1.4} reduce={reduce}>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  Mostly happy with setup, but frustrated when choosing a plan.
                </p>
                <div className="flex h-2 rounded-full overflow-hidden gap-0.5" role="img" aria-label="14 loved it, 9 liked it, 7 neutral, 8 unhappy">
                  {MOOD.map((m) => (
                    <div key={m.emoji} className={m.color} style={{ width: `${(m.count / TOTAL) * 100}%` }} />
                  ))}
                </div>
                <div className="flex gap-0.5 mt-1.5 text-[11px] text-gray-500">
                  {MOOD.map((m) => (
                    <span key={m.emoji} style={{ width: `${(m.count / TOTAL) * 100}%` }}>{m.emoji} {m.count}</span>
                  ))}
                </div>
              </DigestRow>

              <DigestRow label="Page with the most issues" delay={1.55} reduce={reduce}>
                <p className="text-sm text-gray-700 leading-relaxed">
                  <code className="font-mono text-[13px] bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded">/pricing</code>{' '}
                  got 9 of this week&apos;s 15 low ratings. Top reason:{' '}
                  <span className="whitespace-nowrap rounded-full bg-gray-100 px-2 py-0.5 text-xs">💰 Pricing unclear · 9</span>
                </p>
              </DigestRow>

              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: reduce ? 0 : 1.75, ease }}
                className="rounded-xl bg-emerald-600 text-white p-5 shadow-[0_10px_30px_-10px_rgba(5,150,105,0.6)]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-100 mb-1.5">Fix · Pro plan subheading</p>
                <p className="text-[13px] text-emerald-100/80 line-through">For growing teams</p>
                <p className="text-[15px] font-medium leading-relaxed mt-1">
                  &ldquo;For 2+ sites, with a weekly audit for each one&rdquo;
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DigestRow({
  label,
  delay,
  reduce,
  children,
}: {
  label: string;
  delay: number;
  reduce: boolean | null;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400 mb-1.5">{label}</p>
      {children}
    </motion.div>
  );
}

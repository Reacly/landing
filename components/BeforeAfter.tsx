'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, MousePointerClick, ScanSearch } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

// An illustrative example (clearly labelled), showing the shape of a real Reacly audit.
const CHIPS = [
  { label: '💰 Pricing unclear', count: 9 },
  { label: '🤔 Don’t get what this does', count: 3 },
  { label: '👀 Just browsing', count: 2 },
];

export default function BeforeAfter() {
  const reduce = useReducedMotion();
  const fade = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, ease, delay },
  });

  return (
    <section id="before-after" className="py-24 bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div {...fade()} className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full mb-5">
            <ScanSearch className="w-3.5 h-3.5" /> What you get
          </p>
          <h2 className="text-3xl sm:text-[42px] font-bold text-gray-900 tracking-tight leading-[1.1] mb-5">
            Not a chart. <span className="text-emerald-600">The sentence to change.</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Visitors tap why they hesitated in one second. Reacly finds the page with the most friction,
            reads its live copy, and writes the replacement, grounded in what your visitors actually said.
          </p>
          <ul className="space-y-3 text-left max-w-md mx-auto lg:mx-0">
            <li className="flex gap-3 text-gray-700">
              <MousePointerClick className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong className="font-semibold text-gray-900">One-tap reasons.</strong> Unhappy visitors who&apos;d never type a comment still tell you why.</span>
            </li>
            <li className="flex gap-3 text-gray-700">
              <ScanSearch className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong className="font-semibold text-gray-900">Reads your real page.</strong> Fixes quote your current headline or button, word for word.</span>
            </li>
          </ul>
          <p className="mt-8 text-sm text-gray-500 max-w-md mx-auto lg:mx-0 border-l-2 border-emerald-200 pl-4">
            Already using Microsoft Clarity or Hotjar? They show <em>where</em> visitors drop off.
            Reacly tells you <em>why</em>, and what to write instead.
          </p>
        </motion.div>

        <motion.div {...fade(0.1)} className="relative">
          <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_-20px_rgba(16,185,129,0.25)] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-gray-50/60">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-900">AI Conversion Audit · /pricing</p>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Example</span>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-2">What held visitors back</p>
                <div className="flex flex-wrap gap-1.5">
                  {CHIPS.map((c) => (
                    <span key={c.label} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700">
                      {c.label} · {c.count}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 overflow-hidden">
                <p className="px-4 py-2 text-xs font-semibold text-gray-700 bg-gray-50 border-b border-gray-100">Fix 1 · Pricing page headline</p>
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-red-600">Now</p>
                  <p className="mt-1 text-sm text-gray-500 line-through">Simple, transparent pricing</p>
                </div>
                <div className="flex justify-center -my-3 relative z-10">
                  <span className="bg-white border border-gray-200 rounded-full p-1"><ArrowDown className="w-3.5 h-3.5 text-emerald-500" /></span>
                </div>
                <div className="px-4 py-3 bg-emerald-50/70">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">Replace with</p>
                  <p className="mt-1 text-base font-semibold text-emerald-900">Start free. Upgrade when you have more than 100 customers.</p>
                </div>
                <p className="px-4 py-2.5 text-xs text-gray-500 border-t border-gray-100">
                  Why: 9 of 14 unhappy visitors chose &ldquo;Pricing unclear&rdquo;. This says exactly when paying starts.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, TrendingDown, TrendingUp } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

// Illustrative numbers (clearly labelled "Example") showing the shape of the in-app check.
const ROWS: { label: string; before: string; after: string; better: boolean; up: boolean }[] = [
  { label: 'Average rating', before: '2.1', after: '3.4', better: true, up: true },
  { label: 'Unhappy (1–2★)', before: '64%', after: '28%', better: true, up: false },
  { label: '“Pricing unclear”', before: '57%', after: '19%', better: true, up: false },
  { label: '“Don’t get what this does”', before: '21%', after: '24%', better: false, up: true },
];

export default function FixCheck() {
  const reduce = useReducedMotion();
  const fade = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, ease, delay },
  });

  return (
    <section id="did-it-work" className="py-24 bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div {...fade(0.1)} className="order-2 lg:order-1">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 shadow-[0_20px_60px_-20px_rgba(16,185,129,0.25)] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-1">
              <p className="text-sm font-semibold text-gray-900">Did the fix work?</p>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Example</span>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              /pricing · 14 days before (28 responses) → 14 days after (25 responses)
            </p>
            <div className="divide-y divide-emerald-100">
              {ROWS.map((r) => {
                const Icon = r.up ? TrendingUp : TrendingDown;
                return (
                  <div key={r.label} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                    <span className="text-gray-600">{r.label}</span>
                    <span className="flex items-center gap-2 tabular-nums text-gray-900">
                      {r.before} <span className="text-gray-400">→</span> <span className="font-semibold">{r.after}</span>
                      <Icon className={`w-4 h-4 ${r.better ? 'text-emerald-600' : 'text-rose-500'}`} aria-label={r.better ? 'better' : 'worse'} />
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[11px] text-gray-400">
              Reacly waits for enough responses on both sides, and says so when the sample is still small.
            </p>
          </div>
        </motion.div>

        <motion.div {...fade()} className="order-1 lg:order-2 text-center lg:text-left">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full mb-5">
            <CheckCircle2 className="w-3.5 h-3.5" /> Did it work?
          </p>
          <h2 className="text-3xl sm:text-[42px] font-bold text-gray-900 tracking-tight leading-[1.1] mb-5">
            Ship the change. <span className="text-emerald-600">Then see if it worked.</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Mark a fix as applied with one click. Reacly compares that page&apos;s ratings and reasons from
            before and after the change, so you know what actually moved the needle, not just what sounded good.
          </p>
          <ul className="space-y-2 text-left max-w-md mx-auto lg:mx-0 text-gray-700">
            <li className="flex gap-2"><span className="text-emerald-500">✓</span> Same page, same question, before vs. after</li>
            <li className="flex gap-2"><span className="text-emerald-500">✓</span> Tracks each reason, not just an average</li>
            <li className="flex gap-2"><span className="text-emerald-500">✓</span> Honest about small samples</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

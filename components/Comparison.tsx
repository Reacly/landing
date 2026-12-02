'use client';

import { motion } from 'motion/react';

// Each tool described by its main job. Qualitative on purpose: no competitor prices or claims
// we can't verify. Many teams happily use more than one of these.
const TOOLS = [
  {
    name: 'Reacly',
    highlight: true,
    answers: 'Why visitors leave without signing up',
    forWho: 'Solo founders and small sites',
    yourTime: 'Read one email a week',
    youGet: 'The exact copy to change, and whether it worked',
  },
  {
    name: 'Hotjar / Clarity',
    answers: 'What visitors did: clicks, scrolls, recordings',
    forWho: 'UX and marketing teams',
    yourTime: 'Watch recordings, read heatmaps',
    youGet: 'Charts and session videos',
  },
  {
    name: 'Canny',
    answers: 'What existing users want built next',
    forWho: 'Product teams with an active user base',
    yourTime: 'Moderate and reply to requests',
    youGet: 'A voted roadmap',
  },
  {
    name: 'Userback',
    answers: 'What’s broken on the page',
    forWho: 'Dev, QA and agency teams',
    yourTime: 'Triage a bug inbox',
    youGet: 'Screenshots and tickets',
  },
] as const;

const ROWS = [
  { key: 'answers', label: 'Answers' },
  { key: 'forWho', label: 'Built for' },
  { key: 'yourTime', label: 'Your time each week' },
  { key: 'youGet', label: 'What you get' },
] as const;

export default function Comparison() {
  return (
    <section id="compare" className="py-24 bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">Where Reacly fits</h2>
          <p className="text-lg text-gray-600">
            Different tools answer different questions. Reacly answers the one that costs you sign-ups:
            <span className="text-gray-900 font-medium"> why did they leave?</span>
          </p>
        </motion.div>

        {/* Desktop: comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden md:block rounded-2xl border border-gray-200 overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/80">
                <th className="w-44 p-4 text-left font-medium text-gray-400" />
                {TOOLS.map((t) => (
                  <th
                    key={t.name}
                    className={`p-4 text-left font-semibold ${'highlight' in t && t.highlight ? 'bg-emerald-50 text-emerald-700 border-x border-emerald-200' : 'text-gray-900'}`}
                  >
                    {t.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {ROWS.map((row) => (
                <tr key={row.key}>
                  <td className="p-4 text-xs font-semibold uppercase tracking-wider text-gray-400 align-top">{row.label}</td>
                  {TOOLS.map((t) => (
                    <td
                      key={t.name}
                      className={`p-4 align-top leading-relaxed ${'highlight' in t && t.highlight ? 'bg-emerald-50/60 text-gray-900 font-medium border-x border-emerald-200' : 'text-gray-600'}`}
                    >
                      {t[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile: one card per tool */}
        <div className="md:hidden space-y-4">
          {TOOLS.map((t) => {
            const hl = 'highlight' in t && t.highlight;
            return (
              <div key={t.name} className={`rounded-xl border p-4 ${hl ? 'border-emerald-300 bg-emerald-50/60' : 'border-gray-200 bg-white'}`}>
                <p className={`font-semibold mb-2 ${hl ? 'text-emerald-700' : 'text-gray-900'}`}>{t.name}</p>
                <dl className="space-y-1.5 text-sm">
                  {ROWS.map((row) => (
                    <div key={row.key} className="grid grid-cols-[110px_1fr] gap-2">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400 pt-0.5">{row.label}</dt>
                      <dd className={hl ? 'text-gray-900' : 'text-gray-600'}>{t[row.key]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already use Clarity or Hotjar? Keep it. It shows you <em>where</em> people drop off. Reacly tells you <em>why</em>.
        </p>
      </div>
    </section>
  );
}

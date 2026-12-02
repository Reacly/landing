'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { usePostHog } from 'posthog-js/react';

export default function Pricing() {
  const posthog = usePostHog();
  const plans = [
    {
      "name": "Free",
      "tagline": "See what's stopping visitors",
      "price": "$0",
      "period": "forever",
      "features": [
        "1 website, 50 responses a month",
        "One-tap reasons on every low rating",
        "Weekly AI email with your top fix",
        "1 full AI audit (all fixes)",
        "“Did it work?” before/after check",
        "Side tab or floating button",
        "Your own questions",
        "Small “Powered by Reacly” badge"
      ],
      "cta": "Get started",
      "highlight": false
    },
    {
      "name": "Starter",
      "tagline": "Fix what's costing you sign-ups",
      "price": "$9",
      "period": "per month",
      "features": [
        "Everything in Free",
        "Unlimited responses",
        "Weekly AI email with all 3 fixes",
        "Run an AI audit any time",
        "Exit-intent on desktop and phones",
        "Inline bar placement",
        "Extra fields: email, NPS, effort, multiple choice",
        "No badge, plus CSV export"
      ],
      "cta": "Get started",
      "highlight": true
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Simple, honest pricing</h2>
          <p className="text-xl text-gray-600">Start free, with a real AI audit included. Upgrade when you want every fix, every week.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto items-stretch">
          {plans.map((plan, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`flex flex-col relative bg-white rounded-xl transition-all duration-300 ${
                plan.highlight 
                  ? 'border-2 border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.2)] md:scale-105 z-10 hover:-translate-y-2' 
                  : 'border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]'
              } p-8`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                  Recommended
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{plan.name}</h3>
                <p className="text-sm font-medium text-gray-500 mb-4 h-5">{plan.tagline}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900 tracking-tight">{plan.price}</span>
                  <span className="text-gray-500 font-medium text-sm">{plan.period}</span>
                </div>
              </div>
              
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                href={`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/sign-up`}
                onClick={() => posthog?.capture('clicked_get_started', { location: 'pricing', plan: plan.name })}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-all active:scale-95 text-center block ${
                  plan.highlight 
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-md' 
                    : 'bg-white hover:bg-gray-50 border border-gray-200 text-gray-900'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="max-w-3xl mx-auto mt-14 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/60 p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6"
        >
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700 mb-2">Founding lifetime deal</p>
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              Starter forever for <span className="text-emerald-600">$49 once</span>
            </h3>
            <p className="text-sm text-gray-600">
              Only for the first 50 founders. No monthly bill, and I&apos;ll help you set it up myself. Pick it on the upgrade page after you sign up.
            </p>
          </div>
          <Link
            href={`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/sign-up`}
            onClick={() => posthog?.capture('clicked_get_started', { location: 'pricing', plan: 'Lifetime' })}
            className="shrink-0 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium transition-all active:scale-95 text-center"
          >
            Claim a founding spot
          </Link>
        </motion.div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Every plan includes one website. Need more? Extra sites are $6/month each:{' '}
          <a href="mailto:hello@reacly.io?subject=More%20sites%20on%20Reacly" className="font-medium text-emerald-700 hover:underline">
            email hello@reacly.io
          </a>{' '}
          and I&apos;ll set them up for you.
        </p>
        <p className="text-center text-sm font-medium text-gray-500 mt-2">
          Cancel or change your monthly plan at any time.
        </p>
      </div>
    </section>
  );
}

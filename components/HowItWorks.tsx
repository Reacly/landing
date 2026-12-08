'use client';

import { motion } from 'motion/react';
import { APP_URL } from '@/lib/site';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Paste one line',
      description: 'Add one script tag to your site, or let us do it for you. Works on Webflow, Framer, WordPress, Shopify and plain HTML.',
      visual: (
        <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-300 overflow-hidden text-nowrap group-hover:-translate-y-1 transition-transform duration-300 shadow-md">
          <span className="text-pink-400">&lt;script</span> <span className="text-blue-300">src=</span><span className="text-green-300">&quot;{APP_URL}/widget.js&quot;</span> <span className="text-blue-300">data-site=</span><span className="text-green-300">&quot;your-id&quot;</span><span className="text-pink-400">&gt;&lt;/script&gt;</span>
        </div>
      )
    },
    {
      number: '02',
      title: 'Visitors tap why they hesitated',
      description: 'As they leave, visitors rate the page in one tap. Unhappy ones pick a reason, like "pricing unclear", without typing a word.',
      visual: (
        <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-[0_1px_3px_rgba(0,0,0,0.08)] h-full flex flex-col justify-center gap-2.5 group-hover:shadow-lg transition-shadow duration-300 relative overflow-hidden">
          <div className="flex justify-center gap-1.5">
            {['😞', '😐', '🙂', '😊', '🤩'].map((e, i) => (
              <div key={e} className={`w-8 h-8 rounded-full flex items-center justify-center text-base border transition-transform group-hover:-translate-y-0.5 ${i === 0 ? 'bg-emerald-100 border-emerald-300 ring-1 ring-emerald-500' : 'bg-gray-50 border-gray-100'}`}>{e}</div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-1">
            {['💰 Pricing unclear', '🤔 Don’t get it', '🧩 Missing feature'].map((r, i) => (
              <span key={r} className={`text-[10px] px-2 py-0.5 rounded-full border ${i === 0 ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-200 text-gray-600'}`}>{r}</span>
            ))}
          </div>
        </div>
      )
    },
    {
      number: '03',
      title: 'Get the fix, then check it worked',
      description: 'Every week the AI reads those answers and your live page, and emails the exact copy to change. Mark it applied and Reacly shows if things improved.',
      visual: (
        <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-[0_1px_3px_rgba(0,0,0,0.08)] h-full flex flex-col justify-center gap-2 group-hover:-translate-y-1 transition-transform duration-300 text-left">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-wider text-red-500">Now</p>
            <p className="text-[11px] text-gray-400 line-through truncate">Simple, transparent pricing</p>
          </div>
          <div className="rounded-md bg-emerald-50 px-2 py-1">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-emerald-700">Replace with</p>
            <p className="text-[11px] font-semibold text-emerald-900 truncate">Start free. Pay after 100 customers.</p>
          </div>
          <p className="text-[10px] text-gray-500">Avg rating <span className="font-semibold text-gray-700">2.1 → 3.4</span> <span className="text-emerald-600">↑</span> since the change</p>
        </div>
      )
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gray-50 border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center md:text-left mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">From one script tag to the sentence to change</h2>
          <p className="text-gray-600 max-w-2xl text-lg">No developer, no dashboard to babysit. Three steps, and the answer lands in your inbox.</p>
        </motion.div>
        
        <div className="relative">
          {/* Connecting Line (hidden on mobile) */}
          <div className="hidden md:block absolute top-20 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-emerald-100 via-emerald-300 to-emerald-100 -z-10 opacity-50"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col gap-6 group cursor-default"
              >
                <div className="h-40 rounded-xl bg-white p-4 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] flex flex-col justify-center relative overflow-hidden group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group-hover:-translate-y-1">
                  {step.visual}
                </div>
                <div className="pr-4">
                  <div className="text-xs font-bold font-mono tracking-widest text-emerald-600 mb-3 bg-emerald-50 inline-block px-2 py-1 rounded">STEP {step.number}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight group-hover:text-emerald-500 transition-colors">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

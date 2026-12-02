'use client';

import { Code2, MousePointerClick, Mail, ScanSearch, Smartphone, LineChart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Features() {
  const features = [
    {
      title: 'One-tap reasons',
      description: 'Unhappy visitors pick why they hesitated: pricing unclear, didn’t get it, missing a feature, something broke. No essay required: one tap and they’re done.',
      icon: MousePointerClick
    },
    {
      title: 'Reads your live page',
      description: 'The audit reads the headline, buttons and copy on your page with the most friction, so fixes quote your current text word for word.',
      icon: ScanSearch
    },
    {
      title: 'Copy fixes in your inbox',
      description: 'Every week, on the day you pick, an email with the exact replacement copy. Free shows the top fix; paid plans get all three plus on-demand audits.',
      icon: Mail
    },
    {
      title: 'Know if it worked',
      description: 'Mark a fix as applied and Reacly compares that page before and after: ratings, unhappy share and each reason.',
      icon: LineChart
    },
    {
      title: 'Catches leavers on phones too',
      description: 'Exit-intent on desktop, plus phone-friendly signals: a quick scroll back up, or coming back after switching apps. Never in the first seconds.',
      icon: Smartphone
    },
    {
      title: 'One line, under 7 KB',
      description: 'A single script tag, about 6.5 KB gzipped, loaded asynchronously. No cookies, no build step. Paste it anywhere HTML is accepted.',
      icon: Code2
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-50/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30 -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Built for founders with no time for dashboards</h2>
          <p className="text-xl text-gray-600">No session recordings to watch, no bug inbox to triage. Just what&apos;s stopping visitors, and what to change.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.12 }}
                className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-xl p-8 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-500 mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

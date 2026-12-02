'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { usePostHog } from 'posthog-js/react';
import { useState } from 'react';

// Same one-tap reasons the real widget shows for ratings of 1–3.
const REASONS = ['💰 Pricing unclear', '🤔 Don’t get it', '🧩 Missing a feature', '🐛 Something broke', '👀 Just browsing'];

export default function Hero() {
  const posthog = usePostHog();
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reasons, setReasons] = useState<string[]>([]);

  return (
    <section className="relative overflow-hidden w-full pt-32 pb-20">
      {/* Modern Background Mesh & Floating Elements */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-mesh"></div>
      
      {/* Floating Elements (Background) */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] text-4xl animate-float opacity-40">😞</div>
        <div className="absolute top-40 right-[15%] text-5xl animate-float-delayed opacity-30">🤩</div>
        <div className="absolute bottom-20 left-[40%] text-3xl animate-float opacity-50">😐</div>
        <div className="absolute bottom-40 right-[5%] text-4xl animate-float-delayed opacity-40">👍</div>
        <div className="absolute top-10 right-[40%] w-12 h-12 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-[20%] w-32 h-32 bg-emerald-400 rounded-full blur-3xl opacity-20"></div>
      </div>
      
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-8 relative z-10">
      
      <div className="flex-1 text-center lg:text-left relative">
        {/* <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 mb-8 mx-auto lg:mx-0"
        >
          <div className="pulse-dot"></div>
          <span className="text-sm font-medium text-gray-700">Now in early access</span>
        </motion.div> */}
        
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-gray-900 tracking-tight leading-[1.1] mb-6"
        >
          Find out why visitors leave, <span className="text-emerald-500">and get the exact copy to fix it</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
        >
          Visitors tap the reason they hesitated as they leave. Every week, Reacly&apos;s AI reads their answers <em className="not-italic font-medium text-gray-800">and your live page</em>, then emails you the replacement headline, button or pricing line to paste in.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
        >
          <Link 
            href={`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/sign-up`} 
            onClick={() => posthog?.capture('clicked_get_started', { location: 'hero' })}
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3.5 rounded-lg font-medium transition-transform hover:scale-[1.02] active:scale-95 text-center text-lg shadow-sm"
          >
            Get Started
          </Link>
          <Link href="#how-it-works" className="w-full sm:w-auto px-6 py-3.5 text-gray-600 hover:text-gray-900 font-medium transition-colors inline-flex items-center justify-center gap-2 group">
            See how it works
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-6 text-sm text-gray-500"
        >
          Free plan · One script tag, under 7 KB · No cookies · Built by one indie developer
        </motion.p>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 w-full max-w-lg lg:max-w-none hidden md:block relative z-10"
      >
        <div className="relative rounded-2xl glass-panel aspect-[4/3] flex flex-col overflow-hidden group">
          {/* Mock Browser Header */}
          <div className="h-12 border-b border-white/20 bg-white/40 flex items-center px-4 gap-2 backdrop-blur-md">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="ml-4 flex-1 max-w-xs h-6 bg-white/60 border border-white/40 rounded-md flex items-center px-2">
              <span className="text-[10px] text-gray-500 font-mono tracking-wider">acme.co/pricing</span>
            </div>
          </div>
          
          {/* Mock customer page: a pricing page with Reacly's exit popup */}
          <div className="flex-1 bg-gray-50 relative overflow-hidden p-6 sm:p-8">
            <div className="text-center mb-6">
              <div className="h-4 w-48 bg-gray-300/80 rounded mx-auto mb-2"></div>
              <div className="h-2.5 w-64 bg-gray-200 rounded mx-auto"></div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`bg-white rounded-xl border p-3 ${i === 1 ? 'border-emerald-300 shadow-sm' : 'border-gray-200'}`}>
                  <div className="h-2.5 w-12 bg-gray-200 rounded mb-2"></div>
                  <div className="h-5 w-10 bg-gray-300/80 rounded mb-3"></div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 bg-gray-100 rounded"></div>
                    <div className="h-1.5 bg-gray-100 rounded w-5/6"></div>
                    <div className="h-1.5 bg-gray-100 rounded w-4/6"></div>
                  </div>
                  <div className={`mt-3 h-5 rounded-md ${i === 1 ? 'bg-emerald-200' : 'bg-gray-100'}`}></div>
                </div>
              ))}
            </div>
            <div className="absolute inset-0 bg-gray-900/10"></div>
          </div>

          {/* Exit-intent popup mockup (interactive) */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
            className="absolute bottom-6 right-6 w-80 z-50 bg-white rounded-xl shadow-[0_12px_40px_rgb(0,0,0,0.12)] border border-gray-100 p-4 transform transition-transform hover:-translate-y-1 hover:shadow-[0_16px_50px_rgb(0,0,0,0.16)] duration-300"
          >
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-6 text-center"
              >
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl mx-auto mb-3">✓</div>
                <p className="font-semibold text-gray-900">Thanks! That helps a lot.</p>
                <p className="text-xs text-gray-500 mt-1">This answer goes into next week&apos;s AI audit.</p>
              </motion.div>
            ) : (
              <>
                <p className="text-sm font-semibold text-gray-800 mb-3">What&apos;s stopping you from signing up today?</p>
                <div className="flex justify-between gap-1 mb-3">
                  {['😞', '😐', '🙂', '😊', '🤩'].map((emoji, i) => (
                    <button
                      key={emoji}
                      onClick={() => { setSelectedRating(i + 1); setReasons([]); }}
                      aria-label={`Rate ${i + 1} of 5`}
                      className={`w-11 h-11 rounded-full border transition-all flex items-center justify-center text-xl duration-200 ${selectedRating === i + 1 ? 'bg-emerald-100 border-emerald-300 ring-2 ring-emerald-500 ring-offset-2 scale-110' : 'bg-gray-50 border-gray-100 hover:bg-gray-100'}`}
                    >{emoji}</button>
                  ))}
                </div>
                {selectedRating === null && (
                  <p className="text-[11px] text-gray-400 text-center">Try it: tap a face</p>
                )}
                {selectedRating !== null && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="overflow-hidden">
                    {selectedRating <= 3 && (
                      <div className="mb-3">
                        <p className="text-[11px] font-medium text-gray-500 mb-1.5">What held you back?</p>
                        <div className="flex flex-wrap gap-1.5">
                          {REASONS.map((reason) => {
                            const on = reasons.includes(reason);
                            return (
                              <button
                                key={reason}
                                onClick={() => setReasons((r) => on ? r.filter((x) => x !== reason) : [...r, reason])}
                                className={`text-[11px] px-2 py-1 rounded-full border transition-colors ${on ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-200 text-gray-600 hover:border-emerald-300'}`}
                              >{reason}</button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    <button onClick={() => setIsSubmitted(true)} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg py-2 text-sm font-medium transition-colors active:scale-95 duration-150">Send</button>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </motion.div>
      </div>
    </section>
  );
}

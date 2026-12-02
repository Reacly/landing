'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Faq() {
  const faqs = [
    {
      question: "How is this different from Hotjar or Microsoft Clarity?",
      answer: "Heatmaps and recordings show what visitors did: where they scrolled and where they left. Reacly asks why, in one tap, then writes the copy change to fix it. They work well together: Clarity finds the leaky page, Reacly tells you what to change on it."
    },
    {
      question: "Will Reacly slow down my website?",
      answer: "No. The widget is about 6.5 KB gzipped and loads asynchronously, after your page has rendered, so it doesn't block your content."
    },
    {
      question: "Does it use cookies or collect personal data?",
      answer: "The widget sets no cookies and doesn't fingerprint visitors. It stores one timestamp in the browser so the same visitor isn't asked again too soon. Answers include the page, device type and referrer, but no name or email unless the visitor chooses to type it."
    },
    {
      question: "What does the AI actually look at?",
      answer: "The last week's ratings, one-tap reasons and comments, plus the public text of your page with the most friction (headings, buttons and visible copy). It only reads pages on your own domain, and every suggestion links back to what visitors said."
    },
    // {
    //   question: "Does it work with Content Security Policy (CSP)?",
    //   answer: "Yes. We provide the exact CSP directives to whitelist. Works with strict CSP setups."
    // },
    {
      question: "How many responses do I need before the AI audit is useful?",
      answer: "At least 5 from the last 7 days. Until then, the dashboard shows your progress and a sample audit, so you know exactly what you'll get. With 20+ responses a month the patterns get much clearer."
    },
    {
      question: "Does it work on phones?",
      answer: "Yes. Phones have no mouse to leave with, so Reacly watches for a quick scroll back up or a return after switching apps, with a short fallback timer. It never pops up in the first few seconds."
    },
    {
      question: "My site is a React or Vite app. Will the audit still work?",
      answer: "Yes, with one difference. If your page's text is built in the browser, Reacly can only read its title and description, and the audit tells you so. Pre-rendered pages (Next.js, Webflow, Framer, WordPress and most builders) are read in full."
    },
    {
      question: "Can I change what the widget asks?",
      answer: "Yes. Write your own question, pick where it appears and when, and add your own follow-up questions. The rating and one-tap reasons are always on because the audit relies on them. Extra fields like email, NPS and effort are on paid plans."
    },
    {
      question: "How do I get started?",
      answer: "Create a free account, add your website, and paste the one-line widget snippet into your site."
    },
    {
      question: "Do I need a developer to install this?",
      answer: "No. You paste one script tag. If you can edit your website's HTML (or paste into Webflow/Framer/WordPress), you're good to go."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-gray-50/50 border-t border-gray-100 overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">Questions founders ask</h2>
        </motion.div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border border-gray-200 rounded-xl overflow-hidden bg-white hover:border-gray-300 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between focus:outline-none text-left"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                <span className="flex-shrink-0 text-gray-400">
                  <svg 
                    className={`w-5 h-5 transition-transform duration-200 ${openIndex === index ? 'rotate-180 text-emerald-500' : ''}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-5 pt-1 text-gray-600 text-sm leading-relaxed border-t border-gray-100 mt-1">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

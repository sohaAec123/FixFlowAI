import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    question: 'How does FixFlow AI prioritize reported issues?',
    answer: 'FixFlow AI inspects every report — photos, text, and optional sensor data — to detect what the issue is, where it is, and how severe the risk is. It then classifies the issue type and assigns a priority (P0–P3) with a matching SLA deadline, so critical hazards never wait behind routine maintenance.'
  },
  {
    question: 'How does SLA monitoring and escalation work?',
    answer: 'Each priority has a target resolution time. FixFlow tracks the clock from dispatch, alerts assigned technicians as deadlines approach, and automatically escalates overdue issues to supervisors and managers until someone takes ownership.'
  },
  {
    question: 'How do people report an issue?',
    answer: 'Any way you like — mobile app, web portal, WhatsApp, email, or a quick scan-to-report QR code. Attach photos or a voice note and FixFlow does the rest. Reports can even be submitted without an internet connection and sync automatically once back online.'
  },
  {
    question: 'Can FixFlow AI integrate with our existing systems?',
    answer: 'Yes. FixFlow connects to your CMMS/FM systems, Slack, Microsoft Teams, email, and WhatsApp out of the box. Enterprise plans include custom integrations with platforms like SAP and ServiceNow.'
  },
  {
    question: 'Is our facility data secure, and can we deploy on-premise?',
    answer: 'FixFlow adheres to SOC2 Type II standards, and all report data is encrypted at rest and in transit. Enterprise customers can deploy fully air-gapped inside their own VPC or on-premise infrastructure.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-20 bg-[#06090E] border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-slate-300 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400" /> Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Everything You Need to Know
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-xl border border-white/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-bold text-white text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-400 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-slate-400 text-xs sm:text-sm leading-relaxed border-t border-white/5 pt-3 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

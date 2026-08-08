import React from 'react';
import { 
  FileText, 
  Search, 
  UserCheck, 
  ShieldCheck, 
  CheckCircle2, 
  Zap
} from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: FileText,
    title: 'Report in 30 Seconds',
    description: 'Anyone can submit an issue from web, mobile, WhatsApp, or email — with text, photos, or voice notes. No forms, no phone calls.',
    tag: '30s Setup'
  },
  {
    step: '02',
    icon: Search,
    title: 'AI Analyzes & Prioritizes',
    description: 'AI inspects photos and descriptions, detects the issue, classifies its type, and assigns priority and SLA instantly.',
    tag: 'Instant Triage'
  },
  {
    step: '03',
    icon: UserCheck,
    title: 'Assign & Dispatch',
    description: 'The right team or technician is dispatched with location, skill match, and parts — automatically and in real time.',
    tag: 'Auto Dispatch'
  },
  {
    step: '04',
    icon: ShieldCheck,
    title: 'Resolve & Escalate',
    description: 'FixFlow monitors SLA, verifies completion with photo proof, and escalates any delay to the next level automatically.',
    tag: 'SLA Enforced'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-[#06090F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" /> Autonomous Workflow
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            How FixFlow AI Resolves Issues in 4 Steps
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From issue report to verified resolution — automatically.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-white/10 relative flex flex-col justify-between group hover:border-emerald-500/40 transition-all duration-300"
              >
                <div>
                  {/* Step Number & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold font-mono text-emerald-400/40 group-hover:text-emerald-400 transition-colors">
                      {s.step}
                    </span>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">
                      {s.tag}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {s.title}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed">
                    {s.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Autonomous Workflow
                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { TrendingUp, ShieldCheck, Zap, Clock } from 'lucide-react';

const STATS = [
  {
    value: '10,000,000+',
    label: 'Issues Resolved',
    desc: 'Across facilities, campuses & retail sites',
    icon: Zap,
    color: 'text-emerald-400'
  },
  {
    value: '99.4%',
    label: 'SLA Compliance',
    desc: 'Verified against 24/7 resolution monitoring',
    icon: ShieldCheck,
    color: 'text-cyan-400'
  },
  {
    value: '4.2x',
    label: 'Faster Resolution',
    desc: 'Ops teams spend 85% less time on triage',
    icon: TrendingUp,
    color: 'text-purple-400'
  },
  {
    value: '< 2 min',
    label: 'Mean Time to Triage',
    desc: 'From issue report to task assignment',
    icon: Clock,
    color: 'text-amber-400'
  }
];

export default function StatsBanner() {
  return (
    <section className="py-16 bg-[#080D17] border-y border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-white/5 space-y-2 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className={`text-3xl sm:text-4xl font-extrabold font-mono tracking-tight ${stat.color}`}>
                    {stat.value}
                  </span>
                  <div className="p-2 rounded-lg bg-white/5 text-slate-300">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h4 className="text-base font-bold text-white font-sans pt-1">
                  {stat.label}
                </h4>

                <p className="text-xs text-slate-400">
                  {stat.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

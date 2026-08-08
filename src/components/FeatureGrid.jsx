import React from 'react';
import { 
  Zap, 
  Camera, 
  UserCheck, 
  Clock, 
  AlertTriangle, 
  BarChart3, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    badge: 'Real-time',
    color: 'from-emerald-500 to-teal-500',
    title: 'AI Issue Triage & Classification',
    description: 'Analyzes every report the moment it arrives — photos, text, and sensor data — detects what the issue is, and assigns a severity-based priority score instantly.'
  },
  {
    icon: Camera,
    badge: 'Multimodal',
    color: 'from-cyan-500 to-blue-500',
    title: 'Photo & Text Analysis',
    description: 'Multimodal AI reads images and descriptions to spot water damage, exposed wiring, and equipment faults — no manual categorization required.'
  },
  {
    icon: UserCheck,
    badge: 'Smart Dispatch',
    color: 'from-purple-500 to-indigo-500',
    title: 'Intelligent Task Assignment',
    description: 'Routes every work order to the right team or technician based on skill, location, and current workload — before anyone picks up the phone.'
  },
  {
    icon: Clock,
    badge: 'SLA Tracking',
    color: 'from-amber-500 to-orange-500',
    title: 'SLA Monitoring & Alerts',
    description: 'Sets a resolution deadline for every priority level, alerts technicians as the clock ticks, and warns supervisors before a breach happens.'
  },
  {
    icon: AlertTriangle,
    badge: 'Auto-Escalation',
    color: 'from-rose-500 to-pink-500',
    title: 'Automatic Escalation',
    description: 'Overdue issues are escalated automatically up the chain of command — until someone takes ownership and moves the work forward.'
  },
  {
    icon: BarChart3,
    badge: 'Insights',
    color: 'from-emerald-400 to-cyan-400',
    title: 'Ops Analytics & Reports',
    description: 'Live dashboards surface response times, SLA compliance, and recurring issue trends across every site, category, and team.'
  }
];

export default function FeatureGrid() {
  return (
    <section id="features" className="py-24 bg-[#080B11] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Autonomous Operations
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Purpose-Built for Facility &amp; Operations Teams
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Replace manual issue logging and spreadsheet triage with an AI agent that reports, prioritizes, assigns, and tracks every issue to resolution.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="glass-card p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Subtle top glow line */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} p-[1px] shadow-lg`}>
                      <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>

                    <span className="text-[11px] font-semibold font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {feature.badge}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white flex items-center gap-1 group-hover:text-emerald-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 group-hover:text-slate-200">
                  <span className="font-mono">Ops module 0{idx + 1}</span>
                  <ArrowUpRight className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

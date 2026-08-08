import React, { useState } from 'react';
import { Check, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [issueCount, setIssueCount] = useState(200);

  const hoursSavedPerIssue = 0.6; // avg hours saved per reported issue
  const hourlyRate = 45; // $45/hr ops staff cost
  const totalSavings = Math.round(issueCount * hoursSavedPerIssue * hourlyRate);

  return (
    <section id="pricing" className="py-24 bg-[#080B11] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" /> Predictable Pricing
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Simple Pricing for Operations Teams
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Start free for small facilities. Upgrade for unlimited AI triage, SLA enforcement, and auto-escalation.
          </p>

          {/* Billing Toggle */}
          <div className="pt-4 flex items-center justify-center gap-4">
            <span className={`text-sm font-semibold ${!annual ? 'text-white' : 'text-slate-400'}`}>
              Monthly Billing
            </span>

            <button
              onClick={() => setAnnual(!annual)}
              className="w-14 h-8 rounded-full bg-slate-900 border border-white/20 p-1 transition-colors relative"
            >
              <div
                className={`w-6 h-6 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-transform ${
                  annual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>

            <span className={`text-sm font-semibold flex items-center gap-1.5 ${annual ? 'text-white' : 'text-slate-400'}`}>
              Annual Billing
              <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full">
                SAVE 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
          
          {/* Tier 1: Starter */}
          <div className="glass-card p-8 rounded-2xl border border-white/10 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Starter / Free</h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">Small Facilities</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Perfect for small facilities and single-site teams trying out AI-powered issue triage.
              </p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white font-mono">$0</span>
                <span className="text-xs text-slate-400">/ forever free</span>
              </div>

              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Up to 50 issues / month</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Web portal &amp; email reporting</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Basic AI classification &amp; priority scoring</span>
                </li>
                <li className="flex items-center gap-2 text-slate-500">
                  <span>— SLA monitoring &amp; auto-escalation (Pro tier)</span>
                </li>
              </ul>
            </div>

            <Link
              to="/demo"
              className="w-full py-3 rounded-xl bg-slate-900 border border-white/10 hover:bg-slate-800 text-white font-bold text-xs text-center block transition-colors"
            >
              Get Started Free
            </Link>
          </div>

          {/* Tier 2: Pro (POPULAR) */}
          <div className="glass-card p-8 rounded-2xl border-2 border-emerald-500/60 bg-gradient-to-b from-emerald-950/20 via-slate-900/90 to-slate-950 flex flex-col justify-between space-y-6 relative shadow-2xl shadow-emerald-500/10">
            
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-extrabold text-[10px] tracking-wider uppercase shadow-md">
              Most Popular
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 pt-2">
                <h3 className="text-xl font-bold text-white flex items-center gap-1.5">
                  FixFlow Pro <Sparkles className="w-4 h-4 text-emerald-400" />
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold">Facilities</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Complete AI operations suite for growing facilities and multi-team operations.
              </p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white font-mono">
                  ${annual ? '39' : '49'}
                </span>
                <span className="text-xs text-slate-400">/ location / month</span>
              </div>

              <ul className="space-y-3 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="font-semibold text-white">Unlimited AI issue triage</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Photo, text &amp; voice report analysis</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>SLA monitoring with auto-escalation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>WhatsApp, Slack &amp; email alerts</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Live dashboards &amp; compliance reports</span>
                </li>
              </ul>
            </div>

            <Link
              to="/demo"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-extrabold text-xs text-center block shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-all"
            >
              Start 14-Day Free Pro Trial →
            </Link>
          </div>

          {/* Tier 3: Enterprise */}
          <div className="glass-card p-8 rounded-2xl border border-white/10 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Enterprise</h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">Custom</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Dedicated infrastructure, custom CMMS integrations, and on-premise deployments for large portfolios.
              </p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-extrabold text-white font-mono">Custom</span>
              </div>

              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>On-Premise / VPC Deployment</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>SOC2 Type II &amp; HIPAA Compliance</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Native CMMS &amp; FM System Integrations</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>24/7 Dedicated Operations Success Manager</span>
                </li>
              </ul>
            </div>

            <a
              href="mailto:enterprise@fixflow.ai"
              className="w-full py-3 rounded-xl bg-slate-900 border border-white/10 hover:bg-slate-800 text-white font-bold text-xs text-center block transition-colors"
            >
              Contact Enterprise Sales
            </a>
          </div>

        </div>

        {/* Interactive ROI Calculator Card */}
        <div className="max-w-4xl mx-auto glass-panel p-8 rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-md">
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                ⚡ Interactive ROI Estimator
              </span>
              <h3 className="text-2xl font-bold text-white">
                How much will AI triage save you?
              </h3>
              <p className="text-xs text-slate-400">
                Adjust your monthly issue volume to estimate hours saved by automated triage and dispatch.
              </p>

              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs text-slate-300 font-semibold">
                  <span>Monthly Issues: <strong className="text-emerald-400">{issueCount}</strong></span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="5000"
                  value={issueCount}
                  onChange={(e) => setIssueCount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
              </div>
            </div>

            <div className="p-6 rounded-xl bg-slate-950 border border-white/10 text-center min-w-[240px] space-y-1">
              <span className="text-xs text-slate-400 uppercase font-mono">Estimated Monthly Value Saved</span>
              <div className="text-3xl font-extrabold text-emerald-400 font-mono">
                ${totalSavings.toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-500 block pt-1">
                Based on ~{Math.round(issueCount * hoursSavedPerIssue)} hours of triage saved/mo
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

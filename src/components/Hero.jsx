import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Wrench, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Play, 
  RefreshCw, 
  ShieldCheck, 
  Camera, 
  MapPin, 
  Zap, 
  Droplets
} from 'lucide-react';

export default function Hero() {
  const [fixingState, setFixingState] = useState('idle'); // 'idle' | 'analyzing' | 'classifying' | 'dispatching' | 'resolved'
  const [activeStep, setActiveStep] = useState(0);

  const runFixAnimation = () => {
    if (fixingState !== 'idle' && fixingState !== 'resolved') return;
    setFixingState('analyzing');
    setActiveStep(1);

    setTimeout(() => {
      setFixingState('classifying');
      setActiveStep(2);
    }, 1200);

    setTimeout(() => {
      setFixingState('dispatching');
      setActiveStep(3);
    }, 2400);

    setTimeout(() => {
      setFixingState('resolved');
      setActiveStep(4);
    }, 3600);
  };

  const resetAnimation = () => {
    setFixingState('idle');
    setActiveStep(0);
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-grid-pattern bg-radial-gradient">
      
      {/* Background Neon Blurs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[250px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all duration-300 shadow-inner group">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Introducing FixFlow AI — Autonomous Operations Agent
            </span>
            <span className="text-emerald-400 group-hover:translate-x-0.5 transition-transform">→</span>
          </div>
        </div>

        {/* Hero Title & Description */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] font-sans">
            Facility issues shouldn't wait.{' '}
            <span className="text-gradient-emerald block mt-1">
              FixFlow AI resolves them instantly.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-sans">
            The autonomous operations agent for facility &amp; ops teams. Report water leaks, electrical hazards, and maintenance issues with text or photos — AI analyzes, prioritizes, assigns tasks, monitors SLA, and escalates if delayed.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/report"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-black font-bold text-base hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <Sparkles className="w-5 h-5 text-black" />
              Report an Issue
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900/80 border border-white/10 text-slate-200 font-semibold text-base hover:bg-slate-800 hover:border-white/20 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Wrench className="w-5 h-5 text-slate-400" />
              See Workflow
            </a>
          </div>

          {/* Trust badges */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> SLA Enforcement &amp; Auto-Escalation</span>
            <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-cyan-400" /> Photo &amp; Text Issue Analysis</span>
            <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-amber-400" /> &lt;2 min Mean Time to Triage</span>
          </div>
        </div>

        {/* Live Interactive Hero Demo Box */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="rounded-2xl glass-panel p-2 shadow-2xl shadow-black/80 border border-white/10 relative">
            
            {/* Demo Top Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-950/60 rounded-t-xl">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400 ml-3 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  Main Building — <span className="text-rose-400 font-semibold">1 New Issue Report</span>
                </span>
              </div>

              {/* Action Trigger Button inside Demo */}
              <div className="flex items-center gap-2">
                {fixingState === 'resolved' ? (
                  <button
                    onClick={resetAnimation}
                    className="px-3 py-1 text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md border border-white/10 flex items-center gap-1.5 transition-colors"
                  >
                    <RefreshCw className="w-3 h-3 text-slate-400" /> Reset Demo
                  </button>
                ) : (
                  <button
                    onClick={runFixAnimation}
                    disabled={fixingState !== 'idle'}
                    className={`px-3 py-1 text-xs font-mono rounded-md border transition-all flex items-center gap-1.5 shadow-sm ${
                      fixingState === 'idle'
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-black font-semibold border-emerald-400 shadow-emerald-500/20'
                        : 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300 animate-pulse'
                    }`}
                  >
                    {fixingState === 'idle' ? (
                      <>
                        <Play className="w-3 h-3 fill-black" /> Run FixFlow AI
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin text-emerald-400" /> Analyzing...
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Split View: Reported Issue vs AI Resolution */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10 bg-slate-950/90 font-mono text-xs overflow-hidden">
              
              {/* Column 1: Reported Issue */}
              <div className="p-4 space-y-2 relative">
                <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/5 pb-2 mb-3">
                  <span className="flex items-center gap-1 text-rose-400 font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" /> REPORTED ISSUE
                  </span>
                  <span className="text-[10px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded border border-rose-500/20">
                    OPEN • P1 HIGH
                  </span>
                </div>

                {/* Issue Photo Placeholder */}
                <div className="rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center py-4 gap-2 text-slate-500">
                  <Camera className="w-4 h-4 text-cyan-400" />
                  <span className="text-[10px] font-mono">photo_leak_lobby.jpg</span>
                </div>

                <div className="space-y-1 text-slate-300 leading-relaxed">
                  <p><span className="text-purple-400">Water leakage</span> from ceiling above reception desk.</p>
                  <p className="pl-2 text-slate-500">📍 2nd Floor, East Wing — Main Building</p>
                  <p className="pl-2 text-slate-500">🕒 Reported 09:14 • Assigned SLA: 4h</p>
                </div>

                {/* Priority Banner */}
                <div className="mt-4 p-3 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 text-[11px] space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-rose-400">
                    <Droplets className="w-3.5 h-3.5" /> Plumbing Issue • Priority P1
                  </div>
                  <p className="text-slate-400 text-[10px] font-mono">
                    Risk: ceiling damage / electrical contact — high
                  </p>
                </div>
              </div>

              {/* Column 2: AI Resolution */}
              <div className="p-4 space-y-2 relative bg-slate-950/50">
                <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-white/5 pb-2 mb-3">
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <Sparkles className="w-3.5 h-3.5" /> FIXFLOW AI RESOLUTION
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                    fixingState === 'resolved'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {fixingState === 'resolved' ? 'RESOLVED' : 'AWAITING REPORT'}
                  </span>
                </div>

                {fixingState === 'idle' ? (
                  <div className="h-44 flex flex-col items-center justify-center text-center p-4 space-y-2 text-slate-500">
                    <Zap className="w-8 h-8 text-slate-700" />
                    <p className="text-xs">Click <span className="text-emerald-400 font-semibold">"Run FixFlow AI"</span> above to see the issue analyzed, prioritized, and dispatched automatically.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    
                    {/* Diagnostic Progress Timeline */}
                    <div className="space-y-1.5 text-[11px]">
                      <div className={`flex items-center gap-2 ${activeStep >= 1 ? 'text-emerald-400' : 'text-slate-600'}`}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Photo &amp; text analyzed — leak detected</span>
                      </div>
                      <div className={`flex items-center gap-2 ${activeStep >= 2 ? 'text-emerald-400' : 'text-slate-600'}`}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Classified: Plumbing • Priority P1 • SLA 4h</span>
                      </div>
                      <div className={`flex items-center gap-2 ${activeStep >= 3 ? 'text-emerald-400' : 'text-slate-600'}`}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Technician dispatched — ETA 35 min</span>
                      </div>
                    </div>

                    {/* Work Order Card */}
                    {activeStep >= 2 && (
                      <div className="p-2.5 rounded bg-emerald-950/20 border border-emerald-500/30 text-emerald-200 text-[11px] leading-relaxed space-y-0.5 animate-fadeIn">
                        <p className="text-slate-500">// FixFlow AI Generated Work Order:</p>
                        <p><span className="text-purple-400">WO-4821</span> • Plumbing — Lobby Ceiling</p>
                        <p className="text-emerald-400 font-bold bg-emerald-500/20 px-1 py-0.5 border-l-2 border-emerald-400">
                          Assigned: J. Alvarez (Plumbing) • Water supply shut off
                        </p>
                        <p><span className="text-purple-400">SLA</span> 4h • Started 09:14 • <span className="text-cyan-400">On track</span></p>
                      </div>
                    )}

                    {fixingState === 'resolved' && (
                      <div className="p-2 rounded bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-300 font-sans">
                        <span className="flex items-center gap-1.5 font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" /> WO-4821 Resolved • SLA Met • Photo verified
                        </span>
                        <Link to="/demo" className="text-cyan-400 hover:underline text-[11px] font-bold">
                          View Report →
                        </Link>
                      </div>
                    )}

                  </div>
                )}

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

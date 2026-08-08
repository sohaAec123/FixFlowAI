import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function AnalysisPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-[#080B11] pt-10 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-emerald-400 font-mono transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Overview
          </Link>
        </div>

        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> AI Analysis
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Report received
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            FixFlow AI is analyzing your report{' '}
            <span className="text-emerald-400 font-mono font-semibold">#{id}</span>.
          </p>
        </div>

        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 text-center space-y-3">
          <Sparkles className="w-8 h-8 text-emerald-400 mx-auto" />
          <p className="text-slate-300 text-sm">
            Your report has been submitted successfully. Priority, SLA, and task assignment will appear here shortly.
          </p>
          <p className="text-xs font-mono text-slate-500">Report ID: {id}</p>
        </div>

      </div>
    </div>
  );
}

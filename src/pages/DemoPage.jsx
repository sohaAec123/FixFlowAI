import React, { useState } from 'react';
import InteractiveFixDemo from '../components/InteractiveFixDemo';
import { Sparkles, Code2, ShieldCheck, Play, ArrowLeft, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DemoPage() {
  const [customInput, setCustomInput] = useState(`// Paste or write any buggy code snippet here:
function calculateDiscount(price, discount) {
  // Bug: NaN when discount is undefined
  return price - (price * discount);
}`);

  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAnalyzeCustom = () => {
    setLoading(true);
    setAnalyzed(false);
    setTimeout(() => {
      setLoading(false);
      setAnalyzed(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#080B11] pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header navigation back link */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-emerald-400 font-mono transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Overview
          </Link>
        </div>

        {/* Demo Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> FixFlow Live Playground
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Autonomous Code Repair Studio
          </h1>
          <p className="text-slate-400 text-base">
            Test pre-configured production bug scenarios or type a custom JavaScript/TypeScript function to simulate AI AST synthesis.
          </p>
        </div>

        {/* Preset Scenarios Component */}
        <InteractiveFixDemo />

        {/* Custom Code Sandbox Card */}
        <div className="max-w-5xl mx-auto glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">Custom Code Tester</h2>
            </div>

            <button
              onClick={handleAnalyzeCustom}
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs flex items-center gap-2 shadow-md shadow-emerald-500/20 transition-all"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Synthesizing Guard...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-black" /> Run Custom Fix
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Input Code */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-400 flex items-center justify-between">
                <span>Input Code (JavaScript / TypeScript):</span>
                <span className="text-[10px] text-slate-500">Editable</span>
              </label>
              <textarea
                rows={8}
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                className="w-full p-4 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            {/* AI Synthesized Output */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-400 flex items-center justify-between">
                <span>FixFlow AI Output:</span>
                <span className="text-[10px] text-emerald-400 font-bold">
                  {analyzed ? 'Verified Patch' : 'Waiting Input'}
                </span>
              </label>

              <div className="w-full h-[180px] p-4 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs overflow-y-auto">
                {analyzed ? (
                  <div className="space-y-2 text-emerald-300">
                    <p className="text-slate-500">// FixFlow AI Injected Default Value Fallback:</p>
                    <pre className="text-emerald-400 font-bold bg-emerald-950/40 p-2 rounded border border-emerald-500/30">
{`function calculateDiscount(price = 0, discount = 0) {
  // Safe default params prevent NaN calculation
  const safeDiscount = Math.min(Math.max(discount, 0), 1);
  return price - (price * safeDiscount);
}`}
                    </pre>
                    <div className="pt-2 text-[11px] text-slate-400 flex items-center gap-1.5 font-sans">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>AST Safeguard added • Unit test generated</span>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-600 text-xs">
                    Click "Run Custom Fix" to synthesize patch...
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

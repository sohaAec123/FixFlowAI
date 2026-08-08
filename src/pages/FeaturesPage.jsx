import React from 'react';
import FeatureGrid from '../components/FeatureGrid';
import HowItWorks from '../components/HowItWorks';
import StatsBanner from '../components/StatsBanner';
import { ArrowLeft, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-[#080B11] pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-emerald-400 font-mono transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Overview
          </Link>
        </div>

        {/* Feature Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" /> Technical Deep Dive
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white">
            Autonomous Operations Platform
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Explore how FixFlow AI triages facility issues, dispatches tasks, enforces SLAs, and escalates delays — end to end.
          </p>
        </div>

        <FeatureGrid />
        <HowItWorks />
        <StatsBanner />

      </div>
    </div>
  );
}

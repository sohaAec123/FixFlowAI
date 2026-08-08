import React from 'react';
import Pricing from '../components/Pricing';
import FaqSection from '../components/FaqSection';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#080B11] pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-emerald-400 font-mono transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Overview
          </Link>
        </div>

        <Pricing />
        <FaqSection />

      </div>
    </div>
  );
}

import React from 'react';
import Hero from '../components/Hero';
import InteractiveFixDemo from '../components/InteractiveFixDemo';
import FeatureGrid from '../components/FeatureGrid';
import HowItWorks from '../components/HowItWorks';
import StatsBanner from '../components/StatsBanner';
import Pricing from '../components/Pricing';
import FaqSection from '../components/FaqSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#080B11]">
      <Hero />
      <InteractiveFixDemo />
      <FeatureGrid />
      <HowItWorks />
      <StatsBanner />
      <Pricing />
      <FaqSection />
    </div>
  );
}

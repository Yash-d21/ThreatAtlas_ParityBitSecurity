/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EyeOff, ShieldAlert, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';

interface DarkIntelligenceProps {
  isTab?: boolean;
}

import darkwebImg from '../../darkweb.png';

export function DarkVisual() {
  return (
    <div className="relative w-full h-[320px] sm:h-[360px] md:h-[380px] rounded-2xl overflow-hidden border border-white/15 bg-[#080312] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-center">
      <img 
        src={darkwebImg} 
        alt="Dark Web Surveillance Report" 
        className="w-full h-full object-cover object-top rounded-2xl"
      />
    </div>
  );
}

export function DarkText() {
  return (
    <div className="flex flex-col justify-between min-h-[340px] md:min-h-[360px] py-1">
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-[10px] font-mono font-semibold uppercase tracking-wider mb-2.5">
          <EyeOff className="w-3 h-3" /> Dark Intelligence
        </div>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-sans font-bold text-white tracking-tight leading-[1.15] min-h-[56px] flex items-center">
          Live dark web & marketplace surveillance.
        </h3>
        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mt-2 font-normal min-h-[48px]">
          Deploy live crawlers across thousands of dark web marketplaces and forums to uncover exposed credentials and breach records.
        </p>
      </div>

      <div className="space-y-3 pt-3 border-t border-white/10 mt-auto">
        <div className="flex items-start gap-3">
          <div className="p-1.5 bg-brand-accent/15 text-brand-accent rounded-lg shrink-0 border border-brand-accent/20 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs md:text-sm font-semibold text-white block">Strict Admin & Organisation Scoping</span>
            <span className="text-[11px] md:text-xs text-gray-400 block leading-relaxed mt-0.5">
              Access is restricted strictly to admins and scoped exclusively to organization targets.
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-1.5 bg-brand-accent/15 text-brand-accent rounded-lg shrink-0 border border-brand-accent/20 mt-0.5">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs md:text-sm font-semibold text-white block">Deep Leak & Breach Extraction</span>
            <span className="text-[11px] md:text-xs text-gray-400 block leading-relaxed mt-0.5">
              Surfaces detailed breach records including credential dumps and user activity.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DarkIntelligence({ isTab = false }: DarkIntelligenceProps) {
  const content = (
    <div className={`grid grid-cols-1 ${isTab ? 'md:grid-cols-12 gap-5 md:gap-8' : 'lg:grid-cols-12 gap-8 lg:gap-12'} items-center w-full`}>
      {/* Left Side: Copy */}
      <div className={isTab ? 'md:col-span-5 space-y-3' : 'lg:col-span-7 space-y-6'}>
        <DarkText />
      </div>

      {/* Right Side: Mockup Visual */}
      <div className={isTab ? 'md:col-span-7 flex items-center justify-center w-full mt-6 md:mt-0' : 'lg:col-span-5 space-y-4 flex items-center justify-center w-full'}>
        <DarkVisual />
      </div>
    </div>
  );

  return isTab ? content : (
    <section id="dark-web-intel" className="py-24 bg-brand-dark border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-medium mb-4">
            <EyeOff className="w-3.5 h-3.5" /> Dark Web Intel
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight text-white mb-4">
            Dark Web Surveillance at Scale
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            ATLAS crawlers monitor thousands of dark web marketplaces in real time. Search by name, email, or company to surface exposed credentials, breach records, and attacker activity — restricted to your organisation only.
          </p>
        </div>
        {content}
      </div>
    </section>
  );
}

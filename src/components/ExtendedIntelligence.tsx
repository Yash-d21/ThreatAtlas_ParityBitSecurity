/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Globe, ShieldAlert, CheckCircle, ArrowRight, ExternalLink } from 'lucide-react';

interface ExtendedProps {
  isTab?: boolean;
}

import extendedImg from '../../extended.png';

export function ExtendedVisual() {
  return (
    <div className="relative w-full h-[320px] sm:h-[360px] md:h-[380px] rounded-2xl overflow-hidden border border-white/15 bg-[#080312] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-center">
      <img 
        src={extendedImg} 
        alt="Extended OSINT Crawler Report" 
        className="w-full h-full object-cover object-top rounded-2xl"
      />
    </div>
  );
}

export function ExtendedText() {
  return (
    <div className="flex flex-col justify-between min-h-[340px] md:min-h-[360px] py-1">
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-[10px] font-mono font-semibold uppercase tracking-wider mb-2.5">
          <Search className="w-3 h-3" /> Extended Intelligence
        </div>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-sans font-bold text-white tracking-tight leading-[1.15] min-h-[56px] flex items-center">
          Keyword OSINT crawlers with AI field deduplication.
        </h3>
        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mt-2 font-normal min-h-[48px]">
          Input custom keywords — company names, sector assets, or domains. ATLAS crawlers scrape dark web databases, while fine-tuned AI evaluates fields and prunes duplicates to deliver optimal results.
        </p>
      </div>

      <div className="space-y-3 pt-3 border-t border-white/10 mt-auto">
        <div className="flex items-start gap-3">
          <div className="p-1.5 bg-brand-accent/15 text-brand-accent rounded-lg shrink-0 border border-brand-accent/20 mt-0.5">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs md:text-sm font-semibold text-white block">Fine-Tuned AI Field Deduplication</span>
            <span className="text-[11px] md:text-xs text-gray-400 block leading-relaxed mt-0.5">
              Scrapes across multiple fields and filters out duplicate records automatically.
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-1.5 bg-brand-accent/15 text-brand-accent rounded-lg shrink-0 border border-brand-accent/20 mt-0.5">
            <ExternalLink className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs md:text-sm font-semibold text-white block">Single-Platform Consolidated Workflow</span>
            <span className="text-[11px] md:text-xs text-gray-400 block leading-relaxed mt-0.5">
              Replaces fragmented manual searches by unifying keyword scraping under one roof.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExtendedIntelligence({ isTab = false }: ExtendedProps) {
  const content = (
    <div className={`grid grid-cols-1 ${isTab ? 'md:grid-cols-12 gap-5 md:gap-8' : 'lg:grid-cols-12 gap-8 lg:gap-12'} items-center w-full`}>
      {/* Left Side: Copy */}
      <div className={isTab ? 'md:col-span-5 space-y-3' : 'lg:col-span-7 space-y-6'}>
        <ExtendedText />
      </div>

      {/* Right Side: Mockup Visual */}
      <div className={isTab ? 'md:col-span-7 flex items-center justify-center w-full mt-6 md:mt-0' : 'lg:col-span-5 space-y-4 flex items-center justify-center w-full'}>
        <ExtendedVisual />
      </div>
    </div>
  );

  return isTab ? content : (
    <section id="extended-intel" className="py-24 bg-brand-dark border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-medium mb-4">
            <Search className="w-3.5 h-3.5" /> Extended Intel
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight text-white mb-4">
            Extended Intelligence Pathway
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Add any keyword and our crawlers scan dark web databases for matching content. Fine-tuned AI deduplicates results across all fields, delivering the most relevant structured matches — up to 70+ results per query.
          </p>
        </div>
        {content}
      </div>
    </section>
  );
}

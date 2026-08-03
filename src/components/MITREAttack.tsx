/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldAlert, Award, ArrowRight, Grid, Layout } from 'lucide-react';
import { MitreMatrixPreview } from './ATLASFeatures';

interface MITREAttackProps {
  isTab?: boolean;
}

import mitreImg from '../../mITRE.png';

export function MITREVisual() {
  return (
    <div className="relative w-full h-[320px] sm:h-[360px] md:h-[380px] rounded-2xl overflow-hidden border border-white/15 bg-[#080312] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-center">
      <img 
        src={mitreImg} 
        alt="MITRE ATT&CK Matrix Report" 
        className="w-full h-full object-cover object-top rounded-2xl"
      />
    </div>
  );
}

export function MITREText() {
  return (
    <div className="flex flex-col justify-between min-h-[340px] md:min-h-[360px] py-1">
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-[10px] font-mono font-semibold uppercase tracking-wider mb-2.5">
          <Grid className="w-3 h-3" /> ATT&CK Intelligence
        </div>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-sans font-bold text-white tracking-tight leading-[1.15] min-h-[56px] flex items-center">
          10,000+ TTP strategies with defensive countermeasures.
        </h3>
        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mt-2 font-normal min-h-[48px]">
          Maps over 10,000 strategy combinations, providing tactical execution details and direct links to official MITRE pages.
        </p>
      </div>

      <div className="space-y-3 pt-3 border-t border-white/10 mt-auto">
        <div className="flex items-start gap-3">
          <div className="p-1.5 bg-brand-accent/15 text-brand-accent rounded-lg shrink-0 border border-brand-accent/20 mt-0.5">
            <Layout className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs md:text-sm font-semibold text-white block">Industry-Specific Threat Group Mapping</span>
            <span className="text-[11px] md:text-xs text-gray-400 block leading-relaxed mt-0.5">
              Input your sector (e.g., Healthcare) to discover threat groups targeting your industry.
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="p-1.5 bg-brand-accent/15 text-brand-accent rounded-lg shrink-0 border border-brand-accent/20 mt-0.5">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs md:text-sm font-semibold text-white block">Actionable Defensive Mechanisms</span>
            <span className="text-[11px] md:text-xs text-gray-400 block leading-relaxed mt-0.5">
              Generates concrete defensive countermeasures to neutralize specific threat actor behaviors.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MITREAttack({ isTab = false }: MITREAttackProps) {
  const content = (
    <div className={`grid grid-cols-1 ${isTab ? 'md:grid-cols-12 gap-5 md:gap-8' : 'lg:grid-cols-12 gap-8 lg:gap-12'} items-center w-full`}>
      {/* Left Side: Copy */}
      <div className={isTab ? 'md:col-span-5 space-y-3' : 'lg:col-span-7 space-y-6'}>
        <MITREText />
      </div>

      {/* Right Side: Visual Feature Mockup */}
      <div className={isTab ? 'md:col-span-7 flex items-center justify-center w-full mt-6 md:mt-0' : 'lg:col-span-5 space-y-4 flex items-center justify-center w-full'}>
        <MITREVisual />
      </div>
    </div>
  );

  return isTab ? content : (
    <section id="mitre-attack" className="py-24 bg-brand-dark border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-medium mb-4">
            <Grid className="w-3.5 h-3.5" /> ATT&CK Mapping
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight text-white mb-4">
            MITRE ATT&CK Intelligence Mapping
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            10,000+ TTPs consolidated from multiple sources into one platform. Each technique comes with defensive counter-mechanisms and direct links to the official MITRE mapping page. Enter your industry to automatically surface every threat group targeting your sector.
          </p>
        </div>
        {content}

        <div className="mt-16 border-t border-white/10 pt-12">
          <h3 className="text-xl font-display font-semibold text-white mb-6 text-center">
            Interactive Enterprise ATT&CK® TTP Matrix
          </h3>
          <MitreMatrixPreview />
        </div>
      </div>
    </section>
  );
}

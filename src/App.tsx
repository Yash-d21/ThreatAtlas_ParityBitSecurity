/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Shield, Layout, Settings, Layers, EyeOff, Users, Lock, ChevronRight, ChevronDown, Menu, X, ArrowUpRight, Check, Cpu, Grid, ArrowRight, Search, Globe } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue, animate } from 'motion/react';
import IOCIntelligence, { IOCVisual, IOCText } from './components/IOCIntelligence';
import MITREAttack, { MITREVisual, MITREText } from './components/MITREAttack';
import DarkIntelligence, { DarkVisual, DarkText } from './components/DarkIntelligence';
import ExtendedIntelligence, { ExtendedVisual, ExtendedText } from './components/ExtendedIntelligence';
import { CinematicFooter } from './components/ui/motion-footer';
import ContactForm from './components/ContactForm';
import Dither from './components/Dither';
import { ATLASFeatures } from './components/ATLASFeatures';
import EnterpriseReady from './components/EnterpriseReady';
import { BrandScroller, BrandScrollerReverse } from './components/ui/brand-scoller';
import heroCrystalImg from './hero-crystal.png';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [synonymIndex, setSynonymIndex] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const synonyms = ['CONSOLIDATING', 'UNIFYING', 'CONVERGING', 'INTEGRATING'];

  useEffect(() => {
    const interval = setInterval(() => {
      setSynonymIndex((prev) => (prev + 1) % synonyms.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Auto-rotate Operational Intelligence feature cards every 4 seconds
  useEffect(() => {
    const featureTimer = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(featureTimer);
  }, []);

  const handleScroll = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-gray-100 font-sans selection:bg-brand-accent/30 selection:text-white relative">
      <main className="relative z-10 bg-brand-dark min-h-screen border-b border-brand-border shadow-2xl rounded-b-3xl">

      {/* ── Navigation ───────────────────────────────────────────────── */}
      <nav className="fixed top-3 md:top-4 inset-x-3 z-50 max-w-6xl mx-auto">
        <div
          className={`w-full transition-all duration-300 ${mobileMenuOpen
            ? 'rounded-[20px] bg-brand-dark border border-brand-border'
            : 'rounded-[16px] md:rounded-full border'
            }`}
          style={{
            padding: '5px 18px',
            background: mobileMenuOpen
              ? '#07030f'
              : 'rgba(15, 8, 30, 0.55)',
            borderColor: mobileMenuOpen
              ? 'rgba(255, 255, 255, 0.08)'
              : 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(20px) saturate(190%)',
            WebkitBackdropFilter: 'blur(20px) saturate(190%)',
            boxShadow: mobileMenuOpen
              ? 'none'
              : '0 1px 0 0 rgba(255, 255, 255, 0.08) inset, 0 8px 30px -8px rgba(0, 0, 0, 0.8), 0 0 30px rgba(139, 61, 255, 0.08)',
          }}
        >
          {/* Main bar */}
          <div className="h-[48px] flex items-center justify-between gap-4 px-1 lg:px-2">

            {/* — Logo — */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 shrink-0 text-left cursor-pointer"
              aria-label="ParityBit Security Home"
            >
              <svg className="w-[20px] h-[20px] text-[#8b3dff] animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ animationDuration: '4s' }}>
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 7v10l10 5V12L2 7zM22 7v10l-10 5V12l10-5z" />
              </svg>
              <div className="flex flex-col leading-none">
                <span
                  className="text-white font-bold tracking-tight"
                  style={{ fontSize: 14.5, fontFamily: 'Outfit, sans-serif' }}
                >
                  paritybit
                </span>
                <span
                  className="text-[#8b3dff] font-semibold tracking-wider flex items-center"
                  style={{ fontSize: 9.5, fontFamily: 'Outfit, sans-serif', marginTop: '0.5px' }}
                >
                  security<span className="text-[#8b3dff]/60 ml-0.5">&gt;</span>
                </span>
              </div>
            </button>

            {/* — Desktop Links (centered) — */}
            <div className="hidden lg:flex items-center gap-6">
              {[
                { label: 'Product', action: () => handleScroll('atlas-command-center') },
                { label: 'Use cases', action: () => handleScroll('atlas-command-center') },
                { label: 'Docs', action: () => handleScroll('atlas-command-center') },
                { label: 'Community', action: () => handleScroll('atlas-command-center') },
                { label: 'Enterprise', action: () => handleScroll('contact-form') },
                { label: 'Pricing', action: () => handleScroll('contact-form') },
              ].map(({ label, action }) => (
                <button
                  key={label}
                  onClick={action}
                  className="text-[13px] font-medium text-white/80 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  {label}
                  <ChevronDown className="w-3 h-3 opacity-50" />
                </button>
              ))}
            </div>

            {/* — Right actions (Sign in + Primary CTA) — */}
            <div className="hidden lg:flex items-center gap-5 shrink-0">

              <button
                onClick={() => { }}
                className="text-[13px] font-medium text-white/90 hover:text-white transition-colors cursor-pointer"
              >
                Sign in
              </button>

              <button
                onClick={() => handleScroll('contact-form')}
                className="flex items-center gap-1.5 bg-[#8b3dff] hover:bg-[#9b5cff] text-white font-semibold rounded-full transition-all text-xs px-4 py-2 shadow-[0_0_20px_rgba(139,61,255,0.4)] hover:shadow-[0_0_30px_rgba(139,61,255,0.6)] cursor-pointer"
              >
                Request Briefing <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* — Mobile hamburger — */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden ml-auto p-1.5 -mr-1.5 text-white/60 hover:text-white transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen
                ? <X className="w-4 h-4" />
                : <Menu className="w-4 h-4" />}
            </button>
          </div>

          {/* — Mobile menu overlay — */}
          {mobileMenuOpen && (
            <div className="lg:hidden animate-slide-down">
              <div
                className="pt-3 pb-1.5 space-y-0.5 mt-2.5"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                {[
                  { label: 'Product', action: () => { setMobileMenuOpen(false); handleScroll('atlas-command-center'); } },
                  { label: 'Use cases', action: () => { setMobileMenuOpen(false); handleScroll('atlas-command-center'); } },
                  { label: 'Docs', action: () => { setMobileMenuOpen(false); handleScroll('atlas-command-center'); } },
                  { label: 'Community', action: () => { setMobileMenuOpen(false); handleScroll('atlas-command-center'); } },
                  { label: 'Enterprise', action: () => { setMobileMenuOpen(false); handleScroll('contact-form'); } },
                  { label: 'Pricing', action: () => { setMobileMenuOpen(false); handleScroll('contact-form'); } },
                ].map(({ label, action }) => (
                  <button
                    key={label}
                    onClick={action}
                    className="block w-full text-left px-2.5 py-2.5 text-xs text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200"
                  >
                    {label}
                  </button>
                ))}

                <div className="pt-3 flex items-center justify-between border-t border-white/5 mt-2.5 px-2.5">
                  <button
                    onClick={() => { setMobileMenuOpen(false); handleScroll('contact-form'); }}
                    className="btn-pill px-4 py-2 text-xs bg-[#ff4d00]"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* ── Hero Section (Split Composition matching Reference) ───────────────── */}
      <section ref={heroRef} className="relative min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-between pt-16 lg:pt-20 pb-4 overflow-hidden border-b border-brand-border">

        {/* Background Dither Art */}
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
          <Dither
            waveColor={[0.658, 0.333, 0.968]}
            disableAnimation={false}
            enableMouseInteraction={true}
            mouseRadius={0.3}
            colorNum={4}
            waveAmplitude={0.3}
            waveFrequency={3}
            waveSpeed={0.05}
            containerRef={heroRef}
          />
        </div>

        {/* Ambient Top Glow */}
        <div
          className="absolute top-0 inset-x-0 h-[450px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% -5%, rgba(139,61,255,0.14) 0%, transparent 100%)',
          }}
        />

        {/* Split Grid Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center flex-1 py-2 h-full">

          {/* Left Column: Headline, CTAs, Subcopy, Bottom-Left Logos */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-4 lg:space-y-6 pt-2 pb-2">

            <div className="space-y-4 md:space-y-5">
              {/* Headline with original ThreatAtlas content */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-medium text-white tracking-tight leading-[1.06]">
                Know your adversary.<br />
                <span className="block font-normal text-white">
                  Defend with <span className="italic">absolute</span> confidence.
                </span>
              </h1>

              {/* CTA Buttons Row placed directly under headline */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => handleScroll('contact-form')}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8b3dff] via-[#9b5cff] to-[#7c2dff] hover:opacity-90 text-white font-semibold text-xs sm:text-sm shadow-[0_0_25px_rgba(139,61,255,0.45)] hover:shadow-[0_0_35px_rgba(139,61,255,0.6)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
                >
                  Request Briefing <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleScroll('atlas-command-center')}
                  className="px-5 py-2.5 rounded-xl bg-[#1e192c]/80 hover:bg-[#28223b] border border-white/10 text-white font-medium text-xs sm:text-sm backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  See the Platform <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>
              </div>

              {/* Paragraph sub-copy positioned below CTAs */}
              <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl font-normal">
                ATLAS unifies threat intelligence, dark web surveillance, IOC triage, and MITRE ATT&CK mapping to proactively detect, analyze, and mitigate cyber threats across enterprise environments.
              </p>
            </div>

            {/* Bottom-Left Positioning Section for Enterprise Integrations */}
            <div className="pt-3 md:pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 mt-auto">
              <p className="text-[11px] sm:text-xs text-gray-400 max-w-[210px] leading-relaxed font-normal shrink-0">
                Native telemetry & SIEM integrations for enterprise SOC operations including
              </p>

              {/* Micro-preview pill badges for top integrations */}
              <div className="flex flex-wrap items-center gap-2 text-white/90">
                {['Splunk', 'Microsoft Sentinel', 'CrowdStrike', 'Palo Alto', 'Okta'].map((item) => (
                  <span key={item} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-semibold text-white/80">
                    {item}
                  </span>
                ))}
                <span className="text-[11px] font-mono font-semibold text-[#8b3dff] ml-1">+25 more</span>
              </div>
            </div>

          </div>

          {/* Right Column: Heroic Crystal Core Graphic (Maximizes inside Viewport Height) */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end h-full min-h-[360px] lg:min-h-0">
            {/* Background ambient lighting glows */}
            <div className="absolute top-1/2 left-1/2 lg:left-2/3 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[580px] bg-gradient-to-b from-[#8b3dff]/35 via-[#06b6d4]/20 to-transparent rounded-full blur-[120px] pointer-events-none" />

            {/* Attached Crystal Image fitted dynamically inside Viewport */}
            <div className="relative z-10 w-full max-w-[500px] lg:max-w-[580px] h-full flex items-center justify-center lg:justify-end group py-1">
              <img
                src={heroCrystalImg}
                alt="ATLAS Quantum Intelligence Core"
                className="w-full h-auto object-contain max-h-[calc(100vh-140px)] filter drop-shadow-[0_0_50px_rgba(139,61,255,0.65)] transition-all duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ── Brand Scroller (Integrations Marquee & Reverse Marquee) ── */}
      <div className="bg-[#05020c] py-6 border-y border-white/10 flex flex-col gap-4">
        <BrandScroller />
        <BrandScrollerReverse />
      </div>

      {/* ── Operational Intelligence Header ── */}
      <div className="bg-[#07030f] pt-20 pb-8 text-center relative z-10 border-t border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-accent/30 bg-brand-accent/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
            <span className="text-[11px] font-mono font-semibold text-brand-accent tracking-[0.2em] uppercase">Operational Intelligence</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white tracking-tight leading-[1.08] mb-4">
            One platform. <span className="text-[#8b3dff]">Every threat answered.</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            ATLAS replaces 10+ fragmented security tools. Triage IOCs, surveil the dark web, map adversarial TTPs, and run deep OSINT crawls.
          </p>
        </div>
      </div>

      {/* ── Operational Intelligence Auto-Rotating Section (Pills + Feature Panel) ── */}
      <section id="atlas-command-center" className="relative bg-[#07030f] pb-20 pt-4 border-b border-brand-border">
        <style>{`
          @keyframes opIntelProgress {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>

        {/* Pill Bar */}
        <div className="mb-8 w-full flex justify-center z-20 px-6">
          <div className="inline-flex flex-wrap justify-center items-center gap-1.5 p-1.5 rounded-full border border-white/10 bg-[#090414] backdrop-blur-2xl shadow-[0_15px_40px_rgba(0,0,0,0.7)]">
            {[
              { id: 'ioc', title: 'IOC Intelligence', num: '01' },
              { id: 'dark', title: 'Dark Web Surveillance', num: '02' },
              { id: 'mitre', title: 'ATT&CK Matrix', num: '03' },
              { id: 'extended', title: 'Extended Intel', num: '04' },
            ].map((feature, idx) => (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(idx)}
                className={`group relative flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 rounded-full transition-all duration-300 cursor-pointer ${activeFeature === idx
                  ? 'bg-[#8b3dff]/20 border border-[#8b3dff]/60 text-white shadow-[0_0_15px_rgba(139,61,255,0.2)]'
                  : 'border border-transparent text-gray-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
              >
                <span className={`text-[10px] font-mono font-bold tracking-wider px-1.5 py-0.5 rounded-md transition-colors ${activeFeature === idx ? 'bg-[#8b3dff]/40 text-[#c084fc]' : 'bg-white/5 text-gray-500 group-hover:text-gray-300'
                  }`}>
                  {feature.num}
                </span>
                <span className="text-xs md:text-sm font-semibold tracking-tight whitespace-nowrap">
                  {feature.title}
                </span>
                <span className={`w-1.5 h-1.5 shrink-0 rounded-full bg-brand-accent shadow-[0_0_8px_#8b3dff] transition-opacity duration-300 ${activeFeature === idx ? 'opacity-100 animate-pulse' : 'opacity-0'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Feature Display Panel */}
        <div className="relative max-w-6xl mx-auto w-full px-6">
          <div className="relative w-full rounded-2xl md:rounded-3xl border border-white/10 bg-[#0c0418] p-6 md:p-8 lg:p-10 shadow-[-20px_20px_60px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-500">

            {/* Active Feature Component */}
            <div key={activeFeature} className="transition-all duration-500">
              {activeFeature === 0 && <IOCIntelligence isTab={true} />}
              {activeFeature === 1 && <DarkIntelligence isTab={true} />}
              {activeFeature === 2 && <MITREAttack isTab={true} />}
              {activeFeature === 3 && <ExtendedIntelligence isTab={true} />}
            </div>
          </div>
        </div>
      </section>

      <ATLASFeatures />

      {/* ── Enterprise Ready Section ────────────────────────────── */}
      <EnterpriseReady />

      {/* ── Contact Form ────────────────────────────────────────── */}
      <ContactForm />
      </main>

      {/* ── Cinematic Motion Footer ────────────────────────────── */}
      <CinematicFooter />
    </div>
  );
}

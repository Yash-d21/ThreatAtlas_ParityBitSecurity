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

const FeatureCard = ({ feature, index, scrollYProgress }: { feature: any, index: number, scrollYProgress: any }) => {
  const v = useTransform(scrollYProgress, (p: number) => {
    const clamped = Math.max(0, Math.min(1, p));
    return clamped * 3;
  });
  const d = useTransform(v, (val: number) => index - val);

  const y = useTransform(d, [-1, 0, 1, 2, 3], [-500, 0, 16, 32, 48]);
  const scale = useTransform(d, [-1, 0, 1, 2, 3], [1.04, 1, 0.96, 0.92, 0.88]);
  const opacity = useTransform(d, [-1, -0.2, 0, 1, 2, 3], [0, 0, 1, 0.9, 0.7, 0.5]);

  return (
    <motion.div
      style={{ 
        y, scale, opacity,
        zIndex: 10 - index,
        transformOrigin: 'top center'
      }}
      className="absolute inset-0 w-full rounded-2xl md:rounded-3xl border border-white/10 bg-[#0c0418]/95 backdrop-blur-3xl p-6 md:p-8 lg:p-10 shadow-[-20px_20px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-accent/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-brand-accent/10 rounded-full blur-[100px] pointer-events-none" />
      <feature.Component isTab={true} />
    </motion.div>
  );
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [synonymIndex, setSynonymIndex] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  
  const targetRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({ 
    target: targetRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const index = Math.min(3, Math.max(0, Math.round(clamped * 3)));
    if (index !== activeFeature) {
      setActiveFeature(index);
    }
  });

  const synonyms = ['CONSOLIDATING', 'UNIFYING', 'CONVERGING', 'INTEGRATING'];

  useEffect(() => {
    const interval = setInterval(() => {
      setSynonymIndex((prev) => (prev + 1) % synonyms.length);
    }, 2800);
    return () => clearInterval(interval);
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
      <nav className="fixed top-3 md:top-4 inset-x-3 z-50 max-w-5xl mx-auto">
        <div
          className={`w-full transition-all duration-300 ${mobileMenuOpen
            ? 'rounded-[20px] bg-brand-dark border border-brand-border'
            : 'rounded-[16px] md:rounded-full border'
            }`}
          style={{
            padding: '5px 18px',
            background: mobileMenuOpen
              ? '#07030f'
              : 'rgba(15, 8, 30, 0.45)',
            borderColor: mobileMenuOpen
              ? 'rgba(255, 255, 255, 0.08)'
              : 'rgba(255, 255, 255, 0.09)',
            backdropFilter: 'blur(20px) saturate(190%)',
            WebkitBackdropFilter: 'blur(20px) saturate(190%)',
            boxShadow: mobileMenuOpen
              ? 'none'
              : '0 1px 0 0 rgba(255, 255, 255, 0.05) inset, 0 8px 30px -8px rgba(0, 0, 0, 0.75), 0 0 30px rgba(124, 45, 255, 0.05)',
          }}
        >
          {/* Main bar */}
          {/* Main bar */}
          <div className="h-[48px] flex items-center justify-between gap-6 px-1 lg:px-2">

            {/* — Logo — */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 shrink-0 text-left"
              aria-label="ParityBit Security Home"
            >
              {/* Isometric 3D wireframe cube icon matching the brand layout */}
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
            <div className="hidden lg:flex items-center gap-7">
              {[
                { label: 'Platform', action: () => handleScroll('atlas-command-center') },
                { label: 'Solutions', action: () => handleScroll('atlas-command-center') },
                { label: 'Services', action: () => handleScroll('atlas-command-center') },
                { label: 'Resources', action: () => handleScroll('atlas-command-center') },
                { label: 'Company', action: () => handleScroll('contact-form') },
              ].map(({ label, action }) => (
                <button
                  key={label}
                  onClick={action}
                  className="text-[13.5px] font-medium text-white/80 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  {label}
                  <ChevronDown className="w-3 h-3 opacity-50" />
                </button>
              ))}
            </div>

            {/* — Right actions — */}
            <div className="hidden lg:flex items-center gap-7 shrink-0">
              <button
                onClick={() => { }}
                className="text-[13.5px] font-medium text-white/90 hover:text-white transition-colors"
              >
                Sign in
              </button>
              <button
                onClick={() => handleScroll('contact-form')}
                className="flex items-center gap-1.5 bg-[#8b3dff] hover:bg-[#9b5cff] text-white rounded-full transition-all font-medium shadow-[0_0_24px_rgba(139,61,255,0.35)] hover:shadow-[0_0_32px_rgba(139,61,255,0.5)]"
                style={{ padding: '8px 22px', fontSize: 13.5 }}
              >
                Request briefing <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* — Mobile hamburger — */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden ml-auto p-1.5 -mr-1.5 text-white/60 hover:text-white transition-colors"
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
                  { label: 'Platform', action: () => { setMobileMenuOpen(false); handleScroll('atlas-command-center'); } },
                  { label: 'Solutions', action: () => { setMobileMenuOpen(false); handleScroll('atlas-command-center'); } },
                  { label: 'Services', action: () => { setMobileMenuOpen(false); handleScroll('atlas-command-center'); } },
                  { label: 'Resources', action: () => { setMobileMenuOpen(false); handleScroll('atlas-command-center'); } },
                  { label: 'Company', action: () => { setMobileMenuOpen(false); handleScroll('contact-form'); } },
                ].map(({ label, action }) => (
                  <button
                    key={label}
                    onClick={action}
                    className="block w-full text-left px-2.5 py-2.5 text-xs text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200"
                  >
                    {label}
                  </button>
                ))}

                <div className="pt-3 flex items-center justify-end border-t border-white/5 mt-2.5 px-2.5">
                  <button
                    onClick={() => { setMobileMenuOpen(false); handleScroll('contact-form'); }}
                    className="btn-pill px-3 py-2"
                    style={{ fontSize: 11.5 }}
                  >
                    Request briefing <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative flex flex-col overflow-hidden border-b border-brand-border" style={{ minHeight: '100svh', paddingTop: '80px' }}>

        {/* Background Dither Art — pointer-events-none so it never blocks text/buttons */}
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

        {/* Single, low-opacity green wash from top — not overpowering */}
        <div
          className="absolute top-0 inset-x-0 h-[500px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% -5%, rgba(124,45,255,0.07) 0%, transparent 100%)',
          }}
        />

        {/* Main hero content — grows to fill space and centers itself */}
        <div className="relative z-10 max-w-5xl mx-auto w-full px-6 text-left flex-1 flex flex-col justify-center" style={{ paddingTop: '5vh', paddingBottom: '140px' }}>

          {/* Eyebrow in Winnipeg, Canada Style */}
          <p className="text-[12.5px] md:text-[13px] font-semibold text-[#8674a8] tracking-[0.15em] uppercase mb-7 flex items-center justify-start gap-2.5 select-none">
            <span className="w-2 h-2 rounded-full bg-[#8b3dff] animate-pulse" />
            Winnipeg, Canada <span className="text-white/20">·</span> Next-Gen Cybersecurity
          </p>

          {/* Headline in Playfair Display serif styling matching screenshot */}
          <h1
            className="text-white font-display font-medium tracking-tight mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 6.5vw, 4.75rem)',
              lineHeight: 1.06,
              letterSpacing: '-0.02em',
            }}
          >
            Know your adversary.<br />
            Defend with <span className="italic font-normal">absolute</span> <span className="underline-glowing-purple">confidence.</span>
          </h1>

          {/* Sub-copy matching Winnipeg screenshot layout */}
          <p className="text-[16px] md:text-[18px] text-gray-400 leading-relaxed max-w-3xl mb-10" style={{ letterSpacing: '-0.01em' }}>
            ATLAS unifies threat intelligence, dark web monitoring, IOC analysis, and MITRE ATT&CK mapping to proactively detect and mitigate cyber threats.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-4">
            <button
              onClick={() => handleScroll('contact-form')}
              className="flex items-center gap-2 bg-[#8b3dff] hover:bg-[#9b5cff] text-white rounded-full transition-all font-medium shadow-[0_0_24px_rgba(139,61,255,0.35)] hover:shadow-[0_0_32px_rgba(139,61,255,0.5)]"
              style={{ padding: '12px 28px', fontSize: 15 }}
            >
              Request Briefing <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll('atlas-command-center')}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full transition-all font-medium backdrop-blur-sm"
              style={{ padding: '12px 28px', fontSize: 15 }}
            >
              See the Platform <ChevronRight className="w-4 h-4 opacity-70" />
            </button>
          </div>

        </div>{/* end main hero content */}

        {/* Tool Consolidation Strip — absolutely pinned to bottom of hero section */}
        <div className="absolute bottom-0 left-0 right-0 z-10 max-w-5xl mx-auto px-6 pb-10">
          <div
            className="pt-8 text-left"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center justify-start gap-1.5 mb-5 text-[12px] font-semibold text-[#8b3dff] tracking-[0.2em] uppercase select-none">
              <span className="relative overflow-hidden h-[18px] inline-block min-w-[145px] text-left">
                <span
                  className="absolute left-0 right-0 flex flex-col transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform: `translateY(-${synonymIndex * 18}px)`
                  }}
                >
                  {synonyms.map((word) => (
                    <span key={word} className="h-[18px] leading-[18px] block text-[#8b3dff]">
                      {word}
                    </span>
                  ))}
                </span>
              </span>
              <span className="text-gray-400">10+ Legacy Security Tools</span>
            </div>
            <div className="flex flex-wrap items-center justify-start gap-x-6 gap-y-3 max-w-3xl">
              {[
                'IOC Reputation Feeds',
                'MITRE ATT&CK Mappers',
                'Dark Web Monitors',
                'Threat Intel Dossiers'
              ].map((tool) => (
                <span
                  key={tool}
                  className="text-[13px] text-gray-400 hover:text-white font-semibold transition-colors select-none flex items-center gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8b3dff] animate-pulse" />
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

      </section>


      {/* ── Operational Intelligence Header (Scrolls naturally above sticky board) ── */}
      <div className="bg-[#07030f] pt-20 pb-8 text-center relative z-10 border-t border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-accent/30 bg-brand-accent/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
            <span className="text-[11px] font-mono font-semibold text-brand-accent tracking-[0.2em] uppercase">Operational Intelligence</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white tracking-tight leading-[1.08] mb-4">
            One platform. <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #c084fc 0%, #8b3dff 50%, #6d28d9 100%)' }}>Every threat answered.</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            ATLAS replaces 10+ fragmented security tools. Triage IOCs, surveil the dark web, map adversarial TTPs, and run deep OSINT crawls.
          </p>
        </div>
      </div>

      {/* ── 3D Cards Sticky Section (Pills + Cards ONLY) ── */}
      <section id="atlas-command-center" ref={targetRef} className="relative h-[300vh] bg-[#07030f]">
        
        {/* Sticky UI Container */}
        <div className="sticky top-20 md:top-24 w-full flex flex-col justify-start border-b border-brand-border bg-[#07030f] pb-16 pt-4" style={{ backgroundImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,61,255,0.12) 0%, transparent 70%)' }}>
          {/* Background grid */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(139,61,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,61,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          {/* Top glow beam */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[2px] bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-60" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[120px] bg-brand-accent/10 blur-3xl rounded-full" />

          {/* Pill Bar */}
          <div className="mb-6 w-full flex justify-center z-20">
            <div className="inline-flex flex-wrap md:flex-nowrap justify-center items-center gap-1.5 p-1.5 rounded-full border border-white/10 bg-[#090414]/90 backdrop-blur-2xl shadow-[0_15px_40px_rgba(0,0,0,0.7)]">
              {[
                { id: 'ioc', title: 'IOC Intelligence', num: '01' },
                { id: 'dark', title: 'Dark Web Surveillance', num: '02' },
                { id: 'mitre', title: 'ATT&CK Matrix', num: '03' },
                { id: 'extended', title: 'Extended Intel', num: '04' },
              ].map((feature, idx) => (
                <button
                  key={feature.id}
                  onClick={() => {
                    if (targetRef.current) {
                      const top = targetRef.current.offsetTop;
                      const height = targetRef.current.offsetHeight;
                      const windowHeight = window.innerHeight;
                      const targetProgress = (idx / 3);
                      const targetScroll = top + targetProgress * (height - windowHeight);
                      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                    }
                  }}
                  className={`group relative flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 rounded-full transition-all duration-300 cursor-pointer ${activeFeature === idx
                    ? 'bg-gradient-to-r from-brand-accent/30 via-brand-accent/20 to-brand-accent/10 border border-brand-accent/50 text-white shadow-[0_0_25px_rgba(139,61,255,0.3)]'
                    : 'border border-transparent text-gray-400 hover:text-white hover:bg-white/[0.05]'
                    }`}
                >
                  <span className={`text-[10px] font-mono font-bold tracking-wider px-1.5 py-0.5 rounded-md transition-colors ${activeFeature === idx ? 'bg-brand-accent/30 text-brand-accent' : 'bg-white/5 text-gray-500 group-hover:text-gray-300'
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

          {/* 3D Stacking Feature Panel */}
          <div className="relative flex-1 flex flex-col justify-start max-w-7xl mx-auto w-full px-6">
            <div className="relative w-full max-w-6xl mx-auto h-[480px] md:h-[540px]">
              {[
                { id: 'ioc', Component: IOCIntelligence },
                { id: 'dark', Component: DarkIntelligence },
                { id: 'mitre', Component: MITREAttack },
                { id: 'extended', Component: ExtendedIntelligence },
              ].map((feature, index) => (
                <FeatureCard 
                  key={feature.id} 
                  feature={feature} 
                  index={index} 
                  scrollYProgress={scrollYProgress} 
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <ATLASFeatures />





      {/* ── Contact Form ────────────────────────────────────────── */}
      <ContactForm />
      </main>

      {/* ── Cinematic Motion Footer ────────────────────────────── */}
      <CinematicFooter />
    </div>
  );
}

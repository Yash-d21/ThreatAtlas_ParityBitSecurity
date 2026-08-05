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
import { ATLASFeatures } from './components/ATLASFeatures';
import EnterpriseReady from './components/EnterpriseReady';
import { BrandScroller } from './components/ui/brand-scoller';
import { ATLASBeam } from './components/ui/atlas-beam';
import IntegrationsSection from './components/IntegrationsSection';
import heroBgVideo from './hero_bg.mp4';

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

            {/* — Brand Logos (ParityBit Security + ThreatAtlas) — */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 shrink-0 text-left cursor-pointer group"
              aria-label="ParityBit Security ThreatAtlas Home"
            >
              {/* Original ParityBit Security Logo */}
              <div className="flex items-center gap-2">
                <svg className="w-[20px] h-[20px] text-[#8b3dff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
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
              </div>

              {/* Vertical Divider */}
              <div className="h-5 w-px bg-white/20 mx-0.5" />

              {/* New ThreatAtlas Logo + Name */}
              <div className="flex items-center gap-2">
                <span
                  className="text-white font-bold tracking-tight text-base sm:text-lg"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  ThreatAtlas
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
            <div className="hidden lg:flex items-center gap-4 shrink-0">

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

      {/* ── Hero Section (Centered Composition with Video) ───────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center pt-24 lg:pt-28 pb-12 px-6 lg:px-10 overflow-hidden border-b border-brand-border">

        {/* Video Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-75 filter brightness-95 contrast-105 pointer-events-none scale-105"
            src={heroBgVideo}
          />
          {/* Gradients overlay for optimal contrast & readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#07030f]/60 via-[#07030f]/35 to-[#07030f]/85 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#8b3dff]/20 blur-[140px] rounded-full pointer-events-none" />
        </div>

        {/* Centered Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center space-y-6 lg:space-y-8 my-auto">

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-sans font-bold text-white tracking-tight leading-[1.08] max-w-4xl"
          >
            Intelligence before impact.<br />
            <span className="block font-semibold text-white/95 mt-1 sm:mt-2">
              Every threat. <span className="text-[#8b3dff] font-extrabold">ONE</span> <span className="text-white">platform.</span>
            </span>
          </motion.h1>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-normal"
          >
            ParityBit Threat Intel ATLAS unifies threat intelligence, dark web monitoring, IOC analysis, and MITRE ATT&CK mapping into a single platform that helps security teams identify, investigate, and respond to threats before they escalate.
          </motion.p>

          {/* CTA Buttons Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="flex flex-wrap items-center justify-center gap-3 md:gap-4 pt-1"
          >
            <button
              onClick={() => handleScroll('contact-form')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#8b3dff] via-[#9b5cff] to-[#7c2dff] hover:opacity-95 text-white font-semibold text-xs sm:text-sm shadow-[0_0_30px_rgba(139,61,255,0.5)] hover:shadow-[0_0_40px_rgba(139,61,255,0.7)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
            >
              Request Briefing <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll('atlas-command-center')}
              className="px-6 py-3 rounded-xl bg-[#1e192c]/80 hover:bg-[#28223b] border border-white/15 text-white font-medium text-xs sm:text-sm backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center gap-2"
            >
              See the Platform <ChevronRight className="w-4 h-4 opacity-70" />
            </button>
          </motion.div>

          {/* Enterprise Integrations Marquee */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="pt-6 border-t border-white/10 flex flex-col items-center justify-center gap-2 max-w-5xl w-full mt-4 overflow-hidden"
          >
            <p className="text-xs text-gray-400 leading-relaxed font-normal text-center">
              Native telemetry & SIEM integrations for enterprise SOC operations
            </p>
            <div className="w-full">
              <BrandScroller />
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── Integrations Section ────────────────────────────── */}
      <IntegrationsSection />

      {/* ── ThreatAtlas Intelligence Engine Animated Beam Section ── */}
      <section className="bg-[#07030f] py-14 px-4 sm:px-6 relative z-10 border-t border-brand-border/40 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-8">
          <div className="text-center space-y-2">
            <span className="text-[11px] font-mono font-semibold text-[#8b3dff] tracking-[0.25em] uppercase">Unified Pipeline</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold text-white tracking-tight">
              ThreatAtlas Intelligence Engine
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm max-w-lg mx-auto">
              Real-time ingestion connecting multi-vector threat signals into one unified core
            </p>
          </div>
          <div className="w-full">
            <ATLASBeam />
          </div>
        </div>
      </section>



      {/* ── Operational Intelligence Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="bg-[#07030f] pt-20 pb-14 relative z-10 border-t border-brand-border/40"
      >
        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-accent/30 bg-brand-accent/10 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
            <span className="text-[11px] font-mono font-semibold text-brand-accent tracking-[0.2em] uppercase">Operational Intelligence</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-white tracking-tight leading-[1.08] mb-4">
            One platform. <span className="text-[#8b3dff] font-extrabold">Every threat answered.</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            ATLAS replaces 10+ fragmented security tools. Triage IOCs, surveil the dark web, map adversarial TTPs, and run deep OSINT crawls.
          </p>
        </div>
      </motion.div>

      {/* ── Operational Intelligence Auto-Rotating Section (Pills + Feature Panel) ── */}
      <section id="atlas-command-center" className="relative bg-[#07030f] pb-20 pt-4 border-b border-brand-border">
        <style>{`
          @keyframes opIntelProgress {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>

        {/* Pill / Tab Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mb-3 w-full flex justify-center z-20 px-6"
        >
          <div className="inline-flex flex-wrap justify-center items-center gap-1 p-1 rounded-full border border-white/10 bg-[#090414]/90 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
            {[
              { id: 'ioc', title: 'IOC Intelligence', num: '01' },
              { id: 'dark', title: 'Dark Web Surveillance', num: '02' },
              { id: 'mitre', title: 'ATT&CK Matrix', num: '03' },
              { id: 'extended', title: 'Extended Intel', num: '04' },
            ].map((feature, idx) => (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(idx)}
                onMouseEnter={() => setActiveFeature(idx)}
                className={`group relative flex items-center gap-2 px-3.5 md:px-4 py-1 md:py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeFeature === idx
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span className={`text-[10px] font-mono font-bold tracking-wider px-1.5 py-0.5 rounded transition-colors ${
                  activeFeature === idx ? 'text-[#c084fc] bg-[#8b3dff]/20' : 'text-gray-500 group-hover:text-gray-400 bg-white/5'
                }`}>
                  {feature.num}
                </span>
                <span className="text-xs md:text-sm font-semibold tracking-tight whitespace-nowrap">
                  {feature.title}
                </span>

                {/* Thin active indicator line smoothly animated */}
                <span
                  className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#a855f7] via-[#8b3dff] to-[#c084fc] shadow-[0_0_8px_rgba(139,61,255,0.8)] transition-all duration-300 ease-out origin-left ${
                    activeFeature === idx ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
              </button>
            ))}
          </div>
        </motion.div>


        {/* Feature Display Panel */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative max-w-6xl mx-auto w-full px-6"
        >
          <div className="relative w-full min-h-[440px] md:min-h-[460px] flex items-center p-2 md:p-4 overflow-hidden transition-all duration-500">

            {/* Active Feature Component */}
            <div key={activeFeature} className="w-full transition-all duration-500">
              {activeFeature === 0 && <IOCIntelligence isTab={true} />}
              {activeFeature === 1 && <DarkIntelligence isTab={true} />}
              {activeFeature === 2 && <MITREAttack isTab={true} />}
              {activeFeature === 3 && <ExtendedIntelligence isTab={true} />}
            </div>
          </div>
        </motion.div>
      </section>

      <ATLASFeatures />

      {/* ── Enterprise Ready Section ────────────────────────────── */}
      <EnterpriseReady />

      {/* ── Contact Form ────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <ContactForm />
      </motion.div>
      </main>

      {/* ── Cinematic Motion Footer ────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7 }}
      >
        <CinematicFooter />
      </motion.div>
    </div>
  );
}

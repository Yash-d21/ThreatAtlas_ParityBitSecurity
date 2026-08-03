import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, ChevronRight } from 'lucide-react';
import serverBg from '../server-bg.png';

export default function EnterpriseReady() {
  return (
    <section className="relative bg-[#05020c] py-24 border-b border-white/10 overflow-hidden">
      
      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* ── Left Column: Content, Features & Badges ── */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Top Badge, Headline & Subcopy */}
            <div className="space-y-5">
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md">
                <span className="text-xs font-semibold text-white tracking-wide">Enterprise-ready</span>
              </div>

              {/* Headline */}
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold text-white tracking-tight leading-[1.08]">
                Built for modern <span className="bg-gradient-to-r from-[#a855f7] via-[#8b3dff] to-[#3b1568] bg-clip-text text-transparent">Security Operations.</span>
              </h2>

              {/* Description Sub-copy */}
              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl font-normal">
                Deploy ATLAS in cloud, hybrid, or on-premise environments. Unify threat intelligence, automate investigations, and integrate seamlessly with your existing security infrastructure.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact-form"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#8b3dff] via-[#9b5cff] to-[#7c2dff] hover:opacity-95 text-white font-semibold text-xs sm:text-sm shadow-[0_0_30px_rgba(139,61,255,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  Explore ATLAS for Enterprise
                </a>
                <a
                  href="#contact-form"
                  className="px-6 py-3 rounded-xl bg-[#1a1428] hover:bg-[#251d38] border border-white/10 text-white font-medium text-xs sm:text-sm backdrop-blur-md transition-all duration-300 cursor-pointer"
                >
                  Talk to Sales
                </a>
              </div>
            </div>

            {/* Structured Feature Rows */}
            <div className="space-y-6 pt-4 border-t border-white/10">
              
              {/* Feature 1: Threat Intelligence */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-4 font-semibold text-white text-sm">
                  Threat Intelligence
                </div>
                <div className="sm:col-span-8 text-gray-300 text-sm leading-relaxed">
                  Multi-source IOC enrichment, threat attribution, and AI-powered analysis from a unified platform.
                </div>
              </div>

              {/* Feature 2: Enterprise Integrations */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-4 font-semibold text-white text-sm">
                  Enterprise Integrations
                </div>
                <div className="sm:col-span-8 text-gray-300 text-sm leading-relaxed">
                  Connect with Splunk, Microsoft Sentinel, CrowdStrike, Palo Alto, MISP, OpenCTI, and other security platforms.
                </div>
              </div>

              {/* Feature 3: Visibility & Governance */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-4 font-semibold text-white text-sm">
                  Visibility & Governance
                </div>
                <div className="sm:col-span-8 text-gray-300 text-sm leading-relaxed">
                  Centralized audit logs, role-based access control, activity history, and enterprise-grade security.
                </div>
              </div>

              {/* Feature 4: AI Intelligence */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-4 font-semibold text-white text-sm">
                  AI Intelligence
                </div>
                <div className="sm:col-span-8 text-gray-300 text-sm leading-relaxed">
                  AI-assisted threat summaries, adversary mapping, MITRE ATT&CK alignment, and actionable security recommendations.
                </div>
              </div>

            </div>

          </div>

          {/* ── Right Column: Seamless Atmospheric Datacenter Ambience ── */}
          <div className="lg:col-span-5 relative w-full h-full min-h-[420px] sm:min-h-[520px] flex items-end justify-start p-4 sm:p-6 lg:p-8">
            
            {/* Server Room Background Image (Seamless edge blending, no rounded box, no borders) */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
                alt="Datacenter Server Infrastructure"
                className="w-full h-full object-cover opacity-50 filter brightness-90 contrast-115 pointer-events-none"
              />
              {/* Seamless edge gradients into section background */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05020c] via-[#05020c]/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#05020c] via-transparent to-transparent" />
            </div>

            {/* Floating Testimonial Content */}
            <div className="relative z-10 w-full max-w-[380px] space-y-6 p-2 mb-2">
              
              {/* Quote text */}
              <p className="text-white/90 text-sm sm:text-base leading-relaxed font-normal tracking-tight">
                "The idea is that everybody in the organization can use ATLAS to manage threat intelligence, data retrieval, or response automation."
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-2">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                  alt="Martino Bonfiglioli"
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-white/10"
                />
                <div>
                  <div className="text-sm font-semibold text-white leading-tight">
                    Martino Bonfiglioli
                  </div>
                  <div className="text-xs text-gray-400 font-normal mt-0.5">
                    Senior Product Manager
                  </div>
                </div>
              </div>

              {/* Purple CTA link */}
              <div className="pt-2">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#8b3dff] hover:text-[#9b5cff] transition-colors cursor-pointer"
                >
                  See the case study <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
}

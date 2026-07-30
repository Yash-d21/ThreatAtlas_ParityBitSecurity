import React from 'react';
import { Shield, Lock, ChevronRight } from 'lucide-react';

export default function EnterpriseReady() {
  return (
    <section className="relative bg-[#05020c] py-24 border-b border-white/10 overflow-hidden">
      {/* Background ambient lighting glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#8b3dff]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-[#06b6d4]/10 rounded-full blur-[160px] pointer-events-none" />
      
      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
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
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-white tracking-tight leading-[1.06]">
                Reliable. Scalable. Secure.
              </h2>

              {/* Description Sub-copy */}
              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl font-normal">
                Deploy on your infra or ours. Push threat workflows to production with the DevOps experience teams trust. ATLAS’s security and governance features let you build, monitor, and scale threat intelligence without losing control.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact-form"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#7c3aed] hover:opacity-90 text-white font-semibold text-sm shadow-[0_0_30px_rgba(79,70,229,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  Explore ATLAS for enterprise
                </a>
                <a
                  href="#contact-form"
                  className="px-6 py-3 rounded-xl bg-[#1a1428] hover:bg-[#251d38] border border-white/10 text-white font-medium text-sm backdrop-blur-md transition-all duration-300 cursor-pointer"
                >
                  Talk to sales
                </a>
              </div>
            </div>

            {/* Structured Feature Rows */}
            <div className="space-y-6 pt-4 border-t border-white/10">
              
              {/* Feature 1: Security and control */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-4 font-semibold text-white text-sm">
                  Security and control
                </div>
                <div className="sm:col-span-8 text-gray-400 text-sm leading-relaxed">
                  Fully on-prem option, SSO SAML, and LDAP, encrypted secret stores, version control, RBAC permissions.
                </div>
              </div>

              {/* Feature 2: Observability and transparency */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-4 font-semibold text-white text-sm">
                  Observability and transparency
                </div>
                <div className="sm:col-span-8 text-gray-400 text-sm leading-relaxed">
                  Audit logs and log streaming to your SIEM, workflow history, real-time alerts, usage dashboards.
                </div>
              </div>

              {/* Feature 3: Developer experience */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-4 font-semibold text-white text-sm">
                  Developer experience
                </div>
                <div className="sm:col-span-8 text-gray-400 text-sm leading-relaxed">
                  Git-based control, isolated environments, multi-user workflows, workflow diffs.
                </div>
              </div>

              {/* Feature 4: AI governance */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-4 font-semibold text-white text-sm">
                  AI governance
                </div>
                <div className="sm:col-span-8 text-gray-400 text-sm leading-relaxed">
                  Human-in-the-loop, guardrails, evaluations.
                </div>
              </div>

            </div>

            {/* Compliance & Certification Badges Row */}
            <div className="pt-6 border-t border-white/10 flex items-center gap-6">
              {/* AICPA SOC Badge */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-400/30 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                <div className="text-[9px] font-bold text-center leading-tight">
                  AICPA<br />SOC
                </div>
              </div>

              {/* GDPR Badge */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-600/30 to-indigo-600/30 border border-blue-400/30 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.2)] relative">
                <Lock className="w-5 h-5 text-blue-300" />
                <span className="absolute bottom-1 text-[7px] font-bold text-blue-200">GDPR</span>
              </div>

              {/* Security Shield Badge */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-600/30 to-indigo-600/30 border border-purple-400/30 text-purple-300 shadow-[0_0_15px_rgba(139,61,255,0.2)]">
                <Shield className="w-5 h-5 text-purple-300" />
              </div>
            </div>

          </div>

          {/* ── Right Column: Datacenter Visual + Floating Testimonial ── */}
          <div className="lg:col-span-5 relative w-full h-full min-h-[480px] flex items-end lg:items-center justify-center">
            
            {/* Server Rack / Datacenter Graphical Container */}
            <div className="relative w-full h-[520px] rounded-3xl bg-[#090414] border border-white/10 overflow-hidden shadow-2xl flex flex-col justify-between p-6">
              
              {/* Server LED Rack Visual Graphic */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#140a2c] via-[#090414] to-[#04010a]">
                {/* Server grid lines */}
                <div className="w-full h-full opacity-30 flex justify-around px-8">
                  <div className="w-px h-full bg-gradient-to-b from-purple-500/40 via-cyan-500/20 to-transparent" />
                  <div className="w-px h-full bg-gradient-to-b from-purple-500/40 via-purple-500/20 to-transparent" />
                  <div className="w-px h-full bg-gradient-to-b from-cyan-500/40 via-blue-500/20 to-transparent" />
                </div>

                {/* LED Server Display Time indicator */}
                <div className="absolute top-12 right-12 px-3 py-1 rounded bg-black/60 border border-white/10 text-xs font-mono text-purple-400 tracking-widest">
                  13:07
                </div>

                {/* Server LED Dot Grid Matrix */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 grid grid-cols-6 gap-3 opacity-40">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <span 
                      key={i} 
                      className={`w-1.5 h-1.5 rounded-full ${
                        i % 7 === 0 ? 'bg-cyan-400 animate-ping' : i % 5 === 0 ? 'bg-purple-400' : 'bg-gray-700'
                      }`} 
                    />
                  ))}
                </div>
              </div>

              {/* Floating Glass Testimonial Card */}
              <div className="relative z-20 mt-auto w-full rounded-2xl bg-[#0e071e]/90 border border-white/15 p-6 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-5">
                <p className="text-gray-200 text-sm sm:text-base leading-relaxed font-normal italic">
                  "The idea is that everybody in the organization can use ATLAS to manage threat intelligence, data retrieval, or response automation."
                </p>

                <div className="flex items-center gap-3.5 pt-1">
                  {/* Avatar Photo / Initial */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 p-0.5 shrink-0 shadow-md">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                      alt="Martino Bonfiglioli"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>

                  <div>
                    <div className="text-white font-semibold text-sm leading-snug">
                      Martino Bonfiglioli
                    </div>
                    <div className="text-gray-400 text-xs font-normal">
                      Senior Product Manager
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <a
                    href="#contact-form"
                    className="text-xs font-semibold text-white/80 hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    See the case study <ChevronRight className="w-3.5 h-3.5 text-purple-400 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

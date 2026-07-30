import React from 'react';
import { Shield, Database, Cpu, Activity, Lock, Layers, Zap, Server, Terminal, Share2, Globe, Radio } from 'lucide-react';

const row1 = [
  { name: 'Splunk Enterprise Security', category: 'SIEM', color: 'from-[#ff007a]/20 to-[#ff007a]/5 border-[#ff007a]/30 text-[#ff4da6]', icon: Database },
  { name: 'Microsoft Sentinel', category: 'SIEM', color: 'from-[#0078d4]/20 to-[#0078d4]/5 border-[#0078d4]/30 text-[#4db2ff]', icon: Shield },
  { name: 'Google Chronicle', category: 'SIEM', color: 'from-[#4285f4]/20 to-[#4285f4]/5 border-[#4285f4]/30 text-[#66a3ff]', icon: Cpu },
  { name: 'IBM QRadar', category: 'SIEM', color: 'from-[#052147]/40 to-[#052147]/10 border-[#1f70c1]/40 text-[#60a5fa]', icon: Server },
  { name: 'Elastic Security', category: 'SIEM', color: 'from-[#00bfb3]/20 to-[#00bfb3]/5 border-[#00bfb3]/30 text-[#2dd4bf]', icon: Activity },
  { name: 'CrowdStrike Falcon', category: 'EDR', color: 'from-[#ff0000]/20 to-[#ff0000]/5 border-[#ff3333]/30 text-[#ff6666]', icon: Zap },
  { name: 'Microsoft Defender XDR', category: 'EDR', color: 'from-[#00a4ef]/20 to-[#00a4ef]/5 border-[#00a4ef]/30 text-[#38bdf8]', icon: Shield },
  { name: 'SentinelOne', category: 'EDR', color: 'from-[#6e2585]/30 to-[#6e2585]/5 border-[#a855f7]/30 text-[#c084fc]', icon: Cpu },
  { name: 'Palo Alto Cortex XDR', category: 'EDR', color: 'from-[#fa582d]/20 to-[#fa582d]/5 border-[#fa582d]/30 text-[#fb923c]', icon: Layers },
  { name: 'VMware Carbon Black', category: 'EDR', color: 'from-[#717073]/20 to-[#717073]/5 border-[#9ca3af]/30 text-[#d1d5db]', icon: Terminal },
  { name: 'MISP', category: 'Intel', color: 'from-[#10b981]/20 to-[#10b981]/5 border-[#10b981]/30 text-[#34d399]', icon: Share2 },
  { name: 'OpenCTI', category: 'Intel', color: 'from-[#3b82f6]/20 to-[#3b82f6]/5 border-[#3b82f6]/30 text-[#60a5fa]', icon: Globe },
  { name: 'VirusTotal', category: 'Intel', color: 'from-[#2563eb]/20 to-[#2563eb]/5 border-[#2563eb]/30 text-[#93c5fd]', icon: Radio },
  { name: 'AlienVault OTX', category: 'Intel', color: 'from-[#f59e0b]/20 to-[#f59e0b]/5 border-[#f59e0b]/30 text-[#fbbf24]', icon: Shield },
  { name: 'ThreatConnect', category: 'Intel', color: 'from-[#8b5cf6]/20 to-[#8b5cf6]/5 border-[#8b5cf6]/30 text-[#c084fc]', icon: Activity },
];

const row2 = [
  { name: 'GreyNoise', category: 'OSINT', color: 'from-[#06b6d4]/20 to-[#06b6d4]/5 border-[#06b6d4]/30 text-[#22d3ee]', icon: Radio },
  { name: 'Shodan', category: 'OSINT', color: 'from-[#ef4444]/20 to-[#ef4444]/5 border-[#ef4444]/30 text-[#f87171]', icon: Globe },
  { name: 'Censys', category: 'OSINT', color: 'from-[#3b82f6]/20 to-[#3b82f6]/5 border-[#3b82f6]/30 text-[#60a5fa]', icon: SearchIcon },
  { name: 'Recorded Future', category: 'Intel', color: 'from-[#d97706]/20 to-[#d97706]/5 border-[#f59e0b]/30 text-[#fbbf24]', icon: Shield },
  { name: 'Cisco Talos', category: 'Intel', color: 'from-[#0284c7]/20 to-[#0284c7]/5 border-[#38bdf8]/30 text-[#7dd3fc]', icon: Cpu },
  { name: 'Cortex XSOAR', category: 'SOAR', color: 'from-[#8b3dff]/20 to-[#8b3dff]/5 border-[#8b3dff]/30 text-[#c084fc]', icon: Zap },
  { name: 'Splunk SOAR', category: 'SOAR', color: 'from-[#ec4899]/20 to-[#ec4899]/5 border-[#ec4899]/30 text-[#f472b6]', icon: Layers },
  { name: 'Tines', category: 'SOAR', color: 'from-[#10b981]/20 to-[#10b981]/5 border-[#10b981]/30 text-[#34d399]', icon: Terminal },
  { name: 'Swimlane', category: 'SOAR', color: 'from-[#06b6d4]/20 to-[#06b6d4]/5 border-[#06b6d4]/30 text-[#67e8f9]', icon: Activity },
  { name: 'Microsoft Entra ID', category: 'Identity', color: 'from-[#0078d4]/20 to-[#0078d4]/5 border-[#0078d4]/30 text-[#60a5fa]', icon: Lock },
  { name: 'Okta', category: 'Identity', color: 'from-[#007dc1]/20 to-[#007dc1]/5 border-[#007dc1]/30 text-[#38bdf8]', icon: Lock },
  { name: 'LDAP', category: 'Identity', color: 'from-[#6b7280]/20 to-[#6b7280]/5 border-[#9ca3af]/30 text-[#e5e7eb]', icon: Server },
  { name: 'SAML SSO', category: 'Identity', color: 'from-[#8b3dff]/20 to-[#8b3dff]/5 border-[#8b3dff]/30 text-[#d8b4fe]', icon: Lock },
  { name: 'ServiceNow', category: 'SOC', color: 'from-[#81b29a]/20 to-[#81b29a]/5 border-[#81b29a]/30 text-[#a7f3d0]', icon: Database },
  { name: 'Jira', category: 'SOC', color: 'from-[#2684ff]/20 to-[#2684ff]/5 border-[#2684ff]/30 text-[#93c5fd]', icon: Layers },
];

function SearchIcon(props: any) {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
      <circle cx="11" cy="11" r="8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
    </svg>
  );
}

export default function IntegrationsMarquee() {
  return (
    <div className="w-full py-8 bg-[#05020c] border-y border-white/10 relative overflow-hidden select-none">
      
      {/* Background Gradient & Blur side masks for seamless fade */}
      <div className="absolute top-0 bottom-0 left-0 w-24 md:w-40 bg-gradient-to-r from-[#05020c] via-[#05020c]/80 to-transparent z-20 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 md:w-40 bg-gradient-to-l from-[#05020c] via-[#05020c]/80 to-transparent z-20 pointer-events-none" />

      {/* Header Label */}
      <div className="container mx-auto px-6 mb-6 text-left sm:text-center">
        <span className="text-[11px] font-mono font-semibold text-[#8b3dff] tracking-[0.25em] uppercase flex items-center justify-start sm:justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8b3dff] animate-pulse" />
          Native Enterprise Telemetry & SIEM Integrations
        </span>
      </div>

      <style>{`
        @keyframes marqueeLeftAnim {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRightAnim {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marqueeLeftAnim 40s linear infinite;
        }
        .animate-marquee-left:hover {
          animation-play-state: paused;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marqueeRightAnim 42s linear infinite;
        }
        .animate-marquee-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Marquee Row 1 (Scrolls Left) */}
      <div className="overflow-hidden w-full mb-3.5">
        <div className="animate-marquee-left flex items-center gap-3">
          {[...row1, ...row1].map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={`${item.name}-${idx}`}
                className={`px-4 py-2 rounded-xl bg-gradient-to-r ${item.color} border backdrop-blur-md flex items-center gap-2.5 shrink-0 transition-transform duration-300 hover:scale-105 shadow-md`}
              >
                <div className="p-1 rounded-md bg-white/10 shrink-0">
                  <IconComp className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-xs font-bold text-white tracking-tight">
                    {item.name}
                  </span>
                  <span className="text-[9.5px] font-mono font-medium text-gray-400 mt-0.5">
                    {item.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Marquee Row 2 (Scrolls Right) */}
      <div className="overflow-hidden w-full">
        <div className="animate-marquee-right flex items-center gap-3">
          {[...row2, ...row2].map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={`${item.name}-${idx}`}
                className={`px-4 py-2 rounded-xl bg-gradient-to-r ${item.color} border backdrop-blur-md flex items-center gap-2.5 shrink-0 transition-transform duration-300 hover:scale-105 shadow-md`}
              >
                <div className="p-1 rounded-md bg-white/10 shrink-0">
                  <IconComp className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-xs font-bold text-white tracking-tight">
                    {item.name}
                  </span>
                  <span className="text-[9.5px] font-mono font-medium text-gray-400 mt-0.5">
                    {item.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

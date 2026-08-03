import { useState } from 'react'
import { Activity, Shield, Eye, Search, X, ExternalLink, Info, CheckCircle, Filter } from 'lucide-react'
import DottedMap from 'dotted-map'
import flowVideo from '../flow_video.mp4'

/* ── Dotted world map (threat geography) ── */
const map = new DottedMap({ height: 55, grid: 'diagonal' })
const points = map.getPoints()

const ThreatMap = () => (
  <svg viewBox="0 0 120 60" style={{ background: 'transparent' }} className="w-full opacity-100">
    {points.map((point, i) => (
      <circle key={i} cx={point.x} cy={point.y} r={0.32} fill="rgba(168,85,247,0.8)" />
    ))}
    {/* Highlighted threat origin markers */}
    <circle cx={86} cy={24} r={1.6} fill="#a855f7" opacity={1} />
    <circle cx={86} cy={24} r={3.2} fill="#a855f7" opacity={0.4} />
    <circle cx={52} cy={20} r={1.4} fill="#ef4444" opacity={1} />
    <circle cx={52} cy={20} r={2.8} fill="#ef4444" opacity={0.4} />
    <circle cx={103} cy={30} r={1.2} fill="#f59e0b" opacity={1} />
    <circle cx={103} cy={30} r={2.5} fill="#f59e0b" opacity={0.4} />
  </svg>
)

/* ── Full Authentic MITRE ATT&CK Enterprise Matrix Data ── */
export const REAL_MITRE_DATA = [
  {
    name: "Reconnaissance",
    countText: "12 techniques",
    techniques: [
      "Active Scanning (3)",
      "Gather Victim Host Information (4)",
      "Gather Victim Identity Information (3)",
      "Gather Victim Network Information (6)",
      "Gather Victim Org Information (4)",
      "Phishing for Information (4)",
      "Query Public AI Services",
      "Search Closed Sources (2)",
      "Search Open Technical Databases (5)",
      "Search Open Websites/Domains (3)",
      "Search Threat Vendor Data",
      "Search Victim-Owned Websites"
    ]
  },
  {
    name: "Resource Development",
    countText: "9 techniques",
    techniques: [
      "Acquire Access",
      "Acquire Infrastructure (8)",
      "Compromise Accounts (3)",
      "Compromise Infrastructure (8)",
      "Develop Capabilities (4)",
      "Establish Accounts (3)",
      "Generate Content (2)",
      "Obtain Capabilities (7)",
      "Stage Capabilities (6)"
    ]
  },
  {
    name: "Initial Access",
    countText: "11 techniques",
    techniques: [
      "Content Injection",
      "Drive-by Compromise",
      "Exploit Public-Facing Application",
      "External Remote Services",
      "Hardware Additions",
      "Phishing (4)",
      "Replication Through Removable Media",
      "Supply Chain Compromise (3)",
      "Trusted Relationship",
      "Valid Accounts (4)",
      "Wi-Fi Networks"
    ]
  },
  {
    name: "Execution",
    countText: "20 techniques",
    techniques: [
      "BITS Jobs",
      "Cloud Administration Command",
      "Command and Scripting Interpreter (13)",
      "Container Administration Command",
      "Deploy Container",
      "ESXi Administration Command",
      "Exploitation for Client Execution",
      "Hijack Execution Flow (12)",
      "Input Injection",
      "Inter-Process Communication (3)",
      "Native API",
      "Poisoned Pipeline Execution",
      "Scheduled Task/Job (5)",
      "Serverless Execution",
      "Shared Modules",
      "Software Deployment Tools",
      "System Services (3)",
      "Trusted Developer Utilities Proxy Execution (3)",
      "User Execution (5)",
      "Windows Management Instrumentation"
    ]
  },
  {
    name: "Persistence",
    countText: "22 techniques",
    techniques: [
      "Account Manipulation (7)",
      "BITS Jobs",
      "Boot or Logon Autostart Execution (14)",
      "Boot or Logon Initialization Scripts (5)",
      "Cloud Application Integration",
      "Compromise Host Software Binary",
      "Create Account (3)",
      "Create or Modify System Process (5)",
      "Event Triggered Execution (18)",
      "Exclusive Control",
      "External Remote Services",
      "Modify Authentication Process (9)",
      "Modify Registry",
      "Office Application Startup (6)",
      "Power Settings",
      "Pre-OS Boot (5)",
      "Scheduled Task/Job (5)",
      "Server Software Component (6)",
      "Software Extensions (2)",
      "Traffic Signaling (2)",
      "Valid Accounts (4)"
    ]
  },
  {
    name: "Privilege Escalation",
    countText: "13 techniques",
    techniques: [
      "Abuse Elevation Control Mechanism (6)",
      "Access Token Manipulation (5)",
      "Account Manipulation (7)",
      "Boot or Logon Autostart Execution (14)",
      "Boot or Logon Initialization Scripts (5)",
      "Create or Modify System Process (5)",
      "Domain or Tenant Policy Modification (2)",
      "Escape to Host",
      "Event Triggered Execution (18)",
      "Exploitation for Privilege Escalation",
      "Process Injection (12)",
      "Scheduled Task/Job (5)",
      "Valid Accounts (4)"
    ]
  },
  {
    name: "Stealth",
    countText: "30 techniques",
    techniques: [
      "Access Token Manipulation (5)",
      "BITS Jobs",
      "Build Image on Host",
      "Debugger Evasion",
      "Delay Execution",
      "Deobfuscate/Decode Files or Information",
      "Direct Volume Access",
      "Execution Guardrails (2)",
      "Exploitation for Stealth",
      "Hide Artifacts (14)",
      "Hijack Execution Flow (12)",
      "Indicator Removal (8)",
      "Indirect Command Execution",
      "Masquerading (12)",
      "Obfuscated Files or Information (18)",
      "Pre-OS Boot (5)",
      "Process Injection (12)",
      "Reflective Code Loading",
      "Rootkit",
      "Selective Exclusion",
      "Social Engineering (2)",
      "System Binary Proxy Execution (14)",
      "System Script Proxy Execution (2)",
      "Template Injection",
      "Traffic Signaling (2)",
      "Trusted Developer Utilities Proxy Execution (3)",
      "Unused/Unsupported Cloud Regions",
      "Valid Accounts (4)",
      "Virtualization/Sandbox Evasion (3)",
      "XSL Script Processing"
    ]
  },
  {
    name: "Defense Impairment",
    countText: "18 techniques",
    techniques: [
      "Disable or Modify System Firewall (3)",
      "Disable or Modify Tools (6)",
      "Domain or Tenant Policy Modification (2)",
      "Downgrade Attack",
      "Exploitation for Defense Impairment",
      "File and Directory Permissions Modification (2)",
      "Modify Authentication Process (9)",
      "Modify Cloud Compute Infrastructure (5)",
      "Modify Cloud Resource Hierarchy",
      "Modify Registry",
      "Modify System Image (2)",
      "Network Boundary Bridging (1)",
      "Plist File Modification",
      "Prevent Command History Logging",
      "Rogue Domain Controller",
      "Safe Mode Boot",
      "Subvert Trust Controls (6)",
      "Weaken Encryption (2)"
    ]
  },
  {
    name: "Credential Access",
    countText: "17 techniques",
    techniques: [
      "Adversary-in-the-Middle (4)",
      "Brute Force (4)",
      "Credentials from Password Stores (6)",
      "Exploitation for Credential Access",
      "Forced Authentication",
      "Forge Web Credentials (2)",
      "Input Capture (4)",
      "Modify Authentication Process (9)",
      "Multi-Factor Authentication Interception",
      "Multi-Factor Authentication Request Generation",
      "Network Sniffing",
      "OS Credential Dumping (8)",
      "Steal Application Access Token",
      "Steal or Forge Authentication Certificates",
      "Steal or Forge Kerberos Tickets (5)",
      "Steal Web Session Cookie",
      "Unsecured Credentials (8)"
    ]
  },
  {
    name: "Discovery",
    countText: "34 techniques",
    techniques: [
      "Account Discovery (4)",
      "Application Window Discovery",
      "Browser Information Discovery",
      "Cloud Infrastructure Discovery",
      "Cloud Service Dashboard",
      "Cloud Service Discovery",
      "Cloud Storage Object Discovery",
      "Container and Resource Discovery",
      "Debugger Evasion",
      "Device Driver Discovery",
      "Domain Trust Discovery",
      "File and Directory Discovery",
      "Group Policy Discovery",
      "Local Storage Discovery",
      "Log Enumeration",
      "Network Service Discovery",
      "Network Share Discovery",
      "Network Sniffing",
      "Password Policy Discovery",
      "Peripheral Device Discovery",
      "Permission Groups Discovery (3)",
      "Process Discovery",
      "Query Registry",
      "Remote System Discovery",
      "Software Discovery (2)",
      "System Information Discovery",
      "System Location Discovery (1)",
      "System Network Configuration Discovery (2)",
      "System Network Connections Discovery",
      "System Owner/User Discovery",
      "System Service Discovery",
      "System Time Discovery",
      "Virtual Machine Discovery",
      "Virtualization/Sandbox Evasion (3)"
    ]
  },
  {
    name: "Lateral Movement",
    countText: "9 techniques",
    techniques: [
      "Exploitation of Remote Services",
      "Internal Spearphishing",
      "Lateral Tool Transfer",
      "Remote Service Session Hijacking (2)",
      "Remote Services (8)",
      "Replication Through Removable Media",
      "Software Deployment Tools",
      "Taint Shared Content",
      "Use Alternate Authentication Material (4)"
    ]
  },
  {
    name: "Collection",
    countText: "17 techniques",
    techniques: [
      "Archive via Utility (1)",
      "Audio Capture",
      "Automated Collection",
      "Data from Information Repositories (3)",
      "Data from Local System",
      "Data from Network Shared Drive",
      "Data Staging (2)",
      "Email Collection (2)",
      "Input Capture (4)",
      "Keylogging",
      "Man-in-the-Middle",
      "Screen Capture",
      "SharePoint",
      "System Information Discovery",
      "Threat Actor Intelligence",
      "Video Capture",
      "Web Session Data"
    ]
  },
  {
    name: "Command and Control",
    countText: "18 techniques",
    techniques: [
      "Application Layer Protocol (4)",
      "Communication Through Removable Media",
      "Data Encoding (2)",
      "Data Obfuscation (3)",
      "Dynamic Resolution (3)",
      "Encrypted Channel (2)",
      "Fallback Channels",
      "Ingress Tool Transfer",
      "Multi-Stage C2",
      "Non-Application Layer Protocol",
      "Non-Standard Port",
      "Protocol Tunneling",
      "Proxy (4)",
      "Remote Access Software",
      "Traffic Signaling (2)",
      "Uncommonly Used Port",
      "Web Service (3)",
      "Zero-Day C2 Channel"
    ]
  },
  {
    name: "Exfiltration",
    countText: "9 techniques",
    techniques: [
      "Automated Exfiltration",
      "Exfiltration Over Alternative Protocol (3)",
      "Exfiltration Over Bluetooth",
      "Exfiltration Over C2 Channel",
      "Exfiltration Over Encrypted Non-C2",
      "Exfiltration Over Network Medium",
      "Exfiltration Over Other Network Medium",
      "Exfiltration Over Web Service (4)",
      "Scheduled Transfer"
    ]
  },
  {
    name: "Impact",
    countText: "15 techniques",
    techniques: [
      "Account Access Removal",
      "Data Destruction",
      "Data Encrypted for Impact",
      "Data Manipulation (3)",
      "Defacement (2)",
      "Disk Structure Wipe (2)",
      "Endpoint Denial of Service (2)",
      "Financial Theft",
      "Firmware Corruption"
    ]
  }
]

export const MitreMatrixPreview = () => {
  const [selectedTech, setSelectedTech] = useState<{ tactic: string; title: string; subCount?: string } | null>(null)

  // 6 Primary Enterprise Tactics that cover the killchain cleanly without scrolling
  const keyTactics = [
    {
      name: "Reconnaissance",
      countText: "12 techniques",
      techniques: [
        { title: "Active Scanning", subCount: "3" },
        { title: "Phishing for Info", subCount: "4" },
        { title: "Search Public DBs", subCount: "5" },
      ]
    },
    {
      name: "Initial Access",
      countText: "11 techniques",
      techniques: [
        { title: "Drive-by Compromise" },
        { title: "Exploit Public App" },
        { title: "Phishing", subCount: "4" },
      ]
    },
    {
      name: "Execution",
      countText: "20 techniques",
      techniques: [
        { title: "Command & Scripting", subCount: "13" },
        { title: "Native API" },
        { title: "Scheduled Task/Job", subCount: "5" },
      ]
    },
    {
      name: "Persistence",
      countText: "22 techniques",
      techniques: [
        { title: "Account Manipulation", subCount: "7" },
        { title: "Boot Autostart", subCount: "14" },
        { title: "Create Account", subCount: "3" },
      ]
    },
    {
      name: "Credential Access",
      countText: "17 techniques",
      techniques: [
        { title: "Brute Force", subCount: "4" },
        { title: "OS Credential Dumping", subCount: "8" },
        { title: "MFA Interception" },
      ]
    },
    {
      name: "Defense Evasion",
      countText: "30 techniques",
      techniques: [
        { title: "Indicator Removal", subCount: "8" },
        { title: "Masquerading", subCount: "12" },
        { title: "Obfuscated Files", subCount: "18" },
      ]
    }
  ]

  return (
    <div className="relative w-full pt-2 pb-2 px-2 sm:px-4 bg-[#05020a] rounded-2xl border border-white/10">
      {/* Matrix Clean Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 p-3.5 rounded-xl border border-white/10 bg-[#0a0418]/90">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8b3dff] bg-[#8b3dff]/15 px-3 py-1 rounded-md border border-[#8b3dff]/30 flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-[#8b3dff]" />
            ATT&CK® Enterprise Matrix
          </span>
          <span className="text-gray-300 text-xs font-mono">
            14 Tactics • 250+ Verified TTPs
          </span>
        </div>
        <span className="text-xs text-gray-400 font-mono hidden sm:inline">
          Full Telemetry & D3FEND Mapping
        </span>
      </div>

      {/* Non-scrollable Static Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {keyTactics.map((tactic, tIdx) => (
          <div
            key={tIdx}
            className="flex flex-col border border-white/10 rounded-xl bg-[#090415] p-3 shadow-md hover:border-[#8b3dff]/40 transition-colors"
          >
            {/* Tactic Header */}
            <div className="pb-2 border-b border-white/10 mb-2">
              <h4 className="text-xs font-bold text-white tracking-tight leading-tight truncate">
                {tactic.name}
              </h4>
              <span className="text-[10px] text-[#8b3dff] font-mono font-semibold block mt-0.5">
                {tactic.countText}
              </span>
            </div>

            {/* Techniques List */}
            <div className="space-y-1.5">
              {tactic.techniques.map((tech, techIdx) => (
                <button
                  key={techIdx}
                  onClick={() =>
                    setSelectedTech({
                      tactic: tactic.name,
                      title: tech.title,
                      subCount: tech.subCount,
                    })
                  }
                  className="w-full text-left p-2 rounded-lg text-[11px] leading-tight border bg-[#0f0720]/90 border-white/10 text-gray-300 hover:bg-[#1b0c3a] hover:border-[#8b3dff]/50 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span className="truncate pr-1 font-medium text-gray-200 group-hover:text-white">
                    {tech.title}
                  </span>
                  {tech.subCount && (
                    <span className="text-[9px] font-mono font-bold text-[#c084fc] bg-[#8b3dff]/20 px-1 py-0.5 rounded border border-[#8b3dff]/30 shrink-0">
                      +{tech.subCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Technique Detail Modal */}
      {selectedTech && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-2xl border border-[#8b3dff]/40 bg-[#0c0418] p-6 shadow-[0_0_50px_rgba(139,61,255,0.3)]">
            <button
              onClick={() => setSelectedTech(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-full bg-white/5 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-[10px] font-bold text-[#8b3dff] bg-[#8b3dff]/15 px-2 py-0.5 rounded border border-[#8b3dff]/30 uppercase">
                {selectedTech.tactic} Tactic
              </span>
              {selectedTech.subCount && (
                <span className="font-mono text-[10px] font-bold text-cyan-400 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/30">
                  +{selectedTech.subCount} Sub-techniques
                </span>
              )}
            </div>

            <h3 className="text-xl font-sans font-bold text-white mb-2">
              {selectedTech.title}
            </h3>

            <p className="text-gray-300 text-xs leading-relaxed mb-4">
              ATLAS continuously monitors adversary TTPs associated with <strong className="text-white">{selectedTech.title}</strong> across enterprise environments, executing automated defensive playbooks to contain malicious behavior.
            </p>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2 mb-5 text-xs">
              <div className="flex items-center justify-between text-gray-300 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-[#8b3dff]" />
                  Recommended D3FEND Mechanism
                </span>
                <span className="text-[#8b3dff] font-mono">D3-TTP</span>
              </div>
              <p className="text-gray-400 text-[11px]">
                Automated perimeter isolation, credential hardening, and process integrity auditing deployed automatically.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedTech(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-300 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <a
                href="https://attack.mitre.org"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#8b3dff] text-white text-xs font-semibold hover:bg-[#9b5cff] flex items-center gap-1.5"
              >
                Official MITRE ATT&CK <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function ATLASFeatures() {
  return (
    <section className="py-16 md:py-28 bg-[#07030f] border-b border-brand-border">
      
      {/* Seamless Edge-to-Edge Showcase Video */}
      <div className="relative mb-24 w-full overflow-hidden">

        {/* Video Wrapper (Extra Large) */}
        <div className="relative w-full max-w-[1400px] mx-auto px-2 sm:px-6 lg:px-8 flex items-center justify-center">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto max-h-[92vh] object-cover rounded-2xl md:rounded-3xl"
          >
            <source src={flowVideo} type="video/mp4" />
            <source src="/flow_video.mp4" type="video/mp4" />
          </video>

          {/* 4-Way Gradient Edge Masking for Seamless Integration */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#07030f] via-transparent to-[#07030f] opacity-80 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07030f] via-transparent to-[#07030f] opacity-70 pointer-events-none" />
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4">
        {/* Section label */}
        <div className="mb-10 text-left px-2">
          <p className="text-[11px] font-semibold text-[#8b3dff] tracking-[0.2em] uppercase mb-3">Capabilities</p>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">
            What ATLAS actually does.
          </h2>
        </div>

        <div className="grid border border-white/8 rounded-2xl overflow-hidden md:grid-cols-2">

          {/* ── Cell 01: APT Attribution + threat map ── */}
          <div>
            <div className="p-6 sm:p-10">
              <span className="flex items-center gap-2 text-gray-500 text-sm">
                <Shield className="size-4 text-[#8b3dff]" />
                <span className="font-mono text-[#8b3dff] font-bold text-xs tracking-wider">01</span>
                APT & Threat Actor Attribution Engine
              </span>
              <p className="mt-6 text-xl font-semibold text-white leading-snug">
                AI-powered IOC intelligence mapping against nation-state APTs and cybercriminal groups.
              </p>
            </div>

            <div aria-hidden className="relative">
              {/* Map */}
              <div className="relative overflow-hidden p-3 md:p-4">
                <ThreatMap />
              </div>
            </div>
          </div>

          {/* ── Cell 02: Dark Web Surveillance ── */}
          <div className="overflow-hidden border-t border-white/8 md:border-0 md:border-l bg-[#08030f] p-6 sm:p-10">
            <div className="relative z-10">
              <span className="flex items-center gap-2 text-gray-500 text-sm">
                <Eye className="size-4 text-[#8b3dff]" />
                <span className="font-mono text-[#8b3dff] font-bold text-xs tracking-wider">02</span>
                Real-Time & Historical Dark Web Surveillance
              </span>
              <p className="my-6 text-xl font-semibold text-white leading-snug">
                Continuous monitoring of underground sources to detect data leaks, exposure, and emerging risks.
              </p>
            </div>

            {/* Live dark web feed mock */}
            <div aria-hidden className="flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="flex justify-center items-center size-5 rounded-full border border-white/10">
                    <span className="size-3 rounded-full bg-[#8b3dff] animate-pulse" />
                  </span>
                  <span className="text-gray-500 text-xs">Dark Forum · 3 min ago</span>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/8 mt-1 w-4/5 p-3 text-xs text-gray-300">
                  Selling 2.4M finance sector records — verified fresh. PM for sample.
                </div>
              </div>
              <div>
                <div className="rounded-lg mb-1.5 ml-auto w-4/5 bg-[#8b3dff]/20 border border-[#8b3dff]/30 p-3 text-xs text-[#c084fc]">
                  ATLAS ALERT: Credential dump detected. 847 hashes matched against monitored targets. Escalated to SOC.
                </div>
                <span className="text-gray-500 block text-right text-xs">Now · Auto-triaged</span>
              </div>
            </div>
          </div>

          {/* ── Cells 03 & 04: text above chart ── */}
          <div className="col-span-2 flex flex-col border-t border-white/8">
            <div className="px-6 pt-8 pb-4 md:px-10 md:pt-10">
              <span className="flex items-center gap-2 text-gray-500 text-sm">
                <Activity className="size-4 text-[#8b3dff]" />
                <span className="font-mono text-[#8b3dff] font-bold text-xs tracking-wider">03</span>
                Adversary-Focused Hardening & Attack Matrix Intelligence
              </span>
              <p className="mt-5 text-xl font-semibold text-white leading-snug max-w-lg">
                Actionable recommendations aligned to predicted threat actor behaviour.{' '}
                <span className="text-gray-500">
                  Identifies sector-targeting adversaries and maps TTPs for proactive defense.
                </span>
              </p>
            </div>
            <MitreMatrixPreview />
          </div>



        </div>
      </div>
    </section>
  )
}

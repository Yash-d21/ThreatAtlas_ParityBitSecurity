import { useState } from 'react'
import { motion } from 'motion/react'
import { Activity, Shield, Eye, Search, X, ExternalLink, Info, CheckCircle, Filter, ArrowRight } from 'lucide-react'
import DottedMap from 'dotted-map'
import flowVideo from '../flow_video.mp4'
import matrixShowcase from '../matrix_showcase.png'

/* ── Dotted world map (threat geography) ── */
const map = new DottedMap({ height: 55, grid: 'diagonal' })
const points = map.getPoints()

const ThreatMap = () => (
  <svg viewBox="0 0 120 60" style={{ background: 'transparent' }} className="w-full opacity-100">
    {points.map((point, i) => (
      <circle key={i} cx={point.x} cy={point.y} r={0.32} fill="rgba(168,85,247,0.8)" />
    ))}
    {/* Highlighted threat origin markers for Canada, Dubai, and India */}
    <circle cx={25} cy={14} r={1.6} fill="#a855f7" opacity={1} />
    <circle cx={72} cy={25} r={1.4} fill="#ef4444" opacity={1} />
    <circle cx={80} cy={24} r={1.5} fill="#f59e0b" opacity={1} />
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
    <div className="relative w-full pt-3 pb-3 px-3 sm:px-5 bg-white rounded-2xl border border-slate-200 shadow-2xl text-slate-900">
      {/* Matrix Clean Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 p-4 rounded-xl border border-slate-200 bg-slate-50/90">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-white bg-slate-900 px-3.5 py-1.5 rounded-md border border-slate-800 flex items-center gap-2 shadow-sm">
            <Shield className="w-3.5 h-3.5 text-white" />
            ATT&CK® Enterprise Matrix
          </span>
          <span className="text-slate-900 text-xs font-mono font-bold">
            14 Tactics • 250+ Verified TTPs
          </span>
        </div>
        <span className="text-xs text-slate-600 font-mono font-medium hidden sm:inline">
          Full Telemetry & D3FEND Mapping
        </span>
      </div>

      {/* Non-scrollable Static Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {keyTactics.map((tactic, tIdx) => (
          <div
            key={tIdx}
            className="flex flex-col border border-slate-200 rounded-xl bg-slate-50/70 p-3.5 shadow-xs hover:border-slate-400 hover:shadow-md transition-all"
          >
            {/* Tactic Header */}
            <div className="pb-2 border-b border-slate-200 mb-2.5">
              <h4 className="text-xs font-bold text-slate-900 tracking-tight leading-tight truncate">
                {tactic.name}
              </h4>
              <span className="text-[10px] text-slate-500 font-mono font-semibold block mt-0.5">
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
                  className="w-full text-left p-2 rounded-lg text-[11px] leading-tight border bg-white border-slate-200 text-slate-800 hover:bg-slate-900 hover:border-slate-900 hover:text-white transition-all flex items-center justify-between group cursor-pointer shadow-xs"
                >
                  <span className="truncate pr-1 font-semibold text-slate-800 group-hover:text-white">
                    {tech.title}
                  </span>
                  {tech.subCount && (
                    <span className="text-[9px] font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 group-hover:bg-slate-800 group-hover:text-white group-hover:border-slate-700 shrink-0 transition-colors">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-900">
            <button
              onClick={() => setSelectedTech(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-1 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-[10px] font-bold text-white bg-slate-900 px-2.5 py-0.5 rounded border border-slate-800 uppercase">
                {selectedTech.tactic} Tactic
              </span>
              {selectedTech.subCount && (
                <span className="font-mono text-[10px] font-bold text-slate-800 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-300">
                  +{selectedTech.subCount} Sub-techniques
                </span>
              )}
            </div>

            <h3 className="text-xl font-sans font-bold text-slate-900 mb-2">
              {selectedTech.title}
            </h3>

            <p className="text-slate-600 text-xs leading-relaxed mb-4">
              ATLAS continuously monitors adversary TTPs associated with <strong className="text-slate-900">{selectedTech.title}</strong> across enterprise environments, executing automated defensive playbooks to contain malicious behavior.
            </p>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 mb-5 text-xs">
              <div className="flex items-center justify-between text-slate-800 font-semibold">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-slate-900" />
                  Recommended D3FEND Mechanism
                </span>
                <span className="text-slate-900 font-mono font-bold">D3-TTP</span>
              </div>
              <p className="text-slate-600 text-[11px]">
                Automated perimeter isolation, credential hardening, and process integrity auditing deployed automatically.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedTech(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Close
              </button>
              <a
                href="https://attack.mitre.org/matrices/enterprise/"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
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
          <div className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl">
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

            {/* Seamless deep edge feathering into background */}
            <div className="absolute inset-0 pointer-events-none rounded-2xl md:rounded-3xl shadow-[inset_0_0_60px_30px_#07030f]" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55 }}
          className="mb-10 text-left px-2"
        >
          <p className="text-[11px] font-semibold text-[#8b3dff] tracking-[0.2em] uppercase mb-3">Capabilities</p>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">
            What ATLAS actually does.
          </h2>
        </motion.div>

        <div className="grid border border-white/8 rounded-2xl overflow-hidden md:grid-cols-2">

          {/* ── Cell 01: APT Attribution + threat map ── */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
          >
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
          </motion.div>

          {/* ── Cell 02: Dark Web Surveillance ── */}
          <div className="overflow-hidden border-t border-white/8 md:border-0 md:border-l bg-[#08030f] p-6 sm:p-10 flex flex-col justify-between">
            <div className="relative z-10 mb-4">
              <span className="flex items-center gap-2 text-gray-500 text-sm">
                <Eye className="size-4 text-[#8b3dff]" />
                <span className="font-mono text-[#8b3dff] font-bold text-xs tracking-wider">02</span>
                Real-Time & Historical Dark Web Surveillance
              </span>
              <p className="mt-4 mb-2 text-xl font-semibold text-white leading-snug">
                Continuous monitoring of underground sources to detect data leaks, exposure, and emerging risks.
              </p>
            </div>

            {/* Live dark web feed mock (4 conversations loading one by one) */}
            <div aria-hidden className="flex flex-col gap-4">
              {/* Msg 1 */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: 0.1 }}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5 w-5/6">
                  <div className="flex items-center gap-2">
                    <span className="flex justify-center items-center size-5 rounded-full border border-white/10">
                      <span className="size-3 rounded-full bg-[#8b3dff] animate-pulse" />
                    </span>
                    <span className="text-gray-400 text-xs font-medium">Dark Forum</span>
                    <span className="text-gray-600 text-xs">• 3 min ago</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-400">
                    API: Tor Crawler v2
                  </span>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/8 mt-1 w-5/6 p-3 text-xs text-gray-300">
                  <p>Selling 2.4M finance sector records — verified fresh. PM for sample.</p>
                  <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-gray-400">Source: <span className="text-[#c084fc]">BreachForums, Exploit.in, <span className="text-purple-300 font-semibold">and 12+ more</span></span></span>
                    <span className="text-emerald-400 font-medium">Verified Stream</span>
                  </div>
                </div>
              </motion.div>

              {/* Msg 2 */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: 0.35 }}
              >
                <div className="rounded-lg mb-1.5 ml-auto w-5/6 bg-[#8b3dff]/20 border border-[#8b3dff]/30 p-3 text-xs text-[#c084fc]">
                  ATLAS ALERT: Credential dump detected. 847 hashes matched against monitored targets. Escalated to SOC.
                </div>
                <span className="text-gray-500 block text-right text-xs">Now · Auto-triaged</span>
              </motion.div>

              {/* Msg 3 */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: 0.6 }}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5 w-5/6">
                  <div className="flex items-center gap-2">
                    <span className="flex justify-center items-center size-5 rounded-full border border-white/10">
                      <span className="size-2.5 rounded-full bg-red-500" />
                    </span>
                    <span className="text-gray-400 text-xs font-medium">Ransomware Leak Site</span>
                    <span className="text-gray-600 text-xs">• 14 min ago</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-red-400">
                    API: DLS Ingestion Feed
                  </span>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/8 mt-1 w-5/6 p-3 text-xs text-gray-300">
                  <p>Exfiltrated 180GB internal source repositories & API keys listed for auction.</p>
                  <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-gray-400">Source: <span className="text-red-400">LockBit DLS, ALPHV, <span className="text-red-300 font-semibold">and 12+ more</span></span></span>
                    <span className="text-red-400 font-medium">Critical Risk</span>
                  </div>
                </div>
              </motion.div>

              {/* Msg 4 */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: 0.85 }}
              >
                <div className="rounded-lg mb-1.5 ml-auto w-5/6 bg-emerald-500/15 border border-emerald-500/30 p-3 text-xs text-emerald-300">
                  ATLAS ACTION: Revoked 14 compromised API tokens. Isolation playbook executed.
                </div>
                <span className="text-gray-500 block text-right text-xs">11 min ago · Auto-mitigated</span>
              </motion.div>
            </div>
          </div>

          {/* ── Cells 03 & 04: Split Showcase Card (Exact image.png cut-off corner layout) ── */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="col-span-2 border-t border-white/8 bg-[#08030f] p-6 sm:p-10 lg:p-14 overflow-hidden relative min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] flex items-center"
          >
            {/* Left Content (Text & CTA) */}
            <div className="relative z-10 max-w-lg lg:max-w-xl space-y-6">
              <div className="flex items-center gap-2">
                <Activity className="size-4 text-[#8b3dff]" />
                <span className="font-mono text-[#8b3dff] font-bold text-xs tracking-wider uppercase">
                  03 • Attack Matrix Intelligence
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold text-white leading-tight tracking-tight">
                Adversary-Focused Hardening & Matrix Engine
              </h3>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Actionable recommendations aligned to predicted threat actor behaviour. Identifies sector-targeting adversaries and maps TTPs for proactive defense.
              </p>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-full border border-white/30 text-white font-medium text-xs sm:text-sm hover:bg-white hover:text-black hover:border-white transition-all inline-flex items-center gap-2.5 cursor-pointer shadow-lg"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Side Image (Clean borderless screen blend - no laptop bezel or black box background) */}
            <div className="absolute top-6 sm:top-10 lg:top-12 -right-8 sm:-right-12 md:-right-16 lg:-right-20 bottom-0 w-[55%] sm:w-[58%] md:w-[60%] lg:w-[62%] h-[calc(100%-1.5rem)] sm:h-[calc(100%-2.5rem)] overflow-hidden pointer-events-none [mask-image:linear-gradient(to_left,black_75%,transparent_100%)]">
              <img
                src={matrixShowcase}
                alt="Bulk Interception Monitoring Center & Link Analysis"
                className="w-full h-full object-cover object-[3.5%_4.5%] scale-[1.2] origin-top-left rounded-tl-2xl opacity-95 shadow-2xl"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

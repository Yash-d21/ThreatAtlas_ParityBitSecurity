import { useState, useEffect } from 'react'
import { Activity, Shield, Eye } from 'lucide-react'
import DottedMap from 'dotted-map'

/* ── Dotted world map (threat geography) ── */
const map = new DottedMap({ height: 55, grid: 'diagonal' })
const points = map.getPoints()

const ThreatMap = () => (
  <svg viewBox="0 0 120 60" style={{ background: 'transparent' }} className="w-full opacity-60">
    {points.map((point, i) => (
      <circle key={i} cx={point.x} cy={point.y} r={0.18} fill="rgba(139,61,255,0.55)" />
    ))}
    {/* Highlighted threat origin markers */}
    <circle cx={86} cy={24} r={1.2} fill="#8b3dff" opacity={0.9} />
    <circle cx={86} cy={24} r={2.5} fill="#8b3dff" opacity={0.2} />
    <circle cx={52} cy={20} r={1.0} fill="#ef4444" opacity={0.9} />
    <circle cx={52} cy={20} r={2.2} fill="#ef4444" opacity={0.2} />
    <circle cx={103} cy={30} r={0.9} fill="#f59e0b" opacity={0.9} />
    <circle cx={103} cy={30} r={2.0} fill="#f59e0b" opacity={0.2} />
  </svg>
)

/* ── MITRE ATT&CK Matrix Preview (Extracted from MITRE matrix) ── */
const MITRE_TACTICS = [
  {
    name: 'Impact',
    id: 'TA0040',
    techniques: [
      { id: 'T1561.002', name: 'Disk Structure Wipe', color: 'purple' },
      { id: 'T1498.001', name: 'Direct Network Flood', color: 'purple' },
      { id: 'T1492', name: 'Stored Data Manipulation', color: 'purple' },
      { id: 'T1491.002', name: 'External Defacement', color: 'teal' },
      { id: 'T1499.001', name: 'OS Exhaustion Flood', color: 'purple' },
      { id: 'T1485.001', name: 'Lifecycle-Triggered Deletion', color: 'purple' },
      { id: 'T1496.003', name: 'SMS Pumping', color: 'purple' },
    ],
  },
  {
    name: 'Persistence',
    id: 'TA0003',
    techniques: [
      { id: 'T1053.005', name: 'Scheduled Task', color: 'purple' },
      { id: 'T1205.002', name: 'Socket Filters', color: 'purple' },
      { id: 'T1156', name: 'Malicious Shell Modification', color: 'purple' },
      { id: 'T1067', name: 'Bootkit', color: 'purple' },
      { id: 'T1037', name: 'Boot or Logon Init Scripts', color: 'gold' },
      { id: 'T1161', name: 'LC_LOAD_DYLIB Addition', color: 'purple' },
      { id: 'T1150', name: 'Plist Modification', color: 'purple' },
    ],
  },
  {
    name: 'Privilege Escalation',
    id: 'TA0004',
    techniques: [
      { id: 'T1055.011', name: 'Extra Window Memory Injection', color: 'teal' },
      { id: 'T1053.005', name: 'Scheduled Task', color: 'purple' },
      { id: 'T1037', name: 'Boot or Logon Init Scripts', color: 'gold' },
      { id: 'T1150', name: 'Plist Modification', color: 'purple' },
      { id: 'T1574.007', name: 'Path Interception by PATH Var', color: 'teal' },
      { id: 'T1044', name: 'File System Permissions Weakness', color: 'purple' },
      { id: 'T1546.013', name: 'PowerShell Profile', color: 'teal' },
    ],
  },
  {
    name: 'Lateral Movement',
    id: 'TA0008',
    techniques: [
      { id: 'T1021.005', name: 'VNC', color: 'purple' },
      { id: 'T1080', name: 'Taint Shared Content', color: 'purple' },
      { id: 'T1527', name: 'Application Access Token', color: 'teal' },
      { id: 'T1021.004', name: 'SSH', color: 'purple' },
      { id: 'T1017', name: 'Application Deployment Software', color: 'purple' },
      { id: 'T1091', name: 'Replication Via Removable Media', color: 'purple' },
      { id: 'T1021.008', name: 'Direct Cloud VM Connections', color: 'teal' },
    ],
  },
  {
    name: 'Defense Evasion',
    id: 'TA0005',
    techniques: [
      { id: 'T1055.011', name: 'Extra Window Memory Injection', color: 'teal' },
      { id: 'T1205.002', name: 'Socket Filters', color: 'purple' },
      { id: 'T1066', name: 'Indicator Removal from Tools', color: 'purple' },
      { id: 'T1027.011', name: 'Fileless Storage', color: 'purple' },
      { id: 'T1218.011', name: 'Rundll32', color: 'purple' },
      { id: 'T1143', name: 'Hidden Window', color: 'purple' },
      { id: 'T1027.009', name: 'Embedded Payloads', color: 'purple' },
    ],
  },
  {
    name: 'Exfiltration',
    id: 'TA0010',
    techniques: [
      { id: 'T1567', name: 'Exfiltration Over Web Service', color: 'purple' },
      { id: 'T1567.004', name: 'Exfiltration Over Webhook', color: 'purple' },
      { id: 'T1029', name: 'Scheduled Transfer', color: 'purple' },
      { id: 'T1011', name: 'Exfiltration Over Network Medium', color: 'purple' },
      { id: 'T1011.001', name: 'Exfiltration Over Bluetooth', color: 'teal' },
      { id: 'T1020', name: 'Automated Exfiltration', color: 'purple' },
      { id: 'T1048.003', name: 'Exfiltration Over Encrypted Non-C2', color: 'purple' },
    ],
  },
  {
    name: 'Discovery',
    id: 'TA0007',
    techniques: [
      { id: 'T1033', name: 'System Owner/User Discovery', color: 'purple' },
      { id: 'T1613', name: 'Container & Resource Discovery', color: 'teal' },
      { id: 'T1016.001', name: 'Internet Connection Discovery', color: 'purple' },
      { id: 'T1069', name: 'Permission Groups Discovery', color: 'purple' },
      { id: 'T1069.003', name: 'Cloud Groups', color: 'teal' },
      { id: 'T1615', name: 'Group Policy Discovery', color: 'purple' },
      { id: 'T1632', name: 'Device Driver Discovery', color: 'purple' },
    ],
  },
  {
    name: 'Collection',
    id: 'TA0009',
    techniques: [
      { id: 'T1560.001', name: 'Archive via Utility', color: 'purple' },
      { id: 'T1113', name: 'Screen Capture', color: 'purple' },
      { id: 'T1557', name: 'Adversary-in-the-Middle', color: 'purple' },
      { id: 'T1056.001', name: 'Keylogging', color: 'purple' },
      { id: 'T1602', name: 'Data from Config Repository', color: 'teal' },
      { id: 'T1213.002', name: 'SharePoint', color: 'purple' },
      { id: 'T1123', name: 'Audio Capture', color: 'purple' },
    ],
  },
  {
    name: 'Resource Development',
    id: 'TA0042',
    techniques: [
      { id: 'T1383', name: 'Acquire Infrastructure', color: 'purple' },
      { id: 'T1583.007', name: 'Serverless', color: 'purple' },
      { id: 'T1588.007', name: 'Artificial Intelligence', color: 'teal' },
      { id: 'T1584.008', name: 'Network Devices', color: 'purple' },
      { id: 'T1583.008', name: 'Malvertising', color: 'purple' },
      { id: 'T1588.004', name: 'Digital Certificates', color: 'purple' },
      { id: 'T1583.002', name: 'DNS Server', color: 'teal' },
    ],
  },
]

const CHUNK_SIZE = 3
const TOTAL_PAGES = Math.ceil(MITRE_TACTICS.length / CHUNK_SIZE)

const MitreMatrixPreview = () => {
  const [activePage, setActivePage] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePage((prev) => (prev + 1) % TOTAL_PAGES)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const visibleTactics = MITRE_TACTICS.slice(
    activePage * CHUNK_SIZE,
    (activePage + 1) * CHUNK_SIZE
  )

  return (
    <div className="relative w-full overflow-hidden pt-4 pb-2 px-4 sm:px-8 bg-[#06020c]">
      <style>{`
        @keyframes mitreProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>

      {/* Matrix Header / Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8b3dff] bg-[#8b3dff]/15 px-2 py-0.5 rounded border border-[#8b3dff]/30">
            ATT&CK® v14.1
          </span>
          <span className="text-gray-400 font-medium hidden sm:inline">Enterprise Matrix TTP Mapping</span>
        </div>

        {/* Page Switcher Dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: TOTAL_PAGES }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActivePage(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activePage === idx ? 'w-6 bg-[#8b3dff]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to tactic page ${idx + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3 text-[11px] text-gray-500 font-mono">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#8b3dff]" />
            Monitored
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-cyan-400" />
            Active
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-amber-400" />
            Triggered
          </span>
        </div>
      </div>

      {/* Tactics Columns Container */}
      <div key={activePage} className="grid grid-cols-1 sm:grid-cols-3 gap-3 transition-opacity duration-500">
        {visibleTactics.map((tactic) => (
          <div key={tactic.id} className="flex flex-col gap-1.5">
            {/* Column Header */}
            <div className="bg-white/5 border border-white/10 rounded-md p-1.5 text-center">
              <p className="font-mono text-[9px] text-[#8b3dff] font-semibold tracking-wider">
                {tactic.id}
              </p>
              <p className="text-[11px] font-medium text-gray-200 truncate leading-tight">
                {tactic.name}
              </p>
            </div>

            {/* Technique Cards */}
            {tactic.techniques.map((tech, idx) => {
              const isTeal = tech.color === 'teal'
              const isGold = tech.color === 'gold'

              return (
                <div
                  key={`${tactic.id}-${tech.id}-${idx}`}
                  className={`group relative rounded-md p-1.5 border transition-all text-left ${
                    isTeal
                      ? 'bg-cyan-950/40 border-cyan-500/30 text-cyan-200 shadow-[0_0_10px_rgba(6,182,212,0.12)]'
                      : isGold
                      ? 'bg-amber-950/40 border-amber-500/30 text-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.12)]'
                      : 'bg-purple-950/30 border-purple-500/20 text-purple-200/90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="font-mono text-[8px] font-semibold tracking-wider opacity-75">
                      {tech.id}
                    </span>
                    {isTeal && <span className="size-1 rounded-full bg-cyan-400" />}
                    {isGold && <span className="size-1 rounded-full bg-amber-400 animate-pulse" />}
                  </div>
                  <p className="text-[9.5px] leading-tight font-normal line-clamp-2">
                    {tech.name}
                  </p>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {/* Bottom Blur & Gradient Fade Overlay */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06020c] via-[#06020c]/90 to-transparent backdrop-blur-[2px] pointer-events-none z-10 flex items-end justify-center pb-3">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-[#0c051a]/90 px-4 py-1.5 text-xs text-gray-300 backdrop-blur-md shadow-2xl">
          <span className="size-2 rounded-full bg-[#8b3dff] animate-pulse" />
          <span className="font-medium">193 MITRE ATT&CK® Sub-techniques Mapped & Automated</span>
        </div>
      </div>
    </div>
  )
}

export function ATLASFeatures() {
  return (
    <section className="px-4 py-16 md:py-28 bg-brand-dark border-b border-brand-border">
      <div className="mx-auto max-w-5xl">

        {/* Section label */}
        <div className="mb-10 text-left px-2">
          <p className="text-[11px] font-semibold text-[#8b3dff] tracking-[0.2em] uppercase mb-3">Capabilities</p>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-white">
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
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 z-[1]"
                  style={{ background: 'radial-gradient(ellipse at center bottom, #07030f 0%, transparent 70%)' }}
                />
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

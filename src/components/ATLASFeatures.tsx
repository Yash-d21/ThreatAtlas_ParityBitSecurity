import { Activity, Shield, Eye } from 'lucide-react'
import DottedMap from 'dotted-map'
import { Area, AreaChart, CartesianGrid } from 'recharts'
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from './ui/chart'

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

/* ── IOC monitoring area chart ── */
const chartConfig = {
  iocs: {
    label: 'IOCs Detected',
    color: '#8b3dff',
  },
  threats: {
    label: 'Active Threats',
    color: '#c084fc',
  },
} satisfies ChartConfig

const chartData = [
  { month: 'Jan', iocs: 1200, threats: 340 },
  { month: 'Feb', iocs: 1800, threats: 520 },
  { month: 'Mar', iocs: 1400, threats: 410 },
  { month: 'Apr', iocs: 2600, threats: 780 },
  { month: 'May', iocs: 2100, threats: 620 },
  { month: 'Jun', iocs: 3800, threats: 940 },
]

const MonitoringChart = () => (
  <ChartContainer className="h-48 md:h-72 aspect-auto w-full" config={chartConfig}>
    <AreaChart data={chartData} margin={{ left: 0, right: 0 }}>
      <defs>
        <linearGradient id="fillIoc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b3dff" stopOpacity={0.5} />
          <stop offset="65%" stopColor="#8b3dff" stopOpacity={0.05} />
        </linearGradient>
        <linearGradient id="fillThreats" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c084fc" stopOpacity={0.4} />
          <stop offset="65%" stopColor="#c084fc" stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
      <ChartTooltip
        cursor={false}
        content={
          <ChartTooltipContent className="bg-[#0b0415] border-white/10 text-gray-200" />
        }
      />
      <Area
        strokeWidth={2}
        dataKey="threats"
        type="stepBefore"
        fill="url(#fillThreats)"
        stroke="#c084fc"
        stackId="a"
      />
      <Area
        strokeWidth={2}
        dataKey="iocs"
        type="stepBefore"
        fill="url(#fillIoc)"
        stroke="#8b3dff"
        stackId="a"
      />
    </AreaChart>
  </ChartContainer>
)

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
              {/* Attribution tooltip overlay */}
              <div className="absolute inset-0 z-10 m-auto size-fit">
                <div className="relative flex w-fit items-center gap-2 rounded-lg bg-[#0b0415] border border-white/10 px-3 py-1.5 text-xs font-medium shadow-lg text-gray-200">
                  <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-pulse" />
                  APT29 — Origin: Russia · Confidence 97%
                </div>
                <div className="absolute inset-2 -bottom-2 mx-auto rounded-lg border border-white/8 bg-[#090414] px-3 py-4 text-xs shadow-md" />
              </div>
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
            <MonitoringChart />
          </div>



        </div>
      </div>
    </section>
  )
}

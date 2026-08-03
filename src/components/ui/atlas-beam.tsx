import { forwardRef, useRef } from "react";
import { AnimatedBeam } from "./animated-beam";
import { cn } from "../../lib/utils";

// Small icon node — no label, just icon
const Node = forwardRef<HTMLDivElement, { className?: string; children?: React.ReactNode }>(
  ({ className, children }, ref) => (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0e0b1a]",
        className
      )}
    >
      {children}
    </div>
  )
);
Node.displayName = "Node";

// Small label next to node
const NodeRow = forwardRef<HTMLDivElement, { className?: string; children?: React.ReactNode; label: string; sub?: string }>(
  ({ className, children, label, sub }, ref) => (
    <div className="flex items-center gap-2.5 z-10">
      <div ref={ref} className={cn("z-10 flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0e0b1a]", className)}>
        {children}
      </div>
      <div className="flex flex-col">
        <span className="text-[11px] font-medium text-white/80 leading-tight whitespace-nowrap">{label}</span>
        {sub && <span className="text-[9px] text-gray-500 leading-tight whitespace-nowrap">{sub}</span>}
      </div>
    </div>
  )
);
NodeRow.displayName = "NodeRow";

const DarkWebIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="#a78bfa" strokeWidth="1.6"/>
    <path d="M12 3C12 3 8.5 7 8.5 12C8.5 17 12 21 12 21" stroke="#a78bfa" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M12 3C12 3 15.5 7 15.5 12C15.5 17 12 21 12 21" stroke="#a78bfa" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M3 12H21" stroke="#a78bfa" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);
const OSINTIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <circle cx="10" cy="10" r="6" stroke="#60a5fa" strokeWidth="1.6"/>
    <line x1="14.5" y1="14.5" x2="20" y2="20" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);
const IOCIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <polyline points="2,12 6,12 8,5 10,19 12,10 14,15 16,12 22,12" stroke="#f87171" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const APTIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M12 3L20 8V16L12 21L4 16V8L12 3Z" stroke="#fb923c" strokeWidth="1.5" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="2" fill="#fb923c"/>
  </svg>
);
const FeedIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <circle cx="5" cy="19" r="2" fill="#34d399"/>
    <path d="M4 4C4 4 20 4 20 20" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M4 10C4 10 14 10 14 20" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);
const MalwareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L14.5 8H21L15.5 11.5L17.5 18L12 14.5L6.5 18L8.5 11.5L3 8H9.5L12 2Z" stroke="#e879f9" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(232,121,249,0.08)"/>
  </svg>
);

const ThreatAtlasCenter = forwardRef<HTMLDivElement>((_props, ref) => (
  <div className="z-10 flex flex-col items-center gap-1.5">
    <div
      ref={ref}
      className="flex size-14 items-center justify-center rounded-xl border border-[#8b3dff]/50 bg-gradient-to-br from-[#13082a] to-[#0a0418] shadow-[0_0_30px_rgba(139,61,255,0.45)]"
    >
      <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
        <polygon points="18,3 33,31 3,31" stroke="url(#tg)" strokeWidth="1.8" fill="rgba(139,61,255,0.1)" strokeLinejoin="round"/>
        <polygon points="18,12 26,26 10,26" stroke="#8b3dff" strokeWidth="1.2" fill="rgba(139,61,255,0.15)" strokeLinejoin="round"/>
        <circle cx="18" cy="22" r="2.5" fill="#a855f7"/>
        <line x1="18" y1="13" x2="18" y2="20" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round"/>
        <defs>
          <linearGradient id="tg" x1="3" y1="3" x2="33" y2="31" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c084fc"/><stop offset="1" stopColor="#6d28d9"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
    <div className="text-center">
      <span className="block text-[11px] font-bold text-white leading-tight">ThreatAtlas</span>
      <span className="block text-[9px] text-[#8b3dff] font-mono tracking-wider uppercase">Platform</span>
    </div>
  </div>
));
ThreatAtlasCenter.displayName = "ThreatAtlasCenter";

export function ATLASBeam() {
  const containerRef = useRef<HTMLDivElement>(null);
  const darkWebRef = useRef<HTMLDivElement>(null);
  const osintRef = useRef<HTMLDivElement>(null);
  const iocRef = useRef<HTMLDivElement>(null);
  const aptRef = useRef<HTMLDivElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const malwareRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef as React.RefObject<HTMLDivElement>}
      className="relative flex w-full h-full items-center justify-between overflow-hidden"
    >
      {/* Left — sources */}
      <div className="flex flex-col gap-3.5 z-10">
        <NodeRow ref={darkWebRef as React.RefObject<HTMLDivElement>} label="Dark Web Intelligence" sub="Tor · Forums"><DarkWebIcon /></NodeRow>
        <NodeRow ref={osintRef as React.RefObject<HTMLDivElement>} label="OSINT" sub="Open-Source Intel"><OSINTIcon /></NodeRow>
        <NodeRow ref={iocRef as React.RefObject<HTMLDivElement>} label="IOC Intelligence" sub="IPs · Hashes · Domains"><IOCIcon /></NodeRow>
        <NodeRow ref={aptRef as React.RefObject<HTMLDivElement>} label="APT Intelligence" sub="Nation-State Actors"><APTIcon /></NodeRow>
        <NodeRow ref={feedRef as React.RefObject<HTMLDivElement>} label="Threat Feeds" sub="STIX · TAXII · NVD"><FeedIcon /></NodeRow>
        <NodeRow ref={malwareRef as React.RefObject<HTMLDivElement>} label="Malware Intelligence" sub="C2 · Sandboxes"><MalwareIcon /></NodeRow>
      </div>

      {/* Right — ThreatAtlas */}
      <ThreatAtlasCenter ref={centerRef as React.RefObject<HTMLDivElement>} />

      {/* Beams */}
      <AnimatedBeam containerRef={containerRef as React.RefObject<HTMLElement>} fromRef={darkWebRef as React.RefObject<HTMLElement>} toRef={centerRef as React.RefObject<HTMLElement>} curvature={-55} gradientStartColor="#a78bfa" gradientStopColor="#8b3dff" duration={4.5} delay={0} pathColor="rgba(167,139,250,0.12)" />
      <AnimatedBeam containerRef={containerRef as React.RefObject<HTMLElement>} fromRef={osintRef as React.RefObject<HTMLElement>} toRef={centerRef as React.RefObject<HTMLElement>} curvature={-25} gradientStartColor="#60a5fa" gradientStopColor="#8b3dff" duration={5.2} delay={0.4} pathColor="rgba(96,165,250,0.12)" />
      <AnimatedBeam containerRef={containerRef as React.RefObject<HTMLElement>} fromRef={iocRef as React.RefObject<HTMLElement>} toRef={centerRef as React.RefObject<HTMLElement>} curvature={-5} gradientStartColor="#f87171" gradientStopColor="#8b3dff" duration={4.8} delay={0.8} pathColor="rgba(248,113,113,0.12)" />
      <AnimatedBeam containerRef={containerRef as React.RefObject<HTMLElement>} fromRef={aptRef as React.RefObject<HTMLElement>} toRef={centerRef as React.RefObject<HTMLElement>} curvature={5} gradientStartColor="#fb923c" gradientStopColor="#8b3dff" duration={5.5} delay={1.1} pathColor="rgba(251,146,60,0.12)" />
      <AnimatedBeam containerRef={containerRef as React.RefObject<HTMLElement>} fromRef={feedRef as React.RefObject<HTMLElement>} toRef={centerRef as React.RefObject<HTMLElement>} curvature={25} gradientStartColor="#34d399" gradientStopColor="#8b3dff" duration={5} delay={1.5} pathColor="rgba(52,211,153,0.12)" />
      <AnimatedBeam containerRef={containerRef as React.RefObject<HTMLElement>} fromRef={malwareRef as React.RefObject<HTMLElement>} toRef={centerRef as React.RefObject<HTMLElement>} curvature={55} gradientStartColor="#e879f9" gradientStopColor="#8b3dff" duration={4.6} delay={1.9} pathColor="rgba(232,121,249,0.12)" />
    </div>
  );
}

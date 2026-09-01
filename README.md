# ATLAS — Threat Intelligence Platform

Frontend for **ParityBit Security's** threat intelligence workspace. ATLAS presents IOC analysis, MITRE ATT&CK/D3FEND mapping, dark web surveillance views, and extended OSINT modules in a unified dashboard.

Built as a React SPA with sample threat intelligence data for product demonstration and SOC workflow prototyping.

## Tech stack

| Layer | Technologies |
|-------|---------------|
| Framework | React 19, TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS v4 |
| Animation | Motion (Framer Motion), GSAP |
| 3D / WebGL | Three.js, @react-three/fiber, OGL |
| UI | Custom component library (buttons, charts, contact cards, carousel) |
| Icons / Charts | Lucide React, Recharts |

## Modules

- **IOC Intelligence** — indicator lookup and threat report views (IP, domain, hash)
- **MITRE ATT&CK / D3FEND** — technique mapping and defensive countermeasure visualization
- **Dark Intelligence** — breach and underground surveillance report interface
- **Extended Intelligence** — keyword-based OSINT crawler UI
- **Contact / Briefing** — enterprise inquiry and SOC contact forms

## Project structure

```
src/
├── components/
│   ├── IOCIntelligence.tsx
│   ├── MITREAttack.tsx
│   ├── D3FEND.tsx
│   ├── DarkIntelligence.tsx
│   ├── ExtendedIntelligence.tsx
│   ├── ContactForm.tsx
│   └── ui/                  # Shared primitives (button, chart, contact-card, motion-footer)
├── data.ts                  # Sample threat intelligence data
├── App.tsx
└── main.tsx
```

## Getting started

**Prerequisites:** Node.js 18+, npm 9+

```bash
git clone https://github.com/Yash-d21/ThreatAtlas_ParityBitSecurity.git
cd ThreatAtlas_ParityBitSecurity
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | TypeScript type check |

## License

Apache-2.0 — ParityBit Security.

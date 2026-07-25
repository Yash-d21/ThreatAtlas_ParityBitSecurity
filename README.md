# 🛡️ ATLAS — Next-Gen Threat Intelligence & OSINT Surveillance Platform

<div align="center">
  <img width="1200" alt="ATLAS Platform Banner" src="./IOC.png" />
  
  <p align="center">
    <strong>One platform. Every threat answered.</strong><br />
    ATLAS replaces 10+ fragmented security tools. Triage IOCs, surveil the dark web, map adversarial TTPs, and run deep OSINT crawls in seconds.
  </p>

  <p align="center">
    <a href="#-features"><img src="https://img.shields.io/badge/Platform-Enterprise--Grade-8b3dff?style=for-the-badge&logo=shield" alt="Enterprise Security" /></a>
    <a href="#-tech-stack"><img src="https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20TS%20%7C%20Tailwind-6d28d9?style=for-the-badge&logo=react" alt="Tech Stack" /></a>
    <a href="#-getting-started"><img src="https://img.shields.io/badge/Speed-5s%20IOC%20Triage-c084fc?style=for-the-badge&logo=lightning" alt="Speed" /></a>
  </p>
</div>

---

## 🌟 Executive Summary

**ATLAS** (by **ParityBit Security**) is an evidence-first threat intelligence and threat landscape surveillance workspace. Built specifically for SOC analysts, incident response leads, and enterprise CISOs, ATLAS unifies multi-vendor indicator triage, live underground breach monitoring, MITRE ATT&CK/D3FEND mapping, and keyword OSINT scraping under a single unified dashboard.

---

## ✨ Core Features & Intelligence Modules

### ⚡ 1. IOC Intelligence & Multi-Vendor Triage
- **5-Second Global Scan**: Query 93+ international security telemetry providers simultaneously for any IP address, domain, or file hash.
- **Detailed Threat Reports**: High-resolution detection ratios, vendor flags, and threat group attribution (e.g., *Fox Kitten*, *APT29*).
- **Private AI Summaries**: On-premise impact assessments so zero raw query telemetry ever leaves your enterprise perimeter.

### 🕵️‍♂️ 2. Dark Web & Leak Marketplace Surveillance
- **Underground Monitoring**: Live crawlers continuously scan dark web marketplaces, Paste bins, and RaidForums dumps for company assets.
- **Breach & Credential Extraction**: Instant alerts when corporate `@domain.com` email addresses or exposed database records are detected.
- **Active Remediation Triggers**: Automated directory sync hooks for rapid identity credential rotation.

### 🎯 3. MITRE ATT&CK & D3FEND Matrix Mapping
- **10,000+ TTP Combinations**: Interactive matrix mapping adversarial techniques from initial access (T1190) to alternate protocol exfiltration (T1048).
- **Sector-Specific Filtering**: Input enterprise verticals (Healthcare, Finance, Public Sector) to filter threat groups actively targeting your industry.
- **Actionable Countermeasures**: Generates verified defensive mitigations to patch attack paths immediately.

### 🌐 4. Extended Keyword OSINT Crawlers
- **Targeted Keyword Scraping**: Input company names, executive names, or infrastructure ranges.
- **Fine-Tuned AI Deduplication**: Intelligent field evaluation that prunes duplicate records and presents clean, actionable threat intelligence.

### 🔮 5. Premium UI & Motion Experience
- **Interactive 3D Stacking Cards**: Smooth Framer Motion card stack that responds dynamically to page scroll.
- **Cinematic Motion Footer**: GSAP-driven curtain reveal footer featuring giant parallax typography (`ATLAS`), interactive magnetic physics pills, and a quarterly newsletter subscription channel.
- **Shadcn UI Briefing Channel**: Modern dark glassmorphic `ContactCard` system for enterprise inquiries and 24/7 SOC incident response.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| **Build Tooling** | [Vite 6](https://vitejs.dev/) |
| **Styling & Theme** | [Tailwind CSS v4](https://tailwindcss.com/), Vanilla CSS Design System |
| **Animation Engine** | [Framer Motion](https://motion.dev/), [GSAP](https://gsap.com/) (ScrollTrigger, Magnetic Physics) |
| **3D & Canvas** | [Three.js](https://threejs.org/), `@react-three/fiber`, OGL Custom Shaders (`Dither.tsx`) |
| **UI Components** | Custom Shadcn/UI Component Library (`ContactCard`, `Button`, `Input`, `Label`, `Textarea`, `Chart`) |
| **Icons & Charts** | [Lucide React](https://lucide.dev/), [Recharts](https://recharts.org/) |

---

## 📁 Repository Structure

```
ATLAS_FINAL/
├── public/                     # Static public assets
├── src/
│   ├── components/
│   │   ├── ui/                 # Shadcn & Motion primitives
│   │   │   ├── button.tsx      # Custom button variants
│   │   │   ├── chart.tsx       # Recharts wrappers
│   │   │   ├── contact-card.tsx# Dark glass contact card primitive
│   │   │   ├── input.tsx       # Form input primitive
│   │   │   ├── label.tsx       # Form label primitive
│   │   │   ├── motion-footer.tsx# GSAP curtain reveal footer & magnetic pills
│   │   │   └── textarea.tsx    # Textarea primitive
│   │   ├── ATLASFeatures.tsx   # Capabilities matrix grid
│   │   ├── ContactForm.tsx     # Direct briefing & SOC hotline form
│   │   ├── DarkIntelligence.tsx# Dark web surveillance report module
│   │   ├── Dither.tsx          # WebGL dither background shader
│   │   ├── ExtendedIntelligence.tsx # Extended OSINT crawler module
│   │   ├── IOCIntelligence.tsx # 5-second IOC threat analysis report
│   │   └── MITREAttack.tsx     # MITRE ATT&CK matrix visualization
│   ├── lib/
│   │   └── utils.ts            # Utility functions (cn class merger)
│   ├── App.tsx                 # Main application entry & 3D scroll container
│   ├── main.tsx                # React DOM mount point
│   └── vite-env.d.ts           # Vite client & asset declaration module
├── IOC.png                     # Threat analysis report visual asset
├── darkweb.png                 # Dark web surveillance report visual asset
├── mITRE.png                   # MITRE ATT&CK matrix visual asset
├── extended.png                # Extended OSINT crawler visual asset
├── package.json                # Project dependencies & npm scripts
├── tsconfig.json               # TypeScript compiler config & @/* path aliases
└── README.md                   # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher

### 1. Installation

Clone the repository and install all dependencies:

```bash
# Clone repository
git clone https://github.com/ParityBit-Security/ThreatAtlas.git

# Navigate into project directory
cd ThreatAtlas

# Install dependencies
npm install
```

### 2. Development Server

Start the local Vite development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3000`.

### 3. Type Check & Linting

Verify TypeScript compilation without emitting output:

```bash
npm run lint
```

### 4. Production Build

Build the optimized production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 🔐 Security & Privacy Commitments

- **Zero Telemetry Leakage**: All raw indicator lookups are routed through TLS 1.3 proxies with strict zero-logging policies.
- **On-Premise AI Execution**: Private LLM impact summaries process sensitive SOC queries locally inside your corporate perimeter.
- **Scoped Governance**: Role-based access control (RBAC) ensures dark web surveillance datasets remain restricted exclusively to verified security administrators.

---

## 📄 License & Credits

Designed and engineered by **[ParityBit Security](https://paritybitsecurity.com)**.  
Distributed under the **Apache-2.0 License**.

*Securing your data Bit-by-Bit.*

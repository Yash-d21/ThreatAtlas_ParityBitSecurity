import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "../../lib/utils";
import { ArrowUp, Mail, CheckCircle2, ArrowRight } from "lucide-react";
import navLogo from "../../nav-logo.png";

// Register ScrollTrigger safely for React
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. THEME-ADAPTIVE INLINE STYLES
// -------------------------------------------------------------------------
const STYLES = `
.cinematic-footer-wrapper {
  font-family: system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  
  --pill-bg-1: rgba(139, 61, 255, 0.12);
  --pill-bg-2: rgba(11, 4, 21, 0.9);
  --pill-shadow: rgba(0, 0, 0, 0.7);
  --pill-highlight: rgba(139, 61, 255, 0.3);
  --pill-inset-shadow: rgba(0, 0, 0, 0.8);
  --pill-border: rgba(139, 61, 255, 0.35);
  
  --pill-bg-1-hover: rgba(139, 61, 255, 0.25);
  --pill-bg-2-hover: rgba(18, 8, 38, 0.95);
  --pill-border-hover: rgba(192, 132, 252, 0.6);
  --pill-shadow-hover: rgba(139, 61, 255, 0.3);
  --pill-highlight-hover: rgba(255, 255, 255, 0.3);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
  100% { transform: translate(-50%, -50%) scale(1.15); opacity: 0.85; }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(139,61,255,0.6)); }
  15%, 45% { transform: scale(1.25); filter: drop-shadow(0 0 12px rgba(139,61,255,0.9)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

/* Theme-adaptive Grid Background */
.footer-bg-grid {
  background-size: 50px 50px;
  background-image: 
    linear-gradient(to right, rgba(139, 61, 255, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(139, 61, 255, 0.05) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent);
}

/* Theme-adaptive Aurora Glow */
.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%, 
    rgba(139, 61, 255, 0.18) 0%, 
    rgba(109, 40, 217, 0.08) 40%, 
    transparent 70%
  );
}

/* Glass Pill Theming */
.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow: 
      0 10px 30px -10px var(--pill-shadow), 
      inset 0 1px 1px var(--pill-highlight), 
      inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

/* Giant Background Text Masking */
.footer-giant-bg-text {
  font-size: 16vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.04em;
  color: transparent;
  -webkit-text-stroke: 1.3px rgba(139, 61, 255, 0.3);
  background: linear-gradient(180deg, rgba(139, 61, 255, 0.22) 0%, rgba(139, 61, 255, 0.03) 85%);
  -webkit-background-clip: text;
  background-clip: text;
  filter: drop-shadow(0 0 25px rgba(139, 61, 255, 0.25));
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE
// -------------------------------------------------------------------------
export type MagneticButtonProps = React.HTMLAttributes<HTMLElement> & {
  as?: any;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  children?: React.ReactNode;
};

export const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }: any, forwardedRef: any) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.3,
            y: y * 0.3,
            rotationX: -y * 0.1,
            rotationY: x * 0.1,
            scale: 1.04,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as any);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove as any);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as any).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as any).current = node;
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN COMPONENT
// -------------------------------------------------------------------------
export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      // Background Parallax
      gsap.fromTo(
        giantTextRef.current,
        { y: "5vh", scale: 0.9, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 90%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      // Staggered Content Reveal
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerSections = [
    {
      title: 'Platform',
      links: ['Atlas', 'Vector', 'Trace', 'ZeroPhish', 'Platform overview']
    },
    {
      title: 'Solutions',
      links: ['Financial services', 'Healthcare', 'Public sector', 'Exposure management', 'Incident response']
    },
    {
      title: 'Services',
      links: ['VAPT', 'Phishing simulation', 'Dark web monitoring', 'Cloud security', 'Compliance & risk', 'All services']
    },
    {
      title: 'Resources',
      links: ['Blog', 'Library', 'Events', 'Trust center']
    }
  ];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      
      {/* 
        Curtain Reveal Wrapper - Compact height (~520px)
      */}
      <div
        ref={wrapperRef}
        className="relative h-[640px] sm:h-[540px] md:h-[520px] w-full"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        {/* Fixed footer underneath */}
        <footer className="fixed bottom-0 left-0 flex h-[640px] sm:h-[540px] md:h-[520px] w-full flex-col justify-between overflow-hidden bg-[#07030f] text-white cinematic-footer-wrapper border-t border-brand-border">
          
          {/* Ambient Light & Grid Background */}
          <div className="footer-aurora absolute left-1/2 top-1/2 h-[50vh] w-[75vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[80px] pointer-events-none z-0" />
          <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

          {/* Giant background text */}
          <div
            ref={giantTextRef}
            className="footer-giant-bg-text absolute -bottom-[6vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none"
          >
            ATLAS
          </div>

          {/* Main Content Area */}
          <div ref={contentRef} className="relative z-10 flex-1 flex flex-col justify-between max-w-6xl mx-auto px-6 md:px-8 pt-8 pb-6 w-full">
            
            {/* Sleek Compact Newsletter Banner */}
            <div className="px-5 py-3.5 rounded-2xl footer-glass-pill flex flex-col lg:flex-row items-center justify-between gap-4 mb-6 w-full">
              <div className="flex items-center gap-3 text-center lg:text-left">
                <div className="p-2 bg-brand-accent/15 border border-brand-accent/30 rounded-xl text-brand-accent shrink-0 hidden sm:block">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-brand-accent tracking-[0.16em] uppercase mb-0.5">
                    Quarterly Digest
                  </div>
                  <h4 className="text-sm font-semibold text-white">
                    Get the digest in your inbox.
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    One short memo per quarter. No marketing, no tracking pixels, unsubscribe in one click.
                  </p>
                </div>
              </div>

              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full lg:w-auto shrink-0">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Work email"
                    className="pl-3.5 pr-3 py-1.5 bg-[#090414]/90 border border-white/15 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent w-full sm:w-60"
                  />
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-brand-accent hover:bg-brand-accent/90 text-white rounded-xl font-semibold text-xs shrink-0 flex items-center gap-1 transition-all shadow-[0_0_15px_rgba(139,61,255,0.4)]"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-1.5 text-brand-success bg-brand-success/10 border border-brand-success/30 px-4 py-1.5 rounded-xl font-mono text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Subscribed! Check your inbox.</span>
                </div>
              )}
            </div>

            {/* 5-Column Navigation Grid */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-6 mb-4 text-left">
              {/* Column 1: ParityBit Branding & Contact */}
              <div className="col-span-2 space-y-2.5 pr-0 md:pr-4">
                <div className="flex items-center gap-3">
                  {/* Original ParityBit Security Logo */}
                  <div className="flex items-center gap-2">
                    <svg className="w-[18px] h-[18px] text-brand-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 7v10l10 5V12L2 7zM22 7v10l-10 5V12l10-5z" />
                    </svg>
                    <div className="flex flex-col leading-none">
                      <span
                        className="text-white font-bold tracking-tight"
                        style={{ fontSize: 13.5, fontFamily: 'Outfit, sans-serif' }}
                      >
                        paritybit
                      </span>
                      <span
                        className="text-[#8b3dff] font-semibold tracking-wider flex items-center"
                        style={{ fontSize: 8.5, fontFamily: 'Outfit, sans-serif', marginTop: '0.5px' }}
                      >
                        security<span className="text-[#8b3dff]/60 ml-0.5">&gt;</span>
                      </span>
                    </div>
                  </div>

                  {/* Vertical Divider */}
                  <div className="h-4 w-px bg-white/20" />

                  {/* New ThreatAtlas Logo + Name */}
                  <div className="flex items-center gap-1.5">
                    <img src={navLogo} alt="ThreatAtlas Logo" className="w-5 h-5 object-contain" />
                    <span
                      className="text-white font-bold tracking-tight text-sm"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      ThreatAtlas
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                  Cybersecurity that actually works. Evidence-first tooling and services for teams that need the signal, not the noise.
                </p>
                <div className="space-y-1 text-[11px] text-gray-400 font-medium pt-0.5">
                  <div className="hover:text-white transition-colors font-mono">+1 (204) 963-7230</div>
                  <div className="hover:text-white transition-colors">contact@paritybitsecurity.com</div>
                  <div>Winnipeg, MB, Canada</div>
                  <div className="flex items-center gap-1.5 text-brand-accent pt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                    <span className="font-mono text-[10px]">SOCs live · 24/7</span>
                  </div>
                </div>
              </div>

              {/* Columns 2-5: Category Links */}
              {footerSections.map(({ title, links }) => (
                <div key={title} className="space-y-2">
                  <h4 className="text-[10px] font-mono font-bold text-white tracking-[0.16em] uppercase select-none">{title}</h4>
                  <ul className="space-y-1">
                    {links.map((link) => (
                      <li key={link}>
                        <a href="#" className="text-[11px] text-gray-400 hover:text-white transition-colors font-medium">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 pt-4 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-gray-400 font-medium">
              <div className="flex items-center gap-2">
                <span>© 2026 ParityBit Security. Securing your data Bit-by-Bit.</span>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                {['About', 'Careers', 'Contact', 'Privacy', 'Terms', 'Trust center'].map((link) => (
                  <a key={link} href="#" className="hover:text-white transition-colors">{link}</a>
                ))}
              </div>

              {/* Back to top button */}
              <MagneticButton
                as="button"
                onClick={scrollToTop}
                className="w-9 h-9 rounded-full footer-glass-pill flex items-center justify-center text-gray-400 hover:text-white group shrink-0"
              >
                <ArrowUp className="w-3.5 h-3.5 transform group-hover:-translate-y-1 transition-transform duration-300" />
              </MagneticButton>
            </div>

          </div>
        </footer>
      </div>
    </>
  );
}

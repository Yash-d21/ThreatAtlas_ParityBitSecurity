import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, animate } from 'motion/react';
import useMeasure from 'react-use-measure';
import { cn } from '../lib/utils';
import { 
  SiSplunk, 
  SiGoogle, 
  SiElastic, 
  SiPaloaltonetworks, 
  SiVmware, 
  SiVirustotal, 
  SiCisco, 
  SiOkta, 
  SiJira 
} from "react-icons/si";
import { 
  BsShieldCheck, 
  BsGlobe, 
  BsCpu, 
  BsDatabase, 
  BsWindows 
} from "react-icons/bs";
import { Shield } from 'lucide-react';
import { Button } from './ui/button';

// --- Infinite Slider Component ---
export type InfiniteSliderProps = {
  children: React.ReactNode;
  gap?: number;
  speed?: number;
  speedOnHover?: number;
  direction?: 'horizontal' | 'vertical';
  reverse?: boolean;
  className?: string;
};

export function InfiniteSlider({
  children,
  gap = 16,
  speed = 100,
  speedOnHover,
  direction = 'horizontal',
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const [currentSpeed, setCurrentSpeed] = useState(speed);
  const [ref, { width, height }] = useMeasure();
  const translation = useMotionValue(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    let controls: ReturnType<typeof animate> | undefined;
    const size = direction === 'horizontal' ? width : height;
    if (size === 0) return;

    const contentSize = size + gap;
    const from = reverse ? -contentSize / 2 : 0;
    const to = reverse ? 0 : -contentSize / 2;

    const distanceToTravel = Math.abs(to - from);
    const duration = distanceToTravel / currentSpeed;

    if (isTransitioning) {
      const remainingDistance = Math.abs(translation.get() - to);
      const transitionDuration = remainingDistance / currentSpeed;

      controls = animate(translation, [translation.get(), to], {
        ease: 'linear',
        duration: transitionDuration,
        onComplete: () => {
          setIsTransitioning(false);
          setKey((prevKey) => prevKey + 1);
        },
      });
    } else {
      translation.set(from);
      controls = animate(translation, [from, to], {
        ease: 'linear',
        duration: duration,
        repeat: Infinity,
        repeatType: 'loop',
        repeatDelay: 0,
      });
    }

    return () => controls?.stop();
  }, [
    key,
    translation,
    currentSpeed,
    width,
    height,
    gap,
    isTransitioning,
    direction,
    reverse,
  ]);

  const hoverProps = speedOnHover
    ? {
        onHoverStart: () => {
          setIsTransitioning(true);
          setCurrentSpeed(speedOnHover);
        },
        onHoverEnd: () => {
          setIsTransitioning(true);
          setCurrentSpeed(speed);
        },
      }
    : {};

  return (
    <div className={cn('overflow-hidden', className)}>
      <motion.div
        className="flex w-max"
        style={{
          ...(direction === 'horizontal'
            ? { x: translation }
            : { y: translation }),
          gap: `${gap}px`,
          flexDirection: direction === 'horizontal' ? 'row' : 'column',
        }}
        ref={ref}
        {...hoverProps}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}

// --- Integration Card Component ---
const IntegrationCard = ({ children, className, isCenter = false }: { children: React.ReactNode; className?: string; isCenter?: boolean }) => {
  return (
    <div className={cn('bg-[#0b0415] relative z-20 flex size-12 items-center justify-center rounded-full border border-white/10 shadow-md backdrop-blur-md transition-all duration-300 hover:border-[#8b3dff]/60 hover:scale-110', className)}>
      <div className={cn('m-auto size-fit text-gray-200 *:size-5 flex items-center justify-center', isCenter && '*:size-8')}>{children}</div>
    </div>
  );
};

// --- Main Exported Component ---
export default function IntegrationsSection() {
  return (
    <section className="relative border-b border-brand-border bg-[#07030f]/90 py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-5xl px-6">
        <div className="bg-[#07030f] group relative mx-auto max-w-[22rem] items-center justify-between space-y-6 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] sm:max-w-md">
          <div
            role="presentation"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40"
          />

          {/* Slider Row 1 (SIEM & EDR Integrations) */}
          <div>
            <InfiniteSlider
              gap={24}
              speed={20}
              speedOnHover={10}
            >
              <IntegrationCard><SiSplunk className="size-5 text-[#FF6900]" /></IntegrationCard>
              <IntegrationCard><BsWindows className="size-5 text-[#0078D4]" /></IntegrationCard>
              <IntegrationCard><SiGoogle className="size-5 text-[#4285F4]" /></IntegrationCard>
              <IntegrationCard><SiElastic className="size-5 text-[#005571]" /></IntegrationCard>
              <IntegrationCard><BsShieldCheck className="size-5 text-[#8b3dff]" /></IntegrationCard>
              <IntegrationCard><SiPaloaltonetworks className="size-5 text-[#FA582D]" /></IntegrationCard>
            </InfiniteSlider>
          </div>

          {/* Slider Row 2 (Threat Intel & SOAR Integrations) */}
          <div>
            <InfiniteSlider
              gap={24}
              speed={20}
              speedOnHover={10}
              reverse
            >
              <IntegrationCard><SiVirustotal className="size-5 text-[#3949AB]" /></IntegrationCard>
              <IntegrationCard><SiCisco className="size-5 text-[#1BA0D7]" /></IntegrationCard>
              <IntegrationCard><SiVmware className="size-5 text-[#607D8B]" /></IntegrationCard>
              <IntegrationCard><BsGlobe className="size-5 text-[#00BCD4]" /></IntegrationCard>
              <IntegrationCard><BsCpu className="size-5 text-[#9C27B0]" /></IntegrationCard>
              <IntegrationCard><SiSplunk className="size-5 text-[#FF6900]" /></IntegrationCard>
            </InfiniteSlider>
          </div>

          {/* Slider Row 3 (Identity, Cloud & Incident Ops Integrations) */}
          <div>
            <InfiniteSlider
              gap={24}
              speed={20}
              speedOnHover={10}
            >
              <IntegrationCard><SiOkta className="size-5 text-[#007DC1]" /></IntegrationCard>
              <IntegrationCard><SiJira className="size-5 text-[#0052CC]" /></IntegrationCard>
              <IntegrationCard><BsDatabase className="size-5 text-[#4CAF50]" /></IntegrationCard>
              <IntegrationCard><SiElastic className="size-5 text-[#005571]" /></IntegrationCard>
              <IntegrationCard><BsWindows className="size-5 text-[#0078D4]" /></IntegrationCard>
              <IntegrationCard><SiVirustotal className="size-5 text-[#3949AB]" /></IntegrationCard>
            </InfiniteSlider>
          </div>

          {/* Center ThreatAtlas Hub (Text Logo) */}
          <div className="absolute inset-0 m-auto flex size-fit items-center justify-center">
            <div className="relative z-20 flex items-center justify-center px-5 py-2.5 rounded-2xl bg-[#120826] border border-[#8b3dff]/70 shadow-[0_0_40px_rgba(139,61,255,0.5)] backdrop-blur-md transition-all duration-300 hover:scale-105">
              <span className="font-sans font-extrabold text-white text-sm sm:text-base tracking-tight select-none">
                Threat<span className="text-[#8b3dff]">Atlas</span>
              </span>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="mx-auto mt-12 max-w-lg space-y-6 text-center">
          <h2 className="text-balance text-3xl font-semibold md:text-4xl text-white">
            Integrate with your favorite security tools
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Connect seamlessly with enterprise SIEM, EDR, Threat Intelligence, and SOAR platforms to enhance your ThreatAtlas workflow.
          </p>

          <Button
            variant="outline"
            size="sm"
            className="text-white border-white/20 hover:bg-white/10"
          >
            <a href="#contact-form">Get Started</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

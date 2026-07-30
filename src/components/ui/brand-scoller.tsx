"use client";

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
  BsDatabase, 
  BsCpu, 
  BsActivity, 
  BsGlobe, 
  BsTerminal, 
  BsLock, 
  BsShare,
  BsWindows,
  BsLayers,
  BsHddStack
} from "react-icons/bs";

const scrollerItemsRow1 = [
  { name: "Splunk Enterprise", icon: SiSplunk },
  { name: "Microsoft Sentinel", icon: BsWindows },
  { name: "Google Chronicle", icon: SiGoogle },
  { name: "IBM QRadar", icon: BsHddStack },
  { name: "Elastic Security", icon: SiElastic },
  { name: "CrowdStrike Falcon", icon: BsShieldCheck },
  { name: "Microsoft Defender", icon: BsWindows },
  { name: "SentinelOne", icon: BsCpu },
  { name: "Palo Alto Cortex", icon: SiPaloaltonetworks },
  { name: "VMware Carbon Black", icon: SiVmware },
  { name: "MISP", icon: BsShare },
  { name: "OpenCTI", icon: BsGlobe },
  { name: "VirusTotal", icon: SiVirustotal },
  { name: "AlienVault OTX", icon: BsShieldCheck },
  { name: "ThreatConnect", icon: BsActivity },
];

const scrollerItemsRow2 = [
  { name: "GreyNoise", icon: BsActivity },
  { name: "Shodan", icon: BsGlobe },
  { name: "Censys", icon: BsCpu },
  { name: "Recorded Future", icon: BsShieldCheck },
  { name: "Cisco Talos", icon: SiCisco },
  { name: "Cortex XSOAR", icon: SiPaloaltonetworks },
  { name: "Splunk SOAR", icon: SiSplunk },
  { name: "Tines", icon: BsTerminal },
  { name: "Swimlane", icon: BsDatabase },
  { name: "Microsoft Entra ID", icon: BsWindows },
  { name: "Okta", icon: SiOkta },
  { name: "LDAP", icon: BsLock },
  { name: "SAML SSO", icon: BsLock },
  { name: "ServiceNow", icon: BsLayers },
  { name: "Jira", icon: SiJira },
];

export const BrandScroller = () => {
  return (
    <div className="group flex overflow-hidden py-3 [--gap:3rem] [gap:var(--gap)] flex-row max-w-full [mask-image:linear-gradient(to_right,_rgba(0,_0,_0,_0),rgba(0,_0,_0,_1)_10%,rgba(0,_0,_0,_1)_90%,rgba(0,_0,_0,_0))] select-none">
      {Array(4)
        .fill(0)
        .map((_, i) => (
          <div
            className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row"
            key={i}
          >
            {scrollerItemsRow1.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div className="flex items-center gap-3 whitespace-nowrap" key={`${item.name}-${idx}`}>
                  <IconComponent size={22} className="text-white/80 shrink-0" />
                  <p className="text-base font-semibold text-white/80 hover:text-white transition-colors">{item.name}</p>
                </div>
              );
            })}
          </div>
        ))}
    </div>
  );
};

export const BrandScrollerReverse = () => {
  return (
    <div className="group flex overflow-hidden py-3 [--gap:3rem] [gap:var(--gap)] flex-row max-w-full [mask-image:linear-gradient(to_right,_rgba(0,_0,_0,_0),rgba(0,_0,_0,_1)_10%,rgba(0,_0,_0,_1)_90%,rgba(0,_0,_0,_0))] select-none">
      {Array(4)
        .fill(0)
        .map((_, i) => (
          <div
            className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee-reverse flex-row"
            key={i}
          >
            {scrollerItemsRow2.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div className="flex items-center gap-3 whitespace-nowrap" key={`${item.name}-${idx}`}>
                  <IconComponent size={22} className="text-white/80 shrink-0" />
                  <p className="text-base font-semibold text-white/80 hover:text-white transition-colors">{item.name}</p>
                </div>
              );
            })}
          </div>
        ))}
    </div>
  );
};

export default { BrandScroller, BrandScrollerReverse };

import React from "react";
import { motion } from "motion/react";
import { 
  Key, 
  UserMinus, 
  FileLock2, 
  Hourglass, 
  Cpu, 
  HelpCircle,
  RotateCcw,
  Sparkles
} from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  delay?: number;
  highlighted?: boolean;
  key?: React.Key;
}

function FeatureCard({ icon, title, description, badge, delay = 0, highlighted = false }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`relative p-6 md:p-8 rounded-2xl border transition-all duration-300 overflow-hidden ${
        highlighted 
          ? "bg-slate-900 border-blue-500/30 shadow-xl shadow-blue-500/5 col-span-1 md:col-span-2" 
          : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-lg shadow-sm"
      }`}
    >
      {highlighted && (
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl -z-10" />
      )}
      
      <div className="flex flex-col h-full justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className={`p-3 rounded-xl ${
              highlighted ? "bg-blue-600/20 text-blue-400" : "bg-blue-50 text-blue-600"
            }`}>
              {icon}
            </div>
            {badge && (
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                highlighted ? "bg-blue-500/20 text-blue-300" : "bg-blue-50 text-blue-700"
              }`}>
                {badge}
              </span>
            )}
          </div>
          
          <div className="space-y-2">
            <h4 className={`text-xl font-bold font-display ${highlighted ? "text-white" : "text-gray-900"}`}>
              {title}
            </h4>
            <p className={`text-sm leading-relaxed ${highlighted ? "text-gray-300" : "text-gray-600"}`}>
              {description}
            </p>
          </div>
        </div>
        
        <div className="pt-6 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
          <span>Learn More</span>
          <span className="text-[10px]">➔</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  const features = [
    {
      icon: <Key className="w-5 h-5" />,
      title: "Screen Passcode Bypass",
      description: "Quickly bypass standard lock screen passcodes, custom numeric codes, complex alphanumeric passwords, Touch ID, or Face ID sensors. Reclaim access to cracked, disabled, or locked iPhone and iPad devices in minutes.",
      badge: "Essential",
      delay: 0.1,
      highlighted: true
    },
    {
      icon: <UserMinus className="w-5 h-5" />,
      title: "Apple ID Removal",
      description: "Remove the linked Apple ID and iCloud account profile from any activated iOS device without knowing the account password. Gain clean device usage, register a fresh Apple account, and enjoy unrestricted access.",
      badge: "iCloud Bypass",
      delay: 0.2
    },
    {
      icon: <FileLock2 className="w-5 h-5" />,
      title: "1-Click MDM Bypass",
      description: "Safely bypass Mobile Device Management (MDM) profile screens. Gain full control of your hardware by eliminating supervisor authority, company controls, or educational restrictions without data erasure.",
      badge: "Enterprise",
      delay: 0.3
    },
    {
      icon: <Hourglass className="w-5 h-5" />,
      title: "Screen Time Passcode Reset",
      description: "Reset or bypass parental or personal Screen Time limits without losing standard files or settings. Safely disable limits with a clean, 100% data-loss-free procedure.",
      badge: "Zero Data Loss",
      delay: 0.4
    },
    {
      icon: <RotateCcw className="w-5 h-5" />,
      title: "Hard Factory Reset",
      description: "Restore your operating system to factory default conditions without entering account credentials, providing a clean slate for resale or inheritance.",
      badge: "Full Reset",
      delay: 0.5
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      title: "Broad Compatibility Engine",
      description: "Optimized bypass protocols matching the newest iOS 18 firmware revisions and older heritage builds. Fully supports modern devices including iPhone 16 series and newest iPad models.",
      badge: "Engine Update",
      delay: 0.6,
      highlighted: true
    }
  ];

  return (
    <div id="features" className="space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
          <Sparkles className="w-3.5 h-3.5" />
          Pro-Grade Recovery Capabilities
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900 tracking-tight">
          Comprehensive iOS Unlock Architecture
        </h2>
        <p className="text-gray-600 text-base">
          4uKey combines deep device diagnostic intelligence with automated, safe repair pathways to resolve lockouts without unnecessary friction.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {features.map((feature, i) => (
          <FeatureCard
            key={i}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            badge={feature.badge}
            delay={feature.delay}
            highlighted={feature.highlighted}
          />
        ))}
      </div>
    </div>
  );
}

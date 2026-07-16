import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Check, 
  Smartphone, 
  Usb, 
  DownloadCloud, 
  Trash2,
  Lock,
  UserCheck,
  ShieldCheck,
  Activity
} from "lucide-react";

interface ManualStep {
  title: string;
  description: string;
  badge: string;
}

const manualData = {
  passcode: {
    title: "How to Bypass Screen Passcode",
    subtitle: "Reclaim device usability in 3 simple steps",
    steps: [
      {
        title: "Step 1: Connect and Launch",
        description: "Launch Tenorshare 4uKey, select 'Start' on the passcode bypass dashboard, and connect your iPhone to your workstation via USB cable.",
        badge: "Connection"
      },
      {
        title: "Step 2: Download System Firmware",
        description: "The 4uKey engine identifies your exact hardware model and automatically matches the correct iOS 18 firmware. Click 'Download' to retrieve it safely.",
        badge: "Firmware"
      },
      {
        title: "Step 3: Clear the Device Passcode",
        description: "Click 'Start to Remove' to clear the lock passcode. Ensure the connection is uninterrupted until the system reboots to the home setup assistant.",
        badge: "Removal"
      }
    ],
    tips: [
      "Ensure you have at least 50% battery or keep the device plugged into power.",
      "The process updates the device to the newest stable iOS version.",
      "Backup is recommended prior to using passcode bypass procedures."
    ]
  },
  apple_id: {
    title: "How to Remove Apple ID Lock",
    subtitle: "Unbind active Apple accounts instantly",
    steps: [
      {
        title: "Step 1: Select Apple ID Unlock Mode",
        description: "Choose the 'Unlock Apple ID' option in the main console and connect your activated iPhone or iPad device.",
        badge: "Selection"
      },
      {
        title: "Step 2: Authenticate and Trigger Bypass",
        description: "The utility assesses activation lock profiles. Click 'Start Remove' to safe-trigger account removal protocols.",
        badge: "Bypass Trigger"
      },
      {
        title: "Step 3: Register a Fresh Account",
        description: "Once the Apple ID removal is fully processed, sign in with your own Apple credentials to enjoy complete system control.",
        badge: "Setup Complete"
      }
    ],
    tips: [
      "Supports account removal with find-my-iPhone enabled under specific iOS restrictions.",
      "Do not restore original iTunes backup directly to prevent account relapse.",
      "Requires active USB data connection during removal cycles."
    ]
  },
  mdm: {
    title: "How to Bypass MDM Remote Supervision",
    subtitle: "Clear school or company profile locks",
    steps: [
      {
        title: "Step 1: Access MDM Bypass Module",
        description: "Choose 'Bypass MDM' on the main screen. Ensure your supervised iOS device is powered on.",
        badge: "Initialize"
      },
      {
        title: "Step 2: Connect via USB Cable",
        description: "Establish a reliable USB connection. No special firmware packages are needed for standard MDM overrides.",
        badge: "USB Link"
      },
      {
        title: "Step 3: Execute Bypass in 1-Click",
        description: "Click 'Start to Bypass' to wipe the Remote Management lock screen. The device restarts instantly with zero user data loss.",
        badge: "Bypass Success"
      }
    ],
    tips: [
      "This procedure keeps all standard files, photos, and personalized settings intact.",
      "The profile will remain bypassed unless you trigger a full system restore.",
      "No corporate or school administrator credentials are required."
    ]
  }
};

type ManualType = "passcode" | "apple_id" | "mdm";

export default function ManualTabs() {
  const [activeTab, setActiveTab] = useState<ManualType>("passcode");

  const currentTab = manualData[activeTab];

  return (
    <div id="manual-guide" className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Tab Left Menu */}
        <div className="lg:w-1/3 space-y-4">
          <div>
            <h3 className="text-2xl font-bold font-display text-gray-900 tracking-tight">Step-by-Step Manuals</h3>
            <p className="text-gray-500 text-sm mt-1">Select an operation to review detailed execution steps and checklist items.</p>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              onClick={() => setActiveTab("passcode")}
              className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-left border font-semibold text-sm transition-all ${
                activeTab === "passcode"
                  ? "bg-blue-50 border-blue-200 text-blue-700"
                  : "bg-gray-50 border-gray-100 hover:border-gray-200 text-gray-600"
              }`}
            >
              <div className="flex items-center gap-3">
                <Lock className="w-4 h-4" />
                <span>Screen Passcode</span>
              </div>
              <span className="text-[10px]">➔</span>
            </button>

            <button
              onClick={() => setActiveTab("apple_id")}
              className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-left border font-semibold text-sm transition-all ${
                activeTab === "apple_id"
                  ? "bg-blue-50 border-blue-200 text-blue-700"
                  : "bg-gray-50 border-gray-100 hover:border-gray-200 text-gray-600"
              }`}
            >
              <div className="flex items-center gap-3">
                <UserCheck className="w-4 h-4" />
                <span>Apple ID Unlock</span>
              </div>
              <span className="text-[10px]">➔</span>
            </button>

            <button
              onClick={() => setActiveTab("mdm")}
              className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-left border font-semibold text-sm transition-all ${
                activeTab === "mdm"
                  ? "bg-blue-50 border-blue-200 text-blue-700"
                  : "bg-gray-50 border-gray-100 hover:border-gray-200 text-gray-600"
              }`}
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4" />
                <span>MDM Supervision</span>
              </div>
              <span className="text-[10px]">➔</span>
            </button>
          </div>

          {/* Quick Stats Block */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100/80 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <Activity className="w-4 h-4 text-blue-500" />
              <span>Diagnostic Stats</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xl font-bold font-display text-gray-900">99.2%</div>
                <div className="text-[10px] text-gray-500">Recovery Rate</div>
              </div>
              <div>
                <div className="text-xl font-bold font-display text-gray-900">&lt; 10m</div>
                <div className="text-[10px] text-gray-500">Average Duration</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="lg:w-2/3 border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div>
                <h4 className="text-xl font-bold font-display text-gray-900 tracking-tight">{currentTab.title}</h4>
                <p className="text-sm text-gray-500 mt-1">{currentTab.subtitle}</p>
              </div>

              {/* Sequential Steps List */}
              <div className="space-y-4">
                {currentTab.steps.map((step, index) => (
                  <div key={index} className="flex gap-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-100 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm shrink-0">
                      {index + 1}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-gray-900">{step.title}</span>
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-200/60 text-gray-600">{step.badge}</span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pro-Tips Warning Panel */}
              <div className="bg-yellow-50/40 border border-yellow-200/30 rounded-2xl p-4 space-y-2">
                <h5 className="text-xs font-bold text-yellow-800 uppercase tracking-wider">Expert Recommendations:</h5>
                <ul className="space-y-1.5">
                  {currentTab.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-yellow-900/80">
                      <span className="text-yellow-600 font-semibold shrink-0 mt-0.5">✓</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

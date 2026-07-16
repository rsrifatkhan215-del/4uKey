import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Smartphone, 
  Lock, 
  ShieldCheck, 
  CheckCircle2, 
  RefreshCw, 
  Play, 
  UserMinus, 
  FileLock2, 
  ArrowRight,
  Wifi,
  Battery,
  User,
  Settings
} from "lucide-react";

type Scenario = "passcode" | "apple_id" | "mdm";

interface Step {
  label: string;
  duration: number;
}

const scenarioSteps: Record<Scenario, Step[]> = {
  passcode: [
    { label: "Connecting to iPhone via USB...", duration: 1500 },
    { label: "Analyzing device system status...", duration: 1200 },
    { label: "Downloading matching firmware package...", duration: 2000 },
    { label: "Safely removing lock screen passcode...", duration: 2500 },
    { label: "Device rebooting successfully!", duration: 1500 },
  ],
  apple_id: [
    { label: "Establishing secure connection...", duration: 1500 },
    { label: "Identifying linked Apple ID profile...", duration: 1500 },
    { label: "Bypassing Apple ID restriction...", duration: 2200 },
    { label: "Removing old iCloud account link...", duration: 2000 },
    { label: "Apple ID removed successfully!", duration: 1500 },
  ],
  mdm: [
    { label: "Detecting MDM configuration profile...", duration: 1200 },
    { label: "Analyzing supervision authority...", duration: 1200 },
    { label: "Bypassing enrollment credential check...", duration: 2000 },
    { label: "Removing profile restrictions...", duration: 1800 },
    { label: "MDM bypassed with zero data loss!", duration: 1500 },
  ],
};

export default function DeviceSimulator() {
  const [scenario, setScenario] = useState<Scenario>("passcode");
  const [status, setStatus] = useState<"idle" | "running" | "completed">("idle");
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [simulatedTime, setSimulatedTime] = useState("");

  // Update time for mock iOS status bar
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setSimulatedTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  const startSimulation = () => {
    if (status === "running") return;
    setStatus("running");
    setCurrentStepIndex(0);
    setProgress(0);
  };

  useEffect(() => {
    if (status !== "running") return;

    const steps = scenarioSteps[scenario];
    const totalDuration = steps.reduce((sum, s) => sum + s.duration, 0);
    let elapsed = 0;
    
    // Interval for progress bar smoothness
    const progressInterval = setInterval(() => {
      elapsed += 100;
      const currentProgress = Math.min((elapsed / totalDuration) * 100, 99);
      setProgress(currentProgress);
    }, 100);

    // Sequence generator for step text transitions
    let currentTimer: NodeJS.Timeout;
    const runStep = (index: number) => {
      if (index >= steps.length) {
        clearInterval(progressInterval);
        setProgress(100);
        setStatus("completed");
        return;
      }
      
      setCurrentStepIndex(index);
      currentTimer = setTimeout(() => {
        runStep(index + 1);
      }, steps[index].duration);
    };

    runStep(0);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(currentTimer);
    };
  }, [status, scenario]);

  const handleScenarioChange = (newScenario: Scenario) => {
    if (status === "running") return;
    setScenario(newScenario);
    setStatus("idle");
    setProgress(0);
    setCurrentStepIndex(0);
  };

  const steps = scenarioSteps[scenario];

  return (
    <div id="interactive-simulator" className="bg-gray-900 border border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
      {/* Absolute ambient lights */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Control Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Interactive Live Demo
            </span>
            <h3 className="text-2xl font-bold font-display text-white tracking-tight">
              Test Drive 4uKey Recovery
            </h3>
            <p className="text-gray-400 text-sm mt-2">
              Select an iOS unlock scenario below and start a simulated repair process to see the workflow in action.
            </p>
          </div>

          {/* Scenario Selectors */}
          <div className="space-y-3">
            <button
              onClick={() => handleScenarioChange("passcode")}
              disabled={status === "running"}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left border transition-all ${
                scenario === "passcode"
                  ? "bg-blue-600/10 border-blue-500 text-white"
                  : "bg-gray-950/40 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-300"
              } disabled:opacity-50`}
            >
              <div className={`p-2 rounded-lg ${scenario === "passcode" ? "bg-blue-500 text-white" : "bg-gray-800"}`}>
                <Lock className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm">Lock Screen Passcode</div>
                <div className="text-xs text-gray-400 truncate">Bypass 4/6-digit keys, Touch ID, or Face ID</div>
              </div>
            </button>

            <button
              onClick={() => handleScenarioChange("apple_id")}
              disabled={status === "running"}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left border transition-all ${
                scenario === "apple_id"
                  ? "bg-indigo-600/10 border-indigo-500 text-white"
                  : "bg-gray-950/40 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-300"
              } disabled:opacity-50`}
            >
              <div className={`p-2 rounded-lg ${scenario === "apple_id" ? "bg-indigo-500 text-white" : "bg-gray-800"}`}>
                <UserMinus className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm">Bypass Apple ID</div>
                <div className="text-xs text-gray-400 truncate">Remove iCloud account and unlock restriction</div>
              </div>
            </button>

            <button
              onClick={() => handleScenarioChange("mdm")}
              disabled={status === "running"}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left border transition-all ${
                scenario === "mdm"
                  ? "bg-teal-600/10 border-teal-500 text-white"
                  : "bg-gray-950/40 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-300"
              } disabled:opacity-50`}
            >
              <div className={`p-2 rounded-lg ${scenario === "mdm" ? "bg-teal-500 text-white" : "bg-gray-800"}`}>
                <FileLock2 className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm">MDM Profile Lock</div>
                <div className="text-xs text-gray-400 truncate">Remove school/corporate supervision restriction</div>
              </div>
            </button>
          </div>

          {/* Action Trigger */}
          <div className="pt-2">
            {status === "idle" && (
              <button
                onClick={startSimulation}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Simulated Recovery
              </button>
            )}

            {status === "running" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-400" />
                    Executing unlock engine...
                  </span>
                  <span className="font-mono text-blue-400 font-semibold">{Math.round(progress)}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-950 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-100 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="bg-gray-950/80 rounded-lg p-3 border border-gray-800 min-h-[50px] flex items-center justify-center text-center">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={currentStepIndex}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="text-xs font-mono text-gray-300"
                    >
                      {steps[currentStepIndex]?.label}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            )}

            {status === "completed" && (
              <div className="space-y-4">
                <div className="bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl p-4 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm">Unlock Process Completed!</h4>
                    <p className="text-xs text-gray-400 mt-1">
                      The simulated lock was cleared successfully. Real device procedures average less than 10 minutes.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setStatus("idle")}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white font-medium py-2.5 px-4 rounded-xl transition-all text-sm"
                >
                  Reset Simulator
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Simulated Device Visualizer */}
        <div className="lg:col-span-7 flex justify-center">
          {/* iOS Device Silhouette */}
          <div className="w-[280px] h-[580px] bg-black rounded-[50px] p-3 shadow-2xl border-4 border-gray-800 relative flex flex-col items-center">
            {/* Dynamic Island */}
            <div className="absolute top-5 w-24 h-6 bg-black rounded-full z-30 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-gray-900/80 mr-12" />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-900/30" />
            </div>

            {/* Simulated Screen */}
            <div className="w-full h-full bg-gradient-to-b from-gray-950 via-slate-900 to-gray-950 rounded-[40px] relative overflow-hidden flex flex-col z-10 select-none">
              
              {/* Status Bar */}
              <div className="h-10 px-6 pt-3 flex items-center justify-between text-[11px] text-white/90 z-20 font-sans font-semibold">
                <span>{simulatedTime || "10:14 AM"}</span>
                <div className="flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5" />
                  <span className="text-[9px]">5G</span>
                  <Battery className="w-4 h-4 rotate-180 shrink-0" />
                </div>
              </div>

              {/* Dynamic screen states based on simulation status */}
              <div className="flex-1 flex flex-col items-center justify-center px-4 relative">
                
                {status === "idle" && (
                  <div className="text-center space-y-4 w-full px-2">
                    {scenario === "passcode" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-5"
                      >
                        <div className="mx-auto w-12 h-12 bg-rose-500/10 rounded-full flex items-center justify-center text-rose-500 border border-rose-500/20">
                          <Lock className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-semibold text-white">iPhone is Disabled</h4>
                          <p className="text-[11px] text-gray-400">try again in 1 hour</p>
                        </div>
                        <div className="grid grid-cols-3 gap-2 px-6 pt-2">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                            <div key={n} className="aspect-square bg-white/5 rounded-full flex items-center justify-center text-xs font-semibold text-white/80 border border-white/5">
                              {n}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {scenario === "apple_id" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-4 text-left bg-black/40 border border-white/5 p-4 rounded-2xl w-full"
                      >
                        <div className="text-center pb-2">
                          <div className="mx-auto w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 border border-indigo-500/20 mb-2">
                            <User className="w-5 h-5" />
                          </div>
                          <h4 className="text-xs font-semibold text-white">Activation Lock</h4>
                        </div>
                        <div className="space-y-3 pt-1">
                          <div className="h-0.5 bg-white/5 w-full" />
                          <div className="space-y-1">
                            <label className="text-[9px] text-gray-400 block uppercase tracking-wider font-mono">Apple ID</label>
                            <div className="text-[10px] text-gray-300 font-mono py-1 border-b border-white/10">e•••••@icloud.com</div>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] text-gray-400 block uppercase tracking-wider font-mono">Password Required</label>
                            <div className="text-[10px] text-gray-400 tracking-widest font-mono">••••••••••••</div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {scenario === "mdm" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-4 text-left bg-black/40 border border-white/5 p-4 rounded-2xl w-full"
                      >
                        <div className="text-center pb-2">
                          <div className="mx-auto w-10 h-10 bg-teal-500/10 rounded-full flex items-center justify-center text-teal-400 border border-teal-500/20 mb-2">
                            <Settings className="w-5 h-5" />
                          </div>
                          <h4 className="text-xs font-semibold text-white">Remote Management</h4>
                        </div>
                        <div className="space-y-2 pt-1 text-[10px] text-gray-300 leading-relaxed text-center">
                          <p>
                            This device is supervised. Enter credentials of "Acme School District" to enroll.
                          </p>
                          <div className="bg-white/5 border border-white/5 p-2 rounded text-left font-mono mt-2 space-y-1">
                            <div className="text-[9px] text-gray-400">Username</div>
                            <div className="text-[10px] text-gray-200">corp-admin</div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}

                {status === "running" && (
                  <div className="text-center space-y-4">
                    <div className="relative inline-block">
                      <div className="w-16 h-16 rounded-full border-2 border-white/5 flex items-center justify-center">
                        <RefreshCw className="w-6 h-6 text-blue-500 animate-spin" />
                      </div>
                      <div className="absolute inset-0 border-2 border-blue-500 rounded-full animate-ping opacity-30" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Recovery Mode</h4>
                      <p className="text-[10px] text-gray-400 font-mono animate-pulse">Communicating with 4uKey...</p>
                    </div>
                  </div>
                )}

                {status === "completed" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-6 px-4"
                  >
                    <div className="mx-auto w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 border border-green-500/30">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-1.5">
                      <h4 className="text-sm font-bold text-white">Setup Assistant</h4>
                      <p className="text-[11px] text-gray-400 leading-relaxed">
                        Your device was successfully cleared of any configuration or screen restriction.
                      </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex items-center justify-between text-left">
                      <div>
                        <div className="text-[10px] font-bold text-white">iOS Home Ready</div>
                        <div className="text-[9px] text-gray-400">Secure configuration active</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-green-400" />
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Home Indicator */}
              <div className="h-6 pb-2 flex items-center justify-center">
                <div className="w-28 h-1 bg-white/40 rounded-full" />
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

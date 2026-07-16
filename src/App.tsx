import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  KeyRound, 
  Download, 
  Monitor, 
  Apple, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  Sparkles, 
  Cpu, 
  Layers, 
  HardDrive, 
  Smartphone, 
  ExternalLink,
  Menu,
  X,
  Lock,
  ThumbsUp,
  Check
} from "lucide-react";

// Import modular sub-components
import DeviceSimulator from "./components/DeviceSimulator";
import FeaturesSection from "./components/FeaturesSection";
import ManualTabs from "./components/ManualTabs";
import FaqSection from "./components/FaqSection";

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans antialiased text-gray-800">
      
      {/* 1. Header / Sticky Glassmorphism Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/15">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight text-gray-900">4uKey</span>
              <span className="text-xs text-gray-500 font-medium block -mt-1">iPhone Unlock</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
            <button onClick={() => scrollToSection("features")} className="hover:text-blue-600 transition-colors">Features</button>
            <button onClick={() => scrollToSection("interactive-simulator")} className="hover:text-blue-600 transition-colors">Interactive Demo</button>
            <button onClick={() => scrollToSection("manual-guide")} className="hover:text-blue-600 transition-colors">User Manual</button>
            <button onClick={() => scrollToSection("specifications")} className="hover:text-blue-600 transition-colors">Specs</button>
            <button onClick={() => scrollToSection("faq")} className="hover:text-blue-600 transition-colors">FAQ</button>
          </nav>

          {/* Desktop Right Action */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#downloads" 
              onClick={(e) => { e.preventDefault(); scrollToSection("downloads"); }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-5 py-2.5 shadow-sm transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Get Free Trial</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 md:hidden transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-b border-gray-100 bg-white px-4 py-6 md:hidden space-y-4 shadow-lg"
          >
            <div className="flex flex-col gap-4 font-semibold text-gray-600 text-sm">
              <button onClick={() => scrollToSection("features")} className="text-left py-2 hover:text-blue-600 transition-colors">Features</button>
              <button onClick={() => scrollToSection("interactive-simulator")} className="text-left py-2 hover:text-blue-600 transition-colors">Interactive Demo</button>
              <button onClick={() => scrollToSection("manual-guide")} className="text-left py-2 hover:text-blue-600 transition-colors">User Manual</button>
              <button onClick={() => scrollToSection("specifications")} className="text-left py-2 hover:text-blue-600 transition-colors">Specs</button>
              <button onClick={() => scrollToSection("faq")} className="text-left py-2 hover:text-blue-600 transition-colors">FAQ</button>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <a 
                href="#downloads" 
                onClick={(e) => { e.preventDefault(); scrollToSection("downloads"); }}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold py-3 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Get Free Trial</span>
              </a>
            </div>
          </motion.div>
        )}
      </header>

      {/* 2. Grand Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-linear-to-b from-white via-slate-50 to-slate-100/50">
        
        {/* Subtle Decorative Gradients */}
        <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-full max-w-7xl -translate-x-1/2 [mask-image:radial-gradient(100%_100%_at_top_center,white,transparent)]">
          <div className="absolute top-12 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
          <div className="absolute top-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          {/* Trust/Rating Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
              <Sparkles className="w-3 h-3 text-blue-500 fill-blue-500/30" />
              Tenorshare 4uKey 2025 Edition
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              4.8/5 Rating (400K+ Users)
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-100">
              <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
              100% Secure & Compliant
            </span>
          </div>

          {/* Main Title */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-display text-gray-900 tracking-tight leading-[1.1]">
              Regain Instant Access to Your <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 bg-clip-text text-transparent">
                iPhone & iPad Devices
              </span>
            </h1>
            <p className="text-gray-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Bypass screen lock passcodes, old Apple IDs, Screen Time limits, and remote MDM supervision profiles securely on iOS 18 and iPhone 16 devices. No password needed.
            </p>
          </div>

          {/* Dual Action CTAs */}
          <div id="downloads" className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
            <button 
              onClick={() => scrollToSection("interactive-simulator")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 px-7 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all"
            >
              <span>Launch Live Simulator</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <a 
              href="https://www.tenorshare.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-bold py-3.5 px-7 rounded-xl shadow-xs transition-all"
            >
              <Download className="w-4 h-4 text-gray-500" />
              <span>Free Trial Download</span>
            </a>
          </div>

          {/* Platform Specifics */}
          <div className="flex items-center justify-center gap-6 text-xs text-gray-500 pt-2">
            <span className="flex items-center gap-1.5">
              <Monitor className="w-4 h-4 text-gray-400" />
              Compatible with Windows 11/10
            </span>
            <span className="h-4 w-px bg-gray-200" />
            <span className="flex items-center gap-1.5">
              <Apple className="w-4 h-4 text-gray-400" />
              Supports macOS Sequoia & Sonoma
            </span>
          </div>

          {/* Key Quick Benefit Badges */}
          <div className="pt-8 border-t border-gray-100 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center p-3 bg-white/40 border border-gray-100 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-blue-500 mb-2" />
              <span className="text-xs font-bold text-gray-900 uppercase tracking-wide">3-Step Process</span>
              <span className="text-[11px] text-gray-500 mt-0.5">Connect, Download, Unlock</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-white/40 border border-gray-100 rounded-xl">
              <Clock className="w-5 h-5 text-blue-500 mb-2" />
              <span className="text-xs font-bold text-gray-900 uppercase tracking-wide">Under 10 Minutes</span>
              <span className="text-[11px] text-gray-500 mt-0.5">Average repair cycle</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-white/40 border border-gray-100 rounded-xl">
              <Smartphone className="w-5 h-5 text-blue-500 mb-2" />
              <span className="text-xs font-bold text-gray-900 uppercase tracking-wide">Latest iOS 18</span>
              <span className="text-[11px] text-gray-500 mt-0.5">Full support for iPhone 16</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-white/40 border border-gray-100 rounded-xl">
              <ShieldCheck className="w-5 h-5 text-blue-500 mb-2" />
              <span className="text-xs font-bold text-gray-900 uppercase tracking-wide">No Data Loss Options</span>
              <span className="text-[11px] text-gray-500 mt-0.5">Available for Screen Time / MDM</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Interactive Simulator Section */}
      <section className="py-20 bg-slate-950 text-white relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DeviceSimulator />
        </div>
      </section>

      {/* 4. Features Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FeaturesSection />
        </div>
      </section>

      {/* 5. User Manual / Tabs Section */}
      <section className="py-20 bg-slate-100/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ManualTabs />
        </div>
      </section>

      {/* 6. Technical Specifications Section */}
      <section id="specifications" className="py-20 bg-white border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h3 className="text-2xl md:text-3xl font-bold font-display text-gray-900 tracking-tight">
              Technical Specifications & System Requirements
            </h3>
            <p className="text-gray-500 text-sm">
              Engineered to run seamlessly across mainstream desktop environments and link securely with all modern Apple hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* System Requirements */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <Monitor className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-gray-900 text-base">Workstation Support</h4>
              </div>
              <ul className="space-y-3 pt-2 text-xs md:text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-semibold mt-0.5">✔</span>
                  <span><strong>Windows:</strong> 11, 10, 8.1, 8, 7 (64-bit architectures supported)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-semibold mt-0.5">✔</span>
                  <span><strong>macOS:</strong> Sequoia (15), Sonoma (14), Ventura (13), Monterey (12)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-semibold mt-0.5">✔</span>
                  <span><strong>Hardware Specs:</strong> 1GHz CPU, 1GB RAM (4GB recommended), 2GB free disk storage</span>
                </li>
              </ul>
            </div>

            {/* Compatible Devices */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-gray-900 text-base">iOS Device Compatibility</h4>
              </div>
              <ul className="space-y-3 pt-2 text-xs md:text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-semibold mt-0.5">✔</span>
                  <span><strong>iPhone:</strong> iPhone 16/16 Pro, 15/15 Pro, 14, 13, 12, 11, XS, XR, X, 8, 7, SE</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-semibold mt-0.5">✔</span>
                  <span><strong>iPad:</strong> iPad Pro, iPad Air, iPad mini, and standard iPad generations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-semibold mt-0.5">✔</span>
                  <span><strong>iPod Touch:</strong> iPod Touch 7, 6, 5, 4</span>
                </li>
              </ul>
            </div>

            {/* Supported Firmware */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <Cpu className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-gray-900 text-base">Supported Firmwares</h4>
              </div>
              <ul className="space-y-3 pt-2 text-xs md:text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-semibold mt-0.5">✔</span>
                  <span><strong>iOS Builds:</strong> iOS 18, iOS 17, iOS 16, iOS 15, iOS 14, and legacy iOS versions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-semibold mt-0.5">✔</span>
                  <span><strong>iPadOS Builds:</strong> iPadOS 18, iPadOS 17, iPadOS 16, iPadOS 15, iPadOS 14</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-semibold mt-0.5">✔</span>
                  <span><strong>Lock Types:</strong> 4/6-Digit Passcode, Face ID, Touch ID, Apple ID Activation, MDM Profiles</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-20 md:py-28 bg-slate-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FaqSection />
        </div>
      </section>

      {/* 8. Beautiful Final Call To Action Banner */}
      <section className="py-20 bg-linear-to-r from-blue-600 to-indigo-700 text-white relative overflow-hidden">
        
        {/* Background Lights */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15),transparent_70%)] pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight leading-tight">
              Ready to Recover Access to Your Device?
            </h2>
            <p className="text-blue-100 text-sm md:text-base leading-relaxed">
              Join millions of users who rely on Tenorshare 4uKey for seamless passcode bypass, activation lock bypass, and MDM removal. Try the trial edition free today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <a
              href="https://www.tenorshare.com"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-blue-700 font-bold py-3.5 px-8 rounded-xl shadow-lg transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Free Trial</span>
            </a>
            <button
              onClick={() => scrollToSection("interactive-simulator")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-700/60 hover:bg-blue-700 border border-blue-400/20 text-white font-bold py-3.5 px-8 rounded-xl transition-all"
            >
              <span>Simulate Bypass First</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-4 text-xs text-blue-100/80">
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-green-300" />
              No Passcode Required
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-green-300" />
              Instant Hardware Recovery
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-green-300" />
              Full Setup Assistance Included
            </span>
          </div>
        </div>
      </section>

      {/* 9. Footer Section */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* About 4uKey Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <KeyRound className="w-4 h-4" />
                </div>
                <span className="font-display font-bold text-white text-base">4uKey Guide</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                4uKey provides professional system repair, screen lock bypass, and mobile device utility solutions designed for consumers and enterprise engineers.
              </p>
            </div>

            {/* Capabilities Links */}
            <div className="space-y-3">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">Features</h5>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => scrollToSection("features")} className="hover:text-white transition-colors">Screen Lock Bypass</button></li>
                <li><button onClick={() => scrollToSection("features")} className="hover:text-white transition-colors">MDM profile Removal</button></li>
                <li><button onClick={() => scrollToSection("features")} className="hover:text-white transition-colors">Apple ID Bypass</button></li>
                <li><button onClick={() => scrollToSection("features")} className="hover:text-white transition-colors">Screen Time reset</button></li>
              </ul>
            </div>

            {/* Support Guides */}
            <div className="space-y-3">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">Resources</h5>
              <ul className="space-y-2 text-xs">
                <li><a href="https://www.tenorshare.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1">Official Website <ExternalLink className="w-3 h-3" /></a></li>
                <li><button onClick={() => scrollToSection("manual-guide")} className="hover:text-white transition-colors">User Manual Guide</button></li>
                <li><button onClick={() => scrollToSection("interactive-simulator")} className="hover:text-white transition-colors">Interactive Playground</button></li>
                <li><button onClick={() => scrollToSection("faq")} className="hover:text-white transition-colors">Support FAQ</button></li>
              </ul>
            </div>

            {/* Legal Statement / Disclaimer */}
            <div className="space-y-3">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">Ethics & Legal</h5>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Tenorshare 4uKey is engineered strictly for legal and personal device recovery purposes. Unlocking devices belonging to third parties without prior written consent or authorization is strictly prohibited.
              </p>
            </div>

          </div>

          <div className="h-px bg-gray-800" />

          {/* Bottom Copyright & Disclaimer Statement */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>© 2026 Tenorshare Co., Ltd. All rights reserved. 4uKey Guide Hub.</p>
            <div className="flex gap-6">
              <span className="hover:text-gray-300 transition-colors cursor-pointer">Privacy Policy</span>
              <span className="hover:text-gray-300 transition-colors cursor-pointer">Terms of Service</span>
              <span className="hover:text-gray-300 transition-colors cursor-pointer font-semibold text-blue-500">Official Product Page</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

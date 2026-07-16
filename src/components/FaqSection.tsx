import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItemProps {
  question: string;
  answer: string;
  index: number;
  key?: React.Key;
}

function FaqItem({ question, answer, index }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-start justify-between text-left gap-4 hover:text-blue-600 transition-colors"
      >
        <span className="font-semibold text-gray-900 text-sm md:text-base pr-4">
          {question}
        </span>
        <span className={`p-1 rounded-lg bg-gray-50 text-gray-400 mt-0.5 transition-transform duration-300 ${isOpen ? "rotate-180 bg-blue-50 text-blue-600" : ""}`}>
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-xs md:text-sm text-gray-600 leading-relaxed pr-6">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection() {
  const faqs = [
    {
      question: "Will bypassing the screen passcode delete data on my device?",
      answer: "Yes, bypassing a screen passcode on any iOS device (due to hardware-level encryption enforced by Apple) requires a system restore. However, you can easily restore your absolute latest iCloud or iTunes backup immediately during the iOS Setup Assistant after completion."
    },
    {
      question: "Does 4uKey support the latest iOS 18 version?",
      answer: "Yes. Tenorshare 4uKey is continuously maintained and upgraded. It fully supports iOS 18, iPadOS 18, and modern devices including the iPhone 16 series, iPhone 15, iPad Pro, and more."
    },
    {
      question: "Is corporate MDM profile bypass permanent?",
      answer: "The MDM bypass is highly stable and permanent for normal day-to-day use. If you execute a hard factory reset of the hardware in the future, the corporate MDM screen may prompt again. However, you can reuse 4uKey to bypass it again as many times as you like."
    },
    {
      question: "Do I need special developer skills or tools to operate 4uKey?",
      answer: "No technical experience is required. 4uKey is designed for standard home users. The software handles all complicated system configurations automatically—all you need to do is connect your device via USB and follow the visual instructions on screen."
    },
    {
      question: "Can I remove or bypass Screen Time constraints without data loss?",
      answer: "Yes, absolutely! The Screen Time lock bypass feature is 100% data-safe and will reset or bypass parental restrictions without wiping any of your photos, messages, apps, or personalized files."
    }
  ];

  return (
    <div id="faq" className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <div className="mx-auto w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
          <HelpCircle className="w-5 h-5" />
        </div>
        <h3 className="text-2xl md:text-3xl font-bold font-display text-gray-900 tracking-tight">
          Frequently Answered Queries
        </h3>
        <p className="text-gray-500 text-sm">
          Everything you need to know about safety, data integrity, and OS support.
        </p>
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl px-6 md:px-8 shadow-sm">
        {faqs.map((faq, i) => (
          <FaqItem
            key={i}
            question={faq.question}
            answer={faq.answer}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}

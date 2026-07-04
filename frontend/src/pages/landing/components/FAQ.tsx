import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
  return (
    <div className="border-b border-zinc-150 py-4">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-4 text-left text-neutral-900 hover:text-amber-800 transition-colors focus:outline-none group cursor-pointer"
      >
        <span className="text-base font-semibold flex items-center gap-3">
          <HelpCircle size={18} className="text-amber-700 shrink-0 group-hover:scale-110 transition-transform" />
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-zinc-400 group-hover:text-neutral-800"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-6 text-sm text-zinc-500 leading-relaxed pl-8 font-medium">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is DocFlow?",
      answer: "DocFlow is a premium, secure document management platform. It allows businesses and individuals to create customer-specific folders, upload directories, preview files instantly (like PDFs and images), and securely share access nodes using generated QR codes."
    },
    {
      question: "How secure is my data on DocFlow?",
      answer: "Security is our highest priority. All uploads are encrypted during transit and at rest. We implement robust access controls, ensuring that only authorized administrators and clients can access specific folders. Furthermore, we maintain automated, secure backups for cloud reliability."
    },
    {
      question: "How does the QR Code sharing work?",
      answer: "For any folder or document path, DocFlow generates a secure, unique QR code. You can print or send this QR code to customers. Scanning it directs them immediately to their designated public upload node or preview directory, without exposing other private admin screens."
    },
    {
      question: "Do I need to download files to preview them?",
      answer: "No, you don't. DocFlow is built with instant high-quality rendering. You can preview PDFs, spreadsheets, and images directly in the browser dashboard. This saves bandwidth, keeps your workflow fast, and prevents cluttering your local downloads folder."
    },
    {
      question: "Can I upgrade, downgrade, or cancel my plan anytime?",
      answer: "Yes, you can upgrade, downgrade, or cancel your subscription directly from your settings dashboard. Changes are calculated pro-rata, meaning any unused credit from a higher tier is automatically credited to your next billing cycle."
    }
  ];

  return (
    <section id="faq" className="py-24 border-t border-zinc-200/60 relative z-10 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-amber-805 bg-amber-50 border border-amber-200 mb-4 inline-block">
              F.A.Q
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base text-zinc-550 leading-relaxed font-medium">
              Find answers to common questions regarding storage limits, security encryption, sharing options, and subscription details.
            </p>
          </motion.div>
        </div>

        {/* FAQ Accordion List */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="p-6 rounded-3xl bg-white border border-zinc-200 shadow-sm"
        >
          {faqs.map((faq, idx) => (
            <FAQItem
              key={idx}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === idx}
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

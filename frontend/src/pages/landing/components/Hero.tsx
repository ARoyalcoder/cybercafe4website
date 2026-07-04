import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, FileText, ArrowRight, Sparkles } from "lucide-react";
import ThreeScene from "./ThreeScene";
import { Magnetic } from "./CustomCursor";

export default function Hero() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const dummySearchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const items = [
      { name: "Passport_Scan.pdf", type: "pdf" },
      { name: "Invoice_June2026.xlsx", type: "sheet" },
      { name: "Tax_Receipt.png", type: "image" },
      { name: "Acme_Corp_Contract.pdf", type: "pdf" }
    ];
    return items.filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Content Side */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-700/30 bg-amber-700/5 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-6 hover:bg-amber-700/10 transition-all">
              <Sparkles size={12} className="text-amber-600 animate-pulse" />
              Introducing DocFlow 2.0
            </div>
            
            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-900 tracking-tight leading-[1.08] mb-6">
              Secure Document <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-950 via-zinc-800 to-amber-700">
                Management
              </span>{" "}
              Made Simple.
            </h1>

            {/* Description */}
            <p className="text-lg text-neutral-600 max-w-xl mb-8 leading-relaxed">
              Store, organize, preview, and securely manage customer folders and documents from one modern, fast, and encrypted platform.
            </p>
          </motion.div>

          {/* Interactive Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-md w-full mb-8 z-30"
          >
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-amber-700 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search folders or documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-zinc-200 rounded-2xl text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-amber-700 focus:bg-white focus:shadow-[0_4px_20px_rgba(146,108,68,0.06)] transition-all text-sm"
              />
            </div>

            {/* Live Search Results mockup */}
            <AnimatePresence>
              {searchQuery && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 right-0 mt-3 p-3 bg-white border border-zinc-200 rounded-2xl shadow-xl z-40 space-y-1 max-h-52 overflow-y-auto"
                >
                  {dummySearchResults.length > 0 ? (
                    dummySearchResults.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-50 transition-colors cursor-pointer group/item">
                        <FileText size={16} className="text-amber-700 group-hover/item:scale-110 transition-transform" />
                        <span className="text-sm text-neutral-700 font-medium truncate">{item.name}</span>
                        <span className="ml-auto text-[10px] text-neutral-400 uppercase font-semibold">{item.type}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-neutral-400 p-3 text-center">No documents found matching "{searchQuery}"</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 z-20"
          >
            <Magnetic strength={0.15}>
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold bg-neutral-950 text-white hover:bg-neutral-900 shadow-md transition-all cursor-pointer border border-neutral-900"
              >
                Get Started
                <ArrowRight size={18} />
              </button>
            </Magnetic>
            
            <Magnetic strength={0.2}>
              <button
                onClick={() => navigate("/dashboard")}
                className="px-8 py-4 rounded-2xl text-base font-bold border border-zinc-200 bg-white hover:bg-zinc-50 text-neutral-800 transition-all cursor-pointer shadow-xs"
              >
                View Dashboard
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right 3D Visualizer Side */}
        <div className="lg:col-span-5 relative h-[450px] lg:h-[600px] w-full flex items-center justify-center">
          <ThreeScene />
        </div>
      </div>
    </section>
  );
}

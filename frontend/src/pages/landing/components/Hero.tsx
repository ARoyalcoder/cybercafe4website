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
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-6 hover:bg-violet-500/15 transition-all">
              <Sparkles size={12} className="text-violet-400 animate-pulse" />
              Introducing DocFlow 2.0
            </div>
            
            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08] mb-6">
              Secure Document <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400">
                Management
              </span>{" "}
              Made Simple.
            </h1>

            {/* Description */}
            <p className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed">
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
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search folders or documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.05] focus:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all text-sm backdrop-blur-md"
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
                  className="absolute left-0 right-0 mt-3 p-3 bg-gray-950/95 border border-white/10 rounded-2xl shadow-2xl z-40 backdrop-blur-2xl space-y-1 max-h-52 overflow-y-auto"
                >
                  {dummySearchResults.length > 0 ? (
                    dummySearchResults.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group/item">
                        <FileText size={16} className="text-cyan-400 group-hover/item:scale-110 transition-transform" />
                        <span className="text-sm text-slate-300 font-medium truncate">{item.name}</span>
                        <span className="ml-auto text-[10px] text-slate-500 uppercase font-semibold">{item.type}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500 p-3 text-center">No documents found matching "{searchQuery}"</p>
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
                className="flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:shadow-cyan-500/25 hover:scale-[1.02] shadow-lg shadow-violet-600/25 transition-all cursor-pointer border border-white/10"
              >
                Get Started
                <ArrowRight size={18} />
              </button>
            </Magnetic>
            
            <Magnetic strength={0.2}>
              <button
                onClick={() => navigate("/dashboard")}
                className="px-8 py-4 rounded-2xl text-base font-semibold border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white transition-all cursor-pointer backdrop-blur-md"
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

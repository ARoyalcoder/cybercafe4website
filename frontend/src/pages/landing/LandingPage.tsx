import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

// Component imports
import BackgroundGlow from "./components/BackgroundGlow";
import { CustomCursor, Magnetic } from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import DashboardPreview from "./components/DashboardPreview";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

// Inline CTA Section for clean structure
function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="py-24 border-t border-white/5 relative z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Glowing glassmorphic container card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl p-10 md:p-16 bg-gradient-to-br from-violet-600/90 to-cyan-600/90 text-center relative overflow-hidden shadow-2xl shadow-violet-600/30 border border-white/10"
        >
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[#030712]/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30" />
          
          {/* Animated decorative glowing circles */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          {/* Card content */}
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles size={10} className="animate-spin" /> Start Today
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Organize Your Documents?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed mb-8 max-w-lg">
              Sign up today and start building smart, structured customer folders. Experience high speed previews, cloud uploads, and instant sharing.
            </p>
            
            <Magnetic strength={0.15}>
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold bg-white text-gray-950 hover:bg-slate-100 hover:shadow-2xl transition-all cursor-pointer shadow-lg border border-white"
              >
                Get Started Free
                <ArrowRight size={18} />
              </button>
            </Magnetic>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

// Stats section for numerical highlights
function StatsSection() {
  const stats = [
    { count: "10,000+", label: "Documents Managed", color: "from-violet-400 to-indigo-400" },
    { count: "99.9%", label: "Availability", color: "from-cyan-400 to-blue-400" },
    { count: "500+", label: "Active Businesses", color: "from-emerald-400 to-teal-400" },
    { count: "1M+", label: "Files Uploaded", color: "from-rose-400 to-pink-400" }
  ];

  return (
    <section className="py-16 border-t border-b border-white/5 bg-white/[0.01] backdrop-blur-sm relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <h3 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${stat.color} tracking-tight mb-2 font-mono`}>
                {stat.count}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  // Set up smooth scroll behaviors
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#030712] text-white relative overflow-hidden select-none font-sans antialiased">
      {/* Premium Cursor follow effect */}
      <CustomCursor />

      {/* Animated visual aurora backdrop */}
      <BackgroundGlow />

      {/* Sticky header navigation */}
      <Navbar />
      
      {/* Content wrapper */}
      <main className="relative">
        <Hero />
        <Features />
        <StatsSection />
        <DashboardPreview />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTASection />
      </main>

      {/* Directory Footer */}
      <Footer />
    </div>
  );
}

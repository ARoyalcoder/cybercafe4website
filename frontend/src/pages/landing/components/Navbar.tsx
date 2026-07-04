import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Magnetic } from "./CustomCursor";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  const links = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "Dashboard", href: "#dashboard-preview" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Calculate Scroll Progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
      // Sticky header state
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "border-b border-zinc-200/60 bg-[#f8f9fa]/80 backdrop-blur-xl shadow-xs" 
          : "bg-transparent"
      }`}
    >
      {/* Scroll Progress Bar */}
      <div 
        className="h-[3px] bg-amber-700 origin-left transition-all duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer animate-pulse" onClick={() => navigate("/")}>
          <div className="h-10 w-10 rounded-xl bg-neutral-950 flex items-center justify-center text-white font-black text-lg shadow-sm">
            D
          </div>
          <span className="font-extrabold text-xl text-neutral-900 tracking-tight">DocFlow</span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-zinc-550 hover:text-neutral-950 transition-colors relative py-2 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-amber-750 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Magnetic strength={0.2}>
            <button
              onClick={() => navigate("/login")}
              className="text-sm font-semibold text-zinc-550 hover:text-neutral-950 transition-colors cursor-pointer px-3 py-1.5"
            >
              Login
            </button>
          </Magnetic>
          
          <Magnetic strength={0.15}>
            <button
              onClick={() => navigate("/login")}
              className="px-5 py-2.5 rounded-xl text-sm font-bold bg-neutral-950 text-white hover:bg-neutral-900 hover:scale-[1.02] shadow-sm transition-all cursor-pointer border border-neutral-900"
            >
              Get Started
            </button>
          </Magnetic>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-500 hover:text-neutral-900 rounded-xl hover:bg-zinc-100 transition-all cursor-pointer"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-b border-zinc-200 bg-white/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-semibold text-zinc-550 hover:text-neutral-950 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-zinc-100" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/login");
                }}
                className="w-full text-center py-2.5 text-base font-bold text-zinc-550 hover:text-neutral-950 transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/login");
                }}
                className="w-full py-3 rounded-xl text-base font-bold bg-neutral-950 text-white text-center hover:bg-neutral-900 shadow-sm"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

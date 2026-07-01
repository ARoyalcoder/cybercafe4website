import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";
import { FaGithub, FaTwitter, FaLinkedin, FaDiscord } from "react-icons/fa";
import { motion } from "framer-motion";
import { Magnetic } from "./CustomCursor";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const links = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "Dashboard", href: "#dashboard-preview" },
      { name: "Security Status", href: "#" }
    ],
    company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "SaaS Blog", href: "#" },
      { name: "Customers", href: "#" }
    ],
    support: [
      { name: "Help Center", href: "#" },
      { name: "Contact Support", href: "#" },
      { name: "API Docs", href: "#" },
      { name: "Uptime Status", href: "#" }
    ]
  };

  return (
    <footer className="border-t border-white/5 bg-[#030712]/90 pt-20 pb-12 relative z-10 overflow-hidden">
      
      {/* Decorative background gradients */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-violet-600/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          
          {/* Logo and About Col (Span 4) */}
          <div className="md:col-span-4 flex flex-col items-start space-y-5 text-left">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                D
              </div>
              <span className="font-bold text-xl text-white tracking-tight">DocFlow</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              DocFlow provides streamlined, encrypted folders and previews for businesses to sync, organize, and share client documents safely.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3.5 pt-2">
              {[
                { icon: FaTwitter, href: "#" },
                { icon: FaGithub, href: "#" },
                { icon: FaLinkedin, href: "#" },
                { icon: FaDiscord, href: "#" }
              ].map((social, sIdx) => {
                const Icon = social.icon;
                return (
                  <Magnetic key={sIdx} strength={0.2}>
                    <a
                      href={social.href}
                      className="w-9 h-9 rounded-xl border border-white/5 bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/30 hover:bg-white/10 transition-all"
                    >
                      <Icon size={16} />
                    </a>
                  </Magnetic>
                );
              })}
            </div>
          </div>

          {/* Navigation Links Columns (Span 4 total) */}
          <div className="md:col-span-4 grid grid-cols-3 gap-6 text-left">
            {/* Product links */}
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-5">Product</h4>
              <ul className="space-y-3">
                {links.product.map((l, idx) => (
                  <li key={idx}>
                    <a href={l.href} className="text-xs text-slate-400 hover:text-white transition-colors">{l.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company links */}
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-5">Company</h4>
              <ul className="space-y-3">
                {links.company.map((l, idx) => (
                  <li key={idx}>
                    <a href={l.href} className="text-xs text-slate-400 hover:text-white transition-colors">{l.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support links */}
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-5">Support</h4>
              <ul className="space-y-3">
                {links.support.map((l, idx) => (
                  <li key={idx}>
                    <a href={l.href} className="text-xs text-slate-400 hover:text-white transition-colors">{l.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Col (Span 4) */}
          <div className="md:col-span-4 flex flex-col items-start text-left space-y-4">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Stay Updated</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to our monthly newsletter for security updates, product logs, and feature releases.
            </p>
            <form onSubmit={handleSubscribe} className="w-full relative flex items-center">
              <Mail className="absolute left-4 text-slate-500" size={16} />
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-12 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.05] transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 p-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-90 shadow-md transition-all cursor-pointer"
              >
                <ArrowRight size={14} />
              </button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[11px] text-emerald-400 font-semibold"
              >
                Successfully subscribed to updates!
              </motion.p>
            )}
          </div>

        </div>

        <hr className="border-white/5" />

        {/* Footer Meta Details */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500 pt-8">
          <p>© {new Date().getFullYear()} DocFlow Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security Audit</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

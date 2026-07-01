import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Folder, Eye, Search, Shield, QrCode, Cloud } from "lucide-react";

// Interactive 3D Card Wrapper using Framer Motion
interface TiltCardProps {
  children: React.ReactNode;
}
function TiltCard({ children }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  // Motion values for tracking cursor relative coordinates (-0.5 to 0.5)
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateXSpring = useSpring(useTransform(y, [0, 1], [15, -15]), { stiffness: 150, damping: 20 });
  const rotateYSpring = useSpring(useTransform(x, [0, 1], [-15, 15]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Normalize coordinates between 0 and 1
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseEnter = () => {
    setHovering(true);
  };

  const handleMouseLeave = () => {
    setHovering(false);
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rotateXSpring,
        rotateY: rotateYSpring,
        transformStyle: "preserve-3d",
      }}
      animate={{
        scale: hovering ? 1.03 : 1,
        borderColor: hovering ? "rgba(6, 182, 212, 0.3)" : "rgba(255, 255, 255, 0.05)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="interactive-card p-8 rounded-3xl border bg-gradient-to-b from-white/[0.02] to-white/[0.01] backdrop-blur-md shadow-xl flex flex-col text-left transition-colors duration-300 relative group overflow-hidden cursor-pointer h-full"
    >
      {/* 3D Inner Content container */}
      <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }} className="h-full flex flex-col">
        {children}
      </div>

      {/* Radial Gradient Glow follows cursor internally on hover */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(100px_circle_at_var(--mouse-x)_var(--mouse-y),rgba(139,92,246,0.08),transparent)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          // Sync cursor position using standard custom properties
          // @ts-ignore
          "--mouse-x": `${x.get() * 100}%`,
          // @ts-ignore
          "--mouse-y": `${y.get() * 100}%`,
        }}
      />
    </motion.div>
  );
}

export default function Features() {
  const features = [
    {
      icon: Folder,
      title: "Smart Folder Management",
      description: "Create customer folders to easily organize, search, and categorize documents according to your workflow.",
      color: "from-violet-500/10 to-violet-500/5",
      iconColor: "text-violet-400"
    },
    {
      icon: Eye,
      title: "PDF & Image Previews",
      description: "Instantly preview images and PDFs in high quality from inside the dashboard without waiting or downloading.",
      color: "from-cyan-500/10 to-cyan-500/5",
      iconColor: "text-cyan-400"
    },
    {
      icon: Search,
      title: "Instant Search Filters",
      description: "Query documents or directories immediately with instant indexing and text search suggestions.",
      color: "from-blue-500/10 to-blue-500/5",
      iconColor: "text-blue-400"
    },
    {
      icon: Shield,
      title: "Secure Access Controls",
      description: "All client data is encrypted. Control who has access to folders with secure authorization rules.",
      color: "from-purple-500/10 to-purple-500/5",
      iconColor: "text-purple-400"
    },
    {
      icon: QrCode,
      title: "QR Code Sharing Links",
      description: "Generate folder QR codes to allow customers to access public upload nodes or view shared documents instantly.",
      color: "from-emerald-500/10 to-emerald-500/5",
      iconColor: "text-emerald-400"
    },
    {
      icon: Cloud,
      title: "Cloud Ready Infrastructure",
      description: "A fast, scalable backend designed for maximum uptime, high data retention, and periodic system backups.",
      color: "from-rose-500/10 to-rose-500/5",
      iconColor: "text-rose-400"
    }
  ];

  return (
    <section id="features" className="py-24 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-400/10 border border-cyan-500/20 mb-4 inline-block">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Designed for Modern Document Workflows
            </h2>
            <p className="mt-4 text-base text-slate-400 leading-relaxed">
              DocFlow provides a robust suite of tools that make folder structures, file uploads, previews, and secure sharing simpler than ever.
            </p>
          </motion.div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <TiltCard>
                  {/* Icon Wrapper */}
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center ${feature.iconColor} mb-6 border border-white/5 group-hover:scale-110 group-hover:border-cyan-500/20 transition-all duration-300`}>
                    <Icon size={22} className="group-hover:rotate-6 transition-transform" />
                  </div>
                  {/* Title */}
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {feature.title}
                  </h3>
                  {/* Description */}
                  <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-grow">
                    {feature.description}
                  </p>
                  
                  {/* Card footer decoration */}
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400/0 group-hover:text-cyan-400/100 transition-all duration-300">
                    Learn More <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

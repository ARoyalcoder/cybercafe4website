import { Upload, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function InfoCards() {
  const cards = [
    {
      icon: Upload,
      title: "Upload Method",
      heading: "QR + Direct Link",
      description: "Allow clients to scan and upload files instantly from mobile or desktop without registering an account.",
      color: "from-blue-500/20 to-blue-600/5",
      iconColor: "text-blue-400",
      glow: "group-hover:shadow-blue-500/10"
    },
    {
      icon: ShieldCheck,
      title: "Security Shield",
      heading: "End-to-End Encryption",
      description: "Every file upload is scanned, encrypted in transit, and safely isolated in your private client node.",
      color: "from-emerald-500/20 to-emerald-600/5",
      iconColor: "text-emerald-400",
      glow: "group-hover:shadow-emerald-500/10"
    },
    {
      icon: Zap,
      title: "Performance",
      heading: "Real-time Node Synced",
      description: "Files appear inside your folders in seconds with live WebSocket updates and progress trackers.",
      color: "from-amber-500/20 to-amber-600/5",
      iconColor: "text-amber-400",
      glow: "group-hover:shadow-amber-500/10"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={idx}
            whileHover={{ y: -6 }}
            className={`p-6 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-md text-left transition-all duration-300 hover:bg-white/[0.04] hover:border-white/10 group ${card.glow}`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center ${card.iconColor} border border-white/5`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                  {card.title}
                </p>
                <h3 className="font-bold text-base text-white mt-0.5">
                  {card.heading}
                </h3>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {card.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
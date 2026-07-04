import { Upload, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function InfoCards() {
  const cards = [
    {
      icon: Upload,
      title: "Upload Method",
      heading: "QR + Direct Link",
      description: "Allow clients to scan and upload files instantly from mobile or desktop without registering an account.",
      color: "bg-amber-50",
      iconColor: "text-amber-700",
      glow: ""
    },
    {
      icon: ShieldCheck,
      title: "Security Shield",
      heading: "End-to-End Encryption",
      description: "Every file upload is scanned, encrypted in transit, and safely isolated in your private client node.",
      color: "bg-emerald-50",
      iconColor: "text-emerald-750",
      glow: ""
    },
    {
      icon: Zap,
      title: "Performance",
      heading: "Real-time Node Synced",
      description: "Files appear inside your folders in seconds with live WebSocket updates and progress trackers.",
      color: "bg-neutral-150",
      iconColor: "text-neutral-800",
      glow: ""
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
            className={`p-6 rounded-3xl border border-zinc-200 bg-white text-left transition-all duration-300 hover:shadow-md hover:border-amber-700/20 group shadow-sm ${card.glow}`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-12 h-12 rounded-2xl ${card.color} flex items-center justify-center ${card.iconColor} border border-zinc-100`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-zinc-550 text-xs font-semibold uppercase tracking-wider">
                  {card.title}
                </p>
                <h3 className="font-bold text-base text-neutral-850 mt-0.5">
                  {card.heading}
                </h3>
              </div>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              {card.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
import { motion } from "framer-motion";
import { toast } from "sonner";
import { FaWhatsapp, FaShareAlt, FaCopy, FaCheck } from "react-icons/fa";
import { useState } from "react";
import { Link as LinkIcon, Info } from "lucide-react";

interface Props {
  publicLink: string;
  onCopy: () => void;
  onShare: () => void;
  onWhatsapp: () => void;
}

export default function UploadLinkCard({
  publicLink,
  onShare,
  onWhatsapp,
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicLink);
      setCopied(true);
      toast.success("Public link copied to clipboard!");
      setTimeout(() => setCopied(false), 3000);
    } catch {
      toast.error("Failed to copy link.");
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl shadow-xl flex flex-col text-left hover:border-white/10 transition-colors group"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-white/5">
          <LinkIcon className="text-emerald-400" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Upload Portal Link</h2>
          <p className="text-xs text-slate-500">Distribute your client portal URL anywhere</p>
        </div>
      </div>

      {/* Copyable URL Terminal Box */}
      <div className="bg-gray-950/70 rounded-2xl border border-white/5 p-5 relative overflow-hidden group/link">
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">
          Public Upload URL
        </p>

        <div className="flex items-center justify-between gap-4">
          <p className="break-all text-xs font-mono text-cyan-300 select-all py-1.5 flex-1 max-h-16 overflow-y-auto">
            {publicLink}
          </p>
          
          <button
            onClick={handleCopy}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/30 hover:bg-white/10 transition-all cursor-pointer shrink-0"
          >
            {copied ? <FaCheck className="text-emerald-400 animate-pulse" size={14} /> : <FaCopy size={14} />}
          </button>
        </div>
      </div>

      {/* Sharing controls */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <button
          onClick={onWhatsapp}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white hover:scale-[1.01] transition-all cursor-pointer shadow-md shadow-emerald-600/10 border border-white/5"
        >
          <FaWhatsapp size={14} />
          WhatsApp Share
        </button>

        <button
          onClick={onShare}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white hover:scale-[1.01] transition-all cursor-pointer"
        >
          <FaShareAlt size={12} />
          Native Share
        </button>
      </div>

      {/* Premium How It Works Checklist */}
      <div className="mt-8 bg-gradient-to-br from-violet-600/15 via-blue-900/5 to-transparent border border-violet-500/10 rounded-3xl p-6 relative">
        <div className="absolute top-4 right-4 text-violet-400/20">
          <Info size={32} />
        </div>
        
        <h3 className="font-bold text-base text-white mb-4 flex items-center gap-2">
          Workflow Progress
        </h3>

        <div className="space-y-4">
          {[
            { step: "1", title: "Share link / QR", desc: "Send your custom code to your customers." },
            { step: "2", title: "Customer Uploads Files", desc: "Clients drop documents straight into their portal." },
            { step: "3", title: "Instant Notification", desc: "New files automatically sync to your folders." }
          ].map((item, index) => (
            <div key={index} className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 text-[10px] font-bold shrink-0 mt-0.5">
                {item.step}
              </div>
              <div>
                <p className="text-xs font-semibold text-white">{item.title}</p>
                <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
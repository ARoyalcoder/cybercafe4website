import { motion } from "framer-motion";
import { FaDownload, FaCopy, FaCheck } from "react-icons/fa";
import { QrCode, ShieldCheck, RefreshCw } from "lucide-react";
import { useState } from "react";

interface Props {
  qrCode: string;
  onDownload: () => void;
  onCopyQR: () => void;
  onGenerateQR: () => void;
}

export default function QrCard({
  qrCode,
  onDownload,
  onCopyQR,
  onGenerateQR,
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopyImage = async () => {
    onCopyQR();
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl shadow-xl flex flex-col text-left hover:border-white/10 transition-colors group"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center border border-white/5">
          <QrCode className="text-violet-400" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">QR Access Code</h2>
          <p className="text-xs text-slate-500">Scan code to upload files instantly</p>
        </div>
      </div>

      {/* QR Code Container with Scan Animation */}
      <div className="bg-gray-950/70 rounded-3xl p-8 border border-white/5 relative flex items-center justify-center group/qr overflow-hidden shadow-2xl">
        <div className="relative p-3 bg-white rounded-2xl shadow-xl max-w-[220px]">
          <img
            src={qrCode}
            alt="QR Code"
            className="w-full h-auto select-none"
          />
          
          {/* Laser scanning line animation (visible on card hover) */}
          <motion.div
            animate={{ top: ["0%", "98%", "0%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-0.5 bg-cyan-400 shadow-[0_0_8px_#22d3ee] pointer-events-none z-10"
          />
        </div>

        {/* Floating Shield Status */}
        <div className="absolute bottom-4 right-4 bg-gray-900/90 border border-white/10 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 shadow-lg backdrop-blur-md">
          <ShieldCheck size={12} className="text-emerald-400" />
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Secured</span>
        </div>
      </div>

      {/* Button Controls */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <button
          onClick={onDownload}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-90 shadow-md hover:scale-[1.01] transition-all cursor-pointer border border-white/10"
        >
          <FaDownload size={12} />
          Download PNG
        </button>

        <button
          onClick={handleCopyImage}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white hover:scale-[1.01] transition-all cursor-pointer"
        >
          {copied ? (
            <>
              <FaCheck size={12} className="text-emerald-400 animate-pulse" />
              QR Copied
            </>
          ) : (
            <>
              <FaCopy size={12} />
              Copy Image
            </>
          )}
        </button>
      </div>

      {/* Extra Action (Re-generate) */}
      <button
        onClick={onGenerateQR}
        className="w-full mt-4 flex items-center justify-center gap-2 py-3 border border-dashed border-white/10 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:border-white/20 transition-all cursor-pointer hover:bg-white/[0.02]"
      >
        <RefreshCw size={12} className="animate-spin-slow" />
        Generate Dynamic Route
      </button>
    </motion.div>
  );
}
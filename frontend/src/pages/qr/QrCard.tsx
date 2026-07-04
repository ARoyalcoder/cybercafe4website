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
      className="p-8 rounded-3xl border border-zinc-200 bg-white shadow-sm flex flex-col text-left hover:border-amber-700/20 transition-all group"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center border border-amber-100">
          <QrCode className="text-amber-700" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-neutral-900">QR Access Code</h2>
          <p className="text-xs text-zinc-500">Scan code to upload files instantly</p>
        </div>
      </div>

      {/* QR Code Container with Scan Animation */}
      <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-200 relative flex items-center justify-center group/qr overflow-hidden shadow-xs">
        <div className="relative p-3 bg-white rounded-2xl shadow-md max-w-[220px]">
          <img
            src={qrCode}
            alt="QR Code"
            className="w-full h-auto select-none"
          />
          
          {/* Laser scanning line animation (visible on card hover) */}
          <motion.div
            animate={{ top: ["0%", "98%", "0%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-0.5 bg-amber-600 shadow-[0_0_8px_rgba(217,119,6,0.6)] pointer-events-none z-10"
          />
        </div>

        {/* Floating Shield Status */}
        <div className="absolute bottom-4 right-4 bg-white/95 border border-zinc-200 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 shadow-sm backdrop-blur-md">
          <ShieldCheck size={12} className="text-emerald-600" />
          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wide">Secured</span>
        </div>
      </div>

      {/* Button Controls */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <button
          onClick={onDownload}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold bg-neutral-950 text-white hover:bg-neutral-900 shadow-sm hover:scale-[1.01] transition-all cursor-pointer border border-neutral-900"
        >
          <FaDownload size={12} />
          Download PNG
        </button>

        <button
          onClick={handleCopyImage}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold border border-zinc-200 bg-white hover:bg-zinc-50 text-neutral-800 hover:scale-[1.01] transition-all cursor-pointer"
        >
          {copied ? (
            <>
              <FaCheck size={12} className="text-emerald-600 animate-pulse" />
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
        className="w-full mt-4 flex items-center justify-center gap-2 py-3 border border-dashed border-zinc-250 rounded-xl text-xs font-semibold text-zinc-500 hover:text-neutral-900 hover:border-zinc-350 hover:bg-zinc-50 transition-all cursor-pointer"
      >
        <RefreshCw size={12} className="animate-spin-slow" />
        Generate Dynamic Route
      </button>
    </motion.div>
  );
}
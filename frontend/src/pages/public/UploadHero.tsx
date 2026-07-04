import { motion } from "framer-motion";
import {
  CloudUpload,
  ShieldCheck,
  CheckCircle,
  FileText,
} from "lucide-react";

export default function UploadHero() {
  return (
    <div
      className="
        bg-neutral-950
        p-8 md:p-10 lg:p-12
        text-white
        flex
        flex-col
        justify-center
        relative
        overflow-hidden
        h-full
        min-h-[280px] lg:min-h-full
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          top-0
          right-0
          w-64
          h-64
          rounded-full
          bg-amber-700/5
          blur-3xl
          pointer-events-none
        "
      />
      
      {/* Subtle tech grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <motion.div
          whileHover={{ scale: 1.05, rotate: 5 }}
          className="
            w-14
            h-14
            md:w-16
            md:h-16
            rounded-2xl
            bg-amber-700/20
            flex
            items-center
            justify-center
            mb-6
            border
            border-amber-850/40
            shadow-lg
          "
        >
          <CloudUpload className="h-7 w-7 md:h-8 md:w-8 text-amber-400" />
        </motion.div>

        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          Secure Document Upload
        </h1>

        <p className="mt-4 text-zinc-400 text-sm md:text-base leading-relaxed font-medium">
          Upload your documents securely. Your files are encrypted, isolated, and stored safely inside DocFlow.
        </p>

        <div className="mt-8 lg:mt-10 space-y-4 md:space-y-5 font-semibold text-zinc-300">
          <div className="flex items-center gap-3 text-sm md:text-base">
            <ShieldCheck size={20} className="text-amber-400" />
            <span>Bank Level Security</span>
          </div>

          <div className="flex items-center gap-3 text-sm md:text-base">
            <CheckCircle size={20} className="text-amber-400" />
            <span>Instant Processing</span>
          </div>

          <div className="flex items-center gap-3 text-sm md:text-base">
            <FileText size={20} className="text-amber-400" />
            <span>Multiple File Support</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
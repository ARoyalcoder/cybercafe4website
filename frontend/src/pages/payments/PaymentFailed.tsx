import { motion } from "framer-motion";
import {
  XCircle,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function PaymentFailed() {
  return (
    <div className="min-h-screen bg-[#080B14] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-red-500/10 rounded-full blur-[110px] pointer-events-none" />

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.4,
        }}
        className="
          max-w-md
          w-full
          bg-white/5
          backdrop-blur-xl
          rounded-4xl
          shadow-2xl
          border
          border-white/10
          p-8
          text-center
          relative
          z-10
        "
      >
        {/* Icon */}

        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
            <XCircle
              size={60}
              className="text-red-400"
            />
          </div>
        </div>

        {/* Content */}

        <h1 className="text-3xl font-bold text-white mt-6 tracking-tight">
          Payment Failed
        </h1>

        <p className="text-slate-400 mt-3 text-sm leading-relaxed">
          We couldn't process your payment.
          Please verify your payment details
          and try again.
        </p>

        {/* Error Card */}

        <div className="mt-6 bg-red-500/10 border border-red-500/20 rounded-2xl p-4">
          <p className="text-sm text-red-400">
            Your transaction was not completed.
            No amount has been deducted from
            your account.
          </p>
        </div>

        {/* Actions */}

        <div className="mt-8 space-y-3">
          <Link
            to="/subscription"
            className="
              w-full
              flex
              items-center
              justify-center
              gap-2
              bg-red-600
              hover:bg-red-700
              text-white
              py-3.5
              rounded-2xl
              font-semibold
              transition-all
            "
          >
            <RefreshCw size={18} />
            Try Again
          </Link>

          <Link
            to="/dashboard"
            className="
              w-full
              flex
              items-center
              justify-center
              gap-2
              border
              border-white/10
              bg-white/5
              hover:bg-white/10
              py-3.5
              rounded-2xl
              font-semibold
              text-slate-300
              hover:text-white
              transition-all
            "
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>
        </div>

        {/* Footer */}

        <p className="text-[11px] text-slate-500 mt-6">
          If the issue persists, contact support.
        </p>
      </motion.div>
    </div>
  );
}
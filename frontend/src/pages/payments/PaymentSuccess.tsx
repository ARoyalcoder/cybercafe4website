import { motion } from "framer-motion";
import {
  CheckCircle,
  ArrowRight,
  Crown,
  Receipt,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-[#080B14] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none" />

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.4,
        }}
        className="
          max-w-lg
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
        {/* Success Icon */}

        <div className="flex justify-center">
          <motion.div
            initial={{
              scale: 0,
            }}
            animate={{
              scale: 1,
            }}
            transition={{
              delay: 0.2,
              type: "spring",
            }}
            className="
              w-28
              h-28
              rounded-full
              bg-green-500/10
              border
              border-green-500/20
              flex
              items-center
              justify-center
            "
          >
            <CheckCircle
              size={70}
              className="text-green-400"
            />
          </motion.div>
        </div>

        {/* Heading */}

        <h1 className="text-4xl font-bold text-white mt-6 tracking-tight">
          Payment Successful
        </h1>

        <p className="text-slate-400 mt-3 text-sm leading-relaxed">
          Your payment has been processed successfully
          and your subscription is now active.
        </p>

        {/* Success Card */}

        <div className="mt-8 bg-green-500/10 border border-green-500/20 rounded-3xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center">
              <Crown
                size={24}
                className="text-green-400"
              />
            </div>

            <div className="text-left">
              <h3 className="font-semibold text-white">
                Subscription Activated
              </h3>

              <p className="text-sm text-slate-400 mt-0.5">
                Premium features are now available.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}

        <div className="mt-6 text-left bg-white/5 border border-white/5 rounded-3xl p-5">
          <h3 className="font-semibold text-white mb-4">
            What's Included
          </h3>

          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <CheckCircle
                size={18}
                className="text-green-400 shrink-0"
              />
              <span>
                Increased storage capacity
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle
                size={18}
                className="text-green-400 shrink-0"
              />
              <span>
                Higher upload limits
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle
                size={18}
                className="text-green-400 shrink-0"
              />
              <span>
                Priority support access
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle
                size={18}
                className="text-green-400 shrink-0"
              />
              <span>
                Premium dashboard features
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}

        <div className="mt-8 space-y-3">
          <Link
            to="/dashboard"
            className="
              w-full
              flex
              items-center
              justify-center
              gap-2
              bg-gradient-to-r
              from-violet-600
              to-cyan-500
              text-white
              py-3.5
              rounded-2xl
              font-semibold
              hover:opacity-90
              shadow-lg
              shadow-violet-600/25
              transition-all
            "
          >
            Go to Dashboard
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/payments"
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
              text-slate-300
              hover:text-white
              py-3.5
              rounded-2xl
              font-semibold
              transition-all
            "
          >
            <Receipt size={18} />
            View Payment History
          </Link>
        </div>

        {/* Footer */}

        <p className="text-[11px] text-slate-500 mt-6">
          Thank you for choosing our platform.
        </p>
      </motion.div>
    </div>
  );
}
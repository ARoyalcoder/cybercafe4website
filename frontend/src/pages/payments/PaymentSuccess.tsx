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
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-amber-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-700/5 rounded-full blur-[110px] pointer-events-none" />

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
          max-w-md
          w-full
          bg-white
          rounded-4xl
          shadow-xl
          border
          border-zinc-200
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
              w-24
              h-24
              rounded-full
              bg-emerald-50
              border
              border-emerald-100
              flex
              items-center
              justify-center
            "
          >
            <CheckCircle
              size={56}
              className="text-emerald-600"
            />
          </motion.div>
        </div>

        {/* Heading */}

        <h1 className="text-3xl font-extrabold text-neutral-900 mt-6 tracking-tight">
          Payment Success
        </h1>

        <p className="text-zinc-500 mt-3 text-sm leading-relaxed">
          Your payment has been processed successfully
          and your subscription is now active.
        </p>

        {/* Success Card */}

        <div className="mt-8 bg-emerald-50 border border-emerald-100 rounded-3xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center">
              <Crown
                size={24}
                className="text-emerald-700"
              />
            </div>

            <div className="text-left">
              <h3 className="font-bold text-neutral-850">
                Subscription Activated
              </h3>

              <p className="text-xs text-zinc-550 mt-0.5">
                Premium features are now available.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}

        <div className="mt-6 text-left bg-zinc-50 border border-zinc-100 rounded-3xl p-5">
          <h3 className="font-bold text-neutral-850 mb-4 text-sm">
            What's Included
          </h3>

          <div className="space-y-3 text-sm text-zinc-650">
            <div className="flex items-center gap-3">
              <CheckCircle
                size={18}
                className="text-emerald-600 shrink-0"
              />
              <span className="font-medium">
                Increased storage capacity
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle
                size={18}
                className="text-emerald-600 shrink-0"
              />
              <span className="font-medium">
                Higher upload limits
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle
                size={18}
                className="text-emerald-600 shrink-0"
              />
              <span className="font-medium">
                Priority support access
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle
                size={18}
                className="text-emerald-600 shrink-0"
              />
              <span className="font-medium">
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
              bg-neutral-950
              text-white
              py-3.5
              rounded-2xl
              font-bold
              hover:bg-neutral-900
              shadow-md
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
              border-zinc-200
              bg-white
              hover:bg-zinc-50
              text-neutral-800
              py-3.5
              rounded-2xl
              font-bold
              shadow-xs
              transition-all
            "
          >
            <Receipt size={18} />
            View Payment History
          </Link>
        </div>

        {/* Barcode Receipt indicator */}
        <div className="mt-8 pt-6 border-t border-dashed border-zinc-200 flex flex-col items-center">
          <div className="flex items-center justify-center gap-[2px] h-10 w-full max-w-[200px]">
            {[2, 1, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 4, 1, 3].map((width, idx) => (
              <div key={idx} className="bg-neutral-900 h-full" style={{ width: `${width}px` }} />
            ))}
          </div>
          <span className="text-[10px] text-zinc-400 tracking-[0.25em] mt-2 font-mono uppercase">
            #ORDER-503928
          </span>
        </div>

        {/* Footer */}

        <p className="text-[11px] text-zinc-400 mt-6">
          Thank you for choosing our platform.
        </p>
      </motion.div>
    </div>
  );
}
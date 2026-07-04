import { motion } from "framer-motion";

import {
  CreditCard,
  CheckCircle,
  Calendar,
} from "lucide-react";

interface Props {
  payment: any;
}

export default function PaymentCard({
  payment,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -3,
      }}
      className="
        rounded-3xl
        border
        border-zinc-200
        bg-white
        p-6
        hover:shadow-md
        transition-all
        shadow-sm
      "
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Left */}

        <div className="flex items-start gap-4">
          <div
            className="
              w-14
              h-14
              rounded-2xl
              bg-amber-50
              flex
              items-center
              justify-center
            "
          >
            <CreditCard
              size={26}
              className="text-amber-700"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-extrabold text-neutral-900">
                ₹{payment.amount}
              </h2>

              <span
                className="
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  font-semibold
                  uppercase
                  bg-amber-105
                  text-amber-800
                  border
                  border-amber-200/60
                "
              >
                {payment.plan}
              </span>
            </div>

            <p className="text-zinc-550 text-sm mt-3 break-all font-medium">
              Payment ID: {payment.paymentId}
            </p>

            <p className="text-zinc-400 text-sm break-all font-medium">
              Order ID: {payment.orderId}
            </p>
          </div>
        </div>

        {/* Right */}

        <div className="flex flex-col items-start lg:items-end">
          <div
            className="
              flex
              items-center
              gap-2
              rounded-full
              px-4
              py-2
              bg-emerald-50
              border
              border-emerald-100
              text-emerald-700
            "
          >
            <CheckCircle size={16} />

            <span className="font-semibold capitalize">
              {payment.status}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2 text-zinc-500 font-medium">
            <Calendar size={16} />

            <span className="text-sm">
              {new Date(
                payment.paidAt
              ).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
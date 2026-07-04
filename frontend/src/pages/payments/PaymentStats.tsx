import { motion } from "framer-motion";

import {
  IndianRupee,
  Receipt,
  Crown,
} from "lucide-react";

interface Props {
  totalSpent: number;
  totalTransactions: number;
  currentPlan: string;
}

export default function PaymentStats({
  totalSpent,
  totalTransactions,
  currentPlan,
}: Props) {
  const stats = [
    {
      title: "Total Spent",
      value: `₹${totalSpent}`,
      icon: IndianRupee,
      color: "bg-emerald-50",
      iconColor: "text-emerald-700",
    },
    {
      title: "Transactions",
      value: totalTransactions,
      icon: Receipt,
      color: "bg-neutral-100",
      iconColor: "text-neutral-800",
    },
    {
      title: "Current Plan",
      value: currentPlan,
      icon: Crown,
      color: "bg-amber-50",
      iconColor: "text-amber-700",
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-8">
      {stats.map(
        (item) => {
          const Icon =
            item.icon;

          return (
            <motion.div
              key={
                item.title
              }
              whileHover={{
                y: -4,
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
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-zinc-500 text-sm font-medium">
                    {item.title}
                  </p>

                  <h2 className="text-3xl font-extrabold text-neutral-900 mt-2 capitalize">
                    {item.value}
                  </h2>
                </div>

                <div
                  className={`
                    w-14
                    h-14
                    rounded-2xl
                    ${item.color}
                    flex
                    items-center
                    justify-center
                  `}
                >
                  <Icon
                    size={26}
                    className={
                      item.iconColor
                    }
                  />
                </div>
              </div>
            </motion.div>
          );
        }
      )}
    </div>
  );
}
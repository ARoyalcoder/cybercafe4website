import {
  Crown,
  Check,
  Sparkles,
} from "lucide-react";

interface Props {
  plan: any;
  currentPlan: string;
  loadingPlan: string | null;
  onUpgrade: (plan: string) => void;
}

export default function PlanCard({
  plan,
  currentPlan,
  loadingPlan,
  onUpgrade,
}: Props) {
  const isCurrent =
    plan.name.toLowerCase() ===
    currentPlan?.toLowerCase();

  const isFree = plan.name.toLowerCase() === "free";

  return (
    <div
      className={`
        relative
        overflow-hidden
        rounded-3xl
        border
        p-8
        transition-all
        duration-300
        hover:-translate-y-2

        ${
          plan.featured
            ? `
              bg-amber-50/20
              border-amber-600/30
              shadow-md
            `
            : `
              bg-white
              border-zinc-200
              hover:border-zinc-300
              shadow-sm
            `
        }
      `}
    >
      {/* Popular Badge */}

      {plan.featured && (
        <div
          className="
            absolute
            top-5
            right-5
            flex
            items-center
            gap-1
            rounded-full
            bg-amber-700
            px-3
            py-1
            text-xs
            font-bold
            text-white
            shadow-sm
          "
        >
          <Sparkles size={12} />
          Most Popular
        </div>
      )}

      {/* Active Badge */}

      {isCurrent && (
        <div
          className="
            mb-5
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-emerald-100
            bg-emerald-50
            px-3
            py-1
            text-sm
            font-semibold
            text-emerald-700
          "
        >
          <Check size={14} />
          Active Plan
        </div>
      )}

      {/* Icon */}

      <div
        className="
          mb-6
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          bg-amber-50
        "
      >
        <Crown
          size={28}
          className="text-amber-700"
        />
      </div>

      {/* Name */}

      <h3 className="text-2xl font-extrabold text-neutral-900 capitalize">
        {plan.name}
      </h3>

      {/* Price */}

      <div className="my-8">
        <span className="text-5xl font-extrabold text-neutral-900">
          ₹{plan.price}
        </span>

        <span className="ml-2 text-zinc-550 font-medium">
          /month
        </span>
      </div>

      {/* Features */}

      <ul className="space-y-4">
        <li className="flex items-center gap-3 text-neutral-750 font-medium">
          <Check
            size={16}
            className="text-emerald-600"
          />
          {plan.storage} Storage
        </li>

        <li className="flex items-center gap-3 text-neutral-750 font-medium">
          <Check
            size={16}
            className="text-emerald-600"
          />
          {plan.uploads}
        </li>

        <li className="flex items-center gap-3 text-neutral-750 font-medium">
          <Check
            size={16}
            className="text-emerald-600"
          />
          {plan.time}
        </li>
      </ul>

      {/* Button */}

      <button
        disabled={
          isCurrent ||
          (isFree && !isCurrent) ||
          loadingPlan === plan.name
        }
        onClick={() =>
          onUpgrade(plan.name)
        }
        className={`
          mt-8
          w-full
          rounded-2xl
          py-3.5
          font-bold
          transition-all

          ${
            isCurrent || (isFree && !isCurrent)
              ? `
                bg-zinc-100
                border
                border-zinc-200
                text-zinc-400
                cursor-not-allowed
              `
              : `
                bg-neutral-950
                text-white
                hover:bg-neutral-900
                shadow-md
              `
          }
        `}
      >
        {isCurrent
          ? "Current Plan"
          : (isFree && !isCurrent)
          ? "One-Time Offer"
          : loadingPlan === plan.name
          ? "Processing..."
          : "Upgrade Now"}
      </button>
    </div>
  );
}
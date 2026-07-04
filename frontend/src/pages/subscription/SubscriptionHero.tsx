interface Props {
  currentPlan: string;
}

export default function SubscriptionHero({
  currentPlan,
}: Props) {
  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-3xl
        bg-neutral-950
        border
        border-neutral-900
        p-10
        text-white
        shadow-lg
      "
    >
      <div className="relative z-10">
        <h1 className="text-4xl font-extrabold text-white">
          Subscription & Billing
        </h1>

        <p className="mt-3 text-zinc-400">
          Manage your subscription,
          monitor storage usage,
          and upgrade anytime.
        </p>

        <div
          className="
            mt-6
            inline-flex
            rounded-full
            bg-amber-700/20
            border
            border-amber-850/30
            px-4
            py-2
            text-amber-400
            font-medium
            text-sm
          "
        >
          Current Plan:
          <span className="ml-2 font-bold capitalize text-white">
            {currentPlan}
          </span>
        </div>
      </div>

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
        "
      />
    </div>
  );
}
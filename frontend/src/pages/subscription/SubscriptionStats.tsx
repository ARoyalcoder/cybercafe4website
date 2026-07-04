import {
  Crown,
  Upload,
  HardDrive,
  Activity,
} from "lucide-react";

interface Props {
  usage: any;
}

export default function SubscriptionStats({
  usage,
}: Props) {
  const stats = [
    {
      label: "Current Plan",
      value: usage.plan,
      icon: Crown,
      color:
        "text-amber-800 bg-amber-50 border-amber-100",
    },
    {
      label: "Uploads Used",
      value:
        usage.uploadLimit === -1
          ? `${usage.uploadsUsed} / Unlimited`
          : `${usage.uploadsUsed} / ${usage.uploadLimit}`,
      icon: Upload,
      color:
        "text-neutral-800 bg-neutral-100 border-zinc-250",
    },
    {
      label: "Storage Used",
      value: `${(
        usage.storageUsed /
        1024 /
        1024
      ).toFixed(2)} MB`,
      icon: HardDrive,
      color:
        "text-amber-850 bg-amber-50/50 border-amber-100",
    },
    {
      label: "Remaining Uploads",
      value:
        usage.uploadLimit === -1
          ? "∞"
          : usage.uploadLimit -
            usage.uploadsUsed,
      icon: Activity,
      color:
        "text-emerald-700 bg-emerald-50 border-emerald-100",
    },
  ];

  return (
    <div className="grid gap-5 mt-8 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon =
          item.icon;

        return (
          <div
            key={item.label}
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-zinc-200
              bg-white
              p-6
              transition-all
              duration-300
              hover:shadow-md
              hover:border-amber-700/20
              hover:-translate-y-1
              shadow-sm
            "
          >
            <div className="relative z-10">
              <div
                className={`
                  w-14
                  h-14
                  rounded-2xl
                  border
                  flex
                  items-center
                  justify-center
                  ${item.color}
                `}
              >
                <Icon size={26} />
              </div>

              <p className="mt-5 text-sm text-zinc-550 font-medium">
                {item.label}
              </p>

              <h3 className="mt-2 text-2xl font-extrabold text-neutral-900 capitalize">
                {item.value}
              </h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}
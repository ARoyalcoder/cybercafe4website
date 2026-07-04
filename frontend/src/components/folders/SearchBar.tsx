import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (
    value: string
  ) => void;
};

export default function SearchBar({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative w-full">
      {/* Search Icon */}

      <Search
        size={18}
        className="
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-zinc-400
          pointer-events-none
        "
      />

      {/* Input */}

      <input
        type="text"
        placeholder="Search folders, customers..."
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="
          w-full
          h-14
          pl-12
          pr-4

          rounded-2xl

          bg-white
          border
          border-zinc-200

          text-neutral-850
          placeholder:text-zinc-400
          shadow-sm

          transition-all
          duration-300

          hover:border-zinc-350

          focus:outline-none
          focus:border-amber-700
          focus:ring-4
          focus:ring-amber-700/5
        "
      />
    </div>
  );
}
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Image,
  X,
} from "lucide-react";

interface Props {
  files: File[];
  onRemove: (
    index: number
  ) => void;
}

export default function FileList({
  files,
  onRemove,
}: Props) {
  if (files.length === 0)
    return null;

  return (
    <div className="mt-6">
      <h3 className="mb-4 text-sm font-semibold text-zinc-655">
        Selected Files
      </h3>

      <div
        className="
          max-h-80
          overflow-y-auto
          space-y-2
          pr-2
          scrollbar-thin
          scrollbar-thumb-zinc-300
          scrollbar-track-transparent
        "
      >
        <AnimatePresence initial={false}>
          {files.map((file, index) => {
            const isImage = file.type.startsWith("image");

            return (
              <motion.div
                key={`${file.name}-${index}`}
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="
                  flex
                  items-center
                  justify-between
                  rounded-xl
                  sm:rounded-2xl
                  border
                  border-zinc-200
                  bg-zinc-50/50
                  p-2.5
                  sm:p-4
                  overflow-hidden
                "
              >
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <div
                    className="
                      flex
                      h-8
                      w-8
                      sm:h-10
                      sm:w-10
                      items-center
                      justify-center
                      rounded-lg
                      sm:rounded-xl
                      bg-white
                      border
                      border-zinc-150
                      shrink-0
                    "
                  >
                    {isImage ? (
                      <Image
                        className="h-4.5 w-4.5 sm:h-[18px] sm:w-[18px] text-amber-700"
                      />
                    ) : (
                      <FileText
                        className="h-4.5 w-4.5 sm:h-[18px] sm:w-[18px] text-amber-700"
                      />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p
                      className="
                        truncate
                        text-xs
                        sm:text-sm
                        font-semibold
                        text-neutral-850
                      "
                    >
                      {file.name}
                    </p>

                    <p className="text-[10px] sm:text-xs text-zinc-500 font-medium">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="
                    rounded-lg
                    sm:rounded-xl
                    p-1.5
                    sm:p-2
                    text-zinc-500
                    transition
                    hover:bg-rose-50
                    hover:text-rose-600
                    shrink-0
                    cursor-pointer
                  "
                >
                  <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
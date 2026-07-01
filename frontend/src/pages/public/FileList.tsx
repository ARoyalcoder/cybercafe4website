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
      <h3 className="mb-4 text-sm font-semibold text-slate-300">
        Selected Files
      </h3>

      <div
        className="
          max-h-80
          overflow-y-auto
          space-y-2
          pr-2
          scrollbar-thin
          scrollbar-thumb-slate-600
          scrollbar-track-transparent
        "
      >
        {files.map((file, index) => {
          const isImage = file.type.startsWith("image");

          return (
            <div
              key={`${file.name}-${index}`}
              className="
                flex
                items-center
                justify-between
                rounded-xl
                sm:rounded-2xl
                border
                border-white/10
                bg-white/5
                p-2.5
                sm:p-4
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
                    bg-white/5
                    shrink-0
                  "
                >
                  {isImage ? (
                    <Image
                      className="h-4.5 w-4.5 sm:h-[18px] sm:w-[18px] text-cyan-400"
                    />
                  ) : (
                    <FileText
                      className="h-4.5 w-4.5 sm:h-[18px] sm:w-[18px] text-violet-400"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <p
                    className="
                      truncate
                      text-xs
                      sm:text-sm
                      font-medium
                      text-white
                    "
                  >
                    {file.name}
                  </p>

                  <p className="text-[10px] sm:text-xs text-slate-500">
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
                  text-slate-400
                  transition
                  hover:bg-red-500/10
                  hover:text-red-400
                  shrink-0
                "
              >
                <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
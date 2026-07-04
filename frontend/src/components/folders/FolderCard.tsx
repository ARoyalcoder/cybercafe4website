import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FolderOpen,
  User,
  Files,
  ChevronRight,
} from "lucide-react";

export interface FolderType {
  _id: string;
  folderName: string;
  customerName: string;
  totalFiles: number;
  status: "pending" | "completed" | "approved" | "rejected";
  createdAt: string;
}

interface Props {
  folder: FolderType;
  selected: boolean;
  onSelect: (id: string) => void;
  isBulkMode: boolean;
}

export default function FolderCard({
  folder,
  selected,
  onSelect,
  isBulkMode,
}: Props) {
  const navigate = useNavigate();
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    try {
      const opened = JSON.parse(localStorage.getItem("openedFolderIds") || "[]");
      setIsOpened(opened.includes(folder._id));
    } catch (e) {
      console.error(e);
    }
  }, [folder._id]);

  const handleOpenFolder = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const opened = JSON.parse(localStorage.getItem("openedFolderIds") || "[]");
      if (!opened.includes(folder._id)) {
        opened.push(folder._id);
        localStorage.setItem("openedFolderIds", JSON.stringify(opened));
      }
    } catch (err) {
      console.error(err);
    }
    navigate(`/folders/${folder._id}`);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('input[type="checkbox"]')) {
      return;
    }
    if (isBulkMode) {
      onSelect(folder._id);
      return;
    }
    handleOpenFolder(e);
  };

  const statusColor = {
    pending: "bg-amber-50 text-amber-800 border border-amber-200/60",
    completed: "bg-zinc-100 text-zinc-800 border border-zinc-250",
    approved: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    rejected: "bg-red-50 text-red-700 border border-red-100",
  };

  return (
    <motion.div
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.2,
      }}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate(`/folders/${folder._id}`);
        }
      }}
      className="block cursor-pointer focus:outline-none pt-3 relative"
    >
      {/* Folder Tab */}
      <div
        className={`
          absolute
          top-0
          left-5
          h-[13px]
          w-28
          rounded-t-xl
          border-t
          border-x
          transition-all
          duration-300
          z-0
          ${selected
            ? "bg-amber-50! border-amber-600/30!"
            : !isOpened
              ? "bg-amber-50/40! border-amber-600/20!"
              : "bg-white! border-zinc-200!"
          }
        `}
      />

      <div
        className={`
          group
          rounded-3xl
          overflow-hidden
          glass-card
          transition-all
          duration-300
          ${selected
            ? "bg-white! border-amber-600! shadow-[0_8px_30px_rgba(217,119,6,0.06)]"
            : !isOpened
              ? "bg-white! border-amber-600/30! shadow-[0_8px_30px_rgba(217,119,6,0.04)]"
              : "bg-white! border-zinc-200! shadow-[0_8px_30px_rgba(0,0,0,0.02)]"
          }
        `}
      >
        {/* Top Glow */}
        <div
          className="
            h-1
            bg-linear-to-r
            from-amber-650
            via-amber-550
            to-amber-750
          "
        />

        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  transition-colors
                  duration-300
                  ${selected
                    ? "bg-amber-50"
                    : !isOpened
                      ? "bg-amber-50/70"
                      : "bg-zinc-50"
                  }
                `}
              >
                <FolderOpen
                  size={28}
                  className={`
                    transition-colors
                    duration-300
                    ${selected
                      ? "text-amber-700"
                      : !isOpened
                        ? "text-amber-600 animate-pulse"
                        : "text-amber-700/70"
                    }
                  `}
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-neutral-800 text-lg line-clamp-1">
                    {folder.folderName}
                  </h2>
                  {!isOpened && !selected && (
                    <span className="
                      shrink-0
                      px-1.5
                      py-0.5
                      text-[9px]
                      font-bold
                      tracking-wide
                      uppercase
                      rounded-md
                      bg-amber-100
                      text-amber-800
                      border
                      border-amber-250
                      animate-pulse
                    ">
                      New
                    </span>
                  )}
                </div>

                <p className="text-xs text-zinc-400">
                  #{folder._id.slice(-6)}
                </p>
              </div>
            </div>

            {isBulkMode && (
              <input
                type="checkbox"
                checked={selected}
                onChange={() => onSelect(folder._id)}
                onClick={(e) => e.stopPropagation()}
                className="
                  h-4
                  w-4
                  accent-amber-700
                  cursor-pointer
                "
              />
            )}
          </div>

          {/* Status */}
          <div className="mt-5">
            <span
              className={`
                inline-flex
                items-center
                rounded-full
                px-3
                py-1
                text-xs
                font-semibold
                ${statusColor[folder.status] || statusColor.pending}
              `}
            >
              {folder.status}
            </span>
          </div>

          {/* Details */}
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-zinc-500">
                <User size={16} />
                <span className="text-sm">
                  Customer
                </span>
              </div>

              <span className="text-sm font-semibold text-neutral-800">
                {folder.customerName}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-zinc-500">
                <Files size={16} />
                <span className="text-sm">
                  Files
                </span>
              </div>

              <span className="text-sm font-bold text-neutral-800">
                {folder.totalFiles}
              </span>
            </div>
          </div>

          {/* Footer */}
          <div
            className="
              open-folder-btn
              cursor-pointer
              mt-5
              pt-4
              border-t
              border-zinc-100
              flex
              items-center
              justify-between
            "
          >
            <span className="text-sm font-bold text-amber-700 group-hover:text-amber-800 transition-colors">
              Open Folder
            </span>

            <ChevronRight
              size={18}
              className="
                text-zinc-400
                transition-transform
                group-hover:translate-x-1
                group-hover:text-amber-700
              "
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
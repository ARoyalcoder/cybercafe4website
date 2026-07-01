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
    pending: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    completed: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    approved: "bg-green-500/10 text-green-400 border border-green-500/20",
    rejected: "bg-red-500/10 text-red-400 border border-red-500/20",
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
          backdrop-blur-xl
          transition-all
          duration-300
          z-0
          ${selected
            ? "bg-amber-500/25! border-amber-500!"
            : !isOpened
              ? "bg-amber-500/10! border-amber-500/40!"
              : "bg-white/2! border-white/5!"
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
            ? "bg-amber-500/15! border-amber-500! shadow-[0_0_20px_rgba(245,158,11,0.25)]"
            : !isOpened
              ? "bg-amber-500/5! border-amber-500/40! shadow-[0_0_20px_rgba(245,158,11,0.15)]"
              : "bg-white/2! border-white/5!"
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
            ? "bg-amber-500/15! border-amber-500! shadow-[0_0_20px_rgba(245,158,11,0.25)]"
            : !isOpened
              ? "bg-amber-500/5! border-amber-500/40! shadow-[0_0_20px_rgba(245,158,11,0.15)]"
              : "bg-white/2! border-white/5!"
          }
        `}
      >
        {/* Top Glow */}
        <div
          className="
            h-1
            bg-linear-to-r
            from-amber-500
            via-yellow-400
            to-amber-600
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
                    ? "bg-amber-500/30"
                    : !isOpened
                      ? "bg-amber-500/20"
                      : "bg-amber-500/10"
                  }
                `}
              >
                <FolderOpen
                  size={28}
                  className={`
                    transition-colors
                    duration-300
                    ${selected
                      ? "text-amber-400"
                      : !isOpened
                        ? "text-amber-300 animate-pulse"
                        : "text-amber-500/80"
                    }
                  `}
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-white text-lg line-clamp-1">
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
                      bg-cyan-500/20
                      text-cyan-400
                      border
                      border-cyan-500/30
                      animate-pulse
                    ">
                      New
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-500">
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
                  accent-violet-500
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
                font-medium
                ${statusColor[folder.status] || statusColor.pending}
              `}
            >
              {folder.status}
            </span>
          </div>

          {/* Details */}
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-400">
                <User size={16} />
                <span className="text-sm">
                  Customer
                </span>
              </div>

              <span className="text-sm font-medium text-white">
                {folder.customerName}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-400">
                <Files size={16} />
                <span className="text-sm">
                  Files
                </span>
              </div>

              <span className="text-sm font-medium text-white">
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
              border-white/10
              flex
              items-center
              justify-between
            "
          >
            <span className="text-sm font-medium text-amber-400 group-hover:text-amber-300 transition-colors">
              Open Folder
            </span>

            <ChevronRight
              size={18}
              className="
                text-slate-500
                transition-transform
                group-hover:translate-x-1
              "
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
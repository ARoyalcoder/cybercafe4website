import { Trash2 } from "lucide-react";

interface Props {
  allSelected: boolean;
  hasFolders: boolean;
  onToggleSelectAll: () => void;
  isBulkMode: boolean;
  onCancelBulkMode: () => void;
  selectedCount: number;
  onDeleteClick: () => void;
  onStartBulkMode: () => void;
}

export default function FolderHeader({
  allSelected,
  hasFolders,
  onToggleSelectAll,
  isBulkMode,
  onCancelBulkMode,
  selectedCount,
  onDeleteClick,
  onStartBulkMode,
}: Props) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold text-white">
          Folders
        </h1>

        <p className="text-slate-400 mt-1">
          Manage and organize your customer folders.
        </p>
      </div>

      {hasFolders && (
        <div className="flex flex-wrap items-center gap-4">
          {!isBulkMode ? (
            <button
              onClick={onStartBulkMode}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-red-600/10 text-red-400 border border-red-500/20 hover:bg-red-600/20 transition-all cursor-pointer"
            >
              <Trash2 size={16} />
              Delete 
            </button>
          ) : (
            <>
              <button
                onClick={onToggleSelectAll}
                className="text-sm font-semibold text-violet-400 hover:text-violet-300 transition-all cursor-pointer"
              >
                {allSelected ? "Deselect All" : "Select All"}
              </button>

              <button
                onClick={onCancelBulkMode}
                className="text-sm font-semibold text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={onDeleteClick}
                disabled={selectedCount === 0}
                className={`
                  flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all
                  ${selectedCount > 0
                    ? "bg-red-600 text-white hover:bg-red-700 cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.25)]"
                    : "bg-red-600/10 text-red-400/40 cursor-not-allowed border border-red-500/10"
                  }
                `}
              >
                <Trash2 size={16} />
                Delete Selected ({selectedCount})
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

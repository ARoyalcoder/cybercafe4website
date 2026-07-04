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
        <h1 className="text-3xl font-bold text-neutral-900">
          Folders
        </h1>

        <p className="text-zinc-500 mt-1">
          Manage and organize your customer folders.
        </p>
      </div>

      {hasFolders && (
        <div className="flex flex-wrap items-center gap-4">
          {!isBulkMode ? (
            <button
              onClick={onStartBulkMode}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white text-red-600 border border-zinc-200 hover:bg-red-50 transition-all cursor-pointer shadow-sm"
            >
              <Trash2 size={16} />
              Delete Folders
            </button>
          ) : (
            <>
              <button
                onClick={onToggleSelectAll}
                className="text-sm font-semibold text-amber-700 hover:text-amber-800 transition-all cursor-pointer"
              >
                {allSelected ? "Deselect All" : "Select All"}
              </button>

              <button
                onClick={onCancelBulkMode}
                className="text-sm font-semibold text-zinc-500 hover:text-neutral-800 transition-all cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={onDeleteClick}
                disabled={selectedCount === 0}
                className={`
                  flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all
                  ${selectedCount > 0
                    ? "bg-red-600 text-white hover:bg-red-700 cursor-pointer shadow-sm"
                    : "bg-red-50 text-red-400/50 cursor-not-allowed border border-red-100"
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

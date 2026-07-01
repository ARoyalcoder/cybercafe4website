import { useState, useEffect } from "react";
import { X, Search, Calendar, HardDrive, CheckSquare, Square, Folder, FileText, Image } from "lucide-react";
import { getFolders, getFolderDetails } from "../../api/folderApi";
import { toast } from "sonner";

interface FileItem {
  _id: string;
  fileName: string;
  fileSize: number;
  fileUrl: string;
  fileType: string;
  storagePath: string;
  createdAt: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (selectedFiles: FileItem[]) => void;
  alreadySelectedIds: string[];
}

export default function PdfSelectModal({ isOpen, onClose, onSelect, alreadySelectedIds }: Props) {
  const [folders, setFolders] = useState<any[]>([]);
  const [selectedFolderId, setSelectedFolderId] = useState("");
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loadingFolders, setLoadingFolders] = useState(false);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"date-desc" | "date-asc" | "size-desc" | "size-asc">("date-desc");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      fetchFolders();
      setFiles([]);
      setSelectedIds([]);
      setSelectedFolderId("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (selectedFolderId) {
      fetchFolderFiles(selectedFolderId);
    } else {
      setFiles([]);
    }
  }, [selectedFolderId]);

  const fetchFolders = async () => {
    try {
      setLoadingFolders(true);
      const res = await getFolders();
      if (res.success) {
        setFolders(res.folders || []);
        if (res.folders && res.folders.length > 0) {
          setSelectedFolderId(res.folders[0]._id);
        }
      }
    } catch {
      toast.error("Failed to load folders");
    } finally {
      setLoadingFolders(false);
    }
  };

  const fetchFolderFiles = async (folderId: string) => {
    try {
      setLoadingFiles(true);
      const res = await getFolderDetails(folderId);
      if (res.success) {
        // Filter: PDFs and PNG/JPG/JPEG images
        const allowedFiles = (res.files || []).filter((f: any) => {
          const type = f.fileType?.toLowerCase() || "";
          const name = f.fileName?.toLowerCase() || "";
          return (
            type === "application/pdf" ||
            type.startsWith("image/png") ||
            type.startsWith("image/jpeg") ||
            type.startsWith("image/jpg") ||
            name.endsWith(".pdf") ||
            name.endsWith(".png") ||
            name.endsWith(".jpg") ||
            name.endsWith(".jpeg")
          );
        });
        setFiles(allowedFiles);
      }
    } catch {
      toast.error("Failed to load files from folder");
    } finally {
      setLoadingFiles(false);
    }
  };

  const handleToggleFile = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    const selectable = filteredFiles.map((f) => f._id);
    setSelectedIds(selectable);
  };

  const handleDeselectAll = () => {
    setSelectedIds([]);
  };

  const handleConfirm = () => {
    const selectedFiles = files.filter((f) => selectedIds.includes(f._id));
    onSelect(selectedFiles);
    onClose();
  };

  const formatSize = (bytes: number) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Filter files
  const filteredFiles = files
    .filter((file) => !alreadySelectedIds.includes(file._id))
    .filter((file) => file.fileName.toLowerCase().includes(search.toLowerCase()));

  // Sort files
  const sortedFiles = [...filteredFiles].sort((a, b) => {
    if (sortBy === "date-desc") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sortBy === "date-asc") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    if (sortBy === "size-desc") return b.fileSize - a.fileSize;
    if (sortBy === "size-asc") return a.fileSize - b.fileSize;
    return 0;
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#0B0F19] text-white shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">Select PDFs & Images</h3>
            <p className="text-xs text-slate-400 mt-1">Choose files from a specific dashboard folder</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/5 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Folder Selector Dropdown */}
        <div className="p-6 border-b border-white/5 bg-white/[0.02] flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1 w-full space-y-2">
            <label className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
              <Folder size={14} className="text-violet-400" />
              1. Select Dashboard Folder
            </label>
            {loadingFolders ? (
              <div className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 animate-pulse" />
            ) : (
              <select
                value={selectedFolderId}
                onChange={(e) => setSelectedFolderId(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-violet-500 transition text-sm font-medium"
              >
                <option value="" className="bg-[#0B0F19] text-slate-400">-- Choose a Folder --</option>
                {folders.map((f) => (
                  <option key={f._id} value={f._id} className="bg-[#0B0F19] text-white">
                    {f.folderName} ({f.customerName})
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="px-6 py-4 border-b border-white/5 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search files in folder..."
              value={search}
              disabled={!selectedFolderId}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-sm disabled:opacity-55 disabled:cursor-not-allowed"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={sortBy}
              disabled={!selectedFolderId}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="px-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-violet-500 transition-all text-sm disabled:opacity-55"
            >
              <option value="date-desc" className="bg-[#0B0F19] text-white">Newest Uploaded</option>
              <option value="date-asc" className="bg-[#0B0F19] text-white">Oldest Uploaded</option>
              <option value="size-desc" className="bg-[#0B0F19] text-white">Largest Size</option>
              <option value="size-asc" className="bg-[#0B0F19] text-white">Smallest Size</option>
            </select>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 min-h-[250px]">
          {!selectedFolderId ? (
            <div className="text-center py-16 text-slate-400 flex flex-col items-center gap-3">
              <Folder size={40} className="text-slate-500" />
              <p className="font-medium">Please choose a folder to list files</p>
            </div>
          ) : loadingFiles ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="w-10 h-10 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" />
              <p className="text-slate-400 text-sm">Loading files...</p>
            </div>
          ) : sortedFiles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-slate-400">No PDFs or images found in this folder</p>
              {search && <p className="text-xs text-slate-500 mt-2">Try adjusting your search query</p>}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {sortedFiles.map((file) => {
                const isSelected = selectedIds.includes(file._id);
                const isImg = file.fileType?.startsWith("image/") || /\.(png|jpe?g)$/i.test(file.fileName);
                return (
                  <div
                    key={file._id}
                    onClick={() => handleToggleFile(file._id)}
                    className={`
                      relative p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-4 select-none
                      ${
                        isSelected
                          ? "bg-violet-500/15 border-violet-500/40 shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                          : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                      }
                    `}
                  >
                    <div className="mt-1">
                      {isSelected ? (
                        <CheckSquare className="text-violet-400 shrink-0" size={20} />
                      ) : (
                        <Square className="text-slate-400 shrink-0" size={20} />
                      )}
                    </div>

                    <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                      {isImg ? (
                        <Image className="text-cyan-400" size={20} />
                      ) : (
                        <FileText className="text-violet-400" size={20} />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate text-white" title={file.fileName}>
                        {file.fileName}
                      </p>

                      <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <HardDrive size={12} />
                          {formatSize(file.fileSize)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {new Date(file.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-white/5 flex items-center justify-between bg-white/[0.01]">
          <div className="flex gap-2">
            <button
              onClick={handleSelectAll}
              disabled={sortedFiles.length === 0}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Select All
            </button>
            <button
              onClick={handleDeselectAll}
              disabled={selectedIds.length === 0}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-white/5 text-slate-300 hover:bg-white/10 transition disabled:opacity-50"
            >
              Deselect All
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-400 mr-2">
              {selectedIds.length} file(s) selected
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold rounded-xl border border-white/10 hover:bg-white/5 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={selectedIds.length === 0}
              className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Add Selected
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

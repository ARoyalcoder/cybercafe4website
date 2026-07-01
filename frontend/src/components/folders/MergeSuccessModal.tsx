import { useState, useEffect } from "react";
import { X, Download, Cloud, FolderPlus, RefreshCw, CheckCircle2 } from "lucide-react";
import { getFolders, getFolderDetails } from "../../api/folderApi";
import { saveMergedPdf } from "../../api/fileApi";
import { toast } from "sonner";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  pdfBlob: Blob | null;
  defaultName: string;
}

export default function MergeSuccessModal({ isOpen, onClose, pdfBlob, defaultName }: Props) {
  const [downloadName, setDownloadName] = useState(defaultName);
  const [isSaving, setIsSaving] = useState(false);
  const [folders, setFolders] = useState<any[]>([]);

  // Dashboard options
  const [saveToDb, setSaveToDb] = useState(false);
  const [folderId, setFolderId] = useState("");
  const [saveAsNewFolder, setSaveAsNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [replaceFile, setReplaceFile] = useState(false);
  const [replaceFileId, setReplaceFileId] = useState("");
  const [folderPdfFiles, setFolderPdfFiles] = useState<any[]>([]);

  useEffect(() => {
    if (isOpen) {
      fetchFolders();
      // Reset form states
      setDownloadName(defaultName);
      setSaveToDb(false);
      setFolderId("");
      setSaveAsNewFolder(false);
      setNewFolderName("");
      setReplaceFile(false);
      setReplaceFileId("");
      setFolderPdfFiles([]);
    }
  }, [isOpen]);

  // Load folder PDF files when folder selection changes
  useEffect(() => {
    if (folderId && replaceFile) {
      fetchFolderPdfs(folderId);
    } else {
      setFolderPdfFiles([]);
      setReplaceFileId("");
    }
  }, [folderId, replaceFile]);

  const fetchFolders = async () => {
    try {
      const res = await getFolders();
      if (res.success) {
        setFolders(res.folders || []);
        if (res.folders && res.folders.length > 0) {
          setFolderId(res.folders[0]._id);
        }
      }
    } catch {
      toast.error("Failed to load dashboard folders");
    }
  };

  const fetchFolderPdfs = async (id: string) => {
    try {
      const res = await getFolderDetails(id);
      if (res.success) {
        const pdfs = (res.files || []).filter((f: any) => f.fileType === "application/pdf");
        setFolderPdfFiles(pdfs);
        if (pdfs.length > 0) {
          setReplaceFileId(pdfs[0]._id);
        }
      }
    } catch {
      toast.error("Failed to load PDF files in the selected folder");
    }
  };

  const handleDownload = () => {
    if (!pdfBlob) return;
    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = downloadName.endsWith(".pdf") ? downloadName : `${downloadName}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Download started!");
  };

  const handleSaveToDashboard = async () => {
    if (!pdfBlob) return;
    try {
      setIsSaving(true);

      const finalName = downloadName.endsWith(".pdf") ? downloadName : `${downloadName}.pdf`;
      const filePayload = new File([pdfBlob], finalName, { type: "application/pdf" });

      const formData = new FormData();
      formData.append("file", filePayload);
      formData.append("fileName", finalName);

      if (saveAsNewFolder) {
        if (!newFolderName.trim()) {
          toast.error("Please enter a name for the new folder");
          setIsSaving(false);
          return;
        }
        formData.append("saveAsNewFolder", "true");
        formData.append("newFolderName", newFolderName);
      } else {
        if (!folderId) {
          toast.error("Please select or create a folder");
          setIsSaving(false);
          return;
        }
        formData.append("folderId", folderId);
      }

      if (replaceFile && replaceFileId) {
        formData.append("replaceFileId", replaceFileId);
      }

      const res = await saveMergedPdf(formData);
      if (res.success) {
        toast.success(res.message || "Saved to dashboard successfully!");
        onClose();
      }
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to save merged PDF to dashboard");
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[#0B0F19] text-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-green-400" size={24} />
            <h3 className="text-xl font-bold">Merge Complete</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/5 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
          {/* Filename input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-300">File Name</label>
            <input
              type="text"
              value={downloadName}
              onChange={(e) => setDownloadName(e.target.value)}
              placeholder="Enter file name..."
              className="w-full px-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-sm font-medium"
            />
          </div>

          {/* Quick download card */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="flex-1">
              <h4 className="font-semibold text-sm">Download Merged PDF</h4>
              <p className="text-xs text-slate-400 mt-0.5">Save the document directly to your device</p>
            </div>
            <button
              onClick={handleDownload}
              className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 font-semibold text-xs flex items-center gap-2 transition"
            >
              <Download size={14} />
              Download
            </button>
          </div>

          <hr className="border-white/5" />

          {/* Save option toggle */}
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={saveToDb}
                onChange={(e) => setSaveToDb(e.target.checked)}
                className="w-4 h-4 accent-violet-500 rounded border-white/10 focus:ring-violet-500"
              />
              <span className="text-sm font-medium text-slate-300">Also save to my dashboard</span>
            </label>

            {saveToDb && (
              <div className="pl-7 space-y-5">
                {/* Save as New Folder checkbox */}
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={saveAsNewFolder}
                    onChange={(e) => setSaveAsNewFolder(e.target.checked)}
                    className="w-4 h-4 accent-violet-500 rounded border-white/10"
                  />
                  <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                    <FolderPlus size={14} />
                    Create a new folder for this file
                  </span>
                </label>

                {saveAsNewFolder ? (
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-300">New Folder Name</label>
                    <input
                      type="text"
                      placeholder="Enter new folder name..."
                      value={newFolderName}
                      onChange={(e) => setNewFolderName(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white placeholder-slate-400 focus:outline-none focus:border-violet-500 transition text-sm"
                    />
                  </div>
                ) : (
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-300">Select Folder</label>
                    <select
                      value={folderId}
                      onChange={(e) => setFolderId(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-violet-500 transition text-sm"
                    >
                      {folders.map((folder) => (
                        <option key={folder._id} value={folder._id} className="bg-[#0B0F19] text-white">
                          {folder.folderName} ({folder.customerName})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Replace Existing File Option */}
                {!saveAsNewFolder && folderId && (
                  <div className="space-y-3 pt-2">
                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={replaceFile}
                        onChange={(e) => setReplaceFile(e.target.checked)}
                        className="w-4 h-4 accent-violet-500 rounded border-white/10"
                      />
                      <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                        <RefreshCw size={14} />
                        Replace an existing PDF in this folder
                      </span>
                    </label>

                    {replaceFile && (
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-300">Select PDF to Replace</label>
                        {folderPdfFiles.length === 0 ? (
                          <p className="text-xs text-rose-400 italic">No PDF files found in this folder to replace.</p>
                        ) : (
                          <select
                            value={replaceFileId}
                            onChange={(e) => setReplaceFileId(e.target.value)}
                            className="w-full px-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-violet-500 transition text-sm"
                          >
                            {folderPdfFiles.map((file) => (
                              <option key={file._id} value={file._id} className="bg-[#0B0F19] text-white">
                                {file.fileName}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-white/5 flex items-center justify-end bg-white/[0.01] gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold rounded-xl border border-white/10 hover:bg-white/5 transition"
          >
            Close
          </button>
          {saveToDb && (
            <button
              onClick={handleSaveToDashboard}
              disabled={isSaving}
              className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white shadow-lg flex items-center gap-2 disabled:opacity-50 transition"
            >
              <Cloud size={16} />
              {isSaving ? "Saving..." : "Save to Dashboard"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

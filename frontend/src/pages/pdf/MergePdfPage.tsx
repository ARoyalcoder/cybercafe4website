import { useState } from "react";
import {
  Upload,
  Plus,
  ArrowUp,
  ArrowDown,
  Trash2,
  Settings2,
  Play,
  FileText,
  Layers,
  Sparkles,
  Info,
  Maximize2,
  X,
} from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useDropzone } from "react-dropzone";
import { PDFDocument, degrees } from "pdf-lib";
import { toast } from "sonner";
import PdfSelectModal from "../../components/folders/PdfSelectModal";
import MergeSuccessModal from "../../components/folders/MergeSuccessModal";

interface PDFQueueItem {
  id: string; // unique random id for local, database id for dashboard files
  name: string;
  size: number;
  type: string;
  source: "local" | "dashboard";
  fileObject?: File; // present if local
  fileUrl?: string; // present if dashboard
  createdAt?: string;
}

export default function MergePdfPage() {
  const [queue, setQueue] = useState<PDFQueueItem[]>([]);
  const [merging, setMerging] = useState(false);

  // Settings
  const [pageRange, setPageRange] = useState("all");
  const [rotation, setRotation] = useState<number>(0);

  // Modals state
  const [selectModalOpen, setSelectModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState<PDFQueueItem | null>(null);

  // Merge results
  const [mergedBlob, setMergedBlob] = useState<Blob | null>(null);
  const [mergedName, setMergedName] = useState("");

  // Drag and drop index track
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // Handle local files drop
  const onDrop = (acceptedFiles: File[]) => {
    const allowed = acceptedFiles.filter((file) => {
      const type = file.type?.toLowerCase() || "";
      const name = file.name?.toLowerCase() || "";
      return (
        type === "application/pdf" ||
        type === "image/png" ||
        type === "image/jpeg" ||
        type === "image/jpg" ||
        name.endsWith(".pdf") ||
        name.endsWith(".png") ||
        name.endsWith(".jpg") ||
        name.endsWith(".jpeg")
      );
    });

    if (allowed.length < acceptedFiles.length) {
      toast.warning("Some skipped files: Only PDFs and PNG/JPG/JPEG images are accepted!");
    }

    const newItems: PDFQueueItem[] = allowed.map((file) => ({
      id: `local-${Math.random().toString(36).substr(2, 9)}`,
      name: file.name,
      size: file.size,
      type: file.type,
      source: "local",
      fileObject: file,
      createdAt: new Date().toISOString(),
    }));

    setQueue((prev) => [...prev, ...newItems]);
    toast.success(`${newItems.length} file(s) added to queue`);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [],
      "image/png": [],
      "image/jpeg": [],
    },
  });

  // Handle selection from dashboard modal
  const handleSelectFromDashboard = (selectedFiles: any[]) => {
    const newItems: PDFQueueItem[] = selectedFiles.map((file) => ({
      id: file._id,
      name: file.fileName,
      size: file.fileSize,
      type: file.fileType,
      source: "dashboard",
      fileUrl: file.fileUrl,
      createdAt: file.createdAt,
    }));

    setQueue((prev) => [...prev, ...newItems]);
    toast.success(`${newItems.length} dashboard PDF(s) added to queue`);
  };

  // Reorder methods
  const moveUp = (index: number) => {
    if (index === 0) return;
    setQueue((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index - 1];
      copy[index - 1] = temp;
      return copy;
    });
  };

  const moveDown = (index: number) => {
    if (index === queue.length - 1) return;
    setQueue((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index + 1];
      copy[index + 1] = temp;
      return copy;
    });
  };

  const removeItem = (id: string) => {
    setQueue((prev) => prev.filter((item) => item.id !== id));
  };

  const clearQueue = () => {
    setQueue([]);
    toast.success("Queue cleared");
  };

  // Drag and Drop (HTML5 Native)
  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
  };

  const handleDropItem = (index: number) => {
    if (draggedIndex === null || draggedIndex === index) return;
    setQueue((prev) => {
      const copy = [...prev];
      const draggedItem = copy[draggedIndex];
      copy.splice(draggedIndex, 1);
      copy.splice(index, 0, draggedItem);
      return copy;
    });
    setDraggedIndex(null);
  };

  // Parse page ranges helper (e.g. "1-3, 5")
  const parsePageIndices = (rangeStr: string, totalPages: number): number[] => {
    const trimmed = rangeStr.replace(/\s+/g, "").toLowerCase();
    if (trimmed === "all" || !trimmed) {
      return Array.from({ length: totalPages }, (_, i) => i);
    }

    const indices: number[] = [];
    const parts = trimmed.split(",");

    for (const part of parts) {
      if (part.includes("-")) {
        const [startStr, endStr] = part.split("-");
        const start = parseInt(startStr, 10);
        const end = parseInt(endStr, 10);

        if (!isNaN(start) && !isNaN(end)) {
          const s = Math.max(1, Math.min(start, totalPages)) - 1;
          const e = Math.max(1, Math.min(end, totalPages)) - 1;
          const step = s <= e ? 1 : -1;
          for (let i = s; s <= e ? i <= e : i >= e; i += step) {
            indices.push(i);
          }
        }
      } else {
        const pageNum = parseInt(part, 10);
        if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
          indices.push(pageNum - 1);
        }
      }
    }

    return indices;
  };

  // Run PDF Merge
  const handleMergePDFs = async () => {
    if (queue.length < 2) {
      return toast.error("Please add at least 2 PDF files to merge");
    }

    try {
      setMerging(true);
      toast.info("Merging PDFs, please wait...");

      const mergedPdf = await PDFDocument.create();

      for (const item of queue) {
        let pdfBytes: ArrayBuffer;

        if (item.source === "local" && item.fileObject) {
          pdfBytes = await item.fileObject.arrayBuffer();
        } else if (item.source === "dashboard" && item.fileUrl) {
          const res = await fetch(item.fileUrl);
          pdfBytes = await res.arrayBuffer();
        } else {
          throw new Error("Invalid item source format");
        }

        const isPdf = item.type === "application/pdf" || item.name.toLowerCase().endsWith(".pdf");

        if (isPdf) {
          const srcPdf = await PDFDocument.load(pdfBytes);
          const totalPages = srcPdf.getPageCount();
          const pageIndices = parsePageIndices(pageRange, totalPages);

          const copiedPages = await mergedPdf.copyPages(srcPdf, pageIndices);

          for (const page of copiedPages) {
            if (rotation !== 0) {
              page.setRotation(degrees(rotation));
            }
            mergedPdf.addPage(page);
          }
        } else {
          // It's an image
          const page = mergedPdf.addPage();
          const { width, height } = page.getSize();
          
          let embeddedImage;
          if (item.type?.includes("png") || item.name.toLowerCase().endsWith(".png")) {
            embeddedImage = await mergedPdf.embedPng(pdfBytes);
          } else {
            embeddedImage = await mergedPdf.embedJpg(pdfBytes);
          }

          // Scale aspect ratio
          const imgWidth = embeddedImage.width;
          const imgHeight = embeddedImage.height;
          const ratio = Math.min(width / imgWidth, height / imgHeight);
          
          const finalWidth = imgWidth * ratio;
          const finalHeight = imgHeight * ratio;
          
          const x = (width - finalWidth) / 2;
          const y = (height - finalHeight) / 2;

          page.drawImage(embeddedImage, {
            x,
            y,
            width: finalWidth,
            height: finalHeight,
          });

          if (rotation !== 0) {
            page.setRotation(degrees(rotation));
          }
        }
      }

      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([mergedPdfBytes as any], { type: "application/pdf" });

      setMergedBlob(blob);
      setMergedName(`merged_document_${Date.now()}.pdf`);
      setSuccessModalOpen(true);
      toast.success("PDFs merged successfully!");
    } catch (error) {
      toast.error("Merge failed. Please verify PDF structures are not corrupted.");
    } finally {
      setMerging(false);
    }
  };

  const formatSize = (bytes: number) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const totalSize = queue.reduce((sum, item) => sum + item.size, 0);

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-[#f8f9fa] relative overflow-hidden font-sans">
        {/* Glow Blobs */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-amber-600/5 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-750/5 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto p-4 md:p-6 relative z-10">
          {/* Header */}
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-neutral-900 tracking-tight flex items-center gap-2">
                <Layers className="text-amber-700" size={28} />
                Merge PDF Documents
              </h2>
              <p className="mt-2 text-zinc-550 text-sm">
                Arrange, adjust page ranges, and merge multiple PDFs into a single file directly in your browser.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectModalOpen(true)}
                className="px-5 py-3 rounded-2xl bg-white border border-zinc-200 hover:bg-zinc-50 font-bold text-sm flex items-center gap-2 text-neutral-850 shadow-xs transition-all duration-300 cursor-pointer"
              >
                <Plus size={16} />
                Select from Dashboard
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Queue Panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Dropzone */}
              <div
                {...getRootProps()}
                className={`
                  border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[200px]
                  ${
                    isDragActive
                      ? "border-amber-750 bg-amber-50"
                      : "border-zinc-200 bg-white hover:border-zinc-350 hover:bg-zinc-50/50 shadow-sm"
                  }
                `}
              >
                <input {...getInputProps()} />
                <div className="h-16 w-16 rounded-2xl bg-amber-50 flex items-center justify-center mb-4 border border-amber-100">
                  <Upload className="text-amber-700" size={28} />
                </div>
                <p className="font-bold text-neutral-850">Drag & drop your PDFs here, or click to upload</p>
                <p className="text-xs text-zinc-500 mt-2">Only PDF documents are accepted</p>
              </div>

              {/* PDF Queue */}
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-bold text-neutral-900 text-lg">Documents to Merge</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">{queue.length} files selected</p>
                  </div>

                  {queue.length > 0 && (
                    <button
                      onClick={clearQueue}
                      className="text-xs font-bold text-rose-600 hover:text-rose-700 transition cursor-pointer"
                    >
                      Clear Queue
                    </button>
                  )}
                </div>

                {queue.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-zinc-500">No PDF files in the queue.</p>
                    <p className="text-xs text-zinc-400 mt-2">
                      Upload from your device or select existing PDFs from your dashboard using the buttons above.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {queue.map((item, index) => (
                      <div
                        key={item.id}
                        draggable
                        onDragStart={() => handleDragStart(index)}
                        onDragOver={(e) => handleDragOver(e, index)}
                        onDrop={() => handleDropItem(index)}
                        className={`
                          group relative flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 select-none
                          ${
                            draggedIndex === index
                              ? "bg-amber-50 border-amber-600/45 opacity-50"
                              : "bg-zinc-50/50 border-zinc-150 hover:bg-zinc-50 hover:border-zinc-250"
                          }
                        `}
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          {/* Order index */}
                          <div className="h-7 w-7 rounded-lg bg-white border border-zinc-205 flex items-center justify-center text-xs font-bold text-zinc-500 group-hover:bg-amber-50 group-hover:text-amber-800 transition-colors">
                            {index + 1}
                          </div>

                          <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0 border border-amber-100">
                            <FileText size={20} className="text-amber-700" />
                          </div>

                          <div className="min-w-0">
                            <p className="font-bold text-sm truncate text-neutral-850" title={item.name}>
                              {item.name}
                            </p>
                            <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500">
                              <span>{formatSize(item.size)}</span>
                              <span>•</span>
                              <span className="capitalize">{item.source} source</span>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                          {/* Preview Button */}
                          <button
                            onClick={() => setPreviewFile(item)}
                            className="p-2 text-zinc-550 hover:text-neutral-800 rounded-xl hover:bg-zinc-100 transition cursor-pointer"
                            title="Preview PDF"
                          >
                            <Maximize2 size={15} />
                          </button>

                          {/* Reorder Buttons */}
                          <button
                            onClick={() => moveUp(index)}
                            disabled={index === 0}
                            className="p-2 text-zinc-550 hover:text-neutral-800 rounded-xl hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent transition cursor-pointer"
                            title="Move Up"
                          >
                            <ArrowUp size={15} />
                          </button>

                          <button
                            onClick={() => moveDown(index)}
                            disabled={index === queue.length - 1}
                            className="p-2 text-zinc-550 hover:text-neutral-800 rounded-xl hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent transition cursor-pointer"
                            title="Move Down"
                          >
                            <ArrowDown size={15} />
                          </button>

                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                            title="Remove file"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Options Sidebar */}
            <div className="space-y-6">
              {/* Stats Panel */}
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-neutral-900 text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="text-amber-700" size={18} />
                  Queue Summary
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-zinc-100">
                    <span className="text-zinc-500 font-medium">Total PDF files:</span>
                    <span className="font-bold text-neutral-900">{queue.length}</span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-zinc-100">
                    <span className="text-zinc-500 font-medium">Estimated output size:</span>
                    <span className="font-bold text-neutral-900">{formatSize(totalSize)}</span>
                  </div>
                </div>
              </div>

              {/* Settings Panel */}
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-neutral-900 text-lg mb-4 flex items-center gap-2">
                  <Settings2 className="text-amber-700" size={18} />
                  Merge Settings
                </h3>

                <div className="space-y-4">
                  {/* Page ranges */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-650">
                      <span>Page Range Options</span>
                      <div className="relative group cursor-help text-zinc-400">
                        <Info size={12} />
                        <span className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 p-2 text-[10px] bg-neutral-950 text-white rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity leading-normal z-50">
                          Use "all" to merge everything, or ranges like "1-3, 5" to extract specific pages.
                        </span>
                      </div>
                    </div>
                    <input
                      type="text"
                      value={pageRange}
                      onChange={(e) => setPageRange(e.target.value)}
                      placeholder="e.g. all or 1-3, 5"
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-200 bg-white text-neutral-800 placeholder-zinc-400 focus:outline-none focus:border-amber-700 transition text-xs font-medium shadow-xs"
                    />
                  </div>

                  {/* Rotation options */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-650">Rotate Pages (optional)</label>
                    <select
                      value={rotation}
                      onChange={(e) => setRotation(Number(e.target.value))}
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-200 bg-white text-neutral-850 focus:outline-none focus:border-amber-700 transition text-xs shadow-xs"
                    >
                      <option value={0} className="bg-white text-neutral-800">No rotation</option>
                      <option value={90} className="bg-white text-neutral-800">90° Clockwise</option>
                      <option value={180} className="bg-white text-neutral-800">180° Flip</option>
                      <option value={270} className="bg-white text-neutral-800">270° Counter-Clockwise</option>
                    </select>
                  </div>

                  {/* Action trigger button */}
                  <button
                    onClick={handleMergePDFs}
                    disabled={queue.length < 2 || merging}
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-neutral-950 text-white py-3.5 rounded-2xl font-bold hover:bg-neutral-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md cursor-pointer"
                  >
                    {merging ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Merging...
                      </>
                    ) : (
                      <>
                        <Play size={16} fill="white" />
                        Merge PDFs Now
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PDF Dashboard Selector Modal */}
      <PdfSelectModal
        isOpen={selectModalOpen}
        onClose={() => setSelectModalOpen(false)}
        onSelect={handleSelectFromDashboard}
        alreadySelectedIds={queue.map((f) => f.id)}
      />

      {/* Merge Success Modal */}
      <MergeSuccessModal
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
        pdfBlob={mergedBlob}
        defaultName={mergedName}
      />

      {/* Preview File Modal */}
      {previewFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-zinc-200 bg-white text-neutral-900 shadow-2xl flex flex-col h-[85vh]">
            <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold truncate max-w-md text-neutral-900">{previewFile.name}</h3>
                <p className="text-xs text-zinc-500 mt-1">PDF File Preview</p>
              </div>
              <button
                onClick={() => setPreviewFile(null)}
                className="p-2 text-zinc-500 hover:text-neutral-950 rounded-xl hover:bg-zinc-150 transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 bg-zinc-100 p-4">
              {previewFile.source === "local" && previewFile.fileObject ? (
                <iframe
                  src={URL.createObjectURL(previewFile.fileObject)}
                  className="w-full h-full rounded-2xl border-none bg-white"
                  title="PDF Preview"
                />
              ) : previewFile.source === "dashboard" && previewFile.fileUrl ? (
                <iframe
                  src={previewFile.fileUrl}
                  className="w-full h-full rounded-2xl border-none bg-white"
                  title="PDF Preview"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-zinc-550">
                  Preview not available
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

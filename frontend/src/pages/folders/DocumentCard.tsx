import { memo, useMemo, useEffect, useState } from "react";
import {
  Calendar,
  Eye,
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  FileArchive,
} from "lucide-react";
import api from "../../api/axios";

interface FileItem {
  _id: string;
  fileName: string;
  fileUrl: string;
  fileType?: string;
  createdAt?: string;
}

interface DocumentCardProps {
  file: FileItem;
  onPreview: (file: FileItem) => void;
  onDownload: (file: FileItem) => void;
  selected: boolean;
  onSelect: (id: string) => void;
}

// Global cache for PDF thumbnails: fileId -> dataUrl
const pdfThumbnailCache: Record<string, string> = {};

// Helper to load pdfjs from CDN
const loadPdfJS = (): Promise<any> => {
  return new Promise((resolve, reject) => {
    const globalPdfjs = (window as any)['pdfjs-dist/build/pdf'];
    if (globalPdfjs) {
      resolve(globalPdfjs);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.min.js';
    script.onload = () => {
      const pdfjs = (window as any)['pdfjs-dist/build/pdf'];
      pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
      resolve(pdfjs);
    };
    script.onerror = () => reject(new Error("Failed to load PDF.js script"));
    document.head.appendChild(script);
  });
};

function usePdfThumbnail(fileId: string, fileUrl: string, isPdf: boolean) {
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [loading, setLoading] = useState(isPdf);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (!isPdf) return;

    if (pdfThumbnailCache[fileId]) {
      setThumbnail(pdfThumbnailCache[fileId]);
      setLoading(false);
      return;
    }

    let isMounted = true;
    let objectUrl: string | null = null;

    const generateThumbnail = async () => {
      try {
        setLoading(true);
        setError(false);

        const pdfjs = await loadPdfJS();
        const response = await api.get(fileUrl, { responseType: 'blob' });
        if (!isMounted) return;

        objectUrl = URL.createObjectURL(response.data);
        
        const loadingTask = pdfjs.getDocument(objectUrl);
        const pdf = await loadingTask.promise;
        if (!isMounted) return;

        const page = await pdf.getPage(1);
        if (!isMounted) return;

        const viewport = page.getViewport({ scale: 1.0 });
        
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) throw new Error("Could not get 2d context");

        const desiredWidth = 240;
        const scale = desiredWidth / viewport.width;
        const scaledViewport = page.getViewport({ scale });

        canvas.width = scaledViewport.width;
        canvas.height = scaledViewport.height;

        const renderContext = {
          canvasContext: context,
          viewport: scaledViewport,
        };
        await page.render(renderContext).promise;

        if (!isMounted) return;

        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        pdfThumbnailCache[fileId] = dataUrl;
        
        setThumbnail(dataUrl);
      } catch (err) {
        console.error("PDF thumbnail generation failed:", err);
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
        if (objectUrl) {
          URL.revokeObjectURL(objectUrl);
        }
      }
    };

    generateThumbnail();

    return () => {
      isMounted = false;
    };
  }, [fileId, fileUrl, isPdf]);

  return { thumbnail, loading, error };
}

function DocumentCard({
  file,
  onPreview,
  selected,
  onSelect,
}: DocumentCardProps) {
  const formattedDate = useMemo(() => {
    if (!file.createdAt) return "Recently uploaded";

    return new Intl.DateTimeFormat(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    ).format(
      new Date(file.createdAt)
    );
  }, [file.createdAt]);

  const isImage = useMemo(() => {
    return (
      file.fileType?.startsWith("image/") ||
      /\.(jpg|jpeg|png|webp|gif)$/i.test(file.fileName)
    );
  }, [file.fileType, file.fileName]);

  const isPdf = useMemo(() => {
    return (
      file.fileType === "application/pdf" ||
      file.fileName.endsWith(".pdf")
    );
  }, [file.fileType, file.fileName]);

  const { thumbnail: pdfThumbnail, loading: pdfLoading, error: pdfError } = usePdfThumbnail(
    file._id,
    file.fileUrl,
    isPdf
  );

  

  const FileIcon = useMemo(() => {
    if (
      file.fileType?.startsWith(
        "image"
      )
    )
      return ImageIcon;

    if (
      file.fileType?.includes(
        "sheet"
      ) ||
      file.fileName.endsWith(
        ".xlsx"
      )
    )
      return FileSpreadsheet;

    if (
      file.fileType?.includes(
        "zip"
      )
    )
      return FileArchive;

    return FileText;
  }, [file.fileType, file.fileName]);

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("button")) {
      return;
    }
    onSelect(file._id);
  };

  return (

    <article
      onClick={handleCardClick}
      className={`
      group
      overflow-hidden
      rounded-3xl
      border
      backdrop-blur-xl
      transition-all
      duration-300
      cursor-pointer
      hover:-translate-y-1
      ${selected
        ? "bg-violet-500/15 border-violet-500 shadow-[0_0_25px_rgba(139,92,246,0.25)]"
        : "border-white/10 bg-white/5 hover:border-violet-500/30 hover:bg-white/10 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]"
      }
    `}
    >
      {/* Preview Area */}

      
      <div
        className="
          relative
          flex
          h-48
          w-full
          items-center
          justify-center
          overflow-hidden
          bg-linear-to-br
          from-violet-500/10
          via-blue-500/10
          to-cyan-500/10
        "
      >
        {isImage ? (
          <img
            src={file.fileUrl}
            alt={file.fileName}
            loading="lazy"
            className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
          />
        ) : isPdf && pdfLoading ? (
          <div className="absolute inset-0 bg-white/5 animate-pulse flex items-center justify-center">
            <div className="h-8 w-8 rounded-full border-4 border-violet-500/25 border-t-violet-500 animate-spin" />
          </div>
        ) : isPdf && pdfThumbnail ? (
          <img
            src={pdfThumbnail}
            alt={file.fileName}
            className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
          />
        ) : (
          <FileIcon
            size={70}
            className="
              text-violet-400
              transition-all
              duration-300
              group-hover:scale-110
              group-hover:rotate-3
            "
          />
        )}

        {/* File Type Badge */}
        <div
          className="
            absolute
            top-3
            right-3
            rounded-full
            border
            border-white/10
            bg-black/30
            backdrop-blur-xl
            px-3
            py-1
            text-xs
            font-medium
            text-slate-300
            z-10
          "
        >
          {file.fileType?.startsWith("image")
            ? "Image"
            : file.fileName.endsWith(".pdf")
              ? "PDF"
              : "Document"}
        </div>
      </div>

      {/* Content */}

      <div className="p-5">
        <h3
          title={file.fileName}
          className="
      truncate
      text-base
      font-semibold
      text-white
    "
        >
          {file.fileName}
        </h3>

        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Calendar size={14} />
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center justify-between">
             

            <span
              className="
          rounded-full
          border
          border-emerald-500/20
          bg-emerald-500/10
          px-2.5
          py-1
          text-xs
          font-medium
          text-emerald-400
        "
            >
              Active
            </span>
          </div>
        </div>

        {/* Actions */}

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onPreview(file)}
            className="
        inline-flex
        items-center
        justify-center
        gap-2
        rounded-xl
        bg-violet-600
        px-4
        py-3
        text-sm
        font-medium
        text-white
        transition-all
        hover:bg-violet-700
      "
          >
            <Eye size={16} />
            Preview
          </button>

          <button
            type="button"
            onClick={() =>
              window.open(
                file.fileUrl,
                "_blank"
              )
            }
            className="
        inline-flex
        items-center
        justify-center
        gap-2
        rounded-xl
        border
        border-white/10
        bg-white/5
        px-4
        py-3
        text-sm
        font-medium
        text-slate-300
        transition-all
        hover:bg-white/10
      "
          >
            Download
          </button>
        </div>
      </div>
      

    </article>
  );

}

export default memo(DocumentCard);
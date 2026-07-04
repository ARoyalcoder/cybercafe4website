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

  const { thumbnail: pdfThumbnail, loading: pdfLoading } = usePdfThumbnail(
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
      transition-all
      duration-300
      cursor-pointer
      hover:-translate-y-1
      ${selected
        ? "bg-white border-amber-600 shadow-[0_8px_30px_rgba(217,119,6,0.06)] ring-1 ring-amber-600/10"
        : "border-zinc-200 bg-white hover:border-amber-700/20 hover:shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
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
          bg-zinc-50
          border-b
          border-zinc-100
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
          <div className="absolute inset-0 bg-zinc-50/50 animate-pulse flex items-center justify-center">
            <div className="h-8 w-8 rounded-full border-4 border-amber-700/25 border-t-amber-700 animate-spin" />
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
              text-amber-700/60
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
            border-zinc-200
            bg-white/95
            px-3
            py-1
            text-xs
            font-semibold
            text-zinc-650
            z-10
            shadow-xs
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
      font-bold
      text-neutral-850
    "
        >
          {file.fileName}
        </h3>

        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Calendar size={14} />
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center justify-between">
             

            <span
              className="
          rounded-full
          border
          border-emerald-100
          bg-emerald-50
          px-2.5
          py-1
          text-xs
          font-semibold
          text-emerald-700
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
        bg-neutral-950
        px-4
        py-3
        text-sm
        font-semibold
        text-white
        transition-all
        hover:bg-neutral-900
        shadow-xs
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
        border-zinc-200
        bg-white
        px-4
        py-3
        text-sm
        font-semibold
        text-neutral-800
        transition-all
        hover:bg-zinc-50
        shadow-xs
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
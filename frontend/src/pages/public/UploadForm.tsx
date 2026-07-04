import { useRef } from "react";
import { motion } from "framer-motion";
import {
  UploadCloud,
  User,
} from "lucide-react";

import FileList from "./FileList";
import UploadProgress from "./UploadProgress";

interface Props {
  customerName: string;
  setCustomerName: (
    value: string
  ) => void;

  files: File[];
  setFiles: React.Dispatch<
    React.SetStateAction<File[]>
  >;

  uploading: boolean;
  progress: number;

  onUpload: () => void;
}

export default function UploadForm({
  customerName,
  setCustomerName,
  files,
  setFiles,
  uploading,
  progress,
  onUpload,
}: Props) {
  const fileInputRef =
    useRef<HTMLInputElement>(null);

  const handleFiles = (
    selectedFiles: FileList | null
  ) => {
    if (!selectedFiles) return;

    setFiles((prev) => [
      ...prev,
      ...Array.from(selectedFiles),
    ]);
  };

  const removeFile = (
    index: number
  ) => {
    setFiles((prev) =>
      prev.filter(
        (_, i) => i !== index
      )
    );
  };

  const handleDrop = (
    e: React.DragEvent
  ) => {
    e.preventDefault();

    handleFiles(
      e.dataTransfer.files
    );
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-900 tracking-tight">
        Upload Documents
      </h2>

      <p className="text-zinc-550 mt-2 text-sm md:text-base">
        Fill your details and upload required documents.
      </p>

      {/* Customer Name */}
      <div className="mt-8">
        <label className="block text-sm font-semibold text-zinc-650 mb-2">
          Customer Name
        </label>

        <div className="relative">
          <User
            size={18}
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-zinc-400
            "
          />

          <input
            type="text"
            value={customerName}
            onChange={(e) =>
              setCustomerName(
                e.target.value
              )
            }
            placeholder="Enter your name"
            className="
              w-full
              h-12
              pl-11
              pr-4
              rounded-xl
              border
              border-zinc-200
              bg-white
              text-neutral-850
              placeholder:text-zinc-400
              focus:outline-none
              focus:border-amber-700
              transition-all
            "
          />
        </div>
      </div>

      {/* Upload Area */}
      <motion.div
        whileHover={{ 
          scale: 1.015, 
          borderColor: "rgba(217, 119, 6, 0.3)", 
          backgroundColor: "#ffffff",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.03)"
        }}
        whileTap={{ scale: 0.99 }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="
          mt-6
          cursor-pointer
          rounded-3xl
          border-2
          border-dashed
          border-zinc-200
          bg-zinc-50/50
          p-8 md:p-10
          text-center
          transition-all
          duration-300
        "
      >
        <UploadCloud
          size={48}
          className="
            mx-auto
            text-amber-700
            animate-pulse-slow
          "
        />

        <h3 className="mt-4 text-base md:text-lg font-bold text-neutral-850">
          Drag & Drop Files
        </h3>

        <p className="mt-2 text-xs md:text-sm text-zinc-500">
          or click to browse files
        </p>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          hidden
          onChange={(e) =>
            handleFiles(
              e.target.files
            )
          }
        />
      </motion.div>

      {/* Selected Files */}
      <FileList
        files={files}
        onRemove={removeFile}
      />

      {/* Upload Progress */}
      {uploading && (
        <UploadProgress
          progress={progress}
        />
      )}

      {/* Upload Button */}
      <motion.button
        whileHover={{ scale: uploading || !customerName || files.length === 0 ? 1 : 1.015 }}
        whileTap={{ scale: uploading || !customerName || files.length === 0 ? 1 : 0.985 }}
        onClick={onUpload}
        disabled={
          uploading ||
          !customerName ||
          files.length === 0
        }
        className="
          mt-8
          w-full
          rounded-2xl
          bg-neutral-950
          hover:bg-neutral-900
          py-4
          font-bold
          text-white
          shadow-md
          transition-all
          duration-200
          disabled:cursor-not-allowed
          disabled:opacity-50
          disabled:shadow-none
        "
      >
        {uploading
          ? "Uploading..."
          : "Upload Documents"}
      </motion.button>
    </div>
  );
}
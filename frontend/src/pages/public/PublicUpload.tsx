import { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import api from "../../api/axios";

import UploadHero from "./UploadHero";
import UploadForm from "./UploadForm";
import UploadSuccess from "./UploadSuccess";

export default function PublicUpload() {
  const { slug } = useParams();

  const [customerName, setCustomerName] =
    useState("");

  const [files, setFiles] =
    useState<File[]>([]);

  const [uploading, setUploading] =
    useState(false);

  const [progress, setProgress] =
    useState(0);

  const [success, setSuccess] =
    useState(false);

  const handleUpload =
    async () => {
      try {
        if (!customerName.trim()) {
          return toast.error(
            "Please enter your name"
          );
        }

        if (files.length === 0) {
          return toast.error(
            "Please select at least one file"
          );
        }

        setUploading(true);
        setProgress(0);

        const formData =
          new FormData();

        formData.append(
          "customerName",
          customerName
        );

        files.forEach((file) => {
          formData.append(
            "files",
            file
          );
        });

        await api.post(
          `/public/upload/${slug}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
            onUploadProgress: (
              event
            ) => {
              const percent =
                Math.round(
                  (event.loaded *
                    100) /
                  (event.total || 1)
                );

              setProgress(
                percent
              );
            },
          }
        );

        setSuccess(true);

        toast.success(
          "Files uploaded successfully"
        );
      } catch (error: any) {
        toast.error(
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          "Upload failed"
        );
      } finally {
        setUploading(false);
      }
    };

  if (success) {
    return (
      <UploadSuccess
        totalFiles={
          files.length
        }
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      
      <div
        className="
          relative
          z-10
          w-full
          max-w-5xl
          overflow-hidden
          rounded-3xl
          border
          border-zinc-200
          bg-white
          shadow-xl
          grid
          grid-cols-1
          lg:grid-cols-12
        "
      >
        {/* Left Info Panel (spans 5 cols on lg) */}
        <div className="lg:col-span-5 border-b border-zinc-200 lg:border-b-0 lg:border-r">
          <UploadHero />
        </div>

        {/* Right Form Panel (spans 7 cols on lg) */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 flex items-center">
          <UploadForm
            customerName={
              customerName
            }
            setCustomerName={
              setCustomerName
            }
            files={files}
            setFiles={setFiles}
            uploading={uploading}
            progress={progress}
            onUpload={
              handleUpload
            }
          />
        </div>
      </div>
    </div>
  );
}
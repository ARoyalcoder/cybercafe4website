import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { useParams } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";
import Loader from "../../components/Loader/Loader";

import { getFolderDetails } from "../../api/folderApi";

import DocumentCard from "./DocumentCard";
import FilePreviewModal from "./FilePreviewModal";

interface FileItem {
  _id: string;
  fileName: string;
  fileUrl: string;
  fileType?: string;
  createdAt?: string;
}

interface FolderDetailsResponse {
  folder: {
    _id: string;
    folderName: string;
    customerName: string;
    createdAt: string;
  };
  files: FileItem[];
}

export default function FolderDetails() {
  const { id } = useParams();

  const [data, setData] =
    useState<FolderDetailsResponse | null>(
      null
    );

  const [previewFile, setPreviewFile] =
    useState<FileItem | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  useEffect(() => {
    if (data?.folder?._id) {
      try {
        const opened = JSON.parse(localStorage.getItem("openedFolderIds") || "[]");
        if (!opened.includes(data.folder._id)) {
          opened.push(data.folder._id);
          localStorage.setItem("openedFolderIds", JSON.stringify(opened));
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [data]);

  const handleSelectFile = useCallback((fileId: string) => {
    setSelectedFiles((prev) =>
      prev.includes(fileId)
        ? prev.filter((id) => id !== fileId)
        : [...prev, fileId]
    );
  }, []);

  useEffect(() => {
    if (!id) return;

    const fetchFolderDetails =
      async () => {
        try {
          setLoading(true);
          setError(null);

          const response =
            await getFolderDetails(id);

          setData(response);
        } catch (err) {
          console.error(err);

          setError(
            "Failed to load folder details."
          );
        } finally {
          setLoading(false);
        }
      };

    fetchFolderDetails();
  }, [id]);

  const handlePreview =
    useCallback(
      (file: FileItem) => {
        setPreviewFile(file);
      },
      []
    );

  const handleClosePreview =
    useCallback(() => {
      setPreviewFile(null);
    }, []);

  const handleDownload =
    useCallback((file: FileItem) => {
      window.open(
        file.fileUrl,
        "_blank",
        "noopener,noreferrer"
      );
    }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex flex-1 items-center justify-center">
          <Loader />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600">
          {error}
        </div>
      </DashboardLayout>
    );
  }

  if (!data) {
    return (
      <DashboardLayout>
        <div className="flex flex-1 items-center justify-center min-h-screen ">
          <Loader />
        </div>
      </DashboardLayout>
    );
  }

  const {
    folder,
    files,
  } = data;

  return (
    <DashboardLayout>
      {/* Folder Header */}

      <section
        className="
          rounded-3xl
          bg-white
          border
          border-zinc-200
          shadow-sm
          p-6
          md:p-8
        "
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900">
              {folder.folderName}
            </h1>

            <p className="mt-2 text-zinc-500">
              Customer document collection folder
            </p>
          </div>

          <div
            className="
              self-start
              rounded-full
              border
              border-amber-750/20
              bg-amber-50
              px-5
              py-2
              text-sm
              font-semibold
              text-amber-800
            "
          >
            {files.length} Files
          </div>
        </div>

        {/* Overview Cards */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-3
            gap-6
            mt-6
          "
        >
          <div
            className="
              rounded-2xl
              border
              border-zinc-200
              bg-zinc-50/50
              p-5
            "
          >
            <p className="text-sm text-zinc-500 font-medium">
              Customer
            </p>

            <p className="mt-2 font-bold text-neutral-850">
              {folder.customerName}
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-zinc-200
              bg-zinc-50/50
              p-5
            "
          >
            <p className="text-sm text-zinc-500 font-medium">
              Documents
            </p>

            <p className="mt-2 font-bold text-neutral-850">
              {files.length}
            </p>
          </div>

          <div
            className="
              rounded-2xl
              border
              border-zinc-200
              bg-zinc-50/50
              p-5
            "
          >
            <p className="text-sm text-zinc-500 font-medium">
              Created
            </p>

            <p className="mt-2 font-bold text-neutral-850">
              {new Intl.DateTimeFormat(
                "en-IN",
                {
                  dateStyle: "medium",
                }
              ).format(
                new Date(
                  folder.createdAt
                )
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Documents Section */}

      <section
        className="
          mt-6
          rounded-3xl
          border
          border-zinc-200
          bg-white
          p-5
          md:p-6
          shadow-sm
        "
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">
              Documents
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              Uploaded customer files
            </p>
          </div>

          <span
            className="
              rounded-full
              border
              border-amber-750/20
              bg-amber-50
              px-4
              py-1
              text-sm
              font-semibold
              text-amber-800
            "
          >
            {files.length} Files
          </span>
        </div>

        {files.length === 0 ? (
          <div className="py-20 text-center">
            <div
              className="
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-3xl
                bg-zinc-50
                text-4xl
                border
                border-zinc-200
              "
            >
              📂
            </div>

            <h3 className="mt-5 text-xl font-bold text-neutral-800">
              No Documents Found
            </h3>

            <p className="mt-2 text-zinc-500">
              Uploaded files will appear here.
            </p>
          </div>
        ) : (
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
              gap-6
            "
          >
            {files.map((file) => (
              <DocumentCard
                key={file._id}
                file={file}
                onPreview={
                  handlePreview
                }
                onDownload={
                  handleDownload
                }
                selected={selectedFiles.includes(file._id)}
                onSelect={handleSelectFile}
              />
            ))}
          </div>
        )}
      </section>

      <FilePreviewModal
        file={previewFile}
        onClose={
          handleClosePreview
        }
      />
    </DashboardLayout>
  );

}
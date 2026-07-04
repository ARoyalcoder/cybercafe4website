import {
  useEffect,
  useState,
} from "react";
import {
  Shield,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
 
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";

export default function Settings() {
  const [
    uploadEnabled,
    setUploadEnabled,
  ] = useState(false);

  useEffect(() => {
    api
      .get("/auth/me")
      .then((res) =>
        setUploadEnabled(
          res.data.user
            .uploadEnabled
        )
      );
  }, []);

  const toggleUploads =
    async () => {
      try {
        const response =
          await api
            .patch(
              "/folders/upload-permission"
            );

        setUploadEnabled(
          response.data
            .uploadEnabled
        );

        toast.success(
          response.data
            .uploadEnabled
            ? "Uploads Enabled"
            : "Uploads Disabled"
        );
      } catch {
        toast.error(
          "Failed to update"
        );
      }
    };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-900">
            Settings
          </h1>

          <p className="text-zinc-500 mt-2">
            Manage account preferences and
            customer upload permissions.
          </p>
        </div>

        {/* Main Settings Card */}

        <div
          className="
          rounded-3xl
          overflow-hidden
          bg-white
          border
          border-zinc-200
          shadow-sm
        "
        >
          {/* Card Header */}

          <div className="p-6 border-b border-zinc-205">
            <div className="flex items-center gap-4">
              <div
                className="
                w-14
                h-14
                rounded-2xl
                bg-amber-50
                flex
                items-center
                justify-center
                border
                border-amber-100
              "
              >
                <Shield
                  size={26}
                  className="text-amber-700"
                />
              </div>

              <div>
                <h2 className="text-xl font-bold text-neutral-850">
                  Upload Permissions
                </h2>

                <p className="text-zinc-500 text-sm mt-1">
                  Control whether customers
                  can upload documents.
                </p>
              </div>
            </div>
          </div>

          {/* Body */}

          <div className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div
                  className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-emerald-50
                  flex
                  items-center
                  justify-center
                  border
                  border-emerald-100
                  shrink-0
                "
                >
                  <Upload
                    size={24}
                    className="text-emerald-700"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-neutral-850">
                    Allow Customer Uploads
                  </h3>

                  <p className="text-sm text-zinc-500 mt-1 max-w-lg">
                    Customers can upload
                    files using your QR code
                    and public upload link.
                  </p>
                </div>
              </div>

              {/* Toggle */}

              <button
                onClick={toggleUploads}
                className={`
                relative
                inline-flex
                h-8
                w-16
                shrink-0
                items-center
                rounded-full
                transition-all
                duration-300
                cursor-pointer
                self-end
                sm:self-auto

                ${uploadEnabled
                    ? "bg-emerald-600"
                    : "bg-zinc-200"
                  }
              `}
              >
                <span
                  className={`
                  inline-block
                  h-6
                  w-6
                  rounded-full
                  bg-white
                  shadow-md
                  transition-all
                  duration-300

                  ${uploadEnabled
                      ? "translate-x-9"
                      : "translate-x-1"
                    }
                `}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Status Card */}

        <div
          className="
          mt-8
          rounded-3xl
          bg-neutral-950
          border
          border-neutral-900
          p-8
          text-white
          shadow-lg
        "
        >
          <p className="text-zinc-400 text-sm font-semibold">
            Current Status
          </p>

          <h3 className="text-3xl font-extrabold mt-3 text-white">
            {uploadEnabled
              ? "Uploads Enabled"
              : "Uploads Disabled"}
          </h3>

          <p className="mt-3 text-zinc-400 max-w-2xl text-sm leading-relaxed">
            {uploadEnabled
              ? "Customers can currently upload documents using your public upload page and QR code."
              : "Customer uploads are currently blocked. Users will not be able to submit files until uploads are enabled again."}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <div
              className={`
              h-3
              w-3
              rounded-full
              ${uploadEnabled
                  ? "bg-emerald-500"
                  : "bg-rose-500"
                }
            `}
            />

            <span className="font-semibold text-sm">
              {uploadEnabled
                ? "System Operational"
                : "System Restricted"}
            </span>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
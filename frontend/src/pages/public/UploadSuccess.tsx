import { motion } from "framer-motion";
import {
  CheckCircle,
  Upload,
} from "lucide-react";
interface Props {
  totalFiles: number;
}

export default function UploadSuccess({
  totalFiles,
}: Props) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 md:p-6 relative overflow-hidden">
      
      <motion.div
        initial={{
          scale: 0.95,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="
          relative
          z-10
          w-full
          max-w-md
          rounded-3xl
          border
          border-zinc-200
          bg-white
          p-8 md:p-10
          text-center
          shadow-xl
        "
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
          className="
            mx-auto
            mb-6
            flex
            h-20
            w-20
            md:h-24
            md:w-24
            items-center
            justify-center
            rounded-full
            bg-emerald-50
            border
            border-emerald-100
          "
        >
          <CheckCircle
            className="h-10 w-10 md:h-12 md:w-12 text-emerald-600"
          />
        </motion.div>

        <h1 className="text-2xl md:text-3xl font-extrabold text-neutral-900 tracking-tight">
          Upload Successful 🎉
        </h1>

        <p className="mt-4 text-zinc-500 text-sm md:text-base leading-relaxed font-medium">
          Your documents have been uploaded successfully and are now available for review.
        </p>

        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="
            mt-8
            rounded-2xl
            border
            border-zinc-205
            bg-zinc-50/50
            p-5
          "
        >
          <div className="flex items-center justify-center gap-3">
            <Upload
              size={22}
              className="text-amber-700"
            />

            <span className="text-neutral-850 font-bold">
              {totalFiles} File{totalFiles > 1 ? "s" : ""} Uploaded
            </span>
          </div>
        </motion.div>

        <p className="mt-6 text-xs text-zinc-500 font-medium">
          You may safely close this page.
        </p>
      </motion.div>
    </div>
  );
}
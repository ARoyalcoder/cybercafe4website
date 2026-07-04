import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import DashboardLayout from "../../layouts/DashboardLayout";
import Loader from "../../components/Loader/Loader";

import { getProfile } from "../../api/authApi";

import QrCard from "./QrCard";
import UploadLinkCard from "./UploadLinkCard";
import InfoCards from "./InfoCards";

export default function QrPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getProfile();
        setUser(res.user);
      } catch {
        toast.error("Failed to load profile details.");
      }
    };

    fetchProfile();
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(user.publicLink);
      toast.success("Link copied successfully");
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const shareWhatsApp = () => {
    const message = `📄 Upload your documents using the link below:\n\n${user.publicLink}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const shareLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Document Upload",
          text: "Upload your documents using this link",
          url: user.publicLink,
        });
        toast.success("Shared successfully");
      } else {
        copyLink();
      }
    } catch {}
  };

  const downloadQR = () => {
    const link = document.createElement("a");
    link.href = user.qrCode;
    link.download = "upload-qr.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("QR Code downloaded successfully");
  };

  const copyQRImage = async () => {
    try {
      const response = await fetch(user.qrCode);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({
          [blob.type]: blob,
        }),
      ]);
      toast.success("QR copied as image");
    } catch {
      toast.error("Failed to copy QR Code image");
    }
  };

  const generateNewQR = () => {
    toast.success("Generate QR API coming soon");
  };

  if (!user) {
    return (
      <DashboardLayout>
        <div className="flex flex-1 items-center justify-center min-h-[60vh]">
          <Loader />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-[#f8f9fa] p-4 md:p-6 text-left">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Banner Redesign */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl p-8 border border-neutral-900 bg-neutral-950 text-white mb-8 shadow-lg"
          >
            {/* Cybergrid overlay inside banner */}
            <div className="absolute inset-0 bg-black/15 mix-blend-multiply pointer-events-none" />
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-amber-700/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-amber-700/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative z-10">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                Smart Upload Portal
              </h1>

              <p className="mt-2.5 max-w-2xl text-zinc-400 text-sm leading-relaxed">
                Share QR codes, collect documents, and manage customer uploads effortlessly. Protect customer file payloads with isolated secure directory nodes.
              </p>
            </div>
          </motion.div>

          {/* Grid Layout Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid lg:grid-cols-2 gap-8"
          >
            <QrCard
              qrCode={user.qrCode}
              onDownload={downloadQR}
              onCopyQR={copyQRImage}
              onGenerateQR={generateNewQR}
            />

            <UploadLinkCard
              publicLink={user.publicLink}
              onCopy={copyLink}
              onShare={shareLink}
              onWhatsapp={shareWhatsApp}
            />
          </motion.div>

          {/* Bottom Info Panels */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <InfoCards />
          </motion.div>
          
        </div>
      </div>
    </DashboardLayout>
  );
}
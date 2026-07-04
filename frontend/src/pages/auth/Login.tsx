import { motion } from "framer-motion";
import {
  ShieldCheck,
  CloudUpload,
  QrCode,
  ArrowRight,
} from "lucide-react";
import {
  Navigate,
} from "react-router-dom";

export default function Login() {
  const token =
    localStorage.getItem(
      "token"
    );

  if (token) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }
  const handleGoogleLogin = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f8f9fa]">
      {/* Aurora Background */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-96 h-96 bg-amber-600/5 rounded-full blur-[110px]"
      />

      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-amber-750/5 rounded-full blur-[110px]"
      />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="
            w-full
            max-w-sm
            rounded-3xl
            bg-white
            border
            border-zinc-200
            p-8
            shadow-xl
          "
        >
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-amber-700
                flex
                items-center
                justify-center
                text-white
                text-2xl
                font-bold
                shadow-md
              "
            >
              D
            </div>
          </div>

          {/* Header */}
          <h1 className="text-center text-2xl font-bold text-neutral-900 tracking-tight">
            Welcome to DocFlow
          </h1>

          <p className="text-center text-xs text-neutral-500 mt-2">
            Secure Document Collection Platform
          </p>

          {/* Badge */}
          <div className="flex justify-center mt-3.5">
            <div className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-medium">
              🔒 Google OAuth Secured
            </div>
          </div>

          {/* Features */}
          <div className="mt-6 space-y-3">
            {[
              {
                icon: CloudUpload,
                title: "Easy File Collection",
                desc: "Receive documents instantly.",
                color: "text-amber-700",
                bg: "bg-amber-50",
              },
              {
                icon: QrCode,
                title: "QR Based Uploads",
                desc: "Share links in seconds.",
                color: "text-neutral-800",
                bg: "bg-neutral-100",
              },
              {
                icon: ShieldCheck,
                title: "Secure Storage",
                desc: "Protected cloud system.",
                color: "text-amber-700",
                bg: "bg-amber-50",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.01,
                }}
                className="
                  flex
                  items-center
                  gap-3
                  p-3
                  rounded-xl
                  bg-zinc-50
                  border
                  border-zinc-100
                "
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${item.bg}`}
                >
                  <item.icon
                    size={16}
                    className={item.color}
                  />
                </div>

                <div>
                  <p className="text-neutral-800 text-xs font-semibold">
                    {item.title}
                  </p>

                  <p className="text-[10px] text-neutral-500 mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Google Button */}
          <motion.button
            whileHover={{
              scale: 1.01,
              y: -1,
            }}
            whileTap={{
              scale: 0.99,
            }}
            onClick={handleGoogleLogin}
            className="
              mt-6
              w-full
              h-12
              rounded-xl
              bg-neutral-950
              text-white
              text-sm
              font-bold
              flex
              items-center
              justify-center
              gap-2.5
              hover:bg-neutral-900
              shadow-md
              transition-all
            "
          >
            <img
              src="https://www.google.com/favicon.ico"
              alt="Google"
              className="w-4 h-4 bg-white rounded-full p-0.5"
            />
            Continue with Google
            <ArrowRight size={16} />
          </motion.button>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-[10px] text-neutral-400">
              By continuing you agree to our Terms & Privacy Policy
            </p>

            <p className="text-[10px] text-neutral-500 mt-2 font-medium">
              Powered by Google OAuth
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
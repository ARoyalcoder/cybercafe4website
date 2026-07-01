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
    <div className="relative min-h-screen overflow-hidden bg-[#030712]">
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
        className="absolute top-0 left-0 w-96 h-96 bg-violet-600/15 rounded-full blur-[110px]"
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
        className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/15 rounded-full blur-[110px]"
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
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            p-6
            shadow-[0_0_60px_rgba(139,92,246,0.15)]
          "
        >
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-linear-to-br
                from-violet-500
                via-blue-500
                to-cyan-500
                flex
                items-center
                justify-center
                text-white
                text-2xl
                font-bold
                shadow-[0_0_30px_rgba(139,92,246,0.4)]
              "
            >
              D
            </div>
          </div>

          {/* Header */}
          <h1 className="text-center text-2xl font-bold text-white tracking-tight">
            Welcome to DocFlow
          </h1>

          <p className="text-center text-xs text-slate-400 mt-2">
            Secure Document Collection Platform
          </p>

          {/* Badge */}
          <div className="flex justify-center mt-3.5">
            <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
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
                color: "text-violet-400",
                bg: "bg-violet-500/10",
              },
              {
                icon: QrCode,
                title: "QR Based Uploads",
                desc: "Share links in seconds.",
                color: "text-blue-400",
                bg: "bg-blue-500/10",
              },
              {
                icon: ShieldCheck,
                title: "Secure Storage",
                desc: "Protected cloud system.",
                color: "text-cyan-400",
                bg: "bg-cyan-500/10",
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
                  bg-white/5
                  border
                  border-white/5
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
                  <p className="text-white text-xs font-semibold">
                    {item.title}
                  </p>

                  <p className="text-[10px] text-slate-400 mt-0.5">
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
              bg-white
              text-black
              text-sm
              font-bold
              flex
              items-center
              justify-center
              gap-2.5
              hover:shadow-xl
              transition-all
            "
          >
            <img
              src="https://www.google.com/favicon.ico"
              alt="Google"
              className="w-4 h-4"
            />
            Continue with Google
            <ArrowRight size={16} />
          </motion.button>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-[10px] text-slate-500">
              By continuing you agree to our Terms & Privacy Policy
            </p>

            <p className="text-[10px] text-slate-600 mt-2 font-medium">
              Powered by Google OAuth
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
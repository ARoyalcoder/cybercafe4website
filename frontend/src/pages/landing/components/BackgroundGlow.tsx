import { motion } from "framer-motion";

export default function BackgroundGlow() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#f8f9fa]">
      {/* 1. Cyber Grid Overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem]"
        style={{
          maskImage: "radial-gradient(ellipse at 50% 50%, black 40%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, black 40%, transparent 85%)"
        }}
      />

      {/* 2. Interactive Light Beams / Radial Glows */}
      <div className="absolute inset-0 filter blur-[130px] opacity-40">
        {/* Warm Sand Blob */}
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -90, 50, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[10%] left-[15%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-amber-600/10 via-amber-700/5 to-transparent"
        />

        {/* Soft Gold Blob */}
        <motion.div
          animate={{
            x: [0, -100, 60, 0],
            y: [0, 70, -80, 0],
            scale: [1, 0.85, 1.1, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[25%] right-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-yellow-600/5 via-amber-850/5 to-transparent"
        />

        {/* Warm Cream Blob */}
        <motion.div
          animate={{
            x: [0, 50, -50, 0],
            y: [0, 100, -50, 0],
            scale: [0.9, 1.1, 0.95, 0.9],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[15%] left-[25%] w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-amber-500/5 via-amber-600/5 to-transparent"
        />
      </div>

      {/* 3. Floating Light Particles */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * 1200 - 200,
              y: Math.random() * 800 + 100,
              opacity: Math.random() * 0.15 + 0.05,
              scale: Math.random() * 0.8 + 0.4,
            }}
            animate={{
              y: ["100vh", "-20vh"],
              x: ["0%", `${(Math.random() - 0.5) * 10}%`],
            }}
            transition={{
              duration: Math.random() * 20 + 30,
              repeat: Infinity,
              ease: "linear",
              delay: i * -5,
            }}
            className="absolute w-2 h-2 bg-amber-600/20 rounded-full"
          />
        ))}
      </div>
      
      {/* 4. Vignette / Contrast Layer */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#f8f9fa]/20 to-[#f8f9fa] pointer-events-none" />
    </div>
  );
}

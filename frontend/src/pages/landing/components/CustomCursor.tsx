import { useEffect, useState, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [hoveredState, setHoveredState] = useState<"default" | "hover" | "click">("default");
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 250, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" || 
        target.tagName === "A" || 
        target.closest("button") || 
        target.closest("a") ||
        target.closest(".interactive-card")
      ) {
        setHoveredState("hover");
      } else {
        setHoveredState("default");
      }
    };

    const handleMouseDown = () => setHoveredState("click");
    const handleMouseUp = () => setHoveredState("hover");

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [mouseX, mouseY]);

  // Don't show custom cursor on touch/mobile devices
  const [isMobile, setIsMobile] = useState(true);
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (isMobile) return null;

  const variants = {
    default: {
      width: 28,
      height: 28,
      border: "1px solid rgba(139, 92, 246, 0.4)",
      backgroundColor: "rgba(139, 92, 246, 0.03)",
      boxShadow: "0 0 10px rgba(139, 92, 246, 0.1)"
    },
    hover: {
      width: 48,
      height: 48,
      border: "1.5px solid rgba(6, 182, 212, 0.7)",
      backgroundColor: "rgba(6, 182, 212, 0.08)",
      boxShadow: "0 0 20px rgba(6, 182, 212, 0.3)"
    },
    click: {
      width: 20,
      height: 20,
      border: "2px solid rgba(139, 92, 246, 0.8)",
      backgroundColor: "rgba(139, 92, 246, 0.3)",
      boxShadow: "0 0 5px rgba(139, 92, 246, 0.5)"
    }
  };

  return (
    <>
      {/* Outer Spring Ring */}
      <motion.div
        ref={cursorRef}
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={variants}
        animate={hoveredState}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
      />
      {/* Inner Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hoveredState === "hover" ? 1.5 : hoveredState === "click" ? 0.5 : 1,
          backgroundColor: hoveredState === "hover" ? "#06b6d4" : "#8b5cf6"
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[9999] shadow-[0_0_4px_rgba(0,0,0,0.5)]"
      />
    </>
  );
}

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({ children, strength = 0.25, className = "inline-block" }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const offsetX = clientX - centerX;
    const offsetY = clientY - centerY;
    setPosition({ x: offsetX * strength, y: offsetY * strength });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 180, damping: 15, mass: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

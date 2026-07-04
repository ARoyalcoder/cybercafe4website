import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      avatarUrl: "https://ui-avatars.com/api/?background=a855f7&color=fff&name=Sarah+Miller",
      name: "Sarah Miller",
      role: "Operations Manager",
      company: "Acme Agency",
      review: "DocFlow transformed how we collect client onboarding documentation. PDF previews load instantly, and the folder QR code sharing is a game-changer.",
      rating: 5
    },
    {
      avatarUrl: "https://ui-avatars.com/api/?background=3b82f6&color=fff&name=David+Chen",
      name: "David Chen",
      role: "IT Director",
      company: "Nexus LLC",
      review: "Security is crucial for us. DocFlow's access control features, along with automated Cloud syncing, give us total peace of mind.",
      rating: 5
    },
    {
      avatarUrl: "https://ui-avatars.com/api/?background=06b6d4&color=fff&name=Elena+Rostova",
      name: "Elena Rostova",
      role: "Product Lead",
      company: "SaaSify",
      review: "A beautiful, premium SaaS document manager. The dark UI is slick, animations are smooth, and the API speeds are outstanding.",
      rating: 5
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Slide animation variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <section className="py-24 border-t border-zinc-200/60 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-amber-805 bg-amber-50 border border-amber-200 mb-4 inline-block">
              Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              Trusted by Teams Worldwide
            </h2>
            <p className="mt-4 text-base text-zinc-550 leading-relaxed font-medium">
              See how operations managers, developers, and businesses utilize DocFlow to keep document archives clean and accessible.
            </p>
          </motion.div>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto min-h-[340px] md:min-h-[280px] flex items-center justify-center">
          {/* Decorative quote icon */}
          <div className="absolute top-0 left-4 text-zinc-200/40 -translate-y-6 z-0">
            <Quote size={120} fill="currentColor" />
          </div>

          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full p-8 md:p-12 rounded-3xl border border-zinc-200 bg-white shadow-xl relative z-10 flex flex-col justify-between"
            >
              {/* Star ratings */}
              <div>
                <div className="flex gap-1 mb-6 text-yellow-500 justify-start">
                  {[...Array(testimonials[activeIndex].rating)].map((_, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Star size={16} fill="currentColor" />
                    </motion.div>
                  ))}
                </div>
                
                {/* Review Text */}
                <p className="text-base md:text-lg text-neutral-850 leading-relaxed italic text-left font-medium">
                  "{testimonials[activeIndex].review}"
                </p>
              </div>

              {/* Reviewer Meta info */}
              <div className="flex items-center gap-4 mt-8 border-t border-zinc-150 pt-6 text-left">
                <motion.img 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  src={testimonials[activeIndex].avatarUrl} 
                  alt={testimonials[activeIndex].name} 
                  className="h-12 w-12 rounded-full border border-zinc-200 shadow-sm" 
                />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900">{testimonials[activeIndex].name}</h4>
                  <p className="text-xs text-zinc-500">{testimonials[activeIndex].role} • <span className="text-amber-800 font-bold">{testimonials[activeIndex].company}</span></p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Indicators & Controls */}
        <div className="flex items-center justify-between max-w-4xl mx-auto mt-6 px-4">
          {/* Navigation dots */}
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? "w-6 bg-amber-700" : "w-2 bg-zinc-250"
                }`}
              />
            ))}
          </div>

          {/* Left/Right buttons */}
          <div className="flex gap-3">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 text-neutral-850 transition-all cursor-pointer shadow-xs"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 text-neutral-850 transition-all cursor-pointer shadow-xs"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

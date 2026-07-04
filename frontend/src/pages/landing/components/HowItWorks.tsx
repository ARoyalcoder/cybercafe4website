import { motion } from "framer-motion";
import { FolderPlus, FileUp, QrCode } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: FolderPlus,
      num: "01",
      title: "Create Secure Folder",
      description: "Set up a customer directory or a category folder in seconds to establish your folder structure.",
      color: "bg-amber-50 border border-amber-100",
      iconColor: "text-amber-850"
    },
    {
      icon: FileUp,
      num: "02",
      title: "Upload Customer Files",
      description: "Drag & drop or upload files (PDFs, images, archives) directly into your newly configured directory nodes.",
      color: "bg-neutral-100 border border-zinc-200",
      iconColor: "text-neutral-800"
    },
    {
      icon: QrCode,
      num: "03",
      title: "Share QR Access Nodes",
      description: "View dynamic previews, share nodes instantly via generated QR codes, or download securely.",
      color: "bg-emerald-50 border border-emerald-100",
      iconColor: "text-emerald-700"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section className="py-24 border-t border-zinc-200/60 relative z-10 overflow-hidden bg-white">
      
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-amber-805 bg-amber-50 border border-amber-200 mb-4 inline-block">
              Workflow Guide
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-tight">
              Three Steps to Automation
            </h2>
            <p className="mt-4 text-base text-zinc-550 leading-relaxed font-medium">
              Get your document management workflow running in three easy steps. Simple. Transparent. Automated.
            </p>
          </motion.div>
        </div>

        {/* Timeline Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative"
        >
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-1/6 right-1/6 h-[2px] bg-zinc-250 -translate-y-1/2 z-0" />
          
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="p-8 rounded-3xl border border-zinc-200 bg-white hover:border-amber-700/20 hover:shadow-md relative z-10 text-left transition-all duration-300 group shadow-sm"
              >
                {/* Large Background Step Number */}
                <span className="absolute top-4 right-6 text-7xl font-extrabold text-zinc-100 group-hover:text-zinc-150 transition-colors font-mono select-none">
                  {step.num}
                </span>

                {/* Icon Wrapper */}
                <div className={`w-12 h-12 rounded-2xl ${step.color} flex items-center justify-center ${step.iconColor} mb-6 border group-hover:scale-115 transition-transform duration-300`}>
                  <Icon size={20} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-neutral-850 mb-2 group-hover:text-amber-805 transition-colors">
                  {step.title}
                </h3>
                
                {/* Description */}
                <p className="text-sm text-zinc-500 leading-relaxed font-medium">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

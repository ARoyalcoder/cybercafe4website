import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Folder, FileText, Database, QrCode, LayoutDashboard, Settings, ArrowUpRight, Plus } from "lucide-react";

export default function DashboardPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Motion values for 3D tilt
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 100, damping: 18 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 100, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0.5);
    y.set(0.5);
  };

  const mockFolders = [
    { name: "Acme Corporation", customer: "John Doe", count: 8, time: "2m ago" },
    { name: "Nexus Systems LLC", customer: "Alice Smith", count: 12, time: "1h ago" },
    { name: "Alpha Tech Group", customer: "Bob Jones", count: 5, time: "3h ago" }
  ];

  return (
    <section id="dashboard-preview" className="py-24 relative z-10 overflow-hidden">
      {/* Visual decorative glows behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-600/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 mb-4 inline-block">
              Interactive Preview
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-tight">
              Control Center Workspace
            </h2>
            <p className="mt-4 text-base text-zinc-550 leading-relaxed font-medium">
              Experience the fast, responsive, and secure admin workstation. Search folder groups, verify customer uploads, and manage sharing links.
            </p>
          </motion.div>
        </div>

        {/* 3D Dashboard Wrapper */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={handleMouseLeave}
          className="max-w-5xl mx-auto relative z-10 perspective-[1200px]"
        >
          <motion.div
            style={{
              rotateX: rotateX,
              rotateY: rotateY,
              scale: hovered ? 1.025 : 1,
              transformStyle: "preserve-3d",
            }}
            className="rounded-3xl border border-zinc-200 bg-white p-1 md:p-3 overflow-hidden shadow-xl relative transition-all duration-300"
          >
            {/* Top Chrome Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 bg-zinc-50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="py-1 px-4 bg-white rounded-lg border border-zinc-200 text-[10px] text-zinc-550 font-semibold font-mono select-none w-56 truncate text-center shadow-xs">
                app.docflow.io/dashboard
              </div>
              <div className="w-12 h-3" /> {/* Spacer */}
            </div>

            {/* Dashboard Content Panel */}
            <div className="flex h-[420px] md:h-[520px] text-left">
              
              {/* Sidebar */}
              <div className="hidden sm:flex w-52 border-r border-zinc-200 bg-zinc-50/50 flex-col p-4 justify-between">
                <div className="space-y-6">
                  {/* Brand logo */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center text-white text-[11px] font-black">D</div>
                    <span className="text-xs font-extrabold text-neutral-900 tracking-wider">DocFlow</span>
                  </div>

                  {/* Nav Links */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-100 text-xs font-bold text-amber-800"><LayoutDashboard size={14} className="text-amber-700" /> Dashboard</div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-zinc-600 hover:bg-zinc-100 hover:text-neutral-950 font-medium transition-colors cursor-pointer"><Folder size={14} /> Folders</div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-zinc-600 hover:bg-zinc-100 hover:text-neutral-950 font-medium transition-colors cursor-pointer"><QrCode size={14} /> QR Codes</div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-zinc-600 hover:bg-zinc-100 hover:text-neutral-950 font-medium transition-colors cursor-pointer"><Settings size={14} /> Settings</div>
                  </div>
                </div>

                {/* Profile */}
                <div className="p-3 bg-white border border-zinc-200 rounded-2xl flex items-center gap-2 shadow-xs">
                  <div className="w-7 h-7 rounded-full bg-amber-50 flex items-center justify-center text-amber-700 text-[10px] font-bold">A</div>
                  <div className="min-w-0 flex-1">
                    <h5 className="text-[10px] text-neutral-850 font-bold truncate">Admin User</h5>
                    <p className="text-[8px] text-zinc-500 font-medium truncate">Premium Account</p>
                  </div>
                </div>
              </div>

              {/* Main Workspace Dashboard Content */}
              <div className="flex-1 flex flex-col bg-zinc-50/30 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 bg-white">
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">Dashboard Workspace</h4>
                    <p className="text-[10px] text-zinc-500 font-medium">Overview of client node activity</p>
                  </div>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-950 text-white text-[10px] font-bold hover:bg-neutral-900 transition-all cursor-pointer">
                    <Plus size={10} /> New Folder
                  </button>
                </div>

                {/* Grid stats and list */}
                <div className="flex-1 p-6 overflow-y-auto space-y-6">
                  {/* Stats Cards Row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { title: "Active Folders", value: "24", icon: Folder, color: "text-amber-800 bg-amber-50 border border-amber-100" },
                      { title: "Uploaded Files", value: "348", icon: FileText, color: "text-neutral-800 bg-neutral-100 border border-zinc-200" },
                      { title: "Used Storage", value: "1.2 GB", icon: Database, color: "text-amber-850 bg-amber-50/50 border border-amber-100" },
                      { title: "Active Shares", value: "15", icon: QrCode, color: "text-emerald-700 bg-emerald-50 border border-emerald-100" }
                    ].map((stat, idx) => (
                      <div key={idx} className={`p-3 bg-white border border-zinc-200 rounded-2xl flex items-center gap-3 shadow-xs`}>
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${stat.color}`}><stat.icon size={14} /></div>
                        <div>
                          <p className="text-[9px] text-zinc-500 font-semibold">{stat.title}</p>
                          <p className="text-xs font-bold text-neutral-900 mt-0.5">{stat.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Main section double columns */}
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Left Column: Folders & Activity */}
                    <div className="lg:col-span-3 space-y-4">
                      <div className="flex justify-between items-center">
                        <h5 className="text-xs font-bold text-neutral-900">Recent Folders</h5>
                        <span className="text-[10px] text-amber-700 flex items-center gap-0.5 hover:underline font-semibold cursor-pointer">All folders <ArrowUpRight size={10} /></span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {mockFolders.map((f, idx) => (
                          <div key={idx} className="p-3 bg-white border border-zinc-200 rounded-2xl hover:border-amber-700/20 hover:shadow-xs transition-all flex flex-col justify-between h-28 group/folder cursor-pointer">
                            <div className="flex justify-between items-start">
                              <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-800 group-hover/folder:bg-amber-700 group-hover/folder:text-white transition-all"><Folder size={14} /></div>
                              <span className="text-[8px] text-zinc-400 font-semibold">{f.time}</span>
                            </div>
                            <div>
                              <h6 className="text-[10px] text-neutral-900 font-bold truncate">{f.name}</h6>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-[8px] text-zinc-550 font-medium truncate">{f.customer}</span>
                                <span className="text-[8px] text-amber-700 font-bold font-mono">{f.count} files</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Column: Upload Progress & Storage Widget */}
                    <div className="lg:col-span-2 space-y-4">
                      <h5 className="text-xs font-bold text-neutral-900">Upload Analytics</h5>
                      
                      <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-4">
                        {/* Storage stats */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[9px] font-semibold">
                            <span className="text-zinc-550">Storage Limit</span>
                            <span className="text-amber-750">12% used</span>
                          </div>
                          <div className="h-2 w-full bg-zinc-200 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: "12%" }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full bg-amber-600 rounded-full" 
                            />
                          </div>
                          <div className="flex justify-between text-[8px] text-zinc-500 font-semibold">
                            <span>1.2 GB utilized</span>
                            <span>10 GB total</span>
                          </div>
                        </div>

                        <hr className="border-zinc-200" />

                        {/* Current upload progress */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText size={12} className="text-amber-700 animate-pulse shrink-0" />
                              <span className="text-[9px] text-neutral-850 font-bold truncate">Client_NDA_2026.pdf</span>
                            </div>
                            <span className="text-[9px] text-amber-750 font-bold">84%</span>
                          </div>
                          <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: "84%" }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.2, ease: "easeOut" }}
                              className="h-full bg-amber-600 rounded-full" 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Folder,
  FileText,
  Lock,
  Cloud,
  QrCode,
  Search,
  Menu,
  X,
  ChevronRight,
  Star,
  Check,
  Activity,
  ArrowRight,
  Database,
  Users,
  Shield,
  Eye,
  Settings,
  HelpCircle,
  Phone,
  LayoutDashboard,
  Layers,
  Sparkles
} from "lucide-react";

// 1. Background Glows
function BackgroundGlow() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Glow 1 */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -50, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-[120px]"
      />
      {/* Glow 2 */}
      <motion.div
        animate={{
          x: [0, -30, 50, 0],
          y: [0, 40, -40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-[#3B82F6]/15 rounded-full blur-[130px]"
      />
      {/* Glow 3 */}
      <motion.div
        animate={{
          x: [0, 20, -40, 0],
          y: [0, 30, 50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/4 left-1/3 w-[380px] h-[380px] bg-[#A855F7]/15 rounded-full blur-[110px]"
      />
    </div>
  );
}

// 2. Navbar Component
function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "Dashboard", href: "#dashboard-preview" },
    { name: "Pricing", href: "#pricing" },
    { name: "About", href: "#about" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#080B14]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
            D
          </div>
          <span className="font-bold text-xl text-white tracking-tight">DocFlow</span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => navigate("/login")}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-90 shadow-md shadow-violet-500/20 transition-all cursor-pointer"
          >
            Get Started
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/5 transition-all"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/5 bg-[#080B14] overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-slate-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-white/5" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/login");
                }}
                className="w-full text-center py-2.5 text-base font-medium text-slate-300 hover:text-white transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/login");
                }}
                className="w-full py-3 rounded-xl text-base font-semibold bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-center hover:opacity-90 shadow-md"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// 3. Hero Section
function Hero() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const dummySearchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const items = [
      { name: "Passport_Scan.pdf", type: "pdf" },
      { name: "Invoice_June2026.xlsx", type: "sheet" },
      { name: "Tax_Receipt.png", type: "image" },
      { name: "Acme_Corp_Contract.pdf", type: "pdf" }
    ];
    return items.filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] flex items-center pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Side */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles size={12} />
              Introducing DocFlow 2.0
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              Secure Document <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400">
                Management
              </span>{" "}
              Made Simple.
            </h1>

            <p className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed">
              Store, organize, preview, and securely manage customer folders and documents from one modern, fast, and encrypted platform.
            </p>
          </motion.div>

          {/* Interactive Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative max-w-md w-full mb-8"
          >
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-violet-400 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search folders or documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-900/60 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 focus:bg-gray-900/80 transition-all text-sm backdrop-blur-md"
              />
            </div>

            {/* Live Search Results mockup */}
            <AnimatePresence>
              {searchQuery && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 mt-2 p-3 bg-gray-950/95 border border-white/10 rounded-2xl shadow-2xl z-20 backdrop-blur-xl space-y-1 max-h-52 overflow-y-auto"
                >
                  {dummySearchResults.length > 0 ? (
                    dummySearchResults.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                        <FileText size={16} className="text-violet-400" />
                        <span className="text-sm text-slate-300 font-medium truncate">{item.name}</span>
                        <span className="ml-auto text-[10px] text-slate-500 uppercase font-semibold">{item.type}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500 p-2 text-center">No document found for "{searchQuery}"</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 px-7 py-3.5 rounded-2xl text-base font-semibold bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:scale-[1.02] shadow-lg shadow-violet-600/25 transition-all cursor-pointer"
            >
              Get Started
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => navigate("/dashboard")}
              className="px-7 py-3.5 rounded-2xl text-base font-semibold border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white transition-all cursor-pointer"
            >
              View Dashboard
            </button>
          </motion.div>
        </div>

        {/* Right Side - Floating Cards Stack */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[450px] lg:min-h-0 lg:h-[550px] w-full">
          {/* Card 1: Cloud Sync & Lock */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-12 left-6 sm:left-12 lg:-left-6 p-4 rounded-2xl bg-gray-900/80 border border-white/10 backdrop-blur-md shadow-2xl flex items-center gap-4 max-w-[200px] z-10"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Cloud size={20} className="animate-pulse" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Cloud Status</p>
              <p className="text-sm font-semibold text-white">Fully Synced</p>
            </div>
          </motion.div>

          {/* Card 2: PDF Preview mockup */}
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-28 right-4 sm:right-12 lg:-right-4 w-72 rounded-3xl overflow-hidden bg-gray-950/80 border border-white/10 backdrop-blur-md shadow-2xl z-20"
          >
            <div className="h-36 bg-gradient-to-br from-violet-500/10 via-blue-500/10 to-cyan-500/10 flex flex-col items-center justify-center border-b border-white/5 relative">
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-violet-600/25 border border-violet-500/30 text-[10px] font-semibold text-violet-300">
                PREVIEW
              </div>
              <FileText size={48} className="text-violet-400" />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-semibold text-white truncate max-w-[150px]">Customer_NDA.pdf</h4>
                <span className="text-[10px] px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full font-medium">Approved</span>
              </div>
              <p className="text-[10px] text-slate-500">Updated 2 hours ago • 1.2 MB</p>
            </div>
          </motion.div>

          {/* Card 3: Storage stats */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-16 left-2 sm:left-10 lg:-left-12 w-64 p-5 rounded-3xl bg-gray-950/90 border border-white/10 backdrop-blur-xl shadow-2xl z-30"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                  <Database size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Storage Status</h4>
                  <p className="text-[10px] text-slate-500">Premium Account</p>
                </div>
              </div>
              <Lock size={14} className="text-violet-400" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">1.2 GB of 10 GB</span>
                <span className="text-violet-400 font-semibold">12%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[12%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
              </div>
            </div>
          </motion.div>

          {/* Card 4: QR Code animated card */}
          <motion.div
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute bottom-8 right-6 w-44 p-4 rounded-3xl bg-gray-900/90 border border-white/10 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center text-center z-10"
          >
            <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 p-2 flex items-center justify-center relative overflow-hidden group">
              <QrCode size={70} className="text-cyan-400 animate-pulse" />
              <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent top-0 animate-bounce" />
            </div>
            <p className="text-[10px] text-slate-400 font-semibold mt-3">Scan Folder Link</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// 4. Feature Card Component
interface FeatureCardProps {
  icon: any;
  title: string;
  description: string;
}
function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, borderColor: "rgba(139, 92, 246, 0.35)" }}
      transition={{ duration: 0.2 }}
      className="p-6 rounded-3xl border border-white/5 bg-gray-900/40 backdrop-blur-md shadow-xl flex flex-col text-left transition-all hover:bg-gray-900/60 hover:shadow-[0_10px_30px_-10px_rgba(139,92,246,0.15)] relative group overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-violet-500 to-cyan-500 opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300" />
      
      <div className="w-12 h-12 rounded-2xl bg-violet-500/10 flex items-center justify-center text-violet-400 mb-6 group-hover:bg-violet-500/20 group-hover:text-white transition-colors">
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}

// 5. Features Section
function FeaturesSection() {
  const features = [
    {
      icon: Folder,
      title: "Smart Folder Management",
      description: "Create customer folders to easily organize, search, and categorize documents according to your workflow."
    },
    {
      icon: Eye,
      title: "PDF & Image Previews",
      description: "Instantly preview images and PDFs in high quality from inside the dashboard without waiting or downloading."
    },
    {
      icon: Search,
      title: "Instant Search Filters",
      description: "Query documents or directories immediately with instant indexing and text search suggestions."
    },
    {
      icon: Shield,
      title: "Secure Access Controls",
      description: "All client data is encrypted. Control who has access to folders with secure authorization rules."
    },
    {
      icon: QrCode,
      title: "QR Code Sharing Links",
      description: "Generate folder QR codes to allow customers to access public upload nodes or view shared documents instantly."
    },
    {
      icon: Cloud,
      title: "Cloud Ready Infrastructure",
      description: "A fast, scalable backend designed for maximum uptime, high data retention, and periodic system backups."
    }
  ];

  return (
    <section id="features" className="py-20 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Designed for Modern Document Workflows
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            DocFlow provides a robust suite of tools that make folder structures, file uploads, previews, and secure sharing simpler than ever.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <FeatureCard
              key={idx}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// 6. Stats Section Component
function StatsSection() {
  const stats = [
    { count: "10,000+", label: "Documents Managed" },
    { count: "99.9%", label: "Availability" },
    { count: "500+", label: "Businesses" },
    { count: "1M+", label: "Files Stored" }
  ];

  return (
    <section className="py-16 border-t border-b border-white/5 bg-[#090D16]/50 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 tracking-tight mb-2">
                {stat.count}
              </h3>
              <p className="text-sm font-medium text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 7. Dashboard Preview Section
function DashboardPreview() {
  const mockFolders = [
    { name: "Acme Corporation", customer: "John Doe", count: 8 },
    { name: "Nexus Systems LLC", customer: "Alice Smith", count: 12 },
    { name: "Alpha Tech Group", customer: "Bob Jones", count: 5 }
  ];

  return (
    <section id="dashboard-preview" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Dashboard Workspace Preview
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Get a birds-eye view of your document statistics, upload metrics, folder structures, and customer profiles in one central dashboard.
          </p>
        </div>

        {/* Mock Dashboard Frame */}
        <div className="rounded-3xl border border-white/10 bg-gray-950/70 p-1 md:p-3 overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-cyan-500/5 pointer-events-none" />
          
          {/* Header Bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="w-full flex justify-center">
              <div className="max-w-xs w-full py-1 px-3 bg-white/5 rounded-lg border border-white/5 text-[10px] text-slate-500 text-center select-none truncate">
                app.docflow.io/dashboard
              </div>
            </div>
          </div>

          <div className="flex h-[420px] md:h-[500px]">
            {/* Sidebar Mock */}
            <div className="hidden sm:flex w-52 border-r border-white/5 bg-[#090D16]/50 flex-col p-4 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center text-white text-[11px] font-bold">D</div>
                <span className="text-xs font-bold text-white">DocFlow</span>
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-violet-600/10 border border-violet-500/20 text-xs font-semibold text-white cursor-pointer"><LayoutDashboard size={14} className="text-violet-400" /> Dashboard</div>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-400 hover:bg-white/5 hover:text-white cursor-pointer"><Folder size={14} /> Folders</div>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-400 hover:bg-white/5 hover:text-white cursor-pointer"><QrCode size={14} /> QR Codes</div>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-400 hover:bg-white/5 hover:text-white cursor-pointer"><Settings size={14} /> Settings</div>
              </div>
              <div className="p-3 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-violet-600/20 flex items-center justify-center text-violet-400 text-[10px] font-bold">A</div>
                <div className="min-w-0">
                  <h5 className="text-[10px] text-white font-semibold truncate">Admin User</h5>
                  <p className="text-[8px] text-slate-500 truncate">Premium</p>
                </div>
              </div>
            </div>

            {/* Main Content Area Mock */}
            <div className="flex-1 flex flex-col bg-[#080B14]/40 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <h4 className="text-sm font-semibold text-white">Dashboard Workspace</h4>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-violet-600/15 border border-violet-500/20 flex items-center justify-center text-violet-400 text-xs font-bold">A</div>
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto space-y-6">
                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { title: "Folders", value: "24", icon: Folder, color: "text-violet-400 bg-violet-500/10" },
                    { title: "Uploaded Files", value: "348", icon: FileText, color: "text-cyan-400 bg-cyan-500/10" },
                    { title: "Storage (MB)", value: "1,248", icon: Database, color: "text-purple-400 bg-purple-500/10" },
                    { title: "Active Shares", value: "15", icon: QrCode, color: "text-blue-400 bg-blue-500/10" }
                  ].map((stat, idx) => (
                    <div key={idx} className="p-3 rounded-2xl border border-white/5 bg-gray-900/50 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${stat.color}`}><stat.icon size={14} /></div>
                      <div>
                        <p className="text-[9px] text-slate-500 font-medium">{stat.title}</p>
                        <p className="text-xs font-bold text-white mt-0.5">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Sub row: Folder Grid & Recent uploads */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Folder Grid List */}
                  <div className="md:col-span-2 space-y-3 text-left">
                    <h5 className="text-xs font-semibold text-white">Recent Customer Folders</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {mockFolders.map((f, idx) => (
                        <div key={idx} className="p-3 bg-gray-900/60 border border-white/5 rounded-2xl hover:border-violet-500/20 transition-all flex flex-col justify-between h-28">
                          <div className="flex justify-between items-start">
                            <div className="w-8 h-8 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400"><Folder size={16} /></div>
                            <span className="text-[9px] text-slate-500">#{f.count} files</span>
                          </div>
                          <div>
                            <h6 className="text-[11px] text-white font-semibold truncate">{f.name}</h6>
                            <p className="text-[9px] text-slate-500 truncate mt-0.5">{f.customer}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right hand Mock upload queue */}
                  <div className="space-y-3 text-left">
                    <h5 className="text-xs font-semibold text-white">Upload Progress</h5>
                    <div className="p-3.5 bg-gray-900/60 border border-white/5 rounded-2xl space-y-3 h-28 flex flex-col justify-center">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText size={14} className="text-cyan-400 animate-pulse" />
                          <span className="text-[10px] text-white font-semibold truncate max-w-[100px]">Invoice_Final.pdf</span>
                        </div>
                        <span className="text-[9px] text-cyan-400 font-bold">84%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-[84%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
                      </div>
                      <p className="text-[8px] text-slate-500">Uploading to customer Acme Corporation folder...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 8. How It Works Timeline Section
function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Create Folder",
      description: "Set up a customer directory or a category folder in seconds to establish your folder structure."
    },
    {
      num: "02",
      title: "Upload Documents with cybercafe",
      description: "Drag & drop or upload files (PDFs, images, archives) directly into your newly configured directory nodes."
    },
    {
      num: "03",
      title: "Share & Manage",
      description: "View dynamic previews, share nodes instantly via generated QR codes, or download securely."
    }
  ];

  return (
    <section className="py-20 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            How DocFlow Works
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Get your document management workflow running in three easy steps. Simple. Transparent. Automated.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-1/6 right-1/6 h-[1px] bg-gradient-to-r from-violet-500/20 via-cyan-500/20 to-violet-500/20 -translate-y-1/2 z-0" />
          
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="p-8 rounded-3xl border border-white/5 bg-gray-900/40 backdrop-blur-md relative z-10 text-left"
            >
              <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-500/30 to-cyan-500/30 mb-6 block">
                {step.num}
              </span>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 9. Testimonial Card Component
interface TestimonialCardProps {
  avatarUrl: string;
  name: string;
  role: string;
  company: string;
  review: string;
  rating: number;
}
function TestimonialCard({ avatarUrl, name, role, company, review, rating }: TestimonialCardProps) {
  return (
    <div className="p-6 rounded-3xl border border-white/5 bg-gray-900/30 backdrop-blur-md flex flex-col text-left justify-between h-64 hover:border-violet-500/20 transition-all">
      <div>
        <div className="flex gap-1 mb-4 text-yellow-500">
          {[...Array(rating)].map((_, idx) => (
            <Star key={idx} size={14} fill="currentColor" />
          ))}
        </div>
        <p className="text-sm text-slate-300 leading-relaxed italic">"{review}"</p>
      </div>

      <div className="flex items-center gap-3 mt-6">
        <img src={avatarUrl} alt={name} className="h-10 w-10 rounded-full border border-white/10" />
        <div>
          <h4 className="text-xs font-semibold text-white">{name}</h4>
          <p className="text-[10px] text-slate-500">{role} • {company}</p>
        </div>
      </div>
    </div>
  );
}

// 10. Testimonials Section
function TestimonialsSection() {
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
      avatarUrl: "https://ui-avatars.com/api/?background=7c3aed&color=fff&name=Elena+Rostova",
      name: "Elena Rostova",
      role: "Product Lead",
      company: "SaaSify",
      review: "A beautiful, premium SaaS document manager. The dark UI is slick, animations are smooth, and the API speeds are outstanding.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Trusted by Teams Worldwide
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            See how operations managers, developers, and businesses utilize DocFlow to keep document archives clean and accessible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <TestimonialCard
              key={idx}
              avatarUrl={test.avatarUrl}
              name={test.name}
              role={test.role}
              company={test.company}
              review={test.review}
              rating={test.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// 11. Pricing Section
function PricingSection() {
  const navigate = useNavigate();

  // pricing tiers matching real database plans
  const tiers = [
    {
      name: "Plus",
      price: "₹7",
      features: [
        "1 GB Total Storage",
        "350 Monthly Uploads",
        "Image & PDF Previews",
        "Secure Downloads",
        "Folder Organization"
      ],
      cta: "Upgrade to Plus",
      popular: false
    },
    {
      name: "Prime",
      price: "₹15",
      features: [
        "2 GB Total Storage",
        "1,000 Monthly Uploads",
        "Folder QR Code Sharing",
        "Premium Previews",
        "Bulk Delete Workflows",
        "Advanced Access Logs"
      ],
      cta: "Upgrade to Prime",
      popular: true
    },
    {
      name: "Pro",
      price: "₹35",
      features: [
        "10 GB Total Storage",
        "5,000 Monthly Uploads",
        "Dedicated Server Speed",
        "Custom Branding Node",
        "Priority Customer Support",
        "Enterprise Access Rules"
      ],
      cta: "Upgrade to Pro",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Flexible, Low-Cost Plans
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Choose the storage and upload limits that match your folder requirements. All plans feature security encryption.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`
                p-8 rounded-3xl flex flex-col justify-between text-left transition-all h-full relative overflow-hidden
                ${tier.popular
                  ? "bg-gradient-to-br from-[#111827] to-[#1e1b4b] border-2 border-violet-500 shadow-[0_0_30px_rgba(139,92,246,0.2)] scale-[1.03] z-10"
                  : "bg-gray-900/40 border border-white/5 hover:border-white/10"
                }
              `}
            >
              {tier.popular && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-violet-600 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Popular
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-white mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mt-4 mb-6">
                  <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                  <span className="text-xs text-slate-400">/ Month</span>
                </div>
                
                <hr className="border-white/5 mb-6" />

                <ul className="space-y-3.5 mb-8">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm text-slate-300">
                      <Check size={16} className="text-violet-400 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => navigate("/login")}
                className={`
                  w-full py-3.5 rounded-2xl text-sm font-semibold transition-all cursor-pointer text-center
                  ${tier.popular
                    ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-90 shadow-md shadow-violet-600/25"
                    : "border border-white/10 hover:border-white/20 text-white bg-white/5 hover:bg-white/10"
                  }
                `}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 12. CTA Section
function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 border-t border-white/5 relative z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="rounded-3xl p-10 md:p-14 bg-gradient-to-br from-violet-600 to-cyan-600 text-center relative overflow-hidden shadow-2xl shadow-violet-600/25">
          <div className="absolute inset-0 bg-[#080B14]/20 mix-blend-multiply" />
          {/* Animated decorative shapes */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Organize Your Documents?
            </h2>
            <p className="mt-4 text-base text-white/80 leading-relaxed mb-8">
              Sign up today and start building smart, structured customer folders. Experience high speed previews, cloud uploads, and instant sharing.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="px-8 py-4 rounded-2xl text-base font-bold bg-white text-gray-950 hover:bg-slate-100 hover:scale-[1.02] shadow-xl transition-all cursor-pointer"
            >
              Start Free
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// 13. Footer
function Footer() {
  const links = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "Dashboard", href: "#dashboard-preview" },
      { name: "Security Status", href: "#" }
    ],
    company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "SaaS Blog", href: "#" },
      { name: "Customers", href: "#" }
    ],
    support: [
      { name: "Help Center", href: "#" },
      { name: "Contact Support", href: "#" },
      { name: "API Docs", href: "#" },
      { name: "Uptime Status", href: "#" }
    ]
  };

  return (
    <footer className="border-t border-white/5 bg-[#090D16]/40 pt-16 pb-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12 text-left">
          {/* Logo Column */}
          <div className="col-span-2 flex flex-col items-start space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                D
              </div>
              <span className="font-bold text-xl text-white tracking-tight">DocFlow</span>
            </div>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              DocFlow provides streamlined, encrypted folders and previews for businesses to sync and share documents safely.
            </p>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2.5">
              {links.product.map((l, idx) => (
                <li key={idx}>
                  <a href={l.href} className="text-xs text-slate-500 hover:text-white transition-colors">{l.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5">
              {links.company.map((l, idx) => (
                <li key={idx}>
                  <a href={l.href} className="text-xs text-slate-500 hover:text-white transition-colors">{l.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2.5">
              {links.support.map((l, idx) => (
                <li key={idx}>
                  <a href={l.href} className="text-xs text-slate-500 hover:text-white transition-colors">{l.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-white/5 my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} DocFlow Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security Audit</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// 14. Main LandingPage Container Component
export default function LandingPage() {
  // Smooth scroll anchors setup
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#080B14] text-white relative overflow-hidden select-none font-sans">
      <BackgroundGlow />
      <Navbar />
      
      <main className="relative">
        <Hero />
        <FeaturesSection />
        <StatsSection />
        <DashboardPreview />
        <HowItWorks />
        <TestimonialsSection />
        <PricingSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}

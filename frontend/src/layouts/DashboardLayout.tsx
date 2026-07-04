import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

interface Props {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
}: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth >= 1024;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background-dark text-neutral-900 font-sans selection:bg-brand-accent/20 selection:text-neutral-900">
      <div className="flex">
        {/* Sidebar Backdrop overlay on mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden transition-opacity duration-300"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Content Area */}
        <div className={`flex flex-1 flex-col min-h-screen w-full overflow-hidden transition-all duration-300 ${sidebarOpen ? "lg:ml-72" : "lg:ml-0"}`}>
          {/* Navbar */}
          <div
            className="
              sticky
              top-0
              z-30
              border-b
              border-zinc-200/80
              bg-background-dark/80
              backdrop-blur-xl
            "
          >
            <Navbar onMenuClick={() => setSidebarOpen(true)} isSidebarOpen={sidebarOpen} />
          </div>

          {/* Main Content */}
          <main
            className="
              flex-1
              p-4
              md:p-6
              lg:p-8
              w-full
            "
          >
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
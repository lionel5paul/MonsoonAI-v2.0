import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import TopAppBar from "./TopAppBar";
import Sidebar from "./Sidebar";
import BottomNavigation from "./BottomNavigation";
import { cn } from "../../utils/cn";

interface GlobalLayoutProps {
  children: ReactNode;
}

export default function GlobalLayout({ children }: GlobalLayoutProps) {
  const location = useLocation();

  // Determine if we are on a full-screen landing or authentication page
  const isLandingPage = location.pathname === "/";
  const isAuthScreen = ["/login", "/register", "/officer/login"].includes(location.pathname);
  const isAuthPage = isLandingPage || isAuthScreen;

  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#1F2023] transition-colors flex flex-col justify-between overflow-x-hidden">
        <TopAppBar />
        <main className={cn(
          "flex-1 flex flex-col w-full",
          isLandingPage ? "justify-start items-stretch" : "justify-center items-center"
        )}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex-1 flex flex-col"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors flex flex-col overflow-x-hidden">
      {/* Universal Top App Bar */}
      <TopAppBar />

      <div className="flex flex-1 relative w-full">
        {/* Desktop Navigation Sidebar */}
        <Sidebar />

        {/* Dynamic Route Viewport with desktop left-border alignments */}
        <main className="flex-1 min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8 pb-20 md:pb-8 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
              className="w-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Sticky Tab Navigation */}
      <BottomNavigation />
    </div>
  );
}

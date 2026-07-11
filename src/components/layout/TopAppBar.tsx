import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  CloudRain, 
  Sun, 
  Moon, 
  Bell, 
  User, 
  UserCheck, 
  ShieldAlert, 
  LogOut, 
  TrendingUp, 
  AlertTriangle,
  Globe
} from "lucide-react";
import { useThemeStore } from "../../store/themeStore";
import { useAuthStore } from "../../store/authStore";
import { useLanguageStore } from "../../store/languageStore";
import Button from "../ui/Button";

export default function TopAppBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useThemeStore();
  const { session, logout, toggleRole } = useAuthStore();
  const { language, setLanguage, t } = useLanguageStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  // Quick mock notifications for demonstration
  const notifications = [
    {
      id: "1",
      title: "Red Storm Warning",
      time: "2 mins ago",
      type: "danger",
      body: "High-intensity rainfall expected. Peak runoff in coastal channels from 2PM."
    },
    {
      id: "2",
      title: "Evacuation Complete",
      time: "15 mins ago",
      type: "success",
      body: "Sector 4 relief shelters have reached 100% dry capacity safely."
    },
    {
      id: "3",
      title: "NDRF Squad Dispatched",
      time: "1 hr ago",
      type: "primary",
      body: "Squad Delta deployed to Lowland Lake bypass with emergency rafts."
    }
  ];

  const handleToggleRole = () => {
    toggleRole();
    // After toggling, redirect to the default portal home
    const nextRole = session.role === "citizen" ? "officer" : "citizen";
    if (nextRole === "officer") {
      navigate("/officer/dashboard");
    } else {
      navigate("/citizen/home");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isLandingPage = location.pathname === "/";
  const isAuthScreen = ["/login", "/register", "/officer/login"].includes(location.pathname);
  const isAuthPage = isLandingPage || isAuthScreen;

  // Function to smooth scroll to section on landing page
  const scrollToSection = (id: string) => {
    if (!isLandingPage) {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#202124]/95 backdrop-blur-md border-b border-[#DADCE0] dark:border-[#3C4043] transition-colors h-16 flex items-center px-4 sm:px-6">
      <div className="flex items-center justify-between w-full">
        {/* Brand Logo */}
        <div 
          onClick={() => {
            if (isLandingPage) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              navigate(session.isAuthenticated ? (session.role === "officer" ? "/officer/dashboard" : "/citizen/home") : "/");
            }
          }} 
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-[#1A73E8] dark:bg-[#8ab4f8] flex items-center justify-center shadow-md shadow-primary-light/20 dark:shadow-none group-hover:scale-105 transition-transform">
            <CloudRain className="w-5.5 h-5.5 text-white dark:text-slate-900" />
          </div>
          <span className="font-sans font-medium text-lg tracking-tight text-slate-800 dark:text-white">
            Monsoon<span className="text-[#1A73E8] dark:text-[#8ab4f8] font-bold">AI</span>
          </span>
        </div>

        {/* LANDING PAGE NAVIGATION LINKS */}
        {isLandingPage && (
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button 
              onClick={() => scrollToSection("features")} 
              className="text-slate-600 dark:text-slate-400 hover:text-[#1A73E8] dark:hover:text-[#8ab4f8] transition-colors cursor-pointer font-sans"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection("interactive-demo")} 
              className="text-slate-600 dark:text-slate-400 hover:text-[#1A73E8] dark:hover:text-[#8ab4f8] transition-colors cursor-pointer font-sans"
            >
              Interactive Demo
            </button>
            <button 
              onClick={() => scrollToSection("checklists")} 
              className="text-slate-600 dark:text-slate-400 hover:text-[#1A73E8] dark:hover:text-[#8ab4f8] transition-colors cursor-pointer font-sans"
            >
              Safety Guides
            </button>
            <button 
              onClick={() => scrollToSection("faq")} 
              className="text-slate-600 dark:text-slate-400 hover:text-[#1A73E8] dark:hover:text-[#8ab4f8] transition-colors cursor-pointer font-sans"
            >
              FAQ
            </button>
          </nav>
        )}

        {/* Dynamic Controls Area */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* LANDING OR AUTHENTICATION RIGHT CONTROLS */}
          {isLandingPage ? (
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label="Toggle visual theme"
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#F1F3F4] dark:bg-[#303134] text-slate-700 dark:text-slate-300 hover:bg-[#E8EAED] dark:hover:bg-[#3c4043] active:scale-95 transition-all mr-1"
              >
                {theme === "light" ? (
                  <Moon className="w-4.5 h-4.5" />
                ) : (
                  <Sun className="w-4.5 h-4.5" />
                )}
              </button>

              {session.isAuthenticated ? (
                <>
                  <Button 
                    onClick={() => navigate(session.role === "officer" ? "/officer/dashboard" : "/citizen/home")}
                    variant="primary"
                    size="sm"
                    className="rounded-full"
                  >
                    Go to Portal
                  </Button>
                  <button
                    onClick={handleLogout}
                    title="Sign Out"
                    className="p-2 text-slate-400 hover:text-danger-light dark:hover:text-danger-dark transition-colors"
                  >
                    <LogOut className="w-4.5 h-4.5" />
                  </button>
                </>
              ) : (
                <>
                  <Button 
                    onClick={() => navigate("/login")}
                    variant="ghost"
                    size="sm"
                    className="text-slate-700 dark:text-slate-200"
                  >
                    Sign In
                  </Button>
                  <Button 
                    onClick={() => navigate("/register")}
                    variant="primary"
                    size="sm"
                    className="rounded-full shadow-sm"
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          ) : isAuthScreen ? (
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label="Toggle visual theme"
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#F1F3F4] dark:bg-[#303134] text-slate-700 dark:text-slate-300 hover:bg-[#E8EAED] dark:hover:bg-[#3c4043] active:scale-95 transition-all"
              >
                {theme === "light" ? (
                  <Moon className="w-4.5 h-4.5" />
                ) : (
                  <Sun className="w-4.5 h-4.5" />
                )}
              </button>
              <Button 
                onClick={() => navigate("/")}
                variant="ghost"
                size="sm"
              >
                Home
              </Button>
            </div>
          ) : (
            // PORTAL PAGE (NOT LANDING, NOT LOGIN/REGISTER)
            <>
              {/* Quick Role-Toggle for Evaluators */}
              <div className="hidden sm:flex items-center bg-[#F8F9FA] dark:bg-[#303134] p-1.5 rounded-full border border-[#DADCE0] dark:border-[#3C4043]">
                <button
                  onClick={handleToggleRole}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full font-medium transition-all ${
                    session.role === "citizen"
                      ? "bg-[#1A73E8] text-white shadow-sm dark:bg-[#8ab4f8] dark:text-slate-900"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  Citizen Mode
                </button>
                <button
                  onClick={handleToggleRole}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full font-medium transition-all ${
                    session.role === "officer"
                      ? "bg-[#202124] text-white dark:bg-slate-100 dark:text-slate-950 shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Officer Mode
                </button>
              </div>
            </>
          )}

          {/* Simple Mobile Mini Role Switcher Icon Button */}
          <button
            onClick={handleToggleRole}
            title={`Switch to ${session.role === "citizen" ? "Officer" : "Citizen"} Mode`}
            className="flex sm:hidden w-9 h-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all"
          >
            {session.role === "citizen" ? (
              <ShieldAlert className="w-4.5 h-4.5 text-orange-500" />
            ) : (
              <UserCheck className="w-4.5 h-4.5 text-primary-light dark:text-primary-dark" />
            )}
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
              title="Change language / भाषा बदला"
              className="w-16 h-9 flex items-center justify-center gap-1 px-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all border border-transparent dark:border-slate-800/40 font-semibold text-xs"
            >
              <Globe className="w-4 h-4 text-slate-500 shrink-0" />
              <span>{language === "en" ? "EN" : language === "hi" ? "हिं" : "मरा"}</span>
            </button>

            {showLanguageDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowLanguageDropdown(false)} 
                />
                <div className="absolute right-0 mt-2.5 w-40 bg-white dark:bg-[#303134] border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl z-50 py-1.5 overflow-hidden">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {t("languageLabel")}
                  </div>
                  <button
                    onClick={() => {
                      setLanguage("en");
                      setShowLanguageDropdown(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-between ${
                      language === "en" ? "text-[#1A73E8] dark:text-[#8ab4f8] font-bold bg-blue-50/50 dark:bg-blue-950/20" : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span>English</span>
                    {language === "en" && <span className="w-1.5 h-1.5 bg-[#1A73E8] dark:bg-[#8ab4f8] rounded-full" />}
                  </button>
                  <button
                    onClick={() => {
                      setLanguage("hi");
                      setShowLanguageDropdown(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-between ${
                      language === "hi" ? "text-[#1A73E8] dark:text-[#8ab4f8] font-bold bg-blue-50/50 dark:bg-blue-950/20" : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span>हिन्दी</span>
                    {language === "hi" && <span className="w-1.5 h-1.5 bg-[#1A73E8] dark:bg-[#8ab4f8] rounded-full" />}
                  </button>
                  <button
                    onClick={() => {
                      setLanguage("mr");
                      setShowLanguageDropdown(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-between ${
                      language === "mr" ? "text-[#1A73E8] dark:text-[#8ab4f8] font-bold bg-blue-50/50 dark:bg-blue-950/20" : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span>मराठी</span>
                    {language === "mr" && <span className="w-1.5 h-1.5 bg-[#1A73E8] dark:bg-[#8ab4f8] rounded-full" />}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Light/Dark Mode Switcher */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle visual theme"
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all border border-transparent dark:border-slate-800/40"
          >
            {theme === "light" ? (
              <Moon className="w-4.5 h-4.5" />
            ) : (
              <Sun className="w-4.5 h-4.5" />
            )}
          </button>

          {/* Notification Droplist (Always active but shows mock items) */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all border border-transparent dark:border-slate-800/40 relative"
            >
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-danger-light dark:bg-danger-dark animate-pulse" />
            </button>

            {showNotifications && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowNotifications(false)} 
                />
                <div className="absolute right-0 mt-2.5 w-80 sm:w-96 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl z-50 py-2.5 overflow-hidden">
                  <div className="px-4 py-2 border-b border-slate-50 dark:border-slate-800/60 flex justify-between items-center">
                    <span className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Bell className="w-4 h-4 text-primary-light dark:text-primary-dark" />
                      Monsoon Bulletins
                    </span>
                    <span className="text-[10px] font-semibold text-danger-light bg-danger-light/10 dark:text-danger-dark dark:bg-danger-dark/10 px-2 py-0.5 rounded-full">
                      3 Active
                    </span>
                  </div>
                  <div className="divide-y divide-slate-50 dark:divide-slate-800/40 max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-3.5 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className={`font-semibold text-xs ${
                            n.type === "danger" ? "text-danger-light dark:text-danger-dark" : 
                            n.type === "success" ? "text-success-light dark:text-success-dark" : "text-primary-light dark:text-primary-dark"
                          }`}>
                            {n.title}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-mono shrink-0">{n.time}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                          {n.body}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 pt-2 pb-0.5 border-t border-slate-50 dark:border-slate-800/60 text-center">
                    <button 
                      onClick={() => {
                        setShowNotifications(false);
                        navigate(session.role === "officer" ? "/officer/incidents" : "/citizen/notifications");
                      }}
                      className="text-xs font-semibold text-primary-light dark:text-primary-dark hover:underline"
                    >
                      See all logs
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* User Logged-in Banner (Only when authenticated) */}
          {session.isAuthenticated && !isAuthPage && (
            <div className="flex items-center gap-2 border-l border-slate-100 dark:border-slate-800 pl-3">
              <div 
                title={`${session.name} (${session.role})`}
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center text-slate-700 dark:text-slate-300 font-display font-bold text-sm uppercase shrink-0 border border-slate-200/40 dark:border-slate-800"
              >
                {session.name ? session.name[0] : "A"}
              </div>
              <button
                onClick={handleLogout}
                title="Log out of application"
                className="hidden md:flex w-8 h-8 items-center justify-center rounded-lg text-slate-400 hover:text-danger-light dark:hover:text-danger-dark transition-colors active:scale-95"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

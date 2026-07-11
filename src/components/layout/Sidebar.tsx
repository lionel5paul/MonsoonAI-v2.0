import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { 
  CITIZEN_ROUTES, 
  OFFICER_ROUTES 
} from "../../app/routes";
import { useAuthStore } from "../../store/authStore";
import { cn } from "../../utils/cn";
import { Shield, Sparkles, User, HelpCircle, LogOut } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { session, logout, toggleRole } = useAuthStore();

  const isCitizen = session.role === "citizen";
  const routes = isCitizen ? CITIZEN_ROUTES : OFFICER_ROUTES;

  // Group routes by category
  const categories = ["Overview", "Safety", "Operations", "Services", "Management", "Account"] as const;
  
  const groupedRoutes = categories.reduce((acc, category) => {
    const categoryRoutes = routes.filter((r) => r.category === category);
    if (categoryRoutes.length > 0) {
      acc.push({ category, items: categoryRoutes });
    }
    return acc;
  }, [] as { category: string; items: typeof routes }[]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Don't show sidebar on public landing pages or login pages
  const isAuthPage = ["/", "/login", "/register", "/officer/login"].includes(location.pathname);
  if (isAuthPage) return null;

  return (
    <aside className="hidden md:flex flex-col w-64 lg:w-72 h-[calc(100vh-4rem)] sticky top-16 bg-white dark:bg-[#202124] border-r border-[#DADCE0] dark:border-[#3C4043] p-4 transition-colors shrink-0 overflow-y-auto">
      {/* Session/Identity Card */}
      <div className="bg-[#F8F9FA] dark:bg-[#303134] border border-[#DADCE0] dark:border-[#3C4043] rounded-2xl p-4 mb-5 flex flex-col gap-2.5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#8ab4f8]/10 dark:text-[#8ab4f8] flex items-center justify-center font-bold text-sm uppercase">
            {session.name ? session.name[0] : "A"}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-xs font-display font-bold text-slate-900 dark:text-white truncate">
              {session.name}
            </h4>
            <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 capitalize bg-[#F1F3F4] dark:bg-[#202124] px-2 py-0.5 rounded-full mt-0.5">
              {session.role === "officer" ? (
                <Shield className="w-2.5 h-2.5 text-[#1E8E3E]" />
              ) : (
                <User className="w-2.5 h-2.5 text-[#1A73E8]" />
              )}
              {session.role} Portal
            </span>
          </div>
        </div>

        {/* Quick Role Toggle button */}
        <button
          id="sidebar-role-toggle"
          onClick={() => {
            toggleRole();
            navigate(session.role === "citizen" ? "/officer/dashboard" : "/citizen/home");
          }}
          className="flex items-center justify-center gap-1.5 w-full bg-white dark:bg-[#202124] border border-[#DADCE0] dark:border-[#3C4043] hover:bg-[#F1F3F4] dark:hover:bg-[#303134] text-[11px] font-semibold text-slate-700 dark:text-slate-300 py-2 rounded-xl transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Switch to {isCitizen ? "Officer" : "Citizen"}
        </button>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 space-y-4">
        {groupedRoutes.map((group) => (
          <div key={group.category} className="space-y-1">
            <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-3.5 mb-1.5 font-mono">
              {group.category}
            </h5>
            <div className="space-y-1">
              {group.items.map((route) => {
                const isActive = location.pathname === route.path;
                const Icon = route.icon;

                return (
                  <button
                    key={route.path}
                    id={`nav-link-${route.name.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => navigate(route.path)}
                    className={cn(
                      "flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all text-left relative group",
                      isActive
                        ? "text-[#1A73E8] dark:text-[#8ab4f8] font-bold bg-[#E8F0FE] dark:bg-[#1A73E8]/15"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-[#F1F3F4] dark:hover:bg-[#303134]"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebarActiveIndicator"
                        className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#1A73E8] dark:bg-[#8ab4f8]"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <Icon
                      className={cn(
                        "w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110 shrink-0",
                        isActive
                          ? "text-[#1A73E8] dark:text-[#8ab4f8] font-bold"
                          : route.path.includes("sos")
                          ? "text-danger-light dark:text-danger-dark"
                          : "text-slate-400 dark:text-slate-500"
                      )}
                    />
                    <span className="truncate">{route.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer Exit Button */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-danger-light dark:hover:text-danger-dark hover:bg-danger-light/5 dark:hover:bg-danger-dark/5 transition-colors"
        >
          <LogOut className="w-4.5 h-4.5 shrink-0" />
          <span>Exit Application</span>
        </button>
      </div>
    </aside>
  );
}

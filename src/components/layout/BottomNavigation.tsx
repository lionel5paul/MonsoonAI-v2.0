import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { 
  Home, 
  Bot, 
  AlertOctagon, 
  MapPin, 
  User, 
  LayoutDashboard, 
  Users, 
  Map, 
  Bell 
} from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { cn } from "../../utils/cn";

export default function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { session } = useAuthStore();

  const isCitizen = session.role === "citizen";

  interface NavTab {
    path: string;
    name: string;
    icon: any;
    isSOS?: boolean;
  }

  // Select the 5 primary navigation tabs for each portal
  const citizenTabs: NavTab[] = [
    { path: "/citizen/home", name: "Home", icon: Home },
    { path: "/citizen/ai-assistant", name: "Assistant", icon: Bot },
    { path: "/citizen/sos", name: "SOS Emergency", icon: AlertOctagon, isSOS: true },
    { path: "/citizen/shelters", name: "Shelters", icon: MapPin },
    { path: "/citizen/profile", name: "Profile", icon: User },
  ];

  const officerTabs: NavTab[] = [
    { path: "/officer/dashboard", name: "Overview", icon: LayoutDashboard },
    { path: "/officer/incidents", name: "Incidents", icon: AlertOctagon },
    { path: "/officer/live-map", name: "Live Map", icon: Map },
    { path: "/officer/rescue-teams", name: "Rescue", icon: Users },
    { path: "/officer/shelters", name: "Shelters", icon: MapPin },
  ];

  const tabs: NavTab[] = isCitizen ? citizenTabs : officerTabs;

  // Don't show bottom navigation on auth pages
  const isAuthPage = ["/", "/login", "/register", "/officer/login"].includes(location.pathname);
  if (isAuthPage) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 pb-safe-bottom shadow-lg">
      <nav className="flex justify-around items-center h-16 px-2">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          const Icon = tab.icon;

          return (
            <button
              key={tab.path}
              id={`tab-${tab.name.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => navigate(tab.path)}
              className="flex flex-col items-center justify-center w-full h-full relative group py-1"
            >
              {/* Highlight background pill for active tab (MD3 style) */}
              <div className="relative flex items-center justify-center w-12 h-8 rounded-full mb-1 transition-all">
                {isActive && (
                  <motion.div
                    layoutId="bottomNavActivePill"
                    className={cn(
                      "absolute inset-0 rounded-full",
                      tab.isSOS 
                        ? "bg-danger-light/10 dark:bg-danger-dark/20" 
                        : "bg-primary-light/10 dark:bg-primary-dark/15"
                    )}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon
                  className={cn(
                    "w-5 h-5 transition-transform duration-200 group-active:scale-90",
                    isActive
                      ? tab.isSOS
                        ? "text-danger-light dark:text-danger-dark w-5.5 h-5.5 font-bold"
                        : "text-primary-light dark:text-primary-dark font-bold"
                      : tab.isSOS
                        ? "text-danger-light/75 dark:text-danger-dark/75 hover:text-danger-light"
                        : "text-slate-400 dark:text-slate-500 hover:text-slate-700"
                  )}
                />
              </div>

              {/* Tab label */}
              <span
                className={cn(
                  "text-[10px] font-medium tracking-tight transition-colors",
                  isActive
                    ? tab.isSOS
                      ? "text-danger-light dark:text-danger-dark font-semibold"
                      : "text-primary-light dark:text-primary-dark font-semibold"
                    : "text-slate-500 dark:text-slate-400"
                )}
              >
                {tab.name}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

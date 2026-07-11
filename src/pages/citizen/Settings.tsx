import { useState } from "react";
import { Settings as SettingsIcon, Sun, Moon, Database, ShieldCheck, HelpCircle, Bell } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useThemeStore } from "../../store/themeStore";

export default function Settings() {
  const { theme, toggleTheme } = useThemeStore();
  
  // Offline download simulation states
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [downloadState, setDownloadState] = useState<"idle" | "loading" | "success">("idle");

  const startOfflineCache = () => {
    setDownloadProgress(0);
    setDownloadState("loading");

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev === null) return 0;
        if (prev >= 100) {
          clearInterval(interval);
          setDownloadState("success");
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <PageHeader
        title="Application Settings"
        description="Configure system preferences, download offline maps, adjust geofencing thresholds, and control notifications."
        icon={SettingsIcon}
      />

      {/* Visual Identity Settings */}
      <Card
        title="App Visual Theme"
        subtitle="Manage dark or eye-safe twilight color palettes"
        className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
      >
        <div className="flex justify-between items-center py-2 text-xs sm:text-sm">
          <div>
            <span className="font-semibold text-slate-800 dark:text-white block">Active Palette</span>
            <p className="text-[11px] text-slate-400 mt-0.5">Toggle default high-contrast light or dark palettes.</p>
          </div>
          <Button
            variant="neutral"
            icon={theme === "light" ? Moon : Sun}
            onClick={toggleTheme}
            className="text-xs"
          >
            Switch to {theme === "light" ? "Dark Mode" : "Light Mode"}
          </Button>
        </div>
      </Card>

      {/* Offline Caching Workspace */}
      <Card
        title="Offline Data Caching"
        subtitle="Cache essential shelter directories and flood geofences for network dropouts"
        className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
      >
        <div className="space-y-4 py-1 text-xs sm:text-sm">
          <p className="text-xs text-slate-500 leading-relaxed">
            In severe storms, mobile networks may fail. Download local topographic maps, emergency shelter phone indexes, and basic AI safety rules directly to your browser storage.
          </p>

          {downloadState === "idle" && (
            <Button
              variant="primary"
              size="sm"
              icon={Database}
              onClick={startOfflineCache}
            >
              Download Offline Sector DB (12.4 MB)
            </Button>
          )}

          {downloadState === "loading" && (
            <div className="space-y-2 max-w-md pt-2">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>Downloading Local Terrain Assets...</span>
                <span className="font-mono text-primary-light font-bold">{downloadProgress}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-primary-light h-full rounded-full transition-all duration-200"
                  style={{ width: `${downloadProgress}%` }}
                />
              </div>
            </div>
          )}

          {downloadState === "success" && (
            <div className="p-3 bg-success-light/10 border border-success-light/20 text-success-light dark:text-success-dark rounded-xl text-xs flex items-center justify-between max-w-md">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                <span>Offline local database fully cached!</span>
              </div>
              <button 
                onClick={() => setDownloadState("idle")} 
                className="text-[10px] uppercase font-mono font-bold hover:underline"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </Card>

      {/* Alert settings */}
      <Card
        title="Location & Broadcast Triggers"
        subtitle="Adjust precision and frequencies"
        className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
      >
        <div className="space-y-4 pt-1 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex justify-between items-center">
            <div>
              <strong className="text-slate-800 dark:text-white">Push Alert Frequencies</strong>
              <p className="text-[10px] text-slate-400">Receive alerts only during severe warnings.</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4.5 h-4.5 rounded text-primary-light focus:ring-primary-light cursor-pointer" />
          </div>

          <div className="flex justify-between items-center pt-2">
            <div>
              <strong className="text-slate-800 dark:text-white">High Precision GPS Geofencing</strong>
              <p className="text-[10px] text-slate-400">Slightly increased battery usage during active alerts.</p>
            </div>
            <input type="checkbox" defaultChecked className="w-4.5 h-4.5 rounded text-primary-light focus:ring-primary-light cursor-pointer" />
          </div>
        </div>
      </Card>
    </div>
  );
}

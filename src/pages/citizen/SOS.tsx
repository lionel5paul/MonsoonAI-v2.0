import { useState, useEffect, useRef } from "react";
import { AlertOctagon, ShieldAlert, Radio, HelpCircle, Navigation, AlertTriangle } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useLanguageStore } from "../../store/languageStore";

export default function SOS() {
  const { t } = useLanguageStore();
  const [sosState, setSosState] = useState<"idle" | "counting" | "broadcasting">("idle");
  const [countdown, setCountdown] = useState(5);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startSOSFlow = () => {
    setCountdown(5);
    setSosState("counting");
  };

  const cancelSOSFlow = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setSosState("idle");
  };

  const stopSOSBroadcast = () => {
    setSosState("idle");
  };

  useEffect(() => {
    if (sosState === "counting") {
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            setSosState("broadcasting");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [sosState]);

  return (
    <div className="space-y-6 max-w-2xl mx-auto px-1 sm:px-0">
      <PageHeader
        title={t("triggerSOS")}
        description="Trigger an immediate high-frequency distress dispatch. Our emergency command center will locate your PWA coordinate beacon."
        icon={AlertOctagon}
      />

      {/* Main SOS Interactive Zone */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm text-center relative overflow-hidden min-h-[380px]">
        
        {/* Animated background rings when broadcasting */}
        {sosState === "broadcasting" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-80 h-80 rounded-full border border-danger-light/15 dark:border-danger-dark/15 animate-ping absolute" />
            <div className="w-[450px] h-[450px] rounded-full border border-danger-light/10 dark:border-danger-dark/10 animate-ping absolute [animation-delay:0.5s]" />
            <div className="w-[600px] h-[600px] rounded-full border border-danger-light/5 dark:border-danger-dark/5 animate-ping absolute [animation-delay:1s]" />
          </div>
        )}

        {sosState === "idle" && (
          <div className="space-y-6 max-w-md flex flex-col items-center">
            {/* The Huge Button */}
            <button
              onClick={startSOSFlow}
              className="w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-danger-light hover:bg-danger-light/95 dark:bg-danger-dark text-white font-display font-black tracking-widest text-lg flex flex-col items-center justify-center gap-1.5 shadow-xl shadow-danger-light/30 dark:shadow-none hover:scale-105 active:scale-95 transition-all outline-none cursor-pointer"
            >
              <ShieldAlert className="w-10 h-10 sm:w-12 sm:h-12 animate-pulse" />
              <span>SOS</span>
            </button>
            
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed px-4">
              Press and hold or tap to begin dispatch. Clicking starts a <strong>5-second emergency safety delay</strong> to prevent accidental triggers.
            </p>
          </div>
        )}

        {sosState === "counting" && (
          <div className="space-y-6 max-w-sm flex flex-col items-center">
            <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center">
              {/* Spinning outline countdown container */}
              <div className="absolute inset-0 rounded-full border-4 border-slate-100 dark:border-slate-800" />
              <div className="absolute inset-0 rounded-full border-4 border-danger-light dark:border-danger-dark border-t-transparent animate-spin" />
              
              <span className="text-4xl sm:text-5xl font-display font-black text-danger-light dark:text-danger-dark">
                {countdown}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-base sm:text-lg text-slate-800 dark:text-white">Connecting Rescue Frequencies...</h3>
              <p className="text-xs text-slate-500">Transmitting to NDRF Disaster Control Room in {countdown} seconds.</p>
            </div>

            <Button
              variant="neutral"
              onClick={cancelSOSFlow}
              icon={HelpCircle}
              className="font-semibold shadow-sm border border-slate-200 w-full sm:w-auto"
            >
              Cancel Distress Order
            </Button>
          </div>
        )}

        {sosState === "broadcasting" && (
          <div className="space-y-6 max-w-sm z-10 flex flex-col items-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-danger-light/10 text-danger-light dark:bg-danger-dark/10 dark:text-danger-dark flex items-center justify-center mx-auto animate-bounce">
              <Radio className="w-10 h-10 sm:w-12 sm:h-12" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-danger-light/15 text-danger-light dark:bg-danger-dark/20 dark:text-danger-dark text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-widest animate-pulse">
                <ShieldAlert className="w-3.5 h-3.5" />
                {t("sosActiveAlert")}
              </div>
              <p className="text-xs text-slate-500">{t("beaconTransmitting")}</p>
            </div>

            {/* Mock Coordinates Feed */}
            <div className="bg-slate-50 dark:bg-slate-950/60 rounded-2xl p-4 border border-slate-150 dark:border-slate-800 text-left font-mono text-xs space-y-2 w-full">
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">GEOLOC STATUS:</span>
                <span className="text-success-light font-bold">TRANSMITTING</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">LAT / LNG:</span>
                <span className="text-slate-800 dark:text-slate-200">{t("gpsCoordinatesLocked")}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">STATUS:</span>
                <span className="text-[#1A73E8] dark:text-[#8ab4f8] font-semibold">{t("rescueDispatched")}</span>
              </div>
            </div>

            <Button
              variant="danger"
              onClick={stopSOSBroadcast}
              fullWidth
              className="rounded-full"
            >
              {t("cancelSOS")}
            </Button>
          </div>
        )}
      </div>

      {/* Safety Instructions */}
      <Card
        title="Distress Call Instructions"
        subtitle="When should you trigger an active beacon?"
        className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
      >
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-warning-light shrink-0 mt-0.5" />
            <span>Use exclusively when immediate life or physical safety is threatened by structural failure, extreme inundation entrapment, or medical emergencies.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Navigation className="w-4 h-4 text-primary-light shrink-0 mt-0.5" />
            <span>Ensure you stay in your highest accessible structural elevation point (e.g., roof terraces, high shelves) once broadcasting starts. Do not attempt to wade through moving debris fields.</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

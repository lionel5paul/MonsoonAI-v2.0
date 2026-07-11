import { useNavigate } from "react-router-dom";
import { 
  Home as HomeIcon, 
  AlertOctagon, 
  PlusCircle, 
  Bot, 
  CloudSun, 
  ArrowRight, 
  MapPin, 
  Wind, 
  Droplet
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { useAuthStore } from "../../store/authStore";
import { useLanguageStore } from "../../store/languageStore";

export default function Home() {
  const navigate = useNavigate();
  const { session } = useAuthStore();
  const { t } = useLanguageStore();

  return (
    <div className="space-y-6 px-1 sm:px-0">
      <PageHeader
        title={`${t("welcome")}, ${session.name || t("resident")}`}
        description={t("preparednessCockpit")}
        icon={HomeIcon}
        actions={
          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              variant="danger"
              size="sm"
              className="flex-1 sm:flex-initial"
              icon={AlertOctagon}
              onClick={() => navigate("/citizen/sos")}
            >
              {t("triggerSOS")}
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="flex-1 sm:flex-initial"
              icon={PlusCircle}
              onClick={() => navigate("/citizen/report")}
            >
              {t("reportHazard")}
            </Button>
          </div>
        }
      />
      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Weather Quick Widget */}
        <Card
          hoverable
          title={t("precipitationIndex")}
          subtitle="Mumbai Rainfall Telemetry"
          headerActions={
            <Button 
              variant="ghost" 
              size="sm" 
              icon={ArrowRight} 
              iconPosition="right"
              onClick={() => navigate("/citizen/weather")}
            >
              {t("detailed")}
            </Button>
          }
        >
          <div className="flex items-center gap-4 py-2">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-500 flex items-center justify-center shrink-0">
              <CloudSun className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xl sm:text-2xl font-display font-black tracking-tight text-slate-900 dark:text-white truncate">
                42.5 mm
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {t("precipitationHour")}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-50 dark:border-slate-800/60 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="truncate">{t("windSpeed")}: <strong>18 km/h</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Droplet className="w-4 h-4 text-blue-400 shrink-0" />
              <span className="truncate">{t("humidity")}: <strong>94%</strong></span>
            </div>
          </div>
        </Card>

        {/* Preparedness Checklist Quick Progress */}
        <Card
          hoverable
          title={t("familyPreparedness")}
          subtitle="Household emergency dry-box status"
          headerActions={
            <Button 
              variant="ghost" 
              size="sm" 
              icon={ArrowRight} 
              iconPosition="right"
              onClick={() => navigate("/citizen/checklist")}
            >
              {t("updateChecklist")}
            </Button>
          }
        >
          <div className="space-y-4 py-1">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>{t("overallCompletion")}</span>
              <span className="text-success-light dark:text-success-dark">60% {t("done")}</span>
            </div>
            
            {/* Custom high-contrast progress bar */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
              <div 
                className="bg-success-light dark:bg-success-dark h-full rounded-full transition-all duration-500"
                style={{ width: "60%" }}
              />
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              You have ticked off 3 of 5 survival items. Missing: <strong>Powerbank checklist</strong> and <strong>Medical packet verification</strong>.
            </p>
          </div>
        </Card>

        {/* AI Safety Advice Streamer Quick Launcher */}
        <Card
          hoverable
          title={t("aiAssistant")}
          subtitle="Gemini AI 2.4 Advisor"
          headerActions={
            <Button 
              variant="ghost" 
              size="sm" 
              icon={ArrowRight} 
              iconPosition="right"
              onClick={() => navigate("/citizen/ai-assistant")}
            >
              {t("chatNow")}
            </Button>
          }
        >
          <div className="space-y-3 py-1">
            <div className="flex items-start gap-2.5 bg-primary-light/5 dark:bg-primary-dark/5 p-3 rounded-2xl border border-primary-light/10 dark:border-primary-dark/10">
              <Bot className="w-4.5 h-4.5 text-primary-light dark:text-primary-dark shrink-0 mt-0.5" />
              <div className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Live Advice:</strong> &ldquo;Water inflows in low-lying channels are predicted to rise by 15% from high tides. Secure high-shelve valuables now.&rdquo;
              </div>
            </div>
            
            <p className="text-[10px] sm:text-[11px] text-slate-400 dark:text-slate-500">
              Ask Gemini AI about local flood precautions, backup power setups, or family medical packet emergency lists.
            </p>
          </div>
        </Card>
      </div>

      {/* Grid Row 2: Secondary Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Nearby Shelters Tracker Card */}
        <Card
          title={t("safeShelterNav")}
          subtitle={t("closestCamps")}
          headerActions={
            <Button 
              variant="ghost" 
              size="sm" 
              icon={ArrowRight} 
              iconPosition="right"
              onClick={() => navigate("/citizen/shelters")}
            >
              {t("shelters")}
            </Button>
          }
        >
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex justify-between items-center p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-4 h-4 text-danger-light shrink-0" />
                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">St. Mary Relief Camp</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full shrink-0">0.8 km</span>
            </div>
            <div className="flex justify-between items-center p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-4 h-4 text-warning-light shrink-0" />
                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">Sector 4 Safe School</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full shrink-0">1.5 km</span>
            </div>
          </div>
        </Card>

        {/* Live Risk Alerts Bulletin */}
        <Card
          title={t("emergencyAlerts")}
          subtitle="Official bulletins from Disaster Control"
          headerActions={
            <Button 
              variant="ghost" 
              size="sm" 
              icon={ArrowRight} 
              iconPosition="right"
              onClick={() => navigate("/citizen/notifications")}
            >
              {t("alerts")}
            </Button>
          }
        >
          <div className="space-y-3.5">
            <div className="p-3 bg-danger-light/5 border-l-4 border-l-danger-light rounded-r-xl">
              <h5 className="font-bold text-xs text-danger-light dark:text-danger-dark">High-Risk Evacuation Order (Zone B)</h5>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-normal">
                All citizens inside the coastal geofence lines must relocate to St. Mary Shelter by 4PM.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

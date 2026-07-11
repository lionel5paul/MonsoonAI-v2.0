import { useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  AlertOctagon, 
  Users, 
  ShieldAlert, 
  MapPin, 
  Sparkles, 
  TrendingUp, 
  PhoneCall,
  ShieldCheck
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function Dashboard() {
  const navigate = useNavigate();

  const metrics = [
    { label: "Active Distress SOS", value: "3", desc: "Blink beacon signals", icon: AlertOctagon, color: "text-danger-light bg-danger-light/10 dark:text-danger-dark animate-pulse" },
    { label: "Dispatched Squads", value: "14", desc: "NDRF watercraft units", icon: Users, color: "text-primary-light bg-primary-light/10 dark:text-primary-dark" },
    { label: "Operational Shelters", value: "4", desc: "Active relief camps", icon: MapPin, color: "text-success-light bg-success-light/10 dark:text-success-dark" },
    { label: "Runoff Spill Rate", value: "890 cu/s", desc: "Rising 12% per hour", icon: TrendingUp, color: "text-amber-500 bg-amber-500/10" }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Disaster Operations Cockpit"
        description="Unified civil command center. Monitor real-time distress beacons, coordinate rescue deployments, and allocate relief resources."
        icon={LayoutDashboard}
        actions={
          <Button
            variant="danger"
            size="sm"
            icon={ShieldAlert}
            onClick={() => navigate("/officer/incidents")}
          >
            Review Active Distress
          </Button>
        }
      />

      {/* Bento Grid Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => {
          const IconComp = m.icon;
          return (
            <Card key={i} hoverable className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${m.color}`}>
                  <IconComp className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">{m.label}</span>
                  <div className="text-2xl font-display font-black text-slate-800 dark:text-white mt-0.5">{m.value}</div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{m.desc}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Distress Signals Table Card */}
        <Card
          className="lg:col-span-2 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          title="Active Distress Log (Awaiting Dispatch)"
          subtitle="Real-time coordinate pings from Citizen SOS"
          headerActions={
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate("/officer/incidents")}
            >
              See Logs
            </Button>
          }
        >
          <div className="space-y-3.5 pt-2">
            <div className="p-3.5 bg-danger-light/5 border-l-4 border-l-danger-light rounded-r-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs sm:text-sm text-slate-800 dark:text-white">ID #2094 - 4 Individuals Trapped</span>
                  <span className="text-[10px] font-mono text-danger-light bg-danger-light/10 px-2 py-0.5 rounded-full font-bold animate-pulse">URGENT</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                  Location: Sector 5 Lower Embankment. Terrace waterlogging reached 1.4m.
                </p>
                <div className="text-[10px] text-slate-400 font-mono">GPS: 19.0762° N, 72.8773° E | Requested 5m ago</div>
              </div>
              <Button variant="danger" size="sm" icon={PhoneCall}>
                Dispatch Boat
              </Button>
            </div>

            <div className="p-3.5 bg-slate-50 dark:bg-slate-950/40 border-l-4 border-l-slate-400 rounded-r-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-100 dark:border-slate-800/60">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs sm:text-sm text-slate-800 dark:text-white">ID #2092 - Medical Evacuation</span>
                  <span className="text-[10px] font-mono text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">STANDBY</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                  Location: Block 4 Road Intersection. Heart patient requiring dry-shelter.
                </p>
                <div className="text-[10px] text-slate-400 font-mono">GPS: 19.0824° N, 72.8890° E | Requested 15m ago</div>
              </div>
              <Button variant="primary" size="sm" icon={Users}>
                Deploy Medic
              </Button>
            </div>
          </div>
        </Card>

        {/* AI Insight Advisory Panel */}
        <Card
          className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          title="Gemini Command Advisory"
          subtitle="Automated hazard prediction model"
          headerActions={
            <Button 
              variant="ghost" 
              size="sm" 
              icon={Sparkles}
              onClick={() => navigate("/officer/ai-insights")}
            >
              More
            </Button>
          }
        >
          <div className="space-y-4 pt-1 text-xs">
            <div className="p-3 bg-primary-light/5 dark:bg-primary-dark/5 rounded-2xl border border-primary-light/10 dark:border-primary-dark/10 leading-relaxed text-slate-600 dark:text-slate-300">
              <strong>Risk Projection:</strong> Rainfall curves indicate Vaitarna Reservoir gate discharge will cause low-channel flash overflows by 4:15 PM. Recommend proactive evacuations in Sector 5 immediately.
            </div>

            <div className="flex items-center gap-2 text-success-light bg-success-light/10 px-3 py-2.5 rounded-xl border border-success-light/15 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Silt block levels are normal in East Bypass.</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

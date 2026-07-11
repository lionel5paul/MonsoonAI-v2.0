import { Bell, Info, ShieldAlert, AlertTriangle, CheckCircle2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";

interface OfficialNotification {
  id: string;
  type: "warning" | "alert" | "info" | "success";
  title: string;
  source: string;
  time: string;
  message: string;
}

export default function Notifications() {
  const alerts: OfficialNotification[] = [
    {
      id: "1",
      type: "alert",
      title: "Immediate High-Precipitation Flood Warning",
      source: "District Disaster Management Center",
      time: "10 mins ago",
      message: "Weather stations recorded 64mm rain in 45 mins. Rising waters observed in low channels. All ground floor citizens in Zone B are strongly advised to evacuate immediately."
    },
    {
      id: "2",
      type: "warning",
      title: "Sluice Gate discharge notification",
      source: "Silt & Water Discharge Controller",
      time: "2 hours ago",
      message: "Reservoir level reached 92%. Controlled discharge from Sluice gates 2 and 4 commencing at 3PM. Inflow velocities will increase in Saraswati Creek."
    },
    {
      id: "3",
      type: "success",
      title: "Wadala Relief Shelters Stocked",
      source: "Civil Shelter Management",
      time: "4 hours ago",
      message: "St. Mary Municipal camp completed bulk inventory restocking. 400x infant formulas, 1000x rehydration packets, and auxiliary power supplies are confirmed on-premise."
    },
    {
      id: "4",
      type: "info",
      title: "Auxiliary High-Frequency Radio Backup",
      source: "Telecommunications Authority",
      time: "1 day ago",
      message: "In the event of cell-tower down events, citizens can monitor civil guidelines on auxiliary FM Frequency 104.2 MHz or VHF Channel 16."
    }
  ];

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <PageHeader
        title="Official Broadcast Alerts"
        description="Official disaster management warnings, evacuation protocols, meteorological bulletins, and municipal operations updates."
        icon={Bell}
      />

      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card
            key={alert.id}
            id={`alert-card-${alert.id}`}
            variant="default"
            className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          >
            <div className="flex items-start gap-4">
              {/* Type Indicator Icon */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                alert.type === "alert" 
                  ? "bg-danger-light/10 text-danger-light dark:bg-danger-dark/15 dark:text-danger-dark"
                  : alert.type === "warning"
                  ? "bg-warn-light/10 text-warn-light dark:bg-warn-dark/15 dark:text-warn-dark"
                  : alert.type === "success"
                  ? "bg-success-light/10 text-success-light dark:bg-success-dark/15 dark:text-success-dark"
                  : "bg-primary-light/10 text-primary-light dark:bg-primary-dark/15 dark:text-primary-dark"
              }`}>
                {alert.type === "alert" && <ShieldAlert className="w-5 h-5" />}
                {alert.type === "warning" && <AlertTriangle className="w-5 h-5" />}
                {alert.type === "success" && <CheckCircle2 className="w-5 h-5" />}
                {alert.type === "info" && <Info className="w-5 h-5" />}
              </div>

              {/* Text Area */}
              <div className="space-y-1 flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="font-display font-bold text-sm sm:text-base text-slate-800 dark:text-white">
                    {alert.title}
                  </h4>
                  <span className="text-[10px] font-mono text-slate-400 shrink-0">{alert.time}</span>
                </div>
                
                <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                  {alert.source}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                  {alert.message}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

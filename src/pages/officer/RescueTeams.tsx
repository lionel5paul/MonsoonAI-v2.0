import { useState } from "react";
import { Users, Shield, Phone, Radio, HelpCircle, UserPlus, Sparkles } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

interface RescueSquad {
  id: string;
  name: string;
  leader: string;
  members: number;
  vessels: number;
  status: "dispatched" | "standby" | "rest";
  sector: string;
  contact: string;
}

export default function RescueTeams() {
  const [squads, setSquads] = useState<RescueSquad[]>([
    { id: "SQ-ALPHA", name: "NDRF Watercraft Squad Alpha", leader: "Inspector S. Kumar", members: 6, vessels: 2, status: "dispatched", sector: "Sector 5 (Lower)", contact: "+91 91100 88771" },
    { id: "SQ-BETA", name: "NDRF Flood Medic Team Beta", leader: "Dr. Anjali Mehta", members: 4, vessels: 1, status: "standby", sector: "Sector 2 Base", contact: "+91 91100 88772" },
    { id: "SQ-GAMMA", name: "Civil Air Patrol Helo-Squad", leader: "Wing Cmdr. Vyas", members: 3, vessels: 1, status: "standby", sector: "Airport Terminal 1", contact: "+91 91100 88773" },
    { id: "SQ-DELTA", name: "Sewerage Silt clearance Crew", leader: "Supervisor Ramesh", members: 12, vessels: 0, status: "rest", sector: "Dadar Hub", contact: "+91 91100 88774" }
  ]);

  const toggleStatus = (id: string) => {
    setSquads((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const nextStatus = s.status === "standby" ? "dispatched" : s.status === "dispatched" ? "standby" : "standby";
          return { ...s, status: nextStatus };
        }
        return s;
      })
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="NDRF Rescue Teams & Deployment"
        description="Verify roster status, allocate waterproof lifeboats, and manage real-time communication channels for personnel."
        icon={Users}
        actions={
          <Button variant="neutral" size="sm" icon={UserPlus}>
            Register Squad
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {squads.map((s) => (
          <Card
            key={s.id}
            id={`squad-card-${s.id}`}
            title={s.name}
            subtitle={`Squad Leader: ${s.leader}`}
            className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
            headerActions={
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                s.status === "dispatched" 
                  ? "bg-danger-light/10 text-danger-light" 
                  : s.status === "standby" 
                  ? "bg-success-light/10 text-success-light dark:bg-success-dark/10 dark:text-success-dark" 
                  : "bg-slate-100 dark:bg-slate-800 text-slate-400"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${
                  s.status === "dispatched" ? "bg-danger-light" : s.status === "standby" ? "bg-success-light" : "bg-slate-400"
                }`} />
                {s.status}
              </span>
            }
            footer={
              <div className="flex w-full justify-between items-center text-xs">
                <a href={`tel:${s.contact}`} className="flex items-center gap-1.5 text-slate-500 font-medium hover:underline">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Radio Code: {s.id}</span>
                </a>
                <Button
                  variant={s.status === "standby" ? "danger" : "neutral"}
                  size="sm"
                  onClick={() => toggleStatus(s.id)}
                >
                  {s.status === "standby" ? "Dispatch to Coordinate" : s.status === "dispatched" ? "Recall to Base" : "Set Standby"}
                </Button>
              </div>
            }
          >
            <div className="grid grid-cols-3 gap-4 pt-1 pb-2 text-center text-xs">
              <div className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/40">
                <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Personnel</span>
                <span className="font-display font-black text-slate-800 dark:text-white">{s.members} soldiers</span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/40">
                <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Watercraft</span>
                <span className="font-display font-black text-slate-800 dark:text-white">{s.vessels} rafts</span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/40">
                <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Deploy Area</span>
                <span className="font-display font-semibold text-slate-700 dark:text-slate-300 truncate block">{s.sector}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { useState } from "react";
import { AlertOctagon, ShieldCheck, Navigation, Trash, Filter, RefreshCw, Send, Check } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

interface Incident {
  id: string;
  reporter: string;
  category: "flooding" | "tree" | "power" | "medical";
  severity: "high" | "medium" | "low";
  location: string;
  coords: string;
  details: string;
  status: "pending" | "dispatched" | "resolved";
}

export default function Incidents() {
  const [incidents, setIncidents] = useState<Incident[]>([
    { id: "1024", reporter: "Alex Mercer (Citizen)", category: "flooding", severity: "high", location: "Sector 5 Lower Embankment", coords: "19.0762° N, 72.8773° E", details: "Terrace inundation water reached 1.4m. 4 individuals trapped on balcony with active medical prescription needs.", status: "pending" },
    { id: "1025", reporter: "Preeti Sinha (Citizen)", category: "tree", severity: "medium", location: "A-Block Road Intersection", coords: "19.0820° N, 72.8910° E", details: "Uprooted coconut tree completely blocking outbound ambulance lane. Drainage backing up.", status: "dispatched" },
    { id: "1026", reporter: "Officer Singh (Personnel)", category: "power", severity: "high", location: "Wadala Grid Substation", coords: "19.0711° N, 72.8642° E", details: "Severe grid feeder flashover due to overhead cable water logged. Power shutoff executed.", status: "resolved" },
    { id: "1027", reporter: "Karan Johar (Citizen)", category: "medical", severity: "low", location: "H-Block Flat 402", coords: "19.0881° N, 72.8990° E", details: "Elderly resident requires dry-food ration and basic oxygen kit swap.", status: "pending" }
  ]);

  const handleDispatch = (id: string) => {
    setIncidents((prev) =>
      prev.map((inc) => (inc.id === id ? { ...inc, status: "dispatched" } : inc))
    );
  };

  const handleResolve = (id: string) => {
    setIncidents((prev) =>
      prev.map((inc) => (inc.id === id ? { ...inc, status: "resolved" } : inc))
    );
  };

  const [filter, setFilter] = useState<"all" | "pending" | "dispatched" | "resolved">("all");

  const filteredIncidents = filter === "all" 
    ? incidents 
    : incidents.filter(i => i.status === filter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Distress & Hazard Triage"
        description="Fulfill incoming citizen distress signals, dispatch rescue machinery, and mark electrical/debris hazards resolved."
        icon={AlertOctagon}
        actions={
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/40">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "all" ? "bg-white dark:bg-slate-900 shadow-sm text-slate-800 dark:text-white" : "text-slate-500"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("pending")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "pending" ? "bg-white dark:bg-slate-900 shadow-sm text-danger-light" : "text-slate-500"
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter("dispatched")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "dispatched" ? "bg-white dark:bg-slate-900 shadow-sm text-primary-light" : "text-slate-500"
              }`}
            >
              Dispatched
            </button>
          </div>
        }
      />

      <div className="space-y-4">
        {filteredIncidents.map((inc) => (
          <Card
            key={inc.id}
            id={`incident-row-${inc.id}`}
            title={
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-400">#{inc.id}</span>
                <span className="capitalize">{inc.category} Alert</span>
              </div>
            }
            subtitle={`Filed by: ${inc.reporter}`}
            className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
            headerActions={
              <div className="flex items-center gap-2">
                {/* Gravity Badge */}
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  inc.severity === "high" 
                    ? "bg-danger-light/10 text-danger-light" 
                    : inc.severity === "medium"
                    ? "bg-warn-light/10 text-warn-light"
                    : "bg-success-light/10 text-success-light"
                }`}>
                  {inc.severity} Gravity
                </span>

                {/* Status Badge */}
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  inc.status === "resolved"
                    ? "bg-success-light/10 text-success-light"
                    : inc.status === "dispatched"
                    ? "bg-primary-light/10 text-primary-light"
                    : "bg-danger-light/10 text-danger-light animate-pulse"
                }`}>
                  {inc.status}
                </span>
              </div>
            }
            footer={
              <div className="flex w-full justify-between items-center text-xs">
                <span className="font-mono text-slate-400 font-bold flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5" />
                  {inc.location} ({inc.coords})
                </span>
                <div className="flex gap-2">
                  {inc.status === "pending" && (
                    <Button
                      variant="primary"
                      size="sm"
                      icon={Send}
                      onClick={() => handleDispatch(inc.id)}
                    >
                      Dispatch NDRF Squad
                    </Button>
                  )}
                  {inc.status === "dispatched" && (
                    <Button
                      variant="success"
                      size="sm"
                      icon={Check}
                      onClick={() => handleResolve(inc.id)}
                    >
                      Mark Resolved
                    </Button>
                  )}
                  {inc.status === "resolved" && (
                    <span className="text-success-light dark:text-success-dark font-semibold flex items-center gap-1 p-2 bg-success-light/5 rounded-xl border border-success-light/10">
                      <ShieldCheck className="w-4 h-4" /> Operations Closed
                    </span>
                  )}
                </div>
              </div>
            }
          >
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
              {inc.details}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}

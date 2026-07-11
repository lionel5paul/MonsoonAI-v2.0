import { useState } from "react";
import { MapPin, Plus, ShieldCheck, Heart, AlertOctagon, HelpCircle, ArrowRight } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

interface OfficerShelter {
  id: string;
  name: string;
  capacityMax: number;
  capacityUsed: number;
  infantFormula: number;
  waterTanks: number;
  status: "normal" | "critical" | "overflow";
}

export default function ShelterManagement() {
  const [shelters, setShelters] = useState<OfficerShelter[]>([
    { id: "S1", name: "St. Mary Municipal School Camp", capacityMax: 500, capacityUsed: 340, infantFormula: 120, waterTanks: 4, status: "normal" },
    { id: "S2", name: "Community Civic Center Hall", capacityMax: 200, capacityUsed: 198, infantFormula: 15, waterTanks: 1, status: "overflow" },
    { id: "S3", name: "Central Railway Stadium Camp", capacityMax: 400, capacityUsed: 120, infantFormula: 340, waterTanks: 8, status: "normal" }
  ]);

  const handleAdjustCapacity = (id: string, amount: number) => {
    setShelters((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const nextUsed = Math.min(s.capacityMax, Math.max(0, s.capacityUsed + amount));
          const pct = (nextUsed / s.capacityMax) * 100;
          const status = pct >= 95 ? "overflow" : pct >= 80 ? "critical" : "normal";
          return { ...s, capacityUsed: nextUsed, status };
        }
        return s;
      })
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Relief Shelter Resource Management"
        description="Allocate municipal dry-ration reserves, adjust available bed buffers, and process emergency infant formula requests."
        icon={MapPin}
        actions={
          <Button variant="neutral" size="sm" icon={Plus}>
            De-novo Shelter Setup
          </Button>
        }
      />

      <div className="space-y-6">
        {shelters.map((s) => {
          const usedPct = Math.round((s.capacityUsed / s.capacityMax) * 100);
          return (
            <Card
              key={s.id}
              id={`mgmt-shelter-${s.id}`}
              title={s.name}
              subtitle={`Camp Sector Code: #${s.id}`}
              className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
              headerActions={
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  s.status === "normal"
                    ? "bg-success-light/10 text-success-light dark:bg-success-dark/10"
                    : s.status === "critical"
                    ? "bg-warn-light/10 text-warn-light"
                    : "bg-danger-light/10 text-danger-light animate-pulse"
                }`}>
                  {s.status} Capacity State
                </span>
              }
              footer={
                <div className="flex w-full justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono">Capacity Ratio: {usedPct}%</span>
                  <div className="flex gap-2">
                    <Button
                      variant="neutral"
                      size="sm"
                      onClick={() => handleAdjustCapacity(s.id, -10)}
                    >
                      Deduct 10 Beds
                    </Button>
                    <Button
                      variant="neutral"
                      size="sm"
                      onClick={() => handleAdjustCapacity(s.id, 10)}
                    >
                      Add 10 Beds
                    </Button>
                  </div>
                </div>
              }
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1 pb-2 text-xs">
                
                {/* Capacity visualization slider */}
                <div className="space-y-2 col-span-1">
                  <div className="flex justify-between font-semibold">
                    <span>Bed Allotments</span>
                    <span className="font-mono">{s.capacityUsed} / {s.capacityMax}</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        usedPct >= 95 ? "bg-danger-light" : usedPct >= 80 ? "bg-warn-light" : "bg-success-light"
                      }`}
                      style={{ width: `${usedPct}%` }}
                    />
                  </div>
                </div>

                {/* Supply 1: Infant Formula */}
                <div className="p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800/40 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Infant Formula</span>
                    <div className="text-base font-display font-black text-slate-800 dark:text-white mt-0.5">{s.infantFormula} cans</div>
                  </div>
                  {s.infantFormula < 50 && (
                    <span className="text-[9px] font-bold text-danger-light bg-danger-light/10 px-2 py-0.5 rounded-full uppercase animate-pulse">Low Stock</span>
                  )}
                </div>

                {/* Supply 2: Fresh Water tanks */}
                <div className="p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800/40 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Potable Tanks</span>
                    <div className="text-base font-display font-black text-slate-800 dark:text-white mt-0.5">{s.waterTanks} units</div>
                  </div>
                  {s.waterTanks <= 2 && (
                    <span className="text-[9px] font-bold text-danger-light bg-danger-light/10 px-2 py-0.5 rounded-full uppercase animate-pulse font-mono">Restock</span>
                  )}
                </div>

              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

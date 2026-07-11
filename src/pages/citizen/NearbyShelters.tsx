import { useState } from "react";
import { MapPin, Search, Filter, ShieldCheck, HeartPulse, ShieldAlert, ArrowRight, Phone } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

interface Shelter {
  id: string;
  name: string;
  address: string;
  distance: string;
  capacityUsed: number;
  capacityMax: number;
  status: "open" | "filled" | "closed";
  phone: string;
  hasMedical: boolean;
  hasMeals: boolean;
}

export default function NearbyShelters() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMedical, setFilterMedical] = useState(false);

  const shelters: Shelter[] = [
    { id: "1", name: "St. Mary Municipal School Camp", address: "Sector 4 Outer Bypass, Wadala", distance: "0.8 km", capacityUsed: 340, capacityMax: 500, status: "open", phone: "+91 98200 12345", hasMedical: true, hasMeals: true },
    { id: "2", name: "Community Civic Center Hall", address: "A-Block Metro Junction, Dadar", distance: "1.5 km", capacityUsed: 198, capacityMax: 200, status: "filled", phone: "+91 98200 67890", hasMedical: true, hasMeals: true },
    { id: "3", name: "Central Railway Stadium Camp", address: "G-Block Playground Lane", distance: "2.3 km", capacityUsed: 120, capacityMax: 400, status: "open", phone: "+91 98200 44556", hasMedical: false, hasMeals: true },
    { id: "4", name: "St. Ignatius Academy Hall", address: "Hilltop Lane, Kurla West", distance: "3.1 km", capacityUsed: 0, capacityMax: 300, status: "closed", phone: "+91 98200 22110", hasMedical: false, hasMeals: false }
  ];

  const filteredShelters = shelters.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMedical = !filterMedical || s.hasMedical;
    return matchesSearch && matchesMedical;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Emergency Safe Havens"
        description="Locate nearby open disaster relief camps, review remaining live capacity buffers, and fetch routing details."
        icon={MapPin}
      />

      {/* Control Filters Area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 p-4 rounded-2xl">
        {/* Search Bar */}
        <div className="relative md:col-span-2">
          <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search relief shelters by name, sector, or landmark..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light bg-transparent dark:border-slate-800 dark:text-white"
          />
        </div>

        {/* Medical filter toggle */}
        <button
          onClick={() => setFilterMedical(!filterMedical)}
          className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all select-none active:scale-95 ${
            filterMedical
              ? "bg-primary-light/15 border-primary-light text-primary-light dark:bg-primary-dark/20 dark:text-primary-dark"
              : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
          }`}
        >
          <HeartPulse className="w-4 h-4" />
          <span>Has Live Medical Ward</span>
        </button>
      </div>

      {/* Shelters Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredShelters.map((s) => {
          const usedPct = Math.round((s.capacityUsed / s.capacityMax) * 100);
          return (
            <Card
              key={s.id}
              title={s.name}
              subtitle={s.address}
              className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
              headerActions={
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  s.status === "open" 
                    ? "bg-success-light/10 text-success-light dark:bg-success-dark/10 dark:text-success-dark" 
                    : s.status === "filled" 
                    ? "bg-warn-light/10 text-warn-light" 
                    : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    s.status === "open" ? "bg-success-light" : s.status === "filled" ? "bg-warn-light" : "bg-slate-400"
                  }`} />
                  {s.status}
                </span>
              }
              footer={
                <div className="flex w-full justify-between items-center text-xs">
                  <a href={`tel:${s.phone}`} className="flex items-center gap-1.5 text-slate-500 font-medium hover:underline">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{s.phone}</span>
                  </a>
                  <Button variant="primary" size="sm" icon={ArrowRight} iconPosition="right">
                    Directions ({s.distance})
                  </Button>
                </div>
              }
            >
              <div className="space-y-4 pt-1">
                {/* Capacity Progress Bar (Only render when open or filled) */}
                {s.status !== "closed" ? (
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-slate-500">Live Lodging Cap:</span>
                      <span className={usedPct >= 95 ? "text-danger-light" : usedPct >= 75 ? "text-warn-light" : "text-success-light"}>
                        {s.capacityUsed} / {s.capacityMax} beds ({usedPct}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          usedPct >= 95 
                            ? "bg-danger-light" 
                            : usedPct >= 75 
                            ? "bg-warn-light" 
                            : "bg-success-light"
                        }`}
                        style={{ width: `${usedPct}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800/40 text-xs text-slate-400 leading-relaxed flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>This center is currently deactivated or designated as an offline storage reserve.</span>
                  </div>
                )}

                {/* Amenities checklist icons */}
                <div className="flex gap-4 pt-1 text-xs text-slate-500 dark:text-slate-400 font-medium font-mono uppercase">
                  {s.hasMedical && (
                    <span className="flex items-center gap-1 bg-primary-light/5 text-primary-light px-2.5 py-1 rounded-lg border border-primary-light/15">
                      <HeartPulse className="w-3.5 h-3.5" />
                      <span>Medical Ward</span>
                    </span>
                  )}
                  {s.hasMeals && (
                    <span className="flex items-center gap-1 bg-secondary-light/5 text-secondary-light px-2.5 py-1 rounded-lg border border-secondary-light/15">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Hot Meals</span>
                    </span>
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

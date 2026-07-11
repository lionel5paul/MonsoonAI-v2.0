import { useState } from "react";
import { Map as MapIcon, Filter, MapPin, AlertOctagon, Shield, Compass, ZoomIn, ZoomOut } from "lucide-react";
import { APIProvider, Map as GoogleMap, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useLanguageStore } from "../../store/languageStore";

interface HazardPin {
  id: string;
  name: string;
  type: "inundation" | "shelter" | "distress";
  severity: "high" | "moderate" | "safe";
  coordinates: { lat: number; lng: number };
  details: string;
}

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function RiskMap() {
  const { t } = useLanguageStore();
  const [activeFilter, setActiveFilter] = useState<"all" | "inundation" | "shelter" | "distress">("all");
  
  const hazardPins: HazardPin[] = [
    {
      id: "1",
      name: "Sector 5 Lower Embankment",
      type: "inundation",
      severity: "high",
      coordinates: { lat: 19.0380, lng: 72.8538 },
      details: "Water logged. Average depth: 1.2m. Traffic bypassed. NDRF active in zone."
    },
    {
      id: "2",
      name: "St. Mary Relief Shelter",
      type: "shelter",
      severity: "safe",
      coordinates: { lat: 19.0430, lng: 72.8630 },
      details: "OPEN. Capacity: 340/500 (68%). Hot meals and pediatric medical block fully available."
    },
    {
      id: "3",
      name: "Saraswati Creek Silt Block",
      type: "inundation",
      severity: "moderate",
      coordinates: { lat: 19.0320, lng: 72.8450 },
      details: "Minor drainage backup. Average water logging: 0.4m. Commuters advised slow traversal."
    },
    {
      id: "4",
      name: "Distress Code #1024 (Group trapped)",
      type: "distress",
      severity: "high",
      coordinates: { lat: 19.0520, lng: 72.8590 },
      details: "Active dispatch. 4 individuals trapped on terrace due to heavy drainage backflow. Boat squad deployed."
    }
  ];

  const [selectedPin, setSelectedPin] = useState<HazardPin | null>(hazardPins[0]);

  const filteredPins = activeFilter === "all" 
    ? hazardPins 
    : hazardPins.filter(pin => pin.type === activeFilter);

  return (
    <div className="space-y-6 px-1 sm:px-0">
      <PageHeader
        title={t("mumbaiGeofencedMap")}
        description={t("riskMapDesc")}
        icon={MapIcon}
        actions={
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/40 dark:border-slate-800 w-full sm:w-auto">
            <button
              onClick={() => setActiveFilter("all")}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === "all" ? "bg-white dark:bg-slate-900 shadow-sm text-primary-light dark:text-primary-dark" : "text-slate-500"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveFilter("inundation")}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === "inundation" ? "bg-white dark:bg-slate-900 shadow-sm text-blue-500" : "text-slate-500"
              }`}
            >
              {t("waterlogging")}
            </button>
            <button
              onClick={() => setActiveFilter("shelter")}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === "shelter" ? "bg-white dark:bg-slate-900 shadow-sm text-success-light" : "text-slate-500"
              }`}
            >
              {t("shelters")}
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Central Interactive Map Container */}
        <div className="lg:col-span-3 bg-slate-100 dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 h-[400px] sm:h-[500px] relative overflow-hidden shadow-inner flex items-center justify-center">
          {hasValidKey ? (
            <APIProvider apiKey={API_KEY} version="weekly">
              <GoogleMap
                defaultCenter={{ lat: 19.0430, lng: 72.8550 }}
                defaultZoom={13}
                mapId="DEMO_MAP_ID"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
                disableDefaultUI={true}
                zoomControl={true}
              >
                {filteredPins.map((pin) => {
                  const isSelected = selectedPin?.id === pin.id;
                  const markerColor = 
                    pin.type === "inundation" 
                      ? "#3b82f6" 
                      : pin.type === "shelter" 
                      ? "#137333" 
                      : "#d93025";

                  return (
                    <AdvancedMarker
                      key={pin.id}
                      position={pin.coordinates}
                      onClick={() => setSelectedPin(pin)}
                    >
                      <Pin 
                        background={markerColor} 
                        glyphColor="#ffffff" 
                        scale={isSelected ? 1.25 : 1.0}
                        borderColor={isSelected ? "#ffffff" : markerColor}
                      />
                    </AdvancedMarker>
                  );
                })}
              </GoogleMap>
            </APIProvider>
          ) : (
            <div className="w-full h-full p-6 flex flex-col justify-center items-center text-center">
              <Compass className="w-12 h-12 text-[#1A73E8] dark:text-[#8ab4f8] animate-spin-slow mb-4" />
              <h3 className="font-sans font-bold text-base sm:text-lg text-slate-900 dark:text-white">Google Maps API Setup Required</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-md px-4">
                To track live water precipitation geofencing overlays and rescue boat trajectories, please configure your API key.
              </p>
              
              <div className="mt-5 text-left bg-white dark:bg-[#303134] p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 max-w-sm w-full text-[11px] sm:text-xs space-y-2.5 shadow-sm mx-4">
                <p><strong>Step 1:</strong> Get an API key from <a href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" target="_blank" rel="noopener" className="text-[#1A73E8] dark:text-[#8ab4f8] underline font-medium">Google Cloud Console</a>.</p>
                <p><strong>Step 2:</strong> Paste your key in the AI Studio platform Secrets window.</p>
                <p><strong>Step 3:</strong> Open <strong>Settings</strong> (⚙️ gear icon, top-right) &rarr; <strong>Secrets</strong> &rarr; type <code>GOOGLE_MAPS_PLATFORM_KEY</code> as name &rarr; paste value &rarr; press Enter.</p>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-4">The app updates instantly once your key is submitted.</p>
            </div>
          )}

          {/* Map floating overlay details */}
          <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200/60 dark:border-slate-800 text-[10px] text-slate-600 dark:text-slate-300 font-mono shadow-sm">
            <span>Mumbai Telemetry Feed</span>
          </div>
        </div>

        {/* Sidebar Pin Inspector */}
        <div className="flex flex-col gap-4">
          {selectedPin ? (
            <Card
              title={selectedPin.name}
              subtitle={`Pin ID: #${selectedPin.id}`}
              className="h-full border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              footer={
                <div className="flex w-full justify-between items-center text-xs">
                  <span className="font-semibold text-slate-500">GPS Index</span>
                  <span className="font-mono text-slate-400 font-bold truncate">
                    {selectedPin.coordinates.lat.toFixed(4)}° N, {selectedPin.coordinates.lng.toFixed(4)}° E
                  </span>
                </div>
              }
            >
              <div className="space-y-4 pt-1">
                {/* Severity Badge */}
                <div>
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    selectedPin.severity === "high" 
                      ? "bg-danger-light/10 text-danger-light" 
                      : selectedPin.severity === "moderate" 
                      ? "bg-warn-light/10 text-warn-light" 
                      : "bg-success-light/10 text-success-light"
                  }`}>
                    {selectedPin.severity} RISK ZONE
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {selectedPin.details}
                </p>

                {selectedPin.type === "shelter" && (
                  <Button variant="success" size="sm" fullWidth icon={Shield}>
                    Route to Camp
                  </Button>
                )}
                {selectedPin.type === "distress" && (
                  <Button variant="danger" size="sm" fullWidth icon={AlertOctagon}>
                    Monitor rescue status
                  </Button>
                )}
                {selectedPin.type === "inundation" && (
                  <Button variant="primary" size="sm" fullWidth icon={MapIcon}>
                    Show evacuation routes
                  </Button>
                )}
              </div>
            </Card>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 text-center h-full flex flex-col justify-center items-center">
              <Compass className="w-10 h-10 text-slate-300 dark:text-slate-700 animate-spin-slow mb-3" />
              <p className="text-xs text-slate-400">Tap any map marker pin to inspect local hazard stats and safe evacuation pathways.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

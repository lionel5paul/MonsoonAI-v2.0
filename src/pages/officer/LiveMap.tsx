import { useState } from "react";
import { Map as MapIcon, Compass, Radio, Users, MapPin, Waves, ShieldCheck } from "lucide-react";
import { APIProvider, Map as GoogleMap, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useLanguageStore } from "../../store/languageStore";

interface MapPinData {
  id: string;
  name: string;
  type: "squad" | "shelter" | "distress" | "embankment";
  status: string;
  coordinates: { lat: number; lng: number };
}

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function LiveMap() {
  const { t } = useLanguageStore();
  const pins: MapPinData[] = [
    { 
      id: "1", 
      name: "NDRF Watercraft Squad Alpha", 
      type: "squad", 
      status: "EN-ROUTE to Distress #1024. Speed: 12 knots. 4 personnel aboard.", 
      coordinates: { lat: 19.0350, lng: 72.8500 } 
    },
    { 
      id: "2", 
      name: "St. Mary Relief Center (Camp 1)", 
      type: "shelter", 
      status: "OPEN. 68% beds filled. Food supply restocked.", 
      coordinates: { lat: 19.0430, lng: 72.8630 } 
    },
    { 
      id: "3", 
      name: "Active Distress Beacon #1024", 
      type: "distress", 
      status: "WAITING dispatch. 4 citizens trapped on rooftop, Sector 5.", 
      coordinates: { lat: 19.0520, lng: 72.8590 } 
    },
    { 
      id: "4", 
      name: "Saraswati Creek Embankment Gauge", 
      type: "embankment", 
      status: "ALERT. Water logging level at 3.4m. Outflow rate is rising.", 
      coordinates: { lat: 19.0320, lng: 72.8450 } 
    }
  ];

  const [selectedPin, setSelectedPin] = useState<MapPinData | null>(pins[0]);

  return (
    <div className="space-y-6 px-1 sm:px-0">
      <PageHeader
        title="Command Geospatial Live Map"
        description="Monitor active dispatches, water drainage levels, flood zones, and real-time NDRF boat coordinate feeds."
        icon={MapIcon}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Central Map Workspace */}
        <div className="lg:col-span-3 bg-slate-900 rounded-3xl border border-slate-800 h-[400px] sm:h-[500px] relative overflow-hidden shadow-inner flex items-center justify-center">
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
                {pins.map((pin) => {
                  const isSelected = selectedPin?.id === pin.id;
                  const markerColor = 
                    pin.type === "squad" 
                      ? "#1a73e8" 
                      : pin.type === "shelter" 
                      ? "#10b981" 
                      : pin.type === "distress" 
                      ? "#f43f5e" 
                      : "#f59e0b";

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
            <div className="w-full h-full p-6 flex flex-col justify-center items-center text-center text-slate-100 bg-slate-950/80">
              <Compass className="w-12 h-12 text-emerald-400 animate-spin-slow mb-4" />
              <h3 className="font-sans font-bold text-base sm:text-lg text-white">Google Maps API Setup Required</h3>
              <p className="text-xs text-slate-400 mt-2 max-w-md px-4">
                To track live first-responder telemetry, pump rates, and active boat GPS dispatches, configure your API key.
              </p>
              
              <div className="mt-5 text-left bg-slate-900 p-4 rounded-2xl border border-slate-800 max-w-sm w-full text-[11px] sm:text-xs space-y-2.5 shadow-sm mx-4">
                <p><strong>Step 1:</strong> Get an API key from <a href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" target="_blank" rel="noopener" className="text-emerald-400 underline font-medium">Google Cloud Console</a>.</p>
                <p><strong>Step 2:</strong> Paste your key in the AI Studio platform Secrets window.</p>
                <p><strong>Step 3:</strong> Open <strong>Settings</strong> (⚙️ gear icon, top-right) &rarr; <strong>Secrets</strong> &rarr; type <code>GOOGLE_MAPS_PLATFORM_KEY</code> as name &rarr; paste value &rarr; press Enter.</p>
              </div>
              <p className="text-[10px] text-slate-500 mt-4">The map compiles automatically after secret configuration.</p>
            </div>
          )}

          {/* Map floating coordinates */}
          <div className="absolute top-4 left-4 bg-slate-950/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-[10px] text-emerald-400 font-mono shadow-sm">
            <span>HQ COMMAND FEED</span>
          </div>
        </div>

        {/* Selected Pin Details Pane */}
        <div className="flex flex-col gap-4">
          {selectedPin ? (
            <Card
              title={selectedPin.name}
              subtitle={`Tactical Pin ID: #${selectedPin.id}`}
              className="h-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              footer={
                <div className="flex w-full justify-between items-center text-xs">
                  <span className="font-semibold text-slate-500">Telemetry Status</span>
                  <span className="font-mono text-success-light font-bold">ONLINE</span>
                </div>
              }
            >
              <div className="space-y-4 pt-1">
                <div>
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    selectedPin.type === "squad" 
                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300" 
                      : selectedPin.type === "shelter" 
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                      : selectedPin.type === "distress"
                      ? "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                  }`}>
                    {selectedPin.type} UNIT
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {selectedPin.status}
                </p>

                {selectedPin.type === "squad" && (
                  <Button variant="primary" size="sm" fullWidth icon={Users}>
                    Send Radio Message
                  </Button>
                )}
                {selectedPin.type === "distress" && (
                  <Button variant="danger" size="sm" fullWidth icon={Radio}>
                    Initiate Voice Patch
                  </Button>
                )}
              </div>
            </Card>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 text-center h-full flex flex-col justify-center items-center">
              <Compass className="w-10 h-10 text-emerald-500/60 animate-spin-slow mb-3" />
              <p className="text-xs text-slate-400">Select any active tactical pin on the command map to inspect real-time radio feeds and dispatches.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

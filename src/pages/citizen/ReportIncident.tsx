import { useState, FormEvent } from "react";
import { PlusCircle, MapPin, Camera, AlertTriangle, ShieldCheck, Sparkles } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function ReportIncident() {
  const [category, setCategory] = useState("flood");
  const [severity, setSeverity] = useState("medium");
  const [description, setDescription] = useState("");
  const [locationName, setLocationName] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const [coords, setCoords] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const triggerGeotag = () => {
    setIsLocating(true);
    setTimeout(() => {
      setIsLocating(false);
      setCoords("19.0762° N, 72.8773° E");
      setLocationName("Anik Wadala Link Rd, near Bus Terminal");
    }, 700);
  };

  const handleReport = (e: FormEvent) => {
    e.preventDefault();
    if (!description || !locationName) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccess(true);
      // Reset form fields
      setDescription("");
      setLocationName("");
      setCoords(null);
    }, 900);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <PageHeader
        title="Report Local Hazard"
        description="Contribute to district safety maps by reporting blockages, street inundation, uprooted foliage, or localized line outages."
        icon={PlusCircle}
      />

      {showSuccess ? (
        <Card
          variant="accent"
          accentColor="success"
          title="Incident Logged Successfully"
          className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-center py-6"
        >
          <div className="space-y-4 max-w-sm mx-auto">
            <div className="w-14 h-14 rounded-full bg-success-light/10 text-success-light dark:bg-success-dark/10 dark:text-success-dark flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-display font-bold text-slate-800 dark:text-white">Forwarded to Control Center</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Thank you! Your report has been aggregated into the central operations database. Dispatchers will review and update live warning maps shortly.
              </p>
            </div>
            <Button variant="neutral" size="sm" onClick={() => setShowSuccess(false)}>
              Submit Another Report
            </Button>
          </div>
        </Card>
      ) : (
        <Card
          variant="default"
          title="Incident Filing Form"
          subtitle="All submissions are geo-tagged and timestamped"
          className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
        >
          <form onSubmit={handleReport} className="space-y-4 pt-2 text-xs sm:text-sm">
            
            {/* Category Select */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Hazard Type</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-light bg-white dark:bg-slate-900 dark:text-white text-xs sm:text-sm"
                >
                  <option value="flood">Water Logging / Flooding</option>
                  <option value="tree">Downed Tree / Debris Blockage</option>
                  <option value="grid">Power Line Outage</option>
                  <option value="medical">Medical / Injury Case</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Inundation Severity</label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-light bg-white dark:bg-slate-900 dark:text-white text-xs sm:text-sm"
                >
                  <option value="low">Low (Passable, &lt;0.3m)</option>
                  <option value="medium">Medium (Slow, &lt;0.6m)</option>
                  <option value="high">High (Blocked, &gt;1.0m)</option>
                </select>
              </div>
            </div>

            {/* Geotag Input */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Incident Location</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  placeholder="Street name or landmark details"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-light bg-transparent dark:text-white text-xs sm:text-sm"
                />
                <Button
                  type="button"
                  variant="neutral"
                  isLoading={isLocating}
                  icon={MapPin}
                  onClick={triggerGeotag}
                  className="text-xs shrink-0"
                >
                  Get GPS
                </Button>
              </div>
              {coords && (
                <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 pt-1">
                  Validated GPS Coords: <strong className="text-success-light">{coords}</strong>
                </div>
              )}
            </div>

            {/* Description Area */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Incident Description</label>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Briefly state severity, blocked lanes, or urgent hazards..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-light bg-transparent dark:text-white text-xs sm:text-sm"
              />
            </div>

            {/* Simulated Photo upload */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Attach Photo (Optional)</label>
              <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors flex flex-col justify-center items-center gap-1.5">
                <Camera className="w-5 h-5 text-slate-400" />
                <span className="text-xs font-semibold text-slate-500">Tap to upload picture</span>
                <span className="text-[10px] text-slate-400">Supports JPEG, PNG up to 5MB</span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-[10px] text-slate-400 px-1 pt-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
              <span>Filing false or duplicate reports hinders NDRF rescue efforts. Ensure details are highly factual.</span>
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              isLoading={isLoading}
              icon={PlusCircle}
            >
              Submit Official Report
            </Button>
          </form>
        </Card>
      )}
    </div>
  );
}

import { CloudSun, CloudRain, Wind, Droplet, HelpCircle, Thermometer } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function Weather() {
  const weatherCards = [
    { label: "Precipitation", value: "42.5 mm", desc: "Moderate rain, heavy runoff", icon: CloudRain, color: "text-blue-500" },
    { label: "Wind Vectors", value: "18 km/h", desc: "Northeasterly gusts", icon: Wind, color: "text-slate-500" },
    { label: "Relative Humidity", value: "94%", desc: "High condensation load", icon: Droplet, color: "text-sky-500" },
    { label: "Temperature", value: "24.5 °C", desc: "Humid tropical air", icon: Thermometer, color: "text-amber-500" }
  ];

  const forecast = [
    { day: "Today", temp: "24°C", rain: "42.5mm", status: "Heavy Rain" },
    { day: "Saturday", temp: "23°C", rain: "58.0mm", status: "Severe Storm" },
    { day: "Sunday", temp: "25°C", rain: "12.2mm", status: "Light Showers" },
    { day: "Monday", temp: "26°C", rain: "4.5mm", status: "Overcast" },
    { day: "Tuesday", temp: "28°C", rain: "0.5mm", status: "Isolated Clouds" }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Localized Weather Analytics"
        description="Live meteorological readings, satellite rain indexes, and storm alerts direct from Regional Forecasting Centers."
        icon={CloudSun}
        actions={
          <Button variant="neutral" size="sm" icon={HelpCircle}>
            Understanding Metrics
          </Button>
        }
      />

      {/* Grid of weather metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {weatherCards.map((card, idx) => {
          const IconComp = card.icon;
          return (
            <Card key={idx} hoverable className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  <IconComp className={`w-6 h-6 ${card.color}`} />
                </div>
                <div>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-medium font-mono uppercase">{card.label}</span>
                  <div className="text-xl font-display font-bold text-slate-800 dark:text-white mt-0.5">{card.value}</div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{card.desc}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Primary Forecast & Atmospheric graph placeholders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Forecast Table Card */}
        <Card
          className="lg:col-span-2 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          title="5-Day Monsoon Precipitation Outlook"
          subtitle="Precipitation models indicate peak deluge on Saturday afternoon"
        >
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800/80 text-xs text-slate-400 uppercase font-mono">
                  <th className="py-2.5">Timeline</th>
                  <th className="py-2.5">Est. Rain</th>
                  <th className="py-2.5">Temperature</th>
                  <th className="py-2.5">Condition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                {forecast.map((f, i) => (
                  <tr key={i} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/10">
                    <td className="py-3 font-semibold text-slate-700 dark:text-slate-300 text-xs sm:text-sm">{f.day}</td>
                    <td className="py-3 text-blue-500 font-mono font-bold text-xs sm:text-sm">{f.rain}</td>
                    <td className="py-3 text-slate-600 dark:text-slate-400 text-xs sm:text-sm">{f.temp}</td>
                    <td className="py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        f.status.includes("Severe") 
                          ? "bg-danger-light/10 text-danger-light dark:bg-danger-dark/10 dark:text-danger-dark"
                          : f.status.includes("Heavy")
                          ? "bg-blue-500/10 text-blue-500"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                      }`}>
                        {f.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Drainage/Runoff warning metrics */}
        <Card
          className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          title="Catchment Spill Indices"
          subtitle="Live spill stats for local reservoirs"
        >
          <div className="space-y-4 pt-2 text-xs">
            
            {/* Reservoir 1 */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-semibold">
                <span>Vaitarna Catchment</span>
                <span className="text-danger-light">89% Filled</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-danger-light h-full" style={{ width: "89%" }} />
              </div>
              <p className="text-[10px] text-slate-500">Sluice gate alert: Spill discharge likely at 92%.</p>
            </div>

            {/* Reservoir 2 */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between font-semibold">
                <span>Tulsi Reservoir Bypass</span>
                <span className="text-success-light">64% Filled</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-success-light h-full" style={{ width: "64%" }} />
              </div>
              <p className="text-[10px] text-slate-500">Normal operations, stable drainage runoff.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

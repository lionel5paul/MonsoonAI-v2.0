import { BarChart3, HelpCircle, TrendingUp, Calendar, ArrowUpRight, Activity } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function Analytics() {
  const chartData = [
    { label: "08:00 AM", runoff: 420, capacity: 20 },
    { label: "10:00 AM", runoff: 580, capacity: 42 },
    { label: "12:00 PM", runoff: 890, capacity: 68 },
    { label: "02:00 PM", runoff: 750, capacity: 85 },
    { label: "04:00 PM", runoff: 620, capacity: 90 }
  ];

  const peakRunoff = Math.max(...chartData.map((d) => d.runoff));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Predictive Disaster Analytics"
        description="Verify watershed accumulation patterns, monitor live structural safety performance indices, and trace catchment discharges."
        icon={BarChart3}
        actions={
          <Button variant="neutral" size="sm" icon={Calendar}>
            Storm Log: July 2026
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Runoff Analytics SVG Chart Card */}
        <Card
          className="lg:col-span-2 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          title="Watershed Runoff Discharge Trend"
          subtitle="Measures localized water volumes flowing through civil drainage networks in cubic cusecs (cu/s)"
        >
          <div className="pt-4 space-y-6">
            
            {/* Elegant Responsive SVG Column Bar Chart */}
            <div className="h-64 w-full flex items-end justify-between gap-2.5 sm:gap-4 border-b border-l border-slate-100 dark:border-slate-800 px-2 sm:px-4 pb-2">
              {chartData.map((d, i) => {
                const heightPct = Math.round((d.runoff / peakRunoff) * 100);
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                    
                    {/* Tooltip value on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow absolute -translate-y-12">
                      {d.runoff} cu/s
                    </div>

                    {/* Styled High-contrast Bar column */}
                    <div 
                      className="w-full bg-gradient-to-t from-primary-light to-secondary-light dark:from-primary-dark dark:to-secondary-dark rounded-t-lg transition-all duration-500 hover:opacity-90"
                      style={{ height: `${heightPct * 0.8}%` }}
                    />

                    {/* Timeline tag */}
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 truncate w-full text-center">
                      {d.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-6 text-xs text-slate-500 justify-center">
              <span className="flex items-center gap-1.5 font-medium"><span className="w-3 h-3 bg-primary-light dark:bg-primary-dark rounded-sm" /> Runoff rate</span>
              <span className="flex items-center gap-1.5 font-medium"><span className="w-3 h-3 bg-secondary-light dark:bg-secondary-dark rounded-sm" /> Discharge buffer</span>
            </div>
          </div>
        </Card>

        {/* Drainage Saturation Indicators */}
        <Card
          className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          title="Drainage Node Saturation"
          subtitle="Capacity of regional drainage hubs"
        >
          <div className="space-y-4 pt-2 text-xs">
            <div className="space-y-1.5">
              <div className="flex justify-between font-semibold">
                <span>Node 4A - Dadar Junction</span>
                <span className="text-danger-light font-bold">95% (Saturated)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-danger-light h-full" style={{ width: "95%" }} />
              </div>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between font-semibold">
                <span>Node 2 - Wadala Bypass</span>
                <span className="text-warn-light font-bold">82% (Critical)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-warn-light h-full" style={{ width: "82%" }} />
              </div>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between font-semibold">
                <span>Node 7 - Sea Wall Sluices</span>
                <span className="text-success-light font-bold">48% (Stable)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-success-light h-full" style={{ width: "48%" }} />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

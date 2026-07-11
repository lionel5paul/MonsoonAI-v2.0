import { useState } from "react";
import { Sparkles, Bot, Send, ShieldCheck, Mail, AlertTriangle, RefreshCw } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function AIInsights() {
  const [draftAlert, setDraftAlert] = useState<string>("");
  const [isDrafting, setIsDrafting] = useState(false);

  const generateDraft = () => {
    setIsDrafting(true);
    setDraftAlert("");

    // Simulate Gemini model latency
    setTimeout(() => {
      setIsDrafting(false);
      setDraftAlert(
        "CRITICAL EVACUATION BROADCAST [ZONE B - WADALA BYPASS]\n\nWEATHER STATUS: Red storm cell active over Sector 5 drainage catchment. Local reservoirs reaching 92% capacity. Controlled discharge commencing shortly.\n\nACTION PROTOCOL:\nAll residents on ground level or in single-storey housing are instructed to relocate to St. Mary Municipal Relief Shelter immediately. Take waterproof safety packs, medications, and charging cells. Avoid Wadala highway bypass routes due to minor silt logging.\n\nISSUED BY: State Disaster Management Command Center | Powered by Gemini."
      );
    }, 1200);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader
        title="Gemini AI Operational Insights"
        description="Review smart risk-predictions compiled from live meteorological curves, and draft official emergency warnings."
        icon={Sparkles}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Resource allocation AI models */}
        <div className="lg:col-span-1 space-y-6">
          <Card
            title="Sluice Dispatch Models"
            subtitle="Catchment risk prediction probabilities"
            className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          >
            <div className="space-y-4 pt-1 text-xs">
              
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-danger-light rounded-xl">
                <div className="flex items-center gap-1.5 font-bold mb-1">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Channel Overflows: 84%</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Sector 5 channels have high probability of bank breaches between 3:45 PM and 5:00 PM due to runoff peaks.
                </p>
              </div>

              <div className="p-3 bg-primary-light/5 border border-primary-light/10 text-primary-light dark:text-primary-dark rounded-xl">
                <div className="flex items-center gap-1.5 font-bold mb-1">
                  <Bot className="w-4 h-4" />
                  <span>Vessel Deployment Ratio</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Model suggests deploying 2 additional inflatable watercrafts to Dadar Intersection to handle transport loads.
                </p>
              </div>

            </div>
          </Card>
        </div>

        {/* Dynamic Alert drafting workplace */}
        <div className="lg:col-span-2">
          <Card
            title="Intelligent Bulletin Drafting Board"
            subtitle="Leverage Gemini LLM to compile clear, concise, and structured public bulletins"
            className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          >
            <div className="space-y-4 pt-1">
              <p className="text-xs text-slate-500 leading-relaxed">
                Drafting bulletins during high-stress situations can be error-prone. Tap the generator to assemble an actionable alert based on live catchment sensor data.
              </p>

              {draftAlert ? (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed shadow-inner">
                    {draftAlert}
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="neutral" size="sm" icon={RefreshCw} onClick={generateDraft}>
                      Draft New
                    </Button>
                    <Button variant="primary" size="sm" icon={Mail} onClick={() => setDraftAlert("")}>
                      Publish Alert to Boards
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Button
                    variant="primary"
                    icon={Sparkles}
                    isLoading={isDrafting}
                    onClick={generateDraft}
                  >
                    Generate Catchment Alert Draft
                  </Button>
                  <p className="text-[10px] text-slate-400 mt-2">
                    Analyzes live precipitation meters and water overflow indices before compiling.
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}

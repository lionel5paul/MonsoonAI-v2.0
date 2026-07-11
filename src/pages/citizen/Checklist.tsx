import { useState } from "react";
import { CheckSquare, AlertOctagon, Heart, Zap, RefreshCw, Sparkles, CheckCircle2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

interface ChecklistItem {
  id: string;
  task: string;
  completed: boolean;
  category: "survival" | "medical" | "structural" | "power";
  priority: "high" | "medium";
}

export default function Checklist() {
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: "1", task: "Seal certificates, deeds, and passports in airtight waterproof files", completed: true, category: "survival", priority: "high" },
    { id: "2", task: "Stockpile 3 liters of bottled water per person/day (for 3 days)", completed: true, category: "survival", priority: "high" },
    { id: "3", task: "Prepare 3-day backup of critical family medicine prescriptions", completed: false, category: "medical", priority: "high" },
    { id: "4", task: "Charge water-resistant 20,000mAh powerbanks to 100%", completed: false, category: "power", priority: "high" },
    { id: "5", task: "Set up battery headlamps and purchase spare lithium cells", completed: true, category: "power", priority: "medium" },
    { id: "6", task: "Clear ground level dry-drains of silt or organic blockages", completed: false, category: "structural", priority: "high" },
    { id: "7", task: "Anchor heavy outdoor dynamic pots or balcony structures", completed: false, category: "structural", priority: "medium" }
  ]);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const resetAll = () => {
    setItems((prev) => prev.map((item) => ({ ...item, completed: false })));
  };

  const autofillAll = () => {
    setItems((prev) => prev.map((item) => ({ ...item, completed: true })));
  };

  const total = items.length;
  const completedCount = items.filter((i) => i.completed).length;
  const progressPercent = Math.round((completedCount / total) * 100) || 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Emergency Preparedness Checklist"
        description="Tick off critical safety guidelines. A fully completed dry-box significantly mitigates household storm risks."
        icon={CheckSquare}
        actions={
          <div className="flex gap-2 flex-wrap">
            <Button variant="neutral" size="sm" icon={RefreshCw} onClick={resetAll}>
              Reset
            </Button>
            <Button variant="primary" size="sm" icon={Sparkles} onClick={autofillAll}>
              Mark Done
            </Button>
          </div>
        }
      />

      {/* Progress Bar Widget */}
      <Card
        variant="accent"
        accentColor="success"
        title="Your Safety Quotient"
        subtitle={`${completedCount} of ${total} steps completed`}
        className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
      >
        <div className="space-y-4 py-2">
          {/* Progress bar container */}
          <div className="relative w-full bg-slate-100 dark:bg-slate-800 rounded-full h-4 overflow-hidden">
            <div
              className="bg-success-light dark:bg-success-dark h-full rounded-full transition-all duration-500 ease-out flex items-center justify-end pr-2"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-500">Status Score:</span>
            <span className={`font-bold px-2 py-0.5 rounded-full ${
              progressPercent >= 80 
                ? "bg-success-light/10 text-success-light" 
                : progressPercent >= 50 
                ? "bg-warn-light/10 text-warn-light" 
                : "bg-danger-light/10 text-danger-light"
            }`}>{progressPercent}% Prepared</span>
          </div>
        </div>
      </Card>

      {/* Checklist items by category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Survival & Medical category */}
        <Card
          title="Survival Kit & Medical Packs"
          subtitle="Essential personal buffer checklist"
          className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
        >
          <div className="space-y-3.5 pt-2">
            {items
              .filter((i) => i.category === "survival" || i.category === "medical")
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-start gap-3.5 p-3 rounded-xl border border-slate-100 dark:border-slate-800/60 cursor-pointer select-none transition-all ${
                    item.completed 
                      ? "bg-success-light/5 border-success-light/20 text-slate-700 dark:text-slate-300" 
                      : "bg-slate-50/50 dark:bg-slate-950/20 hover:bg-slate-100/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => {}} // toggled by click parent div
                    className="w-4.5 h-4.5 rounded text-success-light border-slate-300 dark:border-slate-800 focus:ring-success-light cursor-pointer mt-0.5 shrink-0"
                  />
                  <div className="space-y-1">
                    <p className={`text-xs sm:text-sm font-medium ${item.completed ? "line-through text-slate-400 dark:text-slate-500" : ""}`}>
                      {item.task}
                    </p>
                    <span className={`inline-flex items-center text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                      item.priority === "high" 
                        ? "bg-danger-light/10 text-danger-light" 
                        : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                    }`}>
                      {item.priority} Priority
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </Card>

        {/* Structural & Auxiliary power */}
        <Card
          title="Structural Shielding & Auxiliary Systems"
          subtitle="Structural and electrical preparation steps"
          className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
        >
          <div className="space-y-3.5 pt-2">
            {items
              .filter((i) => i.category === "structural" || i.category === "power")
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-start gap-3.5 p-3 rounded-xl border border-slate-100 dark:border-slate-800/60 cursor-pointer select-none transition-all ${
                    item.completed 
                      ? "bg-success-light/5 border-success-light/20 text-slate-700 dark:text-slate-300" 
                      : "bg-slate-50/50 dark:bg-slate-950/20 hover:bg-slate-100/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => {}} // toggled by click parent div
                    className="w-4.5 h-4.5 rounded text-success-light border-slate-300 dark:border-slate-800 focus:ring-success-light cursor-pointer mt-0.5 shrink-0"
                  />
                  <div className="space-y-1">
                    <p className={`text-xs sm:text-sm font-medium ${item.completed ? "line-through text-slate-400 dark:text-slate-500" : ""}`}>
                      {item.task}
                    </p>
                    <span className={`inline-flex items-center text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                      item.priority === "high" 
                        ? "bg-danger-light/10 text-danger-light" 
                        : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                    }`}>
                      {item.priority} Priority
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

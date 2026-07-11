import { useState, FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LogIn, Key, ShieldCheck, Mail, ShieldAlert, Cpu } from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { useAuthStore } from "../../store/authStore";

export default function OfficerLogin() {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const [email, setEmail] = useState("");
  const [badgeNumber, setBadgeNumber] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !badgeNumber) {
      setError("Email and Government Badge Number are strictly required.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      login("officer", email, "Officer Martinez");
      navigate("/officer/dashboard");
    }, 900);
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-8">
      <Card
        variant="default"
        title={
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-secondary-light dark:text-secondary-dark" />
            <span>Emergency Command Portal</span>
          </div>
        }
        subtitle="Secure login for NDMA, rescue teams, and civic administrators"
        className="w-full border-slate-100 dark:border-slate-800 shadow-xl border-t-4 border-t-slate-800 dark:border-t-slate-100"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-danger-light/10 border border-danger-light/20 text-danger-light dark:text-danger-dark rounded-xl text-xs flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Government Email (.gov)
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="officer@disaster.gov.in"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-800 bg-transparent dark:border-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Emergency Badge / Pin
            </label>
            <div className="relative">
              <Key className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={badgeNumber}
                onChange={(e) => setBadgeNumber(e.target.value)}
                placeholder="NDRF-4092"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-800 bg-transparent dark:border-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-800/40 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            <strong>Audit Notice:</strong> This terminal connects directly to the State Disaster Management command framework. All operations are logged under official badge numbers.
          </div>

          <Button
            type="submit"
            variant="neutral"
            fullWidth
            isLoading={isLoading}
            icon={LogIn}
            className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
          >
            Access Secure Command
          </Button>

          <div className="relative flex items-center justify-center my-4">
            <div className="absolute inset-0 border-t border-slate-100 dark:border-slate-800/80" />
            <span className="relative bg-white dark:bg-slate-900 px-3 text-[10px] uppercase font-mono text-slate-400">
              Demo Credentials
            </span>
          </div>

          <Button
            type="button"
            variant="neutral"
            fullWidth
            onClick={() => {
              setEmail("officer@monsoon.ai");
              setBadgeNumber("NDRF-108");
            }}
            className="text-xs"
            icon={Cpu}
          >
            Autofill Officer Login
          </Button>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
            Looking for Resident Access?{" "}
            <Link to="/login" className="text-primary-light dark:text-primary-dark font-semibold hover:underline">
              Citizen Gate
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
}

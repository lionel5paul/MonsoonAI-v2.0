import { useState, FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LogIn, Key, Mail, ShieldAlert, Sparkles } from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { useAuthStore } from "../../store/authStore";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill out all credentials.");
      return;
    }

    setIsLoading(true);
    
    // Simulate API authorization network lag
    setTimeout(() => {
      setIsLoading(false);
      login("citizen", email, "Alex Mercer");
      navigate("/citizen/home");
    }, 850);
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-8">
      <Card
        variant="default"
        title="Sign In to MonsoonAI"
        subtitle="Access your localized weather warnings and shelter map"
        className="w-full border-slate-100 dark:border-slate-800"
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
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="citizen@monsoon.ai"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light bg-transparent dark:border-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Password
              </label>
              <a href="#" className="text-[10px] text-primary-light dark:text-primary-dark hover:underline">
                Forgot?
              </a>
            </div>
            <div className="relative">
              <Key className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light bg-transparent dark:border-slate-800 dark:text-white"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
            icon={LogIn}
          >
            Access Dashboard
          </Button>

          <div className="relative flex items-center justify-center my-4">
            <div className="absolute inset-0 border-t border-slate-100 dark:border-slate-800/80" />
            <span className="relative bg-white dark:bg-slate-900 px-3 text-[10px] uppercase font-mono text-slate-400">
              Quick Setup Evaluation
            </span>
          </div>

          <Button
            type="button"
            variant="neutral"
            fullWidth
            onClick={() => {
              setEmail("citizen@monsoon.ai");
              setPassword("password");
            }}
            className="text-xs"
            icon={Sparkles}
          >
            Autofill Evaluation Credentials
          </Button>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
            New to MonsoonAI?{" "}
            <Link to="/register" className="text-primary-light dark:text-primary-dark font-semibold hover:underline">
              Create an account
            </Link>
          </p>

          <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
            Are you an emergency official?{" "}
            <Link to="/officer/login" className="text-secondary-light dark:text-secondary-dark font-semibold hover:underline">
              Officer Gate
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
}

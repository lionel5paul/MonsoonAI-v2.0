import { useState, FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserPlus, User, Mail, ShieldAlert, Heart, Group } from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { useAuthStore } from "../../store/authStore";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bloodGroup, setBloodGroup] = useState("Unknown");
  const [familyMembers, setFamilyMembers] = useState("0");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email) {
      setError("Name and email are strictly required.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Log in dynamically
      login("citizen", email, name);
      navigate("/citizen/home");
    }, 800);
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-8">
      <Card
        variant="default"
        title="Create Citizen Account"
        subtitle="Set up your profile to receive location-gated evacuation alerts"
        className="w-full border-slate-100 dark:border-slate-800"
      >
        <form onSubmit={handleRegister} className="space-y-4">
          {error && (
            <div className="p-3 bg-danger-light/10 border border-danger-light/20 text-danger-light dark:text-danger-dark rounded-xl text-xs flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Mercer"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light bg-transparent dark:border-slate-800 dark:text-white"
              />
            </div>
          </div>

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
                placeholder="alex.mercer@gmail.com"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light bg-transparent dark:border-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-danger-light" />
                Blood Group
              </label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light bg-white dark:bg-slate-900 dark:border-slate-800 dark:text-white"
              >
                <option value="Unknown">Select...</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Group className="w-3.5 h-3.5 text-secondary-light" />
                Dependents
              </label>
              <select
                value={familyMembers}
                onChange={(e) => setFamilyMembers(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light bg-white dark:bg-slate-900 dark:border-slate-800 dark:text-white"
              >
                <option value="0">None (Single)</option>
                <option value="1">1 person</option>
                <option value="2">2 people</option>
                <option value="3">3 people</option>
                <option value="4">4+ people</option>
              </select>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed px-1">
            By registering, you consent to sharing your approximate location in real-time with verified emergency dispatches only during active storm alerts.
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
            icon={UserPlus}
          >
            Create Citizen File
          </Button>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-primary-light dark:text-primary-dark font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
}

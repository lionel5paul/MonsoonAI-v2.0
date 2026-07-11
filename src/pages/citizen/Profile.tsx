import { User, ShieldCheck, Heart, Users, Edit3, Smartphone, MapPin } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { useAuthStore } from "../../store/authStore";

export default function Profile() {
  const { session } = useAuthStore();

  const familyGroup = [
    { name: "Sarah Mercer", relation: "Spouse", status: "SAFE (St. Mary)" },
    { name: "Leo Mercer", relation: "Child", status: "SAFE (St. Mary)" },
    { name: "Eleanor Vance", relation: "Mother-in-law", status: "At home (Safe zone)" }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader
        title="Personal Disaster Profile"
        description="Verify your emergency details, family geofences, and clinical safety disclosures to accelerate emergency response."
        icon={User}
        actions={
          <Button variant="neutral" size="sm" icon={Edit3}>
            Edit Profile
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Core Profile Card */}
        <Card
          className="md:col-span-1 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          title="Demographics"
          subtitle="Direct dispatcher identifiers"
        >
          <div className="space-y-4 pt-2 text-xs sm:text-sm">
            <div className="flex flex-col items-center text-center pb-4 border-b border-slate-100 dark:border-slate-800/60">
              <div className="w-16 h-16 rounded-2xl bg-primary-light/10 text-primary-light dark:bg-primary-dark/15 dark:text-primary-dark flex items-center justify-center text-2xl font-bold uppercase mb-2">
                {session.name ? session.name[0] : "A"}
              </div>
              <h3 className="font-display font-bold text-slate-800 dark:text-white text-base">{session.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5 capitalize">{session.role} Resident</p>
            </div>

            <div className="space-y-3 pt-2 text-slate-600 dark:text-slate-400">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-400">EMAIL:</span>
                <span className="font-mono">{session.email}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  <Smartphone className="w-3.5 h-3.5" /> PHONE:
                </span>
                <span className="font-mono">+91 98332 40120</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> SECTOR:
                </span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Wadala (Zone B)</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Family safety geofence groups */}
        <Card
          className="md:col-span-2 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
          title="Family Emergency Linkages"
          subtitle="Automatic position syncing and safety status check-ins"
          headerActions={
            <Button variant="ghost" size="sm" icon={Users}>
              Manage Group
            </Button>
          }
        >
          <div className="space-y-4 pt-2">
            <p className="text-xs text-slate-500 leading-relaxed">
              Link family members to automatically synchronize shelter coordinates, evacuation checklist progress, and active distress flags.
            </p>

            <div className="divide-y divide-slate-50 dark:divide-slate-800/40">
              {familyGroup.map((f, idx) => (
                <div key={idx} className="py-3 flex justify-between items-center">
                  <div>
                    <h5 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-white">{f.name}</h5>
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">{f.relation}</span>
                  </div>
                  <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-success-light/10 text-success-light dark:bg-success-dark/15 dark:text-success-dark">
                    {f.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Clinical Medical Disclosures */}
      <Card
        title="Emergency Medical Records"
        subtitle="Critical clinical stats visible strictly to authenticated dispatchers"
        className="bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
          <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800/60">
            <div className="w-10 h-10 rounded-xl bg-danger-light/10 text-danger-light flex items-center justify-center shrink-0">
              <Heart className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block font-mono">Blood Group</span>
              <span className="font-display font-black text-slate-800 dark:text-white text-base">A+ Positive</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800/60">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block font-mono">Med Allergic Alerts</span>
              <span className="font-display font-black text-slate-800 dark:text-white text-xs sm:text-sm">Penicillin Resistant</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800/60">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
              <Users className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block font-mono">Phys. Disabilities</span>
              <span className="font-display font-black text-slate-800 dark:text-white text-xs sm:text-sm">None declared</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

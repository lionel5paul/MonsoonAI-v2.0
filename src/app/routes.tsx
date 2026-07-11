import { 
  Home, 
  Bot, 
  CloudSun, 
  Map, 
  CheckSquare, 
  PlusCircle, 
  MapPin, 
  Bell, 
  User, 
  Settings, 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Sparkles,
  PhoneCall,
  LogIn,
  UserPlus,
  AlertOctagon,
  Activity,
  LogOut
} from "lucide-react";
import { RouteConfig } from "../types";

export const CITIZEN_ROUTES: RouteConfig[] = [
  {
    path: "/citizen/home",
    name: "Home",
    icon: Home,
    role: "citizen",
    inNavigation: true,
    category: "Overview",
    description: "Monsoon status dashboard, quick actions, and critical notifications."
  },
  {
    path: "/citizen/ai-assistant",
    name: "AI Assistant",
    icon: Bot,
    role: "citizen",
    inNavigation: true,
    category: "Services",
    description: "24/7 intelligent disaster safety planner, checklist assistant, and flood advice."
  },
  {
    path: "/citizen/weather",
    name: "Weather",
    icon: CloudSun,
    role: "citizen",
    inNavigation: true,
    category: "Overview",
    description: "Live monsoon tracking, precipitation warnings, and localized weather insights."
  },
  {
    path: "/citizen/risk-map",
    name: "Risk Map",
    icon: Map,
    role: "citizen",
    inNavigation: true,
    category: "Safety",
    description: "Interactive inundation mapping, high-risk zones, and active flood coordinates."
  },
  {
    path: "/citizen/checklist",
    name: "Checklist",
    icon: CheckSquare,
    role: "citizen",
    inNavigation: true,
    category: "Safety",
    description: "Custom household monsoon preparedness checklist and emergency dry-pack tracker."
  },
  {
    path: "/citizen/sos",
    name: "SOS Emergency",
    icon: AlertOctagon,
    role: "citizen",
    inNavigation: true,
    category: "Safety",
    description: "Instant panic button, medical aid dispatch, and real-time offline-capable beacon."
  },
  {
    path: "/citizen/report",
    name: "Report Incident",
    icon: PlusCircle,
    role: "citizen",
    inNavigation: true,
    category: "Services",
    description: "Report local flooding, down trees, power outages, or water logging with geotagging."
  },
  {
    path: "/citizen/shelters",
    name: "Nearby Shelters",
    icon: MapPin,
    role: "citizen",
    inNavigation: true,
    category: "Safety",
    description: "Find nearest open relief camps, live capacity updates, and navigation routes."
  },
  {
    path: "/citizen/notifications",
    name: "Alerts",
    icon: Bell,
    role: "citizen",
    inNavigation: true,
    category: "Services",
    description: "Official meteorological alerts, evacuation warnings, and government bulletins."
  },
  {
    path: "/citizen/profile",
    name: "Profile",
    icon: User,
    role: "citizen",
    inNavigation: true,
    category: "Account",
    description: "Manage household members, blood group registry, and emergency contact details."
  },
  {
    path: "/citizen/settings",
    name: "Settings",
    icon: Settings,
    role: "citizen",
    inNavigation: true,
    category: "Account",
    description: "Configure system preferences, offline maps cache, and high-frequency push alerts."
  }
];

export const OFFICER_ROUTES: RouteConfig[] = [
  {
    path: "/officer/dashboard",
    name: "Dashboard",
    icon: LayoutDashboard,
    role: "officer",
    inNavigation: true,
    category: "Management",
    description: "Overview of ongoing operations, active dispatches, and emergency metrics."
  },
  {
    path: "/officer/incidents",
    name: "Incidents",
    icon: AlertOctagon,
    role: "officer",
    inNavigation: true,
    category: "Operations",
    description: "Triage and coordinate citizen-reported blockages, floods, and distress signals."
  },
  {
    path: "/officer/live-map",
    name: "Live Map",
    icon: Map,
    role: "officer",
    inNavigation: true,
    category: "Operations",
    description: "Geo-spatial command center mapping rescue teams, shelters, and risk indicators."
  },
  {
    path: "/officer/rescue-teams",
    name: "Rescue Teams",
    icon: Users,
    role: "officer",
    inNavigation: true,
    category: "Operations",
    description: "Dispatch NDRF personnel, track vehicle statuses, and assign coordinates."
  },
  {
    path: "/officer/shelters",
    name: "Shelter Mgmt",
    icon: MapPin,
    role: "officer",
    inNavigation: true,
    category: "Management",
    description: "Manage camp capacities, supply request statuses, and volunteer rosters."
  },
  {
    path: "/officer/analytics",
    name: "Analytics",
    icon: BarChart3,
    role: "officer",
    inNavigation: true,
    category: "Management",
    description: "Review structural safety performance, runoff rates, and water discharge curves."
  },
  {
    path: "/officer/ai-insights",
    name: "AI Insights",
    icon: Sparkles,
    role: "officer",
    inNavigation: true,
    category: "Management",
    description: "Gemini-powered risk prediction, resources supply matching, and alert drafting."
  }
];

export const PUBLIC_ROUTES: RouteConfig[] = [
  {
    path: "/",
    name: "Splash",
    icon: Activity,
    role: "public",
    inNavigation: false,
    description: "MonsoonAI entry page and dynamic onboarding selection."
  },
  {
    path: "/login",
    name: "Citizen Login",
    icon: LogIn,
    role: "public",
    inNavigation: false,
    description: "Sign in with Google or Mobile OTP to request assistance."
  },
  {
    path: "/register",
    name: "Citizen Register",
    icon: UserPlus,
    role: "public",
    inNavigation: false,
    description: "Register account and register your family safety groups."
  },
  {
    path: "/officer/login",
    name: "Officer Portal",
    icon: LogIn,
    role: "public",
    inNavigation: false,
    description: "Secure government SSO authentication for personnel."
  }
];

export const ALL_ROUTES = [...PUBLIC_ROUTES, ...CITIZEN_ROUTES, ...OFFICER_ROUTES];

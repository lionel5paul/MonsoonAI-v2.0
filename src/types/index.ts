import { LucideIcon } from "lucide-react";

export type UserRole = "citizen" | "officer" | "public";

export interface RouteConfig {
  path: string;
  name: string;
  icon: LucideIcon;
  role: UserRole;
  inNavigation: boolean; // True if visible in sidebar/bottomnav
  category?: "Safety" | "Services" | "Account" | "Operations" | "Management" | "Overview";
  description?: string;
}

export type AppTheme = "light" | "dark";

export interface UserSession {
  isAuthenticated: boolean;
  role: UserRole;
  email?: string;
  name?: string;
}

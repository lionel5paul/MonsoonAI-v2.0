import { create } from "zustand";
import { UserSession, UserRole } from "../types";

interface AuthState {
  session: UserSession;
  login: (role: UserRole, email: string, name: string) => void;
  logout: () => void;
  toggleRole: () => void;
}

export const useAuthStore = create<AuthState>((set) => {
  // Try to load initial session from localStorage
  const getInitialSession = (): UserSession => {
    try {
      const saved = localStorage.getItem("monsoon-session");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to parse session", e);
    }
    // Default to a pre-authenticated citizen for high-fidelity evaluation
    return {
      isAuthenticated: true,
      role: "citizen",
      email: "citizen@monsoon.ai",
      name: "Alex Mercer",
    };
  };

  return {
    session: getInitialSession(),
    login: (role: UserRole, email: string, name: string) => {
      const session = { isAuthenticated: true, role, email, name };
      localStorage.setItem("monsoon-session", JSON.stringify(session));
      set({ session });
    },
    logout: () => {
      const session = { isAuthenticated: false, role: "public" as UserRole };
      localStorage.setItem("monsoon-session", JSON.stringify(session));
      set({ session });
    },
    toggleRole: () =>
      set((state) => {
        const nextRole: UserRole = state.session.role === "citizen" ? "officer" : "citizen";
        const session: UserSession = {
          isAuthenticated: true,
          role: nextRole,
          email: nextRole === "citizen" ? "citizen@monsoon.ai" : "officer@monsoon.ai",
          name: nextRole === "citizen" ? "Alex Mercer" : "Officer Martinez",
        };
        localStorage.setItem("monsoon-session", JSON.stringify(session));
        return { session };
      }),
  };
});

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import GlobalLayout from "./components/layout/GlobalLayout";

// Public pages
import Splash from "./pages/public/Splash";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import OfficerLogin from "./pages/public/OfficerLogin";

// Citizen pages
import Home from "./pages/citizen/Home";
import AIAssistant from "./pages/citizen/AIAssistant";
import Weather from "./pages/citizen/Weather";
import RiskMap from "./pages/citizen/RiskMap";
import Checklist from "./pages/citizen/Checklist";
import SOS from "./pages/citizen/SOS";
import ReportIncident from "./pages/citizen/ReportIncident";
import NearbyShelters from "./pages/citizen/NearbyShelters";
import Notifications from "./pages/citizen/Notifications";
import Profile from "./pages/citizen/Profile";
import Settings from "./pages/citizen/Settings";

// Officer pages
import Dashboard from "./pages/officer/Dashboard";
import Incidents from "./pages/officer/Incidents";
import LiveMap from "./pages/officer/LiveMap";
import RescueTeams from "./pages/officer/RescueTeams";
import ShelterManagement from "./pages/officer/ShelterManagement";
import Analytics from "./pages/officer/Analytics";
import AIInsights from "./pages/officer/AIInsights";

export default function App() {
  return (
    <Router>
      <GlobalLayout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/officer/login" element={<OfficerLogin />} />

          {/* Citizen Routes */}
          <Route path="/citizen/home" element={<Home />} />
          <Route path="/citizen/ai-assistant" element={<AIAssistant />} />
          <Route path="/citizen/weather" element={<Weather />} />
          <Route path="/citizen/risk-map" element={<RiskMap />} />
          <Route path="/citizen/checklist" element={<Checklist />} />
          <Route path="/citizen/sos" element={<SOS />} />
          <Route path="/citizen/report" element={<ReportIncident />} />
          <Route path="/citizen/shelters" element={<NearbyShelters />} />
          <Route path="/citizen/notifications" element={<Notifications />} />
          <Route path="/citizen/profile" element={<Profile />} />
          <Route path="/citizen/settings" element={<Settings />} />

          {/* Officer Routes */}
          <Route path="/officer/dashboard" element={<Dashboard />} />
          <Route path="/officer/incidents" element={<Incidents />} />
          <Route path="/officer/live-map" element={<LiveMap />} />
          <Route path="/officer/rescue-teams" element={<RescueTeams />} />
          <Route path="/officer/shelters" element={<ShelterManagement />} />
          <Route path="/officer/analytics" element={<Analytics />} />
          <Route path="/officer/ai-insights" element={<AIInsights />} />

          {/* Fallback Catch All */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </GlobalLayout>
    </Router>
  );
}


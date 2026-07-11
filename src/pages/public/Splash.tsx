import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  CloudRain, 
  Shield, 
  User, 
  ChevronRight, 
  Activity, 
  MapPin, 
  HeartPulse, 
  Bot, 
  AlertTriangle, 
  CheckSquare, 
  Flame, 
  Compass, 
  ArrowRight, 
  Radio, 
  MessageSquare, 
  CheckCircle, 
  Layers, 
  BookOpen, 
  HelpCircle,
  Clock,
  Sparkles,
  Lock,
  Plus
} from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { useAuthStore } from "../../store/authStore";

export default function Splash() {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  // Active view inside the interactive browser mockup
  const [activeMockupTab, setActiveMockupTab] = useState<"citizen" | "officer">("citizen");

  // Simulated AI Chat state
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "bot"; text: string }>>([
    { sender: "bot", text: "Hello! I am Gemini emergency companion. Ask me any safety query or shelter route." }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Suggested quick prompts
  const samplePrompts = [
    "What should be in my flood dry-bag?",
    "Show safe path to Sector 2 shelter",
    "How to secure household power systems?"
  ];

  // Simulated Officer Dashboard Dispatch state
  const [squads, setSquads] = useState([
    { id: 1, name: "NDRF Squad Alpha", zone: "Dharavi Creek", status: "Idle", members: 8 },
    { id: 2, name: "NDRF Squad Delta", zone: "Mumbai Subway Bypass", status: "Active Rescue", members: 6 },
    { id: 3, name: "SDRF Boat Crew 4", zone: "Coastal Highway Outlet", status: "Idle", members: 5 }
  ]);

  // Checklist interactive state
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    "powerbanks": true,
    "water": false,
    "documents": false,
    "firstaid": true,
    "drybag": false,
  });

  // FAQ accordion active IDs
  const [openFaqId, setOpenFaqId] = useState<number | null>(0);

  const handleQuickEntry = (role: "citizen" | "officer") => {
    if (role === "citizen") {
      login("citizen", "citizen@monsoon.ai", "Alex Mercer");
      navigate("/citizen/home");
    } else {
      login("officer", "officer@monsoon.ai", "Officer Martinez");
      navigate("/officer/dashboard");
    }
  };

  // Submit Simulated Chat
  const handleSimulatedChatSubmit = (textToSubmit: string) => {
    if (!textToSubmit.trim() || isTyping) return;

    const userMsg = textToSubmit;
    setChatMessages(prev => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");
    setIsTyping(true);

    // Dynamic response builder
    setTimeout(() => {
      let botResponse = "Checking meteorological feeds... ";
      if (userMsg.toLowerCase().includes("dry") || userMsg.toLowerCase().includes("bag") || userMsg.toLowerCase().includes("pack")) {
        botResponse = "Your dry-bag must include: 1. Water-sealed identification, 2. Highly packed energy bars, 3. Standard radio with fresh AAA batteries, and 4. A 20,000mAh power bank.";
      } else if (userMsg.toLowerCase().includes("sector") || userMsg.toLowerCase().includes("shelter") || userMsg.toLowerCase().includes("path")) {
        botResponse = "Sector 2 Shelter (Local School) is currently 42% occupied. Recommended path is via Hilltop Ridge Road which remains 100% waterlogging-free.";
      } else {
        botResponse = "I recommend moving to high ground immediately. Heavy rainfall advisory remains Orange with expected flash overflows in localized channels.";
      }

      setChatMessages(prev => [...prev, { sender: "bot", text: botResponse }]);
      setIsTyping(false);
    }, 1200);
  };

  // Handle Mock Dispatch Toggling
  const handleMockDispatch = (squadId: number) => {
    setSquads(prev => prev.map(sq => {
      if (sq.id === squadId) {
        return {
          ...sq,
          status: sq.status === "Idle" ? "Active Dispatch" : "Idle"
        };
      }
      return sq;
    }));
  };

  // Compute Checklist Score
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const totalItemsCount = Object.keys(checkedItems).length;
  const readinessPercent = Math.round((checkedCount / totalItemsCount) * 100);

  const toggleChecklistItem = (key: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="w-full bg-[#F8F9FA] dark:bg-[#1F2023] text-[#202124] dark:text-[#E8EAED] transition-colors duration-200">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 border-b border-[#DADCE0] dark:border-[#3C4043] bg-gradient-to-b from-white to-[#F8F9FA] dark:from-[#202124] dark:to-[#1F2023]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#1A73E8]/10 dark:text-[#8ab4f8] rounded-full text-xs font-semibold mb-6 shadow-sm border border-[#DADCE0]/30"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Empowered by Gemini AI Studio & Live Telemetry
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-sans font-medium tracking-tight text-slate-900 dark:text-white leading-[1.1] max-w-4xl mx-auto"
          >
            Intelligent Monsoon <span className="text-[#1A73E8] dark:text-[#8ab4f8] font-bold">Readiness</span> & Emergency Command Network
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mt-6 leading-relaxed"
          >
            A high-density emergency system connecting citizens with rescue squads. Access instant shelter routing, generate real-time AI warnings, and coordinate dispatches seamlessly.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 max-w-lg mx-auto"
          >
            <div className="w-full sm:w-auto flex flex-col gap-1 text-left">
              <Button 
                onClick={() => handleQuickEntry("citizen")} 
                variant="primary" 
                size="lg"
                className="w-full sm:w-auto rounded-xl shadow-lg shadow-[#1A73E8]/20 dark:shadow-none"
                icon={ChevronRight}
                iconPosition="right"
              >
                Launch Citizen App
              </Button>
              <span className="text-[10px] text-center text-slate-400 dark:text-slate-500 mt-1">Quick Demo (No password)</span>
            </div>
            
            <div className="w-full sm:w-auto flex flex-col gap-1 text-left">
              <Button 
                onClick={() => handleQuickEntry("officer")} 
                variant="neutral" 
                size="lg"
                className="w-full sm:w-auto rounded-xl border border-[#DADCE0] dark:border-[#3C4043]"
                icon={ChevronRight}
                iconPosition="right"
              >
                Officer Command Center
              </Button>
              <span className="text-[10px] text-center text-slate-400 dark:text-slate-500 mt-1">First-Responder Access</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-6 mt-6 text-xs text-slate-400"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-[#1E8E3E]" />
              Offline-Capable Data
            </div>
            <div className="h-3 w-[1px] bg-[#DADCE0] dark:bg-[#3C4043]" />
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-[#1E8E3E]" />
              Real-time Inundation Layer
            </div>
            <div className="h-3 w-[1px] bg-[#DADCE0] dark:bg-[#3C4043]" />
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-[#1E8E3E]" />
              Zero Setup Demo
            </div>
          </motion.div>
        </div>

        {/* Decorative ambient elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-[#1A73E8]/5 dark:bg-[#1A73E8]/2 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#1E8E3E]/5 dark:bg-[#1E8E3E]/2 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* 2. LIVE METRIC TICKER */}
      <section className="bg-white dark:bg-[#202124] py-8 border-b border-[#DADCE0] dark:border-[#3C4043] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-[#DADCE0] dark:divide-[#3C4043]">
            <div className="pt-4 md:pt-0 md:px-4">
              <span className="block text-3xl font-bold font-sans text-[#1A73E8] dark:text-[#8ab4f8]">18 / 20</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider block mt-1">Shelters Live</span>
            </div>
            <div className="pt-4 md:pt-0 md:px-4">
              <span className="block text-3xl font-bold font-sans text-[#1E8E3E] dark:text-[#81c995]">94%</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider block mt-1">Citizen Preparedness</span>
            </div>
            <div className="pt-4 md:pt-0 md:px-4">
              <span className="block text-3xl font-bold font-sans text-orange-500">14 Active</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider block mt-1">SDRF Squads Live</span>
            </div>
            <div className="pt-4 md:pt-0 md:px-4">
              <span className="block text-3xl font-bold font-sans text-purple-500">&lt; 1.5s</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider block mt-1">AI Recommendation Latency</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE BROWSER PLAYGROUND */}
      <section id="interactive-demo" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-sans font-medium text-slate-900 dark:text-white tracking-tight">
            Experience the Emergency Console
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-3 leading-relaxed">
            Toggle the tabs below to play with live mock modules of the Citizen Safety App versus the Officer Incident Console, styled matching our high-density theme.
          </p>
        </div>

        {/* Browser Mockup Wrapper */}
        <div className="bg-white dark:bg-[#303134] border border-[#DADCE0] dark:border-[#3C4043] rounded-3xl overflow-hidden shadow-xl">
          {/* Header Bar */}
          <div className="bg-[#F8F9FA] dark:bg-[#202124] border-b border-[#DADCE0] dark:border-[#3C4043] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5 mr-4">
                <span className="w-3 h-3 bg-red-400 rounded-full inline-block" />
                <span className="w-3 h-3 bg-yellow-400 rounded-full inline-block" />
                <span className="w-3 h-3 bg-green-400 rounded-full inline-block" />
              </div>
              <span className="text-xs font-mono bg-[#E8EAED] dark:bg-[#303134] px-3 py-1 rounded-full text-slate-500 dark:text-slate-300">
                https://monsoon-readiness-dashboard.ai
              </span>
            </div>

            {/* Toggle Switch */}
            <div className="bg-white dark:bg-[#303134] p-1 rounded-xl border border-[#DADCE0] dark:border-[#3C4043] flex">
              <button 
                onClick={() => setActiveMockupTab("citizen")}
                className={`flex items-center gap-2 px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  activeMockupTab === "citizen" 
                    ? "bg-[#1A73E8] text-white shadow-sm" 
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Citizen Assistant view
              </button>
              <button 
                onClick={() => setActiveMockupTab("officer")}
                className={`flex items-center gap-2 px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  activeMockupTab === "officer" 
                    ? "bg-[#1A73E8] text-white shadow-sm" 
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                Officer Control Center
              </button>
            </div>
          </div>

          {/* Browser Content */}
          <div className="p-6 min-h-[460px] bg-[#F8F9FA] dark:bg-[#1F2023] flex flex-col md:flex-row gap-6">
            
            {/* VIEW A: CITIZEN VIEW */}
            {activeMockupTab === "citizen" && (
              <div className="w-full flex flex-col md:flex-row gap-6">
                
                {/* Simulated Assistant Chat Box */}
                <div className="flex-1 bg-white dark:bg-[#303134] border border-[#DADCE0] dark:border-[#3C4043] rounded-2xl p-5 flex flex-col justify-between shadow-sm min-h-[380px]">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#F1F3F4] dark:border-[#3C4043]">
                    <div className="w-8 h-8 rounded-full bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#8ab4f8]/10 dark:text-[#8ab4f8] flex items-center justify-center">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white">Gemini emergency Companion</h4>
                      <span className="text-[10px] text-[#1E8E3E] flex items-center gap-1 font-medium">
                        <span className="w-1.5 h-1.5 bg-[#1E8E3E] rounded-full inline-block animate-ping" />
                        Fully Trained • Live Local Feeds
                      </span>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 my-4 space-y-3 overflow-y-auto max-h-[220px] p-1">
                    {chatMessages.map((msg, idx) => (
                      <div 
                        key={idx} 
                        className={`flex flex-col max-w-[85%] ${
                          msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                        }`}
                      >
                        <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                          msg.sender === "user" 
                            ? "bg-[#1A73E8] text-white" 
                            : "bg-[#F1F3F4] dark:bg-[#202124] text-slate-800 dark:text-slate-100"
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex items-center gap-2 bg-[#F1F3F4] dark:bg-[#202124] p-3 rounded-2xl mr-auto max-w-[85%]">
                        <span className="text-xs italic text-slate-500">Gemini is writing</span>
                        <span className="flex gap-0.5">
                          <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Preload buttons */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {samplePrompts.map((p, i) => (
                      <button 
                        key={i}
                        onClick={() => handleSimulatedChatSubmit(p)}
                        className="text-[10px] font-medium bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#1A73E8]/10 dark:text-[#8ab4f8] hover:bg-[#1A73E8]/15 px-2.5 py-1 rounded-full text-left transition-colors"
                      >
                        {p}
                      </button>
                    ))}
                  </div>

                  {/* Input form */}
                  <form 
                    onSubmit={(e) => { e.preventDefault(); handleSimulatedChatSubmit(chatInput); }}
                    className="flex gap-2"
                  >
                    <input 
                      type="text"
                      placeholder="Type about warnings, dry bags, routes..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 bg-[#F1F3F4] dark:bg-[#202124] rounded-xl px-4 py-2.5 text-xs outline-none border border-transparent focus:border-[#1A73E8] dark:focus:border-[#8ab4f8]"
                    />
                    <Button variant="primary" size="sm" type="submit" className="rounded-xl">
                      Send
                    </Button>
                  </form>
                </div>

                {/* Simulated Risk Map Info panel */}
                <div className="w-full md:w-80 bg-white dark:bg-[#303134] border border-[#DADCE0] dark:border-[#3C4043] rounded-2xl p-5 flex flex-col justify-between shadow-sm">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-orange-500 block">Live Monitoring Sector</span>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-1">Dharavi Sector 4 Water-gauge</h4>
                    
                    <div className="bg-[#FFF8E1] dark:bg-amber-500/10 p-3 rounded-xl border border-amber-200 dark:border-amber-500/20 mt-3 flex items-center gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                      <div>
                        <span className="text-[10px] font-bold text-amber-800 dark:text-amber-400 uppercase">Orange Advisory</span>
                        <span className="text-[11px] text-slate-700 dark:text-slate-300 block mt-0.5">Water Logging reported near Central Link Subway. Avoid SV Road.</span>
                      </div>
                    </div>

                    <div className="space-y-2 mt-4">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Runoff rate:</span>
                        <span className="font-mono font-bold text-slate-800 dark:text-white">1.8 meters/sec</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Water Depth:</span>
                        <span className="font-mono font-bold text-red-500">1.3 meters</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Pumping Crew Status:</span>
                        <span className="text-green-600 font-bold">Active Station</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#F1F3F4] dark:border-[#3C4043] pt-4 mt-4">
                    <Button 
                      onClick={() => handleQuickEntry("citizen")} 
                      variant="primary" 
                      fullWidth 
                      size="sm"
                    >
                      Explore Full Citizen App
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW B: OFFICER VIEW */}
            {activeMockupTab === "officer" && (
              <div className="w-full flex flex-col md:flex-row gap-6">
                
                {/* Simulated Squad Dispatch Control */}
                <div className="flex-1 bg-white dark:bg-[#303134] border border-[#DADCE0] dark:border-[#3C4043] rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[380px]">
                  <div>
                    <div className="flex justify-between items-center pb-3 border-b border-[#F1F3F4] dark:border-[#3C4043]">
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-white">Squad Dispatch Dispatch Control</h4>
                        <span className="text-[10px] text-slate-500 block">Manage first-responder crews and dispatches</span>
                      </div>
                      <span className="text-[10px] bg-[#E8F0FE] text-[#1A73E8] font-bold px-2.5 py-0.5 rounded-full">
                        3 Squads
                      </span>
                    </div>

                    {/* Squad Grid List */}
                    <div className="space-y-3 mt-4">
                      {squads.map(sq => (
                        <div key={sq.id} className="p-3 bg-[#F8F9FA] dark:bg-[#202124] border border-[#DADCE0] dark:border-[#3C4043] rounded-xl flex items-center justify-between">
                          <div>
                            <span className="font-bold text-xs text-slate-800 dark:text-white">{sq.name}</span>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                <MapPin className="w-3 h-3" /> {sq.zone}
                              </span>
                              <span className="text-[10px] text-slate-500">• {sq.members} Personnel</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${
                              sq.status === "Idle" 
                                ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400" 
                                : "bg-red-100 text-red-600 dark:bg-red-950/20 dark:text-red-400 animate-pulse"
                            }`}>
                              {sq.status}
                            </span>
                            <Button 
                              onClick={() => handleMockDispatch(sq.id)}
                              variant={sq.status === "Idle" ? "primary" : "neutral"}
                              size="sm"
                              className="text-[10px] h-7 px-3 rounded-lg"
                            >
                              {sq.status === "Idle" ? "Dispatch" : "Stand Down"}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F1F3F4] dark:border-[#3C4043] flex items-center justify-between">
                    <span className="text-xs text-slate-500">Need real-time metrics, logs, or map coordinates?</span>
                    <Button 
                      onClick={() => handleQuickEntry("officer")} 
                      variant="neutral" 
                      size="sm"
                      className="border border-[#DADCE0] dark:border-[#3C4043]"
                    >
                      Go to Officer Dashboard
                    </Button>
                  </div>
                </div>

                {/* Simulated Emergency Broadcast Generator */}
                <div className="w-full md:w-80 bg-white dark:bg-[#303134] border border-[#DADCE0] dark:border-[#3C4043] rounded-2xl p-5 flex flex-col justify-between shadow-sm">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-purple-500 block">AI Automated Drafting</span>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-1">Generate Bulletin Drafts</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed mt-2">
                      Officers can input key incident symptoms to get Gemini to instantly structure official warning drafts matching standards.
                    </p>

                    <div className="bg-[#F8F9FA] dark:bg-[#202124] rounded-xl p-3 border border-[#DADCE0] dark:border-[#3C4043] text-xs leading-relaxed italic text-slate-600 dark:text-slate-400 mt-4">
                      "WARNING: Sector 4 channels are exceeding safe drainage thresholds. Inhabitants near low bridges should self-evacuate toward Municipal Shelter 2 immediately."
                    </div>
                  </div>

                  <div className="border-t border-[#F1F3F4] dark:border-[#3C4043] pt-4 mt-4">
                    <Button 
                      onClick={() => handleQuickEntry("officer")} 
                      variant="primary" 
                      fullWidth 
                      size="sm"
                    >
                      Try AI Command Drafts
                    </Button>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. PLATFORM FEATURES BENTO GRID */}
      <section id="features" className="py-20 md:py-24 bg-white dark:bg-[#202124] border-t border-b border-[#DADCE0] dark:border-[#3C4043]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-bold text-[#1A73E8] dark:text-[#8ab4f8] tracking-widest block">System Capabilities</span>
            <h2 className="text-3xl md:text-4xl font-sans font-medium text-slate-900 dark:text-white mt-2 tracking-tight">
              A Complete Weather-Security Ecosystem
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-3">
              Explore our comprehensive suite of offline-first, AI-assisted tools built to prepare residents and empower first-responders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 1. Gemini Companion */}
            <div className="p-6 bg-[#F8F9FA] dark:bg-[#1F2023] border border-[#DADCE0] dark:border-[#3C4043] rounded-3xl flex flex-col justify-between hover:shadow-md transition-shadow group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#1A73E8]/10 dark:text-[#8ab4f8] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <Bot className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Conversational Gemini Companion</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  Get instant structured preparation lists, household sandbagging guidelines, and first aid tips using server-side Gemini intelligence tailored to your location.
                </p>
              </div>
              <span className="text-xs font-bold text-[#1A73E8] dark:text-[#8ab4f8] mt-6 inline-flex items-center gap-1 cursor-pointer hover:underline" onClick={() => handleQuickEntry("citizen")}>
                Try Assistant <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* 2. Inundation Live Map */}
            <div className="p-6 bg-[#F8F9FA] dark:bg-[#1F2023] border border-[#DADCE0] dark:border-[#3C4043] rounded-3xl flex flex-col justify-between hover:shadow-md transition-shadow group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#E6F4EA] text-[#1E8E3E] dark:bg-[#1E8E3E]/10 dark:text-[#81c995] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <MapPin className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Live Inundation Mapping</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  Visualize street water heights, blocked roadways, and risk levels with a live map. Filter between local sensor data and resident hazard flags.
                </p>
              </div>
              <span className="text-xs font-bold text-[#1A73E8] dark:text-[#8ab4f8] mt-6 inline-flex items-center gap-1 cursor-pointer hover:underline" onClick={() => handleQuickEntry("citizen")}>
                View Live Map <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* 3. Shelter Manager */}
            <div className="p-6 bg-[#F8F9FA] dark:bg-[#1F2023] border border-[#DADCE0] dark:border-[#3C4043] rounded-3xl flex flex-col justify-between hover:shadow-md transition-shadow group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#FEEFC3] text-[#B06000] dark:bg-[#fdd663]/10 dark:text-[#fdd663] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <Layers className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Relief Camps & Shelter Capacities</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  Find nearest relief sanctuaries showing exact beds available, live meal statuses, child-friendly support resources, and medical staff presence.
                </p>
              </div>
              <span className="text-xs font-bold text-[#1A73E8] dark:text-[#8ab4f8] mt-6 inline-flex items-center gap-1 cursor-pointer hover:underline" onClick={() => handleQuickEntry("citizen")}>
                Find Shelters <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* 4. Distress SOS Broadcast */}
            <div className="p-6 bg-[#F8F9FA] dark:bg-[#1F2023] border border-[#DADCE0] dark:border-[#3C4043] rounded-3xl flex flex-col justify-between hover:shadow-md transition-shadow group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#FCE8E6] text-[#C5221F] dark:bg-[#C5221F]/10 dark:text-[#f28b82] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <Radio className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Citizen SOS Distress Beacon</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  Broadcast instant distress calls. Integrates with browser geolocation coordinates, notifying rescue command and dispatching crews.
                </p>
              </div>
              <span className="text-xs font-bold text-[#1A73E8] dark:text-[#8ab4f8] mt-6 inline-flex items-center gap-1 cursor-pointer hover:underline" onClick={() => handleQuickEntry("citizen")}>
                Test Distress SOS <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* 5. Pre-planning checklists */}
            <div className="p-6 bg-[#F8F9FA] dark:bg-[#1F2023] border border-[#DADCE0] dark:border-[#3C4043] rounded-3xl flex flex-col justify-between hover:shadow-md transition-shadow group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#1E8E3E]/10 dark:text-[#8ab4f8] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <CheckSquare className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Automated Dry-Bag Checklists</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  Store safety supplies list, power bank status, medical items check, and track household emergency preparedness with interactive scoring.
                </p>
              </div>
              <span className="text-xs font-bold text-[#1A73E8] dark:text-[#8ab4f8] mt-6 inline-flex items-center gap-1 cursor-pointer hover:underline" onClick={() => handleQuickEntry("citizen")}>
                View Checklists <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* 6. Command Center Analytics */}
            <div className="p-6 bg-[#F8F9FA] dark:bg-[#1F2023] border border-[#DADCE0] dark:border-[#3C4043] rounded-3xl flex flex-col justify-between hover:shadow-md transition-shadow group">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#F3E5F5] text-purple-700 dark:bg-purple-950/20 dark:text-purple-400 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <Activity className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Officer Rescue Dispatch</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  NDRF controllers can inspect real-time user-reported hazards, dispatch squads, edit shelter bed supplies, and generate Gemini safety guidelines.
                </p>
              </div>
              <span className="text-xs font-bold text-[#1A73E8] dark:text-[#8ab4f8] mt-6 inline-flex items-center gap-1 cursor-pointer hover:underline" onClick={() => handleQuickEntry("officer")}>
                Enter Control Center <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE SAFETY CHECKLIST DEMO */}
      <section id="checklists" className="py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5">
            <span className="text-xs uppercase font-bold text-[#1E8E3E] dark:text-[#81c995] tracking-widest block">Local Resilience</span>
            <h2 className="text-3xl font-sans font-medium text-slate-900 dark:text-white mt-2 tracking-tight">
              Prepare Your Household
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-4 leading-relaxed">
              Resilience is built one dry-bag at a time. The MonsoonAI Citizen portal stores your safety check logs locally inside your device, helping you pre-plan without complex software.
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
              Checking items off recalculates your household safety index, ensuring you are prepared before severe coastal downpours impact low-lying areas.
            </p>
            
            <div className="mt-8">
              <Button 
                onClick={() => handleQuickEntry("citizen")} 
                variant="primary" 
                size="sm"
                className="rounded-xl shadow-md"
              >
                Go to Safe checklists
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#303134] border border-[#DADCE0] dark:border-[#3C4043] rounded-3xl p-6 shadow-md">
              <div className="flex justify-between items-center pb-4 border-b border-[#F1F3F4] dark:border-[#3C4043] mb-5">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">Interactive dry bag Checklist</h4>
                  <p className="text-[11px] text-slate-500">Click to toggle items and calculate preparedness</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-[#1A73E8] dark:text-[#8ab4f8]">{readinessPercent}%</span>
                  <span className="text-[10px] text-slate-500 block">Readiness Score</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-2 w-full bg-[#E8EAED] dark:bg-[#202124] rounded-full overflow-hidden mb-6">
                <div 
                  className="h-full bg-gradient-to-r from-[#1A73E8] to-[#1E8E3E] transition-all duration-500"
                  style={{ width: `${readinessPercent}%` }}
                />
              </div>

              {/* Items */}
              <div className="space-y-3">
                <div 
                  onClick={() => toggleChecklistItem("powerbanks")}
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    checkedItems["powerbanks"] 
                      ? "bg-[#E6F4EA]/30 border-[#CEEAD6] text-slate-800 dark:text-white" 
                      : "bg-transparent border-[#DADCE0] dark:border-[#3C4043] text-slate-600 dark:text-slate-400 hover:bg-[#F8F9FA]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5.5 h-5.5 rounded flex items-center justify-center border-2 ${
                      checkedItems["powerbanks"] ? "border-[#1E8E3E] bg-[#1E8E3E] text-white" : "border-slate-300 dark:border-slate-500"
                    }`}>
                      {checkedItems["powerbanks"] && <span className="text-[11px] font-bold">✓</span>}
                    </div>
                    <span className="text-xs font-semibold">20,000mAh Portable Powerbanks (Fully Charged)</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 uppercase font-bold">Priority 1</span>
                </div>

                <div 
                  onClick={() => toggleChecklistItem("water")}
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    checkedItems["water"] 
                      ? "bg-[#E6F4EA]/30 border-[#CEEAD6] text-slate-800 dark:text-white" 
                      : "bg-transparent border-[#DADCE0] dark:border-[#3C4043] text-slate-600 dark:text-slate-400 hover:bg-[#F8F9FA]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5.5 h-5.5 rounded flex items-center justify-center border-2 ${
                      checkedItems["water"] ? "border-[#1E8E3E] bg-[#1E8E3E] text-white" : "border-slate-300 dark:border-slate-500"
                    }`}>
                      {checkedItems["water"] && <span className="text-[11px] font-bold">✓</span>}
                    </div>
                    <span className="text-xs font-semibold">Bottled Water (3 Liters per family member)</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 uppercase font-bold">Priority 1</span>
                </div>

                <div 
                  onClick={() => toggleChecklistItem("documents")}
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    checkedItems["documents"] 
                      ? "bg-[#E6F4EA]/30 border-[#CEEAD6] text-slate-800 dark:text-white" 
                      : "bg-transparent border-[#DADCE0] dark:border-[#3C4043] text-slate-600 dark:text-slate-400 hover:bg-[#F8F9FA]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5.5 h-5.5 rounded flex items-center justify-center border-2 ${
                      checkedItems["documents"] ? "border-[#1E8E3E] bg-[#1E8E3E] text-white" : "border-slate-300 dark:border-slate-500"
                    }`}>
                      {checkedItems["documents"] && <span className="text-[11px] font-bold">✓</span>}
                    </div>
                    <span className="text-xs font-semibold">Identification & Insurance cards in waterproof zip pocket</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 uppercase font-bold">Priority 2</span>
                </div>

                <div 
                  onClick={() => toggleChecklistItem("firstaid")}
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    checkedItems["firstaid"] 
                      ? "bg-[#E6F4EA]/30 border-[#CEEAD6] text-slate-800 dark:text-white" 
                      : "bg-transparent border-[#DADCE0] dark:border-[#3C4043] text-slate-600 dark:text-slate-400 hover:bg-[#F8F9FA]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5.5 h-5.5 rounded flex items-center justify-center border-2 ${
                      checkedItems["firstaid"] ? "border-[#1E8E3E] bg-[#1E8E3E] text-white" : "border-slate-300 dark:border-slate-500"
                    }`}>
                      {checkedItems["firstaid"] && <span className="text-[11px] font-bold">✓</span>}
                    </div>
                    <span className="text-xs font-semibold">Basic First Aid bandages & antiseptic creams</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 uppercase font-bold">Priority 1</span>
                </div>

                <div 
                  onClick={() => toggleChecklistItem("drybag")}
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    checkedItems["drybag"] 
                      ? "bg-[#E6F4EA]/30 border-[#CEEAD6] text-slate-800 dark:text-white" 
                      : "bg-transparent border-[#DADCE0] dark:border-[#3C4043] text-slate-600 dark:text-slate-400 hover:bg-[#F8F9FA]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5.5 h-5.5 rounded flex items-center justify-center border-2 ${
                      checkedItems["drybag"] ? "border-[#1E8E3E] bg-[#1E8E3E] text-white" : "border-slate-300 dark:border-slate-500"
                    }`}>
                      {checkedItems["drybag"] && <span className="text-[11px] font-bold">✓</span>}
                    </div>
                    <span className="text-xs font-semibold">Heavy-duty water-sealed 10L drybag</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 uppercase font-bold">Priority 2</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. FAQ ACCORDION SECTION */}
      <section id="faq" className="py-20 md:py-24 bg-white dark:bg-[#202124] border-t border-b border-[#DADCE0] dark:border-[#3C4043]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs uppercase font-bold text-purple-600 dark:text-purple-400 tracking-widest block">Answers</span>
            <h2 className="text-3xl font-sans font-medium text-slate-900 dark:text-white mt-2 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-3">
              Everything you need to know about MonsoonAI and its integration parameters.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How does the offline-first mode work during actual cell network cuts?",
                a: "MonsoonAI is a progressive web application (PWA) caching essential assets. Checklists, static guides, and your last loaded shelter coordinates are kept in indexed databases or local storage. You will always have access to safety lists and shelter details even when cellular signals fail."
              },
              {
                q: "How is Gemini AI integrated into citizen portals?",
                a: "Our assistant leverages standard Gemini model aliases via the secure server backend. When you describe symptoms or ask questions, the copilot reads local weather alerts and provides highly tailored suggestions, like safe shelter routes and specific sandbag placements."
              },
              {
                q: "Can first responders trust the resident crowdsourced waterlogging reports?",
                a: "Absolutely. Incident reports filed by citizens undergo a priority-sorting algorithm. Rescuers can view verified reports, filter by water depth, inspect map pins, and update status from 'Reported' to 'Dispatched' or 'Resolved' instantly."
              },
              {
                q: "What is the preparedness readiness score?",
                a: "It's a mathematical index based on essential safety products loaded in your household dry-bag checklist. Ticking items increases the score, giving you confidence and guidance prior to peak rain events."
              }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="bg-[#F8F9FA] dark:bg-[#1F2023] border border-[#DADCE0] dark:border-[#3C4043] rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaqId(openFaqId === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#1A73E8] dark:text-[#8ab4f8] shrink-0" />
                    {item.q}
                  </span>
                  <span className="text-lg font-bold text-slate-400">
                    {openFaqId === idx ? "−" : "+"}
                  </span>
                </button>
                
                <AnimatePresence initial={false}>
                  {openFaqId === idx && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-[#DADCE0]/50 dark:border-[#3C4043]/50">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CALL TO ACTION */}
      <section className="py-20 bg-gradient-to-br from-[#1A73E8] to-[#1557B0] text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3.5xl sm:text-4.5xl font-sans font-medium tracking-tight">
            Ready to Protect Your Community?
          </h2>
          <p className="text-blue-100 text-sm max-w-xl mx-auto mt-4 leading-relaxed">
            Create an account to lock in your safe coordinates, receive urgent alerts, connect with local squads, and start pre-planning. Or instantly access our fully functioning demo portals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 max-w-md mx-auto">
            <Button 
              onClick={() => navigate("/register")}
              variant="neutral" 
              size="lg"
              className="w-full sm:w-auto bg-white hover:bg-slate-100 text-[#1A73E8] border-none font-bold rounded-xl"
            >
              Sign Up for Account
            </Button>
            <Button 
              onClick={() => handleQuickEntry("citizen")}
              variant="ghost" 
              size="lg"
              className="w-full sm:w-auto text-white hover:bg-white/10 font-bold border-2 border-white/40 rounded-xl"
            >
              Try Instant Guest Mode
            </Button>
          </div>
        </div>

        {/* Backdrop visual elements */}
        <div className="absolute -left-24 -bottom-24 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      </section>

      {/* FOOTER */}
      <footer className="bg-[#F8F9FA] dark:bg-[#1F2023] py-12 border-t border-[#DADCE0] dark:border-[#3C4043]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#1A73E8] flex items-center justify-center text-white font-bold text-xs">
              M
            </div>
            <span className="font-sans font-medium text-slate-800 dark:text-white">
              Monsoon<span className="text-[#1A73E8] font-bold">AI</span> Network
            </span>
          </div>
          
          <div className="flex gap-6">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:underline">Home</button>
            <button onClick={() => navigate("/login")} className="hover:underline">Citizen Login</button>
            <button onClick={() => navigate("/officer/login")} className="hover:underline">Officer Login</button>
            <button onClick={() => navigate("/register")} className="hover:underline">Register</button>
          </div>

          <div>
            © 2026 MonsoonAI. Built in partnership with AI Studio for supreme emergency safety management.
          </div>
        </div>
      </footer>

    </div>
  );
}

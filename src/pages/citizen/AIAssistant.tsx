import { useState, useRef, useEffect, FormEvent } from "react";
import { Bot, Send, User, Sparkles, RefreshCw, Zap, Mic, MicOff, Volume2, VolumeX, ShieldAlert } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Skeleton from "../../components/ui/Skeleton";
import { useLanguageStore, Language } from "../../store/languageStore";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

const quickVoiceQueries = {
  en: [
    { title: "Nearest Relief Camp", icon: "🏡", text: "Where is the nearest safe relief shelter camp right now?" },
    { title: "Flood Safety Rules", icon: "🌧️", text: "What are the most important safety guidelines to survive heavy flooding and waterlogging?" },
    { title: "Dry-Bag Pack List", icon: "🎒", text: "What are the essential items to pack in a waterproof emergency dry-bag?" },
    { title: "Emergency Help Numbers", icon: "📞", text: "Who should I call in case of immediate water logging or rescue emergency?" }
  ],
  hi: [
    { title: "निकटतम राहत शिविर", icon: "🏡", text: "अभी सबसे पास में खुला हुआ सुरक्षित राहत शिविर कहाँ है?" },
    { title: "बाढ़ से सुरक्षा नियम", icon: "🌧️", text: "भारी बाढ़ और जलभराव के दौरान खुद को सुरक्षित रखने के लिए क्या नियम हैं?" },
    { title: "जरूरी सामान की लिस्ट", icon: "🎒", text: "वाटरप्रूफ आपातकालीन बैग में कौन सा सामान रखना सबसे जरूरी है?" },
    { title: "आपातकालीन नंबर", icon: "📞", text: "जलभराव या आपातकालीन बचाव के लिए मुझे किस नंबर पर संपर्क करना चाहिए?" }
  ],
  mr: [
    { title: "जवळची निवारा छावणी", icon: "🏡", text: "सध्या सर्वात जवळची खुली आणि सुरक्षित आपत्कालीन निवारा छावणी कुठे आहे?" },
    { title: "पुरापासून बचाव", icon: "🌧️", text: "मुसळधार पूर आणि पाणी साचल्यास सुरक्षित राहण्यासाठी काय करावे?" },
    { title: "महत्वाच्या वस्तू यादी", icon: "🎒", text: "वॉटरप्रूफ आपत्कालीन बॅगमध्ये कोणत्या महत्त्वाच्या वस्तू ठेवणे आवश्यक आहे?" },
    { title: "आपत्कालीन संपर्क नंबर", icon: "📞", text: "पाणी साचल्यास किंवा बचावासाठी मी कोणत्या नंबरवर संपर्क साधू?" }
  ]
};

export default function AIAssistant() {
  const { language, setLanguage, t } = useLanguageStore();
  const [activeTab, setActiveTab] = useState<"standard" | "easy-voice">("easy-voice");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "ai",
      text: "Hello! I am your MonsoonAI Safety Assistant, powered by Google's Gemini. I have access to live precipitation models, safety guidelines, and active shelter lists. How can I help secure your household today?",
      timestamp: "10:30 AM"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Easy mode voice assistant state
  const [easyInput, setEasyInput] = useState("");
  const [easyResponse, setEasyResponse] = useState<string>("");
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeakingResponse, setIsSpeakingResponse] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const [easyIsLoading, setEasyIsLoading] = useState(false);

  const recognitionRef = useRef<any>(null);

  const promptChips = [
    "Draft a family emergency dry-bag list",
    "How do I prevent electrical shocks during a flood?",
    "What are high-risk indicators of structural collapse?",
    "Rafting and swimming precautions in standing water"
  ];

  // Speech Recognition Hook and Setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      
      if (language === "hi") {
        rec.lang = "hi-IN";
      } else if (language === "mr") {
        rec.lang = "mr-IN";
      } else {
        rec.lang = "en-IN";
      }

      rec.onstart = () => {
        setIsRecording(true);
        setSpeechError("");
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          if (activeTab === "easy-voice") {
            setEasyInput(transcript);
            handleEasyVoiceSend(transcript);
          } else {
            setInputText(transcript);
          }
        }
      };

      rec.onerror = (event: any) => {
        console.error("Speech recognition error:", event);
        if (event.error === "not-allowed") {
          setSpeechError(
            language === "hi" 
              ? "माइक्रोफोन की अनुमति नहीं है। कृपया माइक्रोफोन चालू करें या नीचे दिए गए कार्ड को दबाएं।" 
              : language === "mr"
              ? "मायक्रोफोन परवानगी नाकारली. कृपया मायक्रोफोन सुरू करा किंवा खालील कार्डवर दाबा."
              : "Microphone permission denied. Please allow microphone access or select a quick question card below."
          );
        } else {
          setSpeechError(
            language === "hi"
              ? "आवाज स्पष्ट नहीं आई। कृपया फिर से कोशिश करें या नीचे दिए गए कार्ड को दबाएं।"
              : language === "mr"
              ? "स्पष्ट ऐकू आले नाही. कृपया पुन्हा प्रयत्न करा किंवा खालील कार्ड दाबा."
              : "Could not hear clearly. Please try again or select a quick question card."
          );
        }
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      stopResponseSpeaking();
    };
  }, [language, activeTab]);

  const startRecording = () => {
    if (!recognitionRef.current) {
      setSpeechError(
        language === "hi"
          ? "इस ब्राउज़र में आवाज पहचान समर्थित नहीं है। कृपया नीचे दिए गए बटनों का उपयोग करें।"
          : language === "mr"
          ? "या ब्राउझरमध्ये आवाज ओळख समर्थित नाही. कृपया खालील कार्ड्स वापरा."
          : "Speech recognition is not supported in this browser. Please use the quick cards below."
      );
      return;
    }
    stopResponseSpeaking();
    setIsSpeakingResponse(false);
    try {
      recognitionRef.current.start();
    } catch (err) {
      console.error("Error starting speech recognition:", err);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  // Text to Speech narration
  const speakResponse = (textToSpeak: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    
    // Clean up Markdown formatting tags before speaking
    const cleanText = textToSpeak
      .replace(/\*+/g, "")
      .replace(/#+/g, "")
      .replace(/-\s+/g, "")
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    if (language === "hi") {
      utterance.lang = "hi-IN";
    } else if (language === "mr") {
      utterance.lang = "mr-IN";
    } else {
      utterance.lang = "en-IN";
    }

    utterance.onend = () => {
      setIsSpeakingResponse(false);
    };
    utterance.onerror = () => {
      setIsSpeakingResponse(false);
    };
    
    setIsSpeakingResponse(true);
    window.speechSynthesis.speak(utterance);
  };

  const stopResponseSpeaking = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingResponse(false);
  };

  // Real Gemini Query Handler
  const fetchGeminiResponse = async (prompt: string): Promise<string> => {
    const response = await fetch("/api/gemini/query", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        language,
      }),
    });
    
    if (!response.ok) {
      throw new Error("Failed to get response from Gemini server");
    }

    const data = await response.json();
    return data.text;
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      const aiResponseText = await fetchGeminiResponse(textToSend);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      const errMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: language === "hi" 
          ? "क्षमा करें, मैं इस समय सर्वर से नहीं जुड़ पा रहा हूँ। कृपया अपने इंटरनेट कनेक्शन की जांच करें या आपातकाल के लिए सीधे लाल SOS बटन का उपयोग करें।" 
          : language === "mr"
          ? "क्षमस्व, मी या क्षणी सर्वरशी कनेक्ट करू शकत नाही. कृपया तुमचे इंटरनेट कनेक्शन तपासा किंवा तात्काळ बचावासाठी थेट लाल SOS बटण दाबा."
          : "I am having trouble connecting to the safety command center. Please verify your internet connection, or tap the red SOS button for immediate rescue.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  // Easy mode direct query executor
  const handleEasyVoiceSend = async (queryText: string) => {
    if (!queryText.trim()) return;
    setEasyInput(queryText);
    setEasyIsLoading(true);
    setEasyResponse("");
    stopResponseSpeaking();

    try {
      const result = await fetchGeminiResponse(queryText);
      setEasyResponse(result);
      // Auto narration for accessibility
      speakResponse(result);
    } catch (error) {
      console.error(error);
      const failText = language === "hi"
        ? "बाढ़ सुरक्षा नेटवर्क से जुड़ने में असमर्थ। कृपया बाद में प्रयास करें या सीधे एसओएस (SOS) दबाएं।"
        : language === "mr"
        ? "पूर सुरक्षा नेटवर्कशी जोडण्यात अयशस्वी. कृपया पुन्हा प्रयत्न करा किंवा थेट SOS दाबा."
        : "Failed to connect to the safety network. Please try again or use direct SOS.";
      setEasyResponse(failText);
      speakResponse(failText);
    } finally {
      setEasyIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const currentQuickQueries = quickVoiceQueries[language] || quickVoiceQueries.en;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] space-y-4">
      <PageHeader
        title={t("aiSafetyCompanionTitle")}
        description={t("aiAssistantDesc")}
        icon={Bot}
        actions={
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200/50 dark:border-slate-700/60 shadow-sm">
            <button
              onClick={() => {
                stopResponseSpeaking();
                setActiveTab("easy-voice");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "easy-voice"
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>🎙️ {language === "hi" ? "आसान आवाज मोड" : language === "mr" ? "सोपे आवाज मोड" : "Easy Voice Mode"}</span>
            </button>
            <button
              onClick={() => {
                stopResponseSpeaking();
                setActiveTab("standard");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "standard"
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
              }`}
            >
              <span>💬 {language === "hi" ? "चैट रूम" : language === "mr" ? "चॅट रूम" : "Chat Workspace"}</span>
            </button>
          </div>
        }
      />

      {activeTab === "easy-voice" ? (
        /* SPECIALIZED NON-TECH CITIZEN MODAL / FULL-SCREEN ZONE */
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
          
          {/* Easy Left - Main spoken controls */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-amber-50 to-orange-50/60 dark:from-slate-900 dark:to-slate-950 border border-amber-200/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-y-auto">
            
            <div className="space-y-6">
              {/* Native Language Selectors - One touch */}
              <div className="space-y-2">
                <span className="block text-xs font-black text-slate-500 uppercase tracking-widest">
                  {language === "hi" ? "१. भाषा बदलें" : language === "mr" ? "१. भाषा बदला" : "1. Choose Language"}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { code: "en", label: "English 🇬🇧" },
                    { code: "hi", label: "हिंदी 🇮🇳" },
                    { code: "mr", label: "मराठी 🇮🇳" }
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        stopResponseSpeaking();
                        setLanguage(lang.code as Language);
                      }}
                      className={`py-3.5 px-2 rounded-2xl font-black text-sm border-2 transition-all shadow-sm active:scale-95 cursor-pointer ${
                        language === lang.code
                          ? "bg-amber-500 border-amber-600 text-slate-950 font-sans"
                          : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Big Mic Interactive Control Area */}
              <div className="space-y-3 pt-2 text-center flex flex-col items-center">
                <span className="block text-xs font-black text-slate-500 uppercase tracking-widest self-start">
                  {language === "hi" ? "२. बटन दबाकर सवाल बोलें" : language === "mr" ? "२. बटन दाबून प्रश्न बोला" : "2. Tap & Speak Question"}
                </span>

                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`w-36 h-36 rounded-full flex flex-col items-center justify-center gap-2 shadow-lg transition-all active:scale-95 border-4 cursor-pointer relative overflow-hidden ${
                    isRecording
                      ? "bg-red-600 border-red-500 text-white animate-pulse"
                      : "bg-amber-500 hover:bg-amber-400 border-amber-300 dark:border-amber-600 text-slate-950"
                  }`}
                >
                  {isRecording ? (
                    <>
                      <MicOff className="w-12 h-12" />
                      <span className="text-[10px] font-black uppercase tracking-wider animate-bounce">
                        {language === "hi" ? "सुन रहे हैं" : language === "mr" ? "ऐकत आहे" : "Listening"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-12 h-12" />
                      <span className="text-xs font-black uppercase tracking-wider">
                        {language === "hi" ? "बोलने के लिए दबाएं" : language === "mr" ? "बोलण्यासाठी दाबा" : "Tap to Speak"}
                      </span>
                    </>
                  )}
                </button>

                {isRecording && (
                  <p className="text-xs text-red-600 dark:text-red-400 font-bold animate-pulse">
                    {language === "hi" ? "● बोलना जारी रखें..." : language === "mr" ? "● बोलणे चालू ठेवा..." : "● Speaking... keep talking"}
                  </p>
                )}

                {speechError && (
                  <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 border border-red-200/50 p-3 rounded-2xl text-xs font-semibold leading-relaxed">
                    {speechError}
                  </div>
                )}
              </div>
            </div>

            {/* Quick click Cards fallback list for low-tech citizens */}
            <div className="space-y-2.5 pt-6 border-t border-amber-200/40 dark:border-slate-800/60 mt-4">
              <span className="block text-xs font-black text-slate-500 uppercase tracking-widest">
                {language === "hi" ? "या सीधा सवाल दबाएं" : language === "mr" ? "किंवा थेट प्रश्न निवडा" : "Or Single-Tap common questions"}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentQuickQueries.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleEasyVoiceSend(q.text)}
                    disabled={easyIsLoading}
                    className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-left transition-all active:scale-95 cursor-pointer flex items-center gap-2.5 shadow-sm"
                  >
                    <span className="text-2xl shrink-0">{q.icon}</span>
                    <div className="min-w-0">
                      <span className="block font-black text-xs text-slate-800 dark:text-slate-100 truncate">
                        {q.title}
                      </span>
                      <span className="block text-[10px] text-slate-400 truncate">
                        {language === "hi" ? "क्लिक करें" : language === "mr" ? "क्लिक करा" : "Tap here"}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Easy Right - Big Accessible Response Screen */}
          <div className="lg:col-span-7 flex flex-col bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm h-full relative">
            
            {/* Display screen top bar */}
            <div className="px-5 py-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800/60 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-amber-500" />
                <span className="font-sans font-black text-sm text-slate-800 dark:text-slate-200">
                  {language === "hi" ? "सुरक्षा सहायक का जवाब" : language === "mr" ? "सुरक्षा सहाय्यकाचे उत्तर" : "Safety Assistant Answer"}
                </span>
              </div>
              
              {easyResponse && (
                <div className="flex gap-1.5">
                  <Button
                    onClick={() => speakResponse(easyResponse)}
                    variant={isSpeakingResponse ? "danger" : "primary"}
                    size="sm"
                    icon={isSpeakingResponse ? VolumeX : Volume2}
                    className="rounded-xl px-4 text-xs font-black"
                  >
                    {isSpeakingResponse 
                      ? (language === "hi" ? "आवाज बंद करें" : language === "mr" ? "आवाज बंद करा" : "Stop Voice") 
                      : (language === "hi" ? "आवाज में सुनें 🔊" : language === "mr" ? "आवाजात ऐका 🔊" : "Listen Out Loud 🔊")}
                  </Button>
                </div>
              )}
            </div>

            {/* Answer body with large fonts */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {easyIsLoading ? (
                <div className="space-y-4 pt-12 max-w-lg mx-auto">
                  <div className="flex justify-center">
                    <Bot className="w-12 h-12 text-amber-500 animate-bounce" />
                  </div>
                  <h4 className="text-center font-black text-sm text-slate-600 dark:text-slate-300">
                    {language === "hi" ? "सुरक्षा सहायक जानकारी ला रहा है..." : language === "mr" ? "सुरक्षा सहाय्यक माहिती आणत आहे..." : "Safety assistant fetching live instructions..."}
                  </h4>
                  <Skeleton height={20} className="rounded-xl" />
                  <Skeleton height={20} className="rounded-xl w-[85%]" />
                  <Skeleton height={20} className="rounded-xl w-[70%]" />
                </div>
              ) : easyResponse ? (
                <div className="space-y-5">
                  {/* Your Question echo box */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80">
                    <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                      {language === "hi" ? "आपका सवाल" : language === "mr" ? "तुमचा प्रश्न" : "Your Question"}
                    </span>
                    <p className="font-bold text-sm text-slate-700 dark:text-slate-300">
                      &ldquo;{easyInput}&rdquo;
                    </p>
                  </div>

                  {/* High Contrast Large Font Answer */}
                  <div className="space-y-3.5 text-base leading-relaxed text-slate-800 dark:text-slate-100">
                    {easyResponse.split("\n\n").map((paragraph, pIdx) => {
                      if (paragraph.startsWith("###")) {
                        return (
                          <h3 key={pIdx} className="font-sans font-black text-lg text-amber-600 dark:text-amber-400 mt-4 mb-2">
                            {paragraph.replace("###", "").trim()}
                          </h3>
                        );
                      }
                      if (paragraph.startsWith("*") || paragraph.match(/^\d\./)) {
                        return (
                          <ul key={pIdx} className="list-disc pl-5 space-y-2 mt-2">
                            {paragraph.split("\n").map((line, lIdx) => (
                              <li key={lIdx} className="font-medium text-slate-800 dark:text-slate-100">
                                {line.replace(/^(\*|\d\.)\s*/, "").replace(/\*\*(.*?)\*\*/g, "$1")}
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      return <p key={pIdx} className="font-medium">{paragraph}</p>;
                    })}
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl">
                  <span className="text-5xl animate-bounce">🗣️</span>
                  <h3 className="font-sans font-black text-lg text-slate-700 dark:text-slate-300 mt-4">
                    {language === "hi" ? "आवाज गाइड शुरू करें" : language === "mr" ? "आवाज मार्गदर्शक सुरू करा" : "Voice Guide Ready"}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mt-2">
                    {language === "hi" 
                      ? "बटन दबाकर अपना प्रश्न बोलें, सुरक्षा सहायक तुरंत उसे सुनकर बोलकर उत्तर देगा।" 
                      : language === "mr"
                      ? "बटण दाबा आणि तुमचा प्रश्न बोला, सुरक्षा सहाय्यक लगेच तो ऐकून उत्तर देईल."
                      : "Tap the microphone, say your safety question, and listen to instant real-time advice."}
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>
      ) : (
        /* STANDARD CHAT WORKSPACE (FOR TYPING DETAILED QUERIES) */
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 overflow-hidden">
          {/* Left Side Prompt Helper panel */}
          <div className="hidden lg:flex flex-col gap-4 col-span-1">
            <Card
              title="Smart Quick Actions"
              subtitle="Trigger immediate Gemini guidance"
              className="h-full bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
            >
              <div className="flex flex-col gap-2.5 pt-2">
                {promptChips.map((chip, index) => (
                  <button
                    key={index}
                    onClick={() => handleSendMessage(chip)}
                    disabled={isTyping}
                    className="w-full text-left p-3 text-xs font-medium rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20 hover:bg-primary-light/5 dark:hover:bg-primary-dark/5 hover:border-primary-light/30 dark:hover:border-primary-dark/30 text-slate-700 dark:text-slate-300 transition-all active:scale-95 flex items-start gap-2 group"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span>{chip}</span>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Dynamic Chat Dialog Space */}
          <div className="flex flex-col col-span-1 lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm h-full relative">
            
            {/* Chat Messages Log */}
            <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4">
              {messages.map((m) => {
                const isAI = m.sender === "ai";
                return (
                  <div
                    key={m.id}
                    className={`flex gap-3 max-w-[85%] ${
                      isAI ? "self-start" : "ml-auto flex-row-reverse"
                    }`}
                  >
                    {/* Avatar Icon */}
                    <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center shrink-0 ${
                      isAI 
                        ? "bg-primary-light/10 text-primary-light dark:bg-primary-dark/15 dark:text-primary-dark" 
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}>
                      {isAI ? <Bot className="w-4.5 h-4.5" /> : <User className="w-4.5 h-4.5" />}
                    </div>

                    <div className="space-y-1">
                      <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        isAI
                          ? "bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800/40"
                          : "bg-primary-light text-white dark:bg-primary-dark dark:text-slate-950 font-medium"
                      }`}>
                        <div className="space-y-2">
                          {m.text.split("\n\n").map((paragraph, pIdx) => {
                            if (paragraph.startsWith("###")) {
                              return <h4 key={pIdx} className="font-bold font-display text-sm mt-1 mb-1">{paragraph.replace("###", "").trim()}</h4>;
                            }
                            if (paragraph.startsWith("*") || paragraph.match(/^\d\./)) {
                              return (
                                <ul key={pIdx} className="list-disc pl-4 space-y-1 text-xs">
                                  {paragraph.split("\n").map((line, lIdx) => (
                                    <li key={lIdx}>
                                      {line.replace(/^(\*|\d\.)\s*/, "").replace(/\*\*(.*?)\*\*/g, "$1")}
                                    </li>
                                  ))}
                                </ul>
                              );
                            }
                            return <p key={pIdx} className="text-xs sm:text-sm">{paragraph}</p>;
                          })}
                        </div>
                      </div>
                      <div className={`text-[10px] font-mono text-slate-400 flex items-center gap-2 ${isAI ? "" : "justify-end"}`}>
                        <span>{m.timestamp}</span>
                        {isAI && (
                          <button 
                            onClick={() => speakResponse(m.text)} 
                            className="text-amber-500 hover:text-amber-600 font-bold ml-1 flex items-center gap-0.5"
                          >
                            <Volume2 className="w-3 h-3" />
                            <span>Listen</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Typing indicator placeholder */}
              {isTyping && (
                <div className="flex gap-3 max-w-[80%]">
                  <div className="w-8.5 h-8.5 rounded-xl bg-primary-light/10 text-primary-light dark:bg-primary-dark/15 dark:text-primary-dark flex items-center justify-center shrink-0">
                    <Bot className="w-4.5 h-4.5 animate-bounce" />
                  </div>
                  <div className="space-y-2 w-full max-w-sm">
                    <Skeleton height={24} width="100%" className="rounded-xl" />
                    <Skeleton height={16} width="60%" className="rounded-xl" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick mobile chips */}
            <div className="lg:hidden flex gap-2 overflow-x-auto px-4 py-2 border-t border-slate-50 dark:border-slate-800/40 scrollbar-none bg-slate-50/20">
              {promptChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip)}
                  className="shrink-0 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-[10px] font-semibold px-3 py-1.5 rounded-full text-slate-700 dark:text-slate-300 active:scale-95 transition-transform"
                >
                  {chip.slice(0, 22)}...
                </button>
              ))}
            </div>

            {/* Chat Form Entry */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-slate-50 dark:border-slate-800/60 bg-white dark:bg-slate-900 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask Gemini: e.g., 'What are electrical shock safeguards?'"
                disabled={isTyping}
                className="flex-1 px-4 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-light bg-transparent dark:border-slate-800 dark:text-white"
              />
              
              {/* Optional Standard Mic Button */}
              <button
                type="button"
                onClick={isRecording ? stopRecording : startRecording}
                className={`p-2.5 rounded-xl border flex items-center justify-center transition-all ${
                  isRecording 
                    ? "bg-red-600 text-white border-red-500 animate-pulse" 
                    : "border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white"
                }`}
              >
                <Mic className="w-5 h-5" />
              </button>

              <Button
                type="submit"
                variant="primary"
                disabled={isTyping || !inputText.trim()}
                icon={Send}
                className="shrink-0 animate-fade-in"
              >
                <span className="hidden sm:inline">Ask AI</span>
              </Button>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}

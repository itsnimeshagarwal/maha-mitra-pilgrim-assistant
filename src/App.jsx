import { useState } from "react";
import Navbar from "./components/Navbar";
import LanguageSelector from "./components/LanguageSelector";
import ChatBox from "./components/ChatBox";
import EmergencyPanel from "./components/EmergencyPanel";
import FAQSection from "./components/FAQSection";
import Planner from "./components/Planner";
import AccessibilityToggle from "./components/AccessibilityToggle";
import ServiceDirectory from "./components/ServiceDirectory";
import DailyUpdates from "./components/DailyUpdates";
import LostFound from "./components/LostFound";
import heroImage from "./assets/mahakumbh.jpeg";
import AuspiciousTimings from './components/AuspiciousTimings';
import GhatDensity from "./components/GhatDensity";
import PilgrimIDCard from './components/PilgrimIDCard';
import FloatingMap from './components/FloatingMap';
import PanicButton from './components/PanicButton';
import CrowdRadar from './components/CrowdRadar';
import LiveIncidentFeed from './components/LiveIncidentFeed';
import CrowdMovementSimulation from './components/CrowdMovementSimulation';

function App() {
  const [language, setLanguage] =
    useState("English");

  const [
    accessibilityMode,
    setAccessibilityMode
  ] = useState(false);

  const [
    emergencyQuestion,
    setEmergencyQuestion
  ] = useState("");

  const [activePanel, setActivePanel] = useState(null);

  const handleQuickQuestion = (question) => {
    setEmergencyQuestion(question);

    // Slight delay ensures the state updates before we scroll
    setTimeout(() => {
      const chatElement = document.getElementById("chatbox");
      if (chatElement) {
        chatElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100">
      <Navbar />

      <FloatingMap language={language} setEmergencyQuestion={handleQuickQuestion} />

      <div
        className={`max-w-5xl mx-auto p-8 ${
          accessibilityMode
            ? "text-xl"
            : ""
        }`}
      >

        <div 
          className="relative overflow-hidden text-white p-10 rounded-3xl shadow-2xl mb-8 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`
          }}
        >

          <div className="absolute inset-0 bg-black/50"></div>

          <div className="relative z-10">

            <h1 className="text-6xl font-black mb-3 drop-shadow-lg">
              🕉 MahaMitra AI
            </h1>

            <p className="text-2xl font-bold mb-4 text-yellow-100">
              Mahakumbh 2028 Pilgrim Assistant
            </p>

            <p className="max-w-3xl text-lg">
              Navigate the world's largest spiritual gathering with
              AI-powered guidance, emergency support, multilingual
              communication, pilgrimage planning, and real-time assistance.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              
              <span className="backdrop-blur-md bg-white/20 border border-white/30 px-4 py-2 rounded-full font-semibold shadow-lg">
                🕉 Spiritual Guidance
              </span>

              <span className="backdrop-blur-md bg-white/20 border border-white/30 px-4 py-2 rounded-full font-semibold shadow-lg">
                🚑 Emergency Help
              </span>

              <span className="backdrop-blur-md bg-white/20 border border-white/30 px-4 py-2 rounded-full font-semibold shadow-lg">
                🌐 Multilingual
              </span>

              <span className="backdrop-blur-md bg-white/20 border border-white/30 px-4 py-2 rounded-full font-semibold shadow-lg">
                🎤 Voice Enabled
              </span>

            </div>

          </div>

        </div>

        <LanguageSelector
          language={language}
          setLanguage={setLanguage}
        />

        <AccessibilityToggle
          accessibilityMode={accessibilityMode}
          setAccessibilityMode={
            setAccessibilityMode
          }
        />

        <LiveIncidentFeed language={language} />

        <AuspiciousTimings
          language={language}
          setEmergencyQuestion={handleQuickQuestion}
        />

        <div id="crowd-monitor">
          <GhatDensity
            language={language}
            setEmergencyQuestion={handleQuickQuestion}
          />
        </div>

        <div id="offline-id">
          <PilgrimIDCard language={language} />
        </div>

        <CrowdMovementSimulation language={language} />

        <div id="faq">
          <FAQSection setEmergencyQuestion={handleQuickQuestion} />
        </div>

        <div id="services">
          <ServiceDirectory setEmergencyQuestion={handleQuickQuestion} />
        </div>

        <LostFound setEmergencyQuestion={handleQuickQuestion} />

        <div id="emergency">
          <EmergencyPanel setEmergencyQuestion={handleQuickQuestion} />
        </div>

        <div id="chatbox">
          <ChatBox
            language={language}
            emergencyQuestion={emergencyQuestion}
          />
        </div>

        <DailyUpdates language={language} />

        <div id="planner">
          <Planner language={language} />
        </div>

        <PanicButton language={language} />

        <CrowdRadar language={language} />

        <div className="mt-6 flex justify-end">
          <div className="relative group">

            <div className="flex items-center gap-2 px-5 py-2 rounded-full
              bg-white/70 backdrop-blur-xl
              border border-sky-200 shadow-lg">

              <span className="text-blue-500">🌐</span>

              <span className="text-sm font-semibold text-gray-700">
                {language}
              </span>

              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            </div>

            {/* glow */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100
              bg-gradient-to-r from-sky-200/40 to-indigo-200/40 blur-xl transition"></div>
              
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
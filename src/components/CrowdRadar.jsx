import React, { useState } from "react";

export default function CrowdRadar({ language }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scanning, setScanning] = useState(false);

  // Fixed the translation logic so Hindi loads properly
  const t = {
    en: {
      tooltip: "Live Crowd Radar",
      title: "Sector Radar",
      subtitle: "Real-time density & authority connect",
      overall: "Overall Mela Density",
      safe: "Safe",
      crowded: "Crowded",
      critical: "CRITICAL",
      contact: "Contact Warden",
      refresh: "Scan Sectors",
      sectors: [
        { name: "Triveni Sangam", density: 92, status: "critical" },
        { name: "Sector 4 (Tents)", density: 65, status: "crowded" },
        { name: "Saraswati Ghat", density: 30, status: "safe" }
      ]
    },
    hi: {
      tooltip: "लाइव भीड़ रडार",
      title: "सेक्टर रडार",
      subtitle: "रीयल-टाइम घनत्व और अधिकारी संपर्क",
      overall: "कुल मेला घनत्व",
      safe: "सुरक्षित",
      crowded: "भीड़भाड़",
      critical: "अति-भीड़",
      contact: "वार्डन से संपर्क करें",
      refresh: "सेक्टर स्कैन करें",
      sectors: [
        { name: "त्रिवेणी संगम", density: 92, status: "critical" },
        { name: "सेक्टर 4 (टेंट)", density: 65, status: "crowded" },
        { name: "सरस्वती घाट", density: 30, status: "safe" }
      ]
    }
  }[language === "hi" ? "hi" : "en"];

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => setScanning(false), 1800);
  };

  const getStatusColor = (status) => {
    if (status === "critical")
      return "border-red-500/40 bg-red-500/10 text-red-300";
    if (status === "crowded")
      return "border-amber-500/40 bg-amber-500/10 text-amber-300";
    return "border-emerald-400/30 bg-emerald-500/10 text-emerald-300";
  };

  const getBarColor = (density) => {
    if (density > 85)
      return "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.7)]";
    if (density > 50)
      return "bg-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.6)]";
    return "bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.6)]";
  };

  return (
    <>
      {/* 📡 FLOATING BUTTON - Adjusted Spacing & Upgraded Animation */}
      <button
        onClick={() => setIsOpen(true)}
        // Moved down to bottom-[8rem] to close the gap, and right to left-8 for perfect alignment
        className="fixed bottom-[8rem] left-8 z-50 w-16 h-16
        rounded-full flex items-center justify-center
        bg-gray-900 border-2 border-cyan-400/50
        shadow-[0_0_30px_rgba(6,182,212,0.35)]
        hover:scale-110 transition-all duration-300 group"
      >
        {/* PREMIUM RADAR SWEEP ANIMATIONS */}
        {/* 1. Inner glowing sonar beam (conic gradient) */}
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_70%,rgba(6,182,212,0.6)_100%)] animate-spin" style={{ animationDuration: '2s' }} />
        
        {/* 2. Outer roaming rings (breaking OUTSIDE the button) */}
        <div className="absolute -inset-2 rounded-full border-t-2 border-r border-cyan-400/60 animate-spin" style={{ animationDuration: '3s' }} />
        <div className="absolute -inset-4 rounded-full border-b-2 border-l border-cyan-500/40 animate-[spin_4s_linear_infinite_reverse]" />

        <span className="relative text-2xl text-cyan-300 z-10">
          📡
        </span>

        <div className="absolute left-20 px-3 py-1 bg-cyan-950 text-cyan-100 text-xs rounded-lg opacity-0 group-hover:opacity-100 transition whitespace-nowrap border border-cyan-500/20 pointer-events-none">
          {t.tooltip}
        </div>
      </button>

      {/* BACKDROP */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-[9998]"
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full w-full sm:w-[440px] 
        z-[9999]
        transform transition-transform duration-500 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        bg-[#070B14]/95 backdrop-blur-2xl
        border-r border-cyan-500/20
        shadow-[20px_0_60px_rgba(0,0,0,0.6)]
        text-slate-200 flex flex-col p-7`}
      >
        {/* HEADER */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-2xl font-black bg-gradient-to-r from-cyan-300 to-blue-500 text-transparent bg-clip-text flex items-center gap-2">
              <span className={scanning ? "animate-spin" : ""}>
                ⚲
              </span>
              {t.title}
            </h2>

            <p className="text-xs text-cyan-400/60 uppercase tracking-widest mt-1 font-bold">
              {t.subtitle}
            </p>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="text-cyan-400/60 hover:text-cyan-200 text-3xl transition-colors"
          >
            ✕
          </button>
        </div>

        {/* OVERALL STATUS */}
        <div className="p-5 rounded-3xl mb-6
          bg-white/5 border border-cyan-500/20 relative overflow-hidden">

          <div className="absolute inset-0 bg-cyan-500/10 blur-3xl" />

          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            {t.overall}
          </p>

          <div className="flex items-end gap-2">
            <span className="text-5xl font-black text-white">
              78<span className="text-cyan-400 text-2xl">%</span>
            </span>
          </div>

          <div className="w-full h-3 bg-black/50 rounded-full mt-4 overflow-hidden">
            <div className="w-[78%] h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-red-500" />
          </div>
        </div>

        {/* SECTORS */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
          {t.sectors.map((s, i) => (
            <div
              key={i}
              className={`p-5 rounded-2xl border transition-all duration-300
              ${getStatusColor(s.status)}
              ${scanning ? "opacity-50 blur-[2px] scale-[0.98]" : "opacity-100 scale-100"}`}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-white text-lg">
                  {s.name}
                </h3>

                <span className="text-[10px] font-black uppercase px-2 py-1 rounded-md bg-black/30 tracking-widest">
                  {t[s.status]}
                </span>
              </div>

              <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden mb-4">
                <div
                  className={`h-full ${getBarColor(s.density)}`}
                  style={{ width: `${s.density}%` }}
                />
              </div>

              {(s.status === "critical" ||
                s.status === "crowded") && (
                <button className="w-full py-3 text-sm font-bold rounded-xl
                  bg-cyan-500/10 border border-cyan-500/30
                  hover:bg-cyan-500/20 transition-all flex justify-center items-center gap-2">
                  📞 {t.contact}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* ACTION */}
        <div className="pt-6 border-t border-cyan-500/20 mt-4">
          <button
            onClick={handleScan}
            className="w-full py-4 rounded-2xl font-black text-cyan-300
            bg-cyan-500/10 border border-cyan-500/30
            hover:bg-cyan-500/20 transition-all uppercase tracking-widest"
          >
            {scanning ? "Scanning Satellites..." : `⟳ ${t.refresh}`}
          </button>
        </div>
      </div>
    </>
  );
}
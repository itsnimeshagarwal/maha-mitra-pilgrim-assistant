import React, { useState } from 'react';

export default function FloatingMap({ language, setEmergencyQuestion }) {
  const [isOpen, setIsOpen] = useState(false);

  const content = {
    en: {
      title: "MahaMitra Command Center",
      status: "LIVE SENSOR FEED",
      services: "OPERATIONAL SERVICES:",
      navBtn: "🧭 NAVIGATE TO SECTOR",
      tooltip: "Access Command Center",
      sectors: [
        { name: "Triveni Sangam", cong: "High", status: "🔴 CRITICAL", svcs: ["Police", "Medical", "Boat"], query: "Triveni Sangam, Prayagraj" },
        { name: "Akhara Camps", cong: "Moderate", status: "🟠 OPTIMAL", svcs: ["Lounge", "Police", "Food"], query: "Kumbh Mela Ground, Prayagraj" },
        { name: "Mega Tent City", cong: "Low", status: "🟢 STABLE", svcs: ["Medical", "Info", "Parking"], query: "Arail Uparhar, Prayagraj" },
        { name: "Dashashwamedh", cong: "Medium", status: "🟡 BUSY", svcs: ["Police", "Info"], query: "Dashashwamedh Ghat, Prayagraj" },
        { name: "Ram Ghat", cong: "Low", status: "🟢 STABLE", svcs: ["Parking", "Lounge"], query: "Ram Ghat, Prayagraj" },
        { name: "Saraswati Ghat", cong: "High", status: "🔴 CRITICAL", svcs: ["Medical", "Rescue"], query: "Saraswati Ghat, Prayagraj" },
      ]
    },
    hi: {
      title: "महामित्र कमांड सेंटर",
      status: "लाइव सेंसर फ़ीड",
      services: "सक्रिय सेवाएं:",
      navBtn: "🧭 सेक्टर के लिए नेविगेट करें",
      tooltip: "लाइव सेक्टर जानकारी",
      sectors: [
        { name: "त्रिवेणी संगम", cong: "High", status: "🔴 अत्यधिक भीड़", svcs: ["पुलिस", "मेडिकल", "नाव"], query: "Triveni Sangam, Prayagraj" },
        { name: "अखाड़ा शिविर", cong: "Moderate", status: "🟠 सामान्य", svcs: ["लाउंज", "पुलिस", "भोजन"], query: "Kumbh Mela Ground, Prayagraj" },
        { name: "टेंट सिटी", cong: "Low", status: "🟢 स्थिर", svcs: ["मेडिकल", "सूचना", "पार्किंग"], query: "Arail Uparhar, Prayagraj" },
        { name: "दशाश्वमेध", cong: "Medium", status: "🟡 व्यस्त", svcs: ["पुलिस", "सूचना"], query: "Dashashwamedh Ghat, Prayagraj" },
        { name: "राम घाट", cong: "Low", status: "🟢 स्थिर", svcs: ["पार्किंग", "लाउंज"], query: "Ram Ghat, Prayagraj" },
        { name: "सरस्वती घाट", cong: "High", status: "🔴 अत्यधिक भीड़", svcs: ["मेडिकल", "बचाव"], query: "Saraswati Ghat, Prayagraj" },
      ]
    }
  };

  const t = content[language] || content.en;

  const openInMaps = (destination) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`, '_blank');
  };

  return (
    <>
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 left-8 z-50 w-16 h-16 rounded-2xl bg-white shadow-[0_10px_25px_rgba(0,0,0,0.2)] flex items-center justify-center hover:scale-105 transition-all border border-gray-200 group"
        >
          {/* White Google-style Map Icon */}
          <svg className="w-8 h-8 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>

          {/* Green pulse indicator */}
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full animate-pulse border-2 border-white"></div>

          {/* Hover Tooltip */}
          <div className="absolute left-20 px-4 py-2 bg-gray-900 text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl border border-white/10 pointer-events-none">
            {t.tooltip}
          </div>
        </button>
      )}

      <div className={`fixed top-0 left-0 h-full w-full sm:w-[550px] bg-[#0B0E14] text-white z-50 overflow-y-auto shadow-2xl transition-transform duration-500 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        <div className="p-8 border-b border-white/10 sticky top-0 bg-[#0B0E14]/90 backdrop-blur-md z-10">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">{t.title}</h2>
              <div className="flex items-center gap-2 mt-2">
                <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
                <p className="text-emerald-400 text-sm font-black uppercase tracking-widest">{t.status}</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-4xl text-gray-500 hover:text-red-500 transition">✕</button>
          </div>
        </div>

        {/* STACKED LIST: changed grid-cols-2 to grid-cols-1 */}
        <div className="p-8 grid grid-cols-1 gap-6">
          {t.sectors.map((s, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-sky-500/50 transition duration-500">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-white tracking-tight">{s.name}</h3>
                <span className="text-xs font-black bg-black/40 px-5 py-2 rounded-full border border-white/5">{s.status}</span>
              </div>
              
              <div className="mb-8">
                <p className="text-xs text-gray-400 uppercase font-black mb-4 tracking-widest">{t.services}</p>
                <div className="flex gap-3 flex-wrap">
                  {s.svcs.map((svc, i) => (
                    <span key={i} className="text-sm bg-sky-900/40 text-sky-100 px-6 py-3 rounded-xl border border-sky-700/30 font-bold">
                      ✨ {svc}
                    </span>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => openInMaps(s.query)} 
                className="w-full py-6 rounded-2xl bg-white text-gray-900 font-black text-sm uppercase tracking-widest hover:bg-sky-400 hover:text-white transition flex items-center justify-center gap-3 shadow-lg"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
                {t.navBtn}
              </button>
            </div>
          ))}
        </div>
      </div>
      
      {isOpen && <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"></div>}
    </>
  );
}
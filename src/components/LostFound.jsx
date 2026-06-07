import { useState } from "react";

export default function LostFound({ setEmergencyQuestion }) {
  // Enhanced data structure to support premium UI
  const assistanceOptions = [
    {
      id: "child",
      title: "I lost my child in the crowd",
      subtitle: "Immediate protocol activation",
      icon: "🧒",
      urgent: true,
      query: "I lost my child in the crowd. What are the immediate exact steps I should take right now at the Mahakumbh?"
    },
    {
      id: "family",
      title: "I lost a family member",
      subtitle: "Find meeting points & broadcast steps",
      icon: "👥",
      urgent: true,
      query: "I lost a family member. What is the procedure to find them or use the public announcement system?"
    },
    {
      id: "phone",
      title: "I lost my mobile phone",
      subtitle: "Secure your data & report location",
      icon: "📱",
      urgent: false,
      query: "I lost my mobile phone. How do I report it and what should I do immediately to secure my data?"
    },
    {
      id: "bag",
      title: "I lost my bag or luggage",
      subtitle: "Locate nearest physical lost & found",
      icon: "🎒",
      urgent: false,
      query: "I lost my bag. Where are the lost and found centers located at the Mahakumbh?"
    },
    {
      id: "found",
      title: "I found someone or something",
      subtitle: "Help reunite them safely",
      icon: "🤝",
      urgent: false,
      query: "I found a lost item or person. Where is the safest place to hand them over to authorities?"
    }
  ];

  return (
    <div className="relative mt-8 w-full max-w-6xl mx-auto rounded-3xl bg-white border border-emerald-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
      
      {/* 🌿 CALMING BACKGROUND GRADIENT */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-br from-white via-emerald-50/40 to-teal-50/40"></div>
      </div>

      <div className="relative z-10 p-6 sm:p-8">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-emerald-100/80 rounded-xl text-emerald-600 text-xl shadow-sm">
                🛟
              </div>
              <h3 className="text-2xl font-extrabold text-gray-800 tracking-tight">
                Lost & Found Assistance
              </h3>
            </div>
            <p className="text-gray-600 font-medium ml-1">
              Stay calm. Select an option below for immediate, step-by-step guidance.
            </p>
          </div>

          {/* NEW FEATURE: EMERGENCY HELPLINE BADGE */}
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2.5 rounded-2xl border border-red-100 shadow-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-sm font-bold tracking-wide">
              Kumbh Helpline: 1920
            </span>
          </div>
        </div>

        {/* OPTIONS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {assistanceOptions.map((item) => (
            <button
              key={item.id}
              onClick={() => setEmergencyQuestion(item.query)}
              className={`
                group relative flex flex-col items-start p-6 text-left w-full
                bg-white rounded-2xl border transition-all duration-300 ease-out
                hover:-translate-y-1 hover:shadow-lg
                ${item.urgent 
                  ? "border-orange-100 hover:border-orange-300 hover:bg-orange-50/30" 
                  : "border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50/50"
                }
              `}
            >
              {/* Content Wrapper with explicit padding-right to prevent text/arrow overlap */}
              <div className="flex items-center gap-4 pr-10 w-full">
                {/* Icon Container */}
                <div className={`
                  flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-2xl text-3xl
                  transition-colors duration-300
                  ${item.urgent 
                    ? "bg-orange-50 group-hover:bg-orange-100" 
                    : "bg-emerald-50 group-hover:bg-emerald-100"
                  }
                `}>
                  {item.icon}
                </div>

                {/* Text Content */}
                <div className="flex flex-col space-y-1 w-full">
                  <span className="font-bold text-gray-800 text-base">
                    {item.title}
                  </span>
                  <span className="text-xs font-medium text-gray-500">
                    {item.subtitle}
                  </span>
                </div>
              </div>

              {/* Decorative Arrow (Positioned in the reserved padding space) */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className={`w-5 h-5 ${item.urgent ? "text-orange-400" : "text-emerald-500"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </div>
            </button>
          ))}
        </div>

        {/* BOTTOM REASSURANCE NOTE */}
        <div className="mt-6 pt-5 border-t border-emerald-100/60">
          <p className="text-sm text-center text-emerald-800/70 font-medium">
            <span className="font-bold">Note:</span> There are over 15+ Khoya-Paya (Lost & Found) centers across the Mela grounds equipped with public address systems.
          </p>
        </div>

      </div>
    </div>
  );
}
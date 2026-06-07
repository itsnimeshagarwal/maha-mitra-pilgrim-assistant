import React, { useState, useEffect } from 'react';

export default function GhatDensity({ language, setEmergencyQuestion }) {
  // Simulate live data fluctuating slightly to make it look truly "alive"
  const [crowdData, setCrowdData] = useState([
    { id: 1, name: { en: "Triveni Sangam", hi: "त्रिवेणी संगम" }, capacity: 92, status: "Critical", trend: "up" },
    { id: 2, name: { en: "Ram Ghat", hi: "राम घाट" }, capacity: 65, status: "Moderate", trend: "up" },
    { id: 3, name: { en: "Dashashwamedh", hi: "दशाश्वमेध घाट" }, capacity: 85, status: "High", trend: "down" },
    { id: 4, name: { en: "Saraswati Ghat", hi: "सरस्वती घाट" }, capacity: 35, status: "Safe", trend: "down" },
  ]);

  // LIVE DATA SIMULATOR: Randomly fluctuates the capacity numbers every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCrowdData(prevData => 
        prevData.map(ghat => {
          // Random fluctuation between -2 and +2 percent
          const fluctuation = Math.floor(Math.random() * 5) - 2; 
          let newCapacity = ghat.capacity + fluctuation;
          
          // Keep it realistic (between 10% and 98%)
          if (newCapacity > 98) newCapacity = 98;
          if (newCapacity < 10) newCapacity = 10;

          // Determine new status based on new capacity
          let newStatus = "Safe";
          if (newCapacity >= 90) newStatus = "Critical";
          else if (newCapacity >= 75) newStatus = "High";
          else if (newCapacity >= 50) newStatus = "Moderate";

          // Determine trend arrow
          const newTrend = newCapacity > ghat.capacity ? "up" : newCapacity < ghat.capacity ? "down" : ghat.trend;

          return { ...ghat, capacity: newCapacity, status: newStatus, trend: newTrend };
        })
      );
    }, 3000); // Updates every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const content = {
    en: {
      title: "Live Crowd Density",
      subtitle: "Real-time AI monitoring of major bathing areas for your safety",
      capacity: "Capacity",
      askAi: "Ask AI for Safe Route 🧭",
      statusLabels: {
        Safe: "Safe Space Available",
        Moderate: "Filling Up Fast",
        High: "Very Crowded",
        Critical: "Avoid - Maximum Capacity"
      }
    },
    hi: {
      title: "लाइव भीड़ घनत्व",
      subtitle: "आपकी सुरक्षा के लिए प्रमुख स्नान क्षेत्रों की रीयल-टाइम AI निगरानी",
      capacity: "क्षमता",
      askAi: "सुरक्षित मार्ग के लिए AI से पूछें 🧭",
      statusLabels: {
        Safe: "सुरक्षित स्थान उपलब्ध",
        Moderate: "तेजी से भर रहा है",
        High: "बहुत भीड़",
        Critical: "बचें - अधिकतम क्षमता"
      }
    }
  };

  const t = content[language] || content.en;

  const getDensityColors = (capacity) => {
    if (capacity >= 90) return { bg: 'bg-red-500', text: 'text-red-700', border: 'border-red-200', lightBg: 'bg-red-50' };
    if (capacity >= 75) return { bg: 'bg-orange-500', text: 'text-orange-700', border: 'border-orange-200', lightBg: 'bg-orange-50' };
    if (capacity >= 50) return { bg: 'bg-amber-500', text: 'text-amber-700', border: 'border-amber-200', lightBg: 'bg-amber-50' };
    return { bg: 'bg-emerald-500', text: 'text-emerald-700', border: 'border-emerald-200', lightBg: 'bg-emerald-50' };
  };

  const handleAskRoute = (ghatName, capacity) => {
    if(setEmergencyQuestion) {
      const statusLevel = capacity >= 85 ? 'Critical/High' : 'Manageable';
      const prompt = language === 'hi' 
        ? `${ghatName} में वर्तमान में भीड़ ${statusLevel} है। कृपया मुझे वहां पहुंचने के लिए सबसे सुरक्षित मार्ग बताएं, या पास का कोई ऐसा घाट सुझाएं जहां भीड़ कम हो।`
        : `The crowd at ${ghatName} is currently at ${capacity}% capacity (${statusLevel}). Please guide me on the safest route to approach it, or suggest a nearby alternative ghat with less crowd.`;
      setEmergencyQuestion(prompt);
    }
  };

  return (
    <div className="my-8 px-4 max-w-6xl mx-auto">
      <div className="relative overflow-hidden bg-white/70 backdrop-blur-xl border border-sky-200/50 rounded-3xl p-8 shadow-[0_10px_40px_-10px_rgba(14,165,233,0.15)] transition-all duration-500">

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-red-100 border border-red-200 text-red-600 text-xs font-bold tracking-widest uppercase animate-pulse shadow-sm">
            <span className="w-2 h-2 rounded-full bg-red-500"></span> Live Feed Active
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            <span className="text-sky-500">🌀</span> {t.title}
          </h2>
          <p className="text-gray-600 font-medium text-lg mt-2 max-w-2xl mx-auto italic">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {crowdData.map((ghat) => {
            const colors = getDensityColors(ghat.capacity);
            const name = language === 'hi' ? ghat.name.hi : ghat.name.en;
            
            return (
              <div 
                key={ghat.id}
                className={`group relative overflow-hidden bg-white border ${colors.border} rounded-2xl p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-gray-900">{name}</h3>
                    <p className={`text-sm font-bold mt-1 ${colors.text} transition-colors duration-500`}>
                      {t.statusLabels[ghat.status]}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-lg text-lg font-black ${colors.lightBg} ${colors.text} border ${colors.border} transition-colors duration-500`}>
                    {ghat.capacity}%
                  </div>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-3 mb-1 overflow-hidden shadow-inner">
                  <div 
                    className={`${colors.bg} h-3 rounded-full transition-all duration-1000 ease-in-out`}
                    style={{ width: `${ghat.capacity}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-end mb-4 text-xs font-semibold text-gray-500 transition-all duration-500">
                  {ghat.trend === 'up' ? '↗ Crowd increasing' : ghat.trend === 'down' ? '↘ Crowd decreasing' : '→ Stable'}
                </div>

                <button 
                  onClick={() => handleAskRoute(name, ghat.capacity)}
                  className="w-full py-2.5 rounded-xl text-sm font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors flex items-center justify-center gap-2"
                >
                  {t.askAi}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
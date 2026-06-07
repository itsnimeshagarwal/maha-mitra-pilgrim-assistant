import React, { useState, useEffect } from 'react';

export default function LiveIncidentFeed({ language }) {
  // We use a state to slightly animate the timestamps to feel "live"
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  // Generate dynamic timestamps (e.g., "Just now", "2m ago")
  const getTime = (offsetMinutes) => {
    const time = new Date(Date.now() - offsetMinutes * 60000);
    return time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const t = {
    en: {
      title: "LIVE COMMAND FEED",
      status: "SYSTEM ACTIVE",
      incidents: [
        { 
          id: 1, 
          type: "critical", 
          icon: "🚨", 
          badge: "URGENT", 
          text: "Stampede risk avoided at Sector 4. Crowd re-routed to Gate B.",
          timeOffset: 0 // Just now
        },
        { 
          id: 2, 
          type: "success", 
          icon: "🚑", 
          badge: "RESOLVED", 
          text: "Medical team deployed at Triveni Sangam. Pilgrim stabilized.",
          timeOffset: 2 
        },
        { 
          id: 3, 
          type: "info", 
          icon: "🚌", 
          badge: "LOGISTICS", 
          text: "Shuttle Fleet 7 arriving at Saraswati Ghat. Boarding starting.",
          timeOffset: 5 
        },
        { 
          id: 4, 
          type: "warning", 
          icon: "⚠️", 
          badge: "ALERT", 
          text: "Heavy fog reported near Pontoon Bridge 3. Visibility low.",
          timeOffset: 12 
        }
      ]
    },
    hi: {
      title: "लाइव कमांड फीड",
      status: "सिस्टम सक्रिय",
      incidents: [
        { 
          id: 1, 
          type: "critical", 
          icon: "🚨", 
          badge: "तत्काल", 
          text: "सेक्टर 4 में भगदड़ का खतरा टला। भीड़ को गेट बी की ओर मोड़ा गया।",
          timeOffset: 0 
        },
        { 
          id: 2, 
          type: "success", 
          icon: "🚑", 
          badge: "समाधान", 
          text: "त्रिवेणी संगम पर मेडिकल टीम तैनात। तीर्थयात्री स्थिर।",
          timeOffset: 2 
        },
        { 
          id: 3, 
          type: "info", 
          icon: "🚌", 
          badge: "लॉजिस्टिक्स", 
          text: "शटल फ्लीट 7 सरस्वती घाट पहुंच रही है। बोर्डिंग शुरू।",
          timeOffset: 5 
        },
        { 
          id: 4, 
          type: "warning", 
          icon: "⚠️", 
          badge: "अलर्ट", 
          text: "पोंटून ब्रिज 3 के पास घना कोहरा। दृश्यता कम।",
          timeOffset: 12 
        }
      ]
    }
  }[language === 'hi' ? 'hi' : 'en'];

  const getSeverityStyles = (type) => {
    switch(type) {
      case 'critical': return { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', badgeBg: 'bg-red-500', glow: 'shadow-[0_0_15px_rgba(239,68,68,0.2)]' };
      case 'warning': return { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', badgeBg: 'bg-amber-500', glow: '' };
      case 'success': return { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', badgeBg: 'bg-emerald-500', glow: '' };
      case 'info': return { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400', badgeBg: 'bg-cyan-500', glow: '' };
      default: return { bg: 'bg-gray-800', border: 'border-gray-700', text: 'text-gray-300', badgeBg: 'bg-gray-500', glow: '' };
    }
  };

  return (
    <div className="my-8 px-4 w-full">
      {/* Container with sleek dark terminal look */}
      <div className="relative overflow-hidden bg-[#0A0F1C] border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
        
        {/* Decorative Grid/Scanline Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-4 mb-6 relative z-10">
          <div className="flex items-center gap-3 mb-2 md:mb-0">
            {/* Pulsing Live Dot */}
            <div className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600 border-2 border-[#0A0F1C]"></span>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-100 tracking-wider font-mono">
              {t.title}
            </h2>
          </div>
          
          <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
             <span className="text-emerald-400 text-xs">●</span>
             <span className="text-slate-400 text-xs font-bold tracking-widest uppercase font-mono">{t.status}</span>
          </div>
        </div>

        {/* Animated Feed Container */}
        <div className="space-y-4 relative z-10">
          {t.incidents.map((incident, index) => {
            const styles = getSeverityStyles(incident.type);
            
            return (
              <div 
                key={incident.id} 
                className={`group flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-2xl border transition-all duration-300 hover:bg-opacity-20 ${styles.bg} ${styles.border} ${styles.glow}`}
                style={{ animation: `fadeInUp 0.5s ease-out forwards`, animationDelay: `${index * 0.15}s`, opacity: 0, transform: 'translateY(10px)' }}
              >
                {/* Time & Icon */}
                <div className="flex items-center gap-4 md:w-48 shrink-0">
                  <span className="text-3xl">{incident.icon}</span>
                  <div>
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md text-white ${styles.badgeBg} tracking-wider`}>
                      {incident.badge}
                    </span>
                    <p className="text-slate-500 text-xs font-mono font-bold mt-1 tracking-tighter">
                      {getTime(incident.timeOffset)}
                    </p>
                  </div>
                </div>

                {/* Message */}
                <div className="flex-1 border-l-2 border-slate-800/50 pl-0 md:pl-4 mt-2 md:mt-0 pt-2 md:pt-0">
                  <p className="text-slate-300 font-medium leading-relaxed group-hover:text-white transition-colors">
                    {incident.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
      </div>

      {/* React Inline Animation Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}} />
    </div>
  );
}
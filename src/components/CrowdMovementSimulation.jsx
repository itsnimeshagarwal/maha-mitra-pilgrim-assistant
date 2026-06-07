import React, { useState, useEffect } from 'react';

export default function CrowdMovementSimulation({ language }) {
  const [activeRoute, setActiveRoute] = useState(null);
  const [livePulse, setLivePulse] = useState(false);

  // Heartbeat effect for "live" data simulation
  useEffect(() => {
    const interval = setInterval(() => setLivePulse(p => !p), 2000);
    return () => clearInterval(interval);
  }, []);

  const t = {
    en: {
      title: "AI CROWD FLOW PREDICTION",
      status: "SATELLITE UPLINK ACTIVE",
      legend: "Network Status",
      optimal: "Optimal Flow",
      heavy: "Heavy Load",
      critical: "Critical Bottleneck",
      statsTitle: "LIVE TELEMETRY & AI INSIGHT",
      rate: "Flow Rate",
      eta: "Transit Time",
      trend: "Current Trend",
      action: "AI Directive",
      globalTitle: "GLOBAL SECTOR STATUS",
      totalCrowd: "Est. Active Crowd",
      activeVectors: "Monitored Vectors",
      threatLevel: "System Threat Level",
      selectRoute: "Select a transit vector on the map for deep analysis",
      nodes: {
        station: "Prayagraj Jn.",
        phaphamau: "Phaphamau (North)",
        daraganj: "Daraganj Checkpoint",
        sector4: "Sector 4 (Tents)",
        medical: "Sector 1 (Medical)",
        jhunsi: "Jhunsi Gate",
        arail: "Arail Ghat",
        sangam: "Triveni Sangam (Core)"
      }
    },
    hi: {
      title: "AI भीड़ प्रवाह भविष्यवाणी",
      status: "सैटेलाइट अपलिंक सक्रिय",
      legend: "नेटवर्क स्थिति",
      optimal: "अनुकूल प्रवाह",
      heavy: "भारी भार",
      critical: "गंभीर अड़चन",
      statsTitle: "लाइव टेलीमेट्री और AI इनसाइट",
      rate: "प्रवाह दर",
      eta: "पारगमन समय",
      trend: "वर्तमान रुझान",
      action: "AI निर्देश",
      globalTitle: "वैश्विक सेक्टर स्थिति",
      totalCrowd: "अनुमानित सक्रिय भीड़",
      activeVectors: "निगरानी वाले मार्ग",
      threatLevel: "सिस्टम खतरा स्तर",
      selectRoute: "गहन विश्लेषण के लिए मानचित्र पर एक मार्ग चुनें",
      nodes: {
        station: "प्रयागराज जंक्शन",
        phaphamau: "फाफामऊ (उत्तर)",
        daraganj: "दारागंज चेकप्वाइंट",
        sector4: "सेक्टर 4 (टेंट)",
        medical: "सेक्टर 1 (चिकित्सा)",
        jhunsi: "झूंसी गेट",
        arail: "अरैल घाट",
        sangam: "त्रिवेणी संगम (मुख्य)"
      }
    }
  }[language === 'hi' ? 'hi' : 'en'];

  // Expanded Coordinates for a MASSIVE map (ViewBox: 1200 x 700)
  const nodes = {
    station: { x: 120, y: 350, name: t.nodes.station },
    phaphamau: { x: 280, y: 100, name: t.nodes.phaphamau },
    daraganj: { x: 450, y: 200, name: t.nodes.daraganj },
    sector4: { x: 400, y: 550, name: t.nodes.sector4 },
    medical: { x: 700, y: 600, name: t.nodes.medical },
    jhunsi: { x: 1050, y: 220, name: t.nodes.jhunsi },
    arail: { x: 1000, y: 520, name: t.nodes.arail },
    sangam: { x: 750, y: 350, name: t.nodes.sangam, isCore: true } 
  };

  const routes = [
    {
      id: 'r1', from: nodes.station.name, to: nodes.daraganj.name,
      path: `M ${nodes.station.x},${nodes.station.y} Q 250,180 ${nodes.daraganj.x},${nodes.daraganj.y}`,
      status: 'heavy', color: '#F59E0B', tailwind: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/30',
      rate: '850 pax/m', eta: '35 mins', trend: '↑ Rising 12%', action: 'Monitor closely. Prepare diversions.', confidence: '92%'
    },
    {
      id: 'r2', from: nodes.station.name, to: nodes.sector4.name,
      path: `M ${nodes.station.x},${nodes.station.y} Q 250,550 ${nodes.sector4.x},${nodes.sector4.y}`,
      status: 'optimal', color: '#10B981', tailwind: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30',
      rate: '420 pax/m', eta: '40 mins', trend: '→ Stable', action: 'No action required. Flow steady.', confidence: '98%'
    },
    {
      id: 'r3', from: nodes.phaphamau.name, to: nodes.daraganj.name,
      path: `M ${nodes.phaphamau.x},${nodes.phaphamau.y} Q 350,120 ${nodes.daraganj.x},${nodes.daraganj.y}`,
      status: 'optimal', color: '#10B981', tailwind: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30',
      rate: '210 pax/m', eta: '15 mins', trend: '↓ Easing', action: 'Route clear. Capacity available.', confidence: '88%'
    },
    {
      id: 'r4', from: nodes.daraganj.name, to: nodes.sangam.name,
      path: `M ${nodes.daraganj.x},${nodes.daraganj.y} Q 600,220 ${nodes.sangam.x},${nodes.sangam.y}`,
      status: 'critical', color: '#EF4444', tailwind: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30',
      rate: '2,100 pax/m', eta: '1h 45m', trend: '↑ Surging 28%', action: 'Deploy crowd control barriers immediately.', confidence: '99%'
    },
    {
      id: 'r5', from: nodes.sector4.name, to: nodes.sangam.name,
      path: `M ${nodes.sector4.x},${nodes.sector4.y} Q 600,500 ${nodes.sangam.x},${nodes.sangam.y}`,
      status: 'heavy', color: '#F59E0B', tailwind: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/30',
      rate: '980 pax/m', eta: '50 mins', trend: '↓ Easing -5%', action: 'Maintain current flow limits.', confidence: '87%'
    },
    {
      id: 'r6', from: nodes.sector4.name, to: nodes.medical.name,
      path: `M ${nodes.sector4.x},${nodes.sector4.y} Q 550,650 ${nodes.medical.x},${nodes.medical.y}`,
      status: 'optimal', color: '#10B981', tailwind: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30',
      rate: '120 pax/m', eta: '10 mins', trend: '→ Stable', action: 'Medical corridor clear for emergencies.', confidence: '99%'
    },
    {
      id: 'r7', from: nodes.jhunsi.name, to: nodes.sangam.name,
      path: `M ${nodes.jhunsi.x},${nodes.jhunsi.y} Q 900,250 ${nodes.sangam.x},${nodes.sangam.y}`,
      status: 'optimal', color: '#10B981', tailwind: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30',
      rate: '600 pax/m', eta: '25 mins', trend: '→ Stable', action: 'Route clear. Capacity available.', confidence: '95%'
    },
    {
      id: 'r8', from: nodes.arail.name, to: nodes.sangam.name,
      path: `M ${nodes.arail.x},${nodes.arail.y} Q 900,450 ${nodes.sangam.x},${nodes.sangam.y}`,
      status: 'heavy', color: '#F59E0B', tailwind: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/30',
      rate: '750 pax/m', eta: '45 mins', trend: '↑ Rising 8%', action: 'Divert traffic to Jhunsi gate if possible.', confidence: '91%'
    }
  ];

  return (
    // Extending width to max-w-7xl to give it massive space
    <div className="my-12 px-4 w-full max-w-7xl mx-auto">
      <div className="relative overflow-hidden bg-[#040914] border border-cyan-900/60 rounded-[2.5rem] p-6 md:p-10 shadow-[0_0_80px_rgba(8,145,178,0.15)]">
        
        {/* Advanced Background Grids */}
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(#38bdf8_1px,transparent_1px),linear-gradient(90deg,#38bdf8_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        {/* Header - Keeps full width */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 relative z-10 border-b border-cyan-900/50 pb-6">
          <div className="flex items-center gap-5">
            <div className="relative flex items-center justify-center w-16 h-16 bg-cyan-950/50 border border-cyan-500/40 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.4)]">
              <span className="text-4xl animate-pulse">🛰️</span>
            </div>
            <div>
              <h2 className="text-2xl md:text-4xl font-black bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 text-transparent bg-clip-text tracking-[0.1em] font-mono drop-shadow-lg">
                {t.title}
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <div className={`w-2.5 h-2.5 rounded-full bg-red-500 ${livePulse ? 'opacity-100 shadow-[0_0_15px_#ef4444]' : 'opacity-40'} transition-opacity duration-300`}></div>
                <span className="text-cyan-400/90 text-sm font-bold tracking-[0.25em] uppercase font-mono">{t.status}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 🌟 LAYOUT: MASSIVE MAP ON LEFT, PANEL ON RIGHT 🌟 */}
        <div className="flex flex-col xl:flex-row gap-8 relative z-10">
          
          {/* LEFT: MASSIVE MAP CANVAS */}
          <div className="flex-1 relative w-full h-[600px] md:h-[800px] bg-[#02050D]/80 backdrop-blur-2xl rounded-[2rem] border border-cyan-800/60 overflow-hidden shadow-2xl group">
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-cyan-900/10 blur-[150px] rounded-full pointer-events-none transition-all duration-1000 group-hover:bg-cyan-800/20"></div>

            <svg viewBox="0 0 1200 700" className="w-full h-full absolute inset-0 drop-shadow-2xl">
              
              {/* Topological Radar Rings centered on Sangam */}
              <g className="opacity-20 pointer-events-none">
                <circle cx={nodes.sangam.x} cy={nodes.sangam.y} r="150" stroke="#06b6d4" strokeWidth="2" fill="none" />
                <circle cx={nodes.sangam.x} cy={nodes.sangam.y} r="350" stroke="#06b6d4" strokeWidth="2" strokeDasharray="6 12" fill="none" />
                <circle cx={nodes.sangam.x} cy={nodes.sangam.y} r="550" stroke="#06b6d4" strokeWidth="2" fill="none" />
                <circle cx={nodes.sangam.x} cy={nodes.sangam.y} r="750" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4 16" fill="none" />
              </g>

              {/* Draw Routes */}
              {routes.map(route => (
                <g 
                  key={route.id} 
                  className="cursor-pointer transition-all duration-500"
                  onMouseEnter={() => setActiveRoute(route)}
                  onMouseLeave={() => setActiveRoute(null)}
                >
                  {/* Huge Invisible Hitbox for easy clicking/hovering */}
                  <path d={route.path} fill="none" stroke="transparent" strokeWidth="80" />
                  
                  {/* Background Track */}
                  <path d={route.path} fill="none" stroke={route.color} strokeWidth={activeRoute?.id === route.id ? "8" : "3"} strokeOpacity="0.2" />
                  
                  {/* Animated Glowing Flow */}
                  <path 
                    d={route.path} 
                    fill="none" 
                    stroke={route.color} 
                    strokeWidth={activeRoute?.id === route.id ? "10" : "5"}
                    strokeLinecap="round"
                    className={`animated-flow-line ${route.status === 'critical' ? 'flow-fast' : route.status === 'heavy' ? 'flow-medium' : 'flow-slow'}`}
                    style={{ filter: `drop-shadow(0 0 ${activeRoute?.id === route.id ? '18px' : '8px'} ${route.color})` }}
                  />
                </g>
              ))}

              {/* Draw Hub Nodes */}
              {Object.values(nodes).map((node, i) => (
                <g key={i} className="group">
                  {node.isCore && (
                    <circle cx={node.x} cy={node.y} r="70" fill="#06b6d4" opacity="0.1" className="animate-ping" style={{ animationDuration: '3s' }} />
                  )}
                  <circle cx={node.x} cy={node.y} r="25" fill="#38BDF8" opacity="0.25" className="animate-pulse" />
                  <circle cx={node.x} cy={node.y} r={node.isCore ? "16" : "10"} fill="#E0F2FE" stroke="#0284C7" strokeWidth="5" style={{ filter: 'drop-shadow(0 0 15px #38bdf8)' }} />
                  
                  {/* LARGE ACCESSIBLE NODE LABELS */}
                  {/* Background Pill for text visibility */}
                  <rect x={node.x - 110} y={node.y - 65} width="220" height="36" rx="10" fill="#020617" stroke="#38BDF8" strokeWidth="1" opacity="0.95" className="pointer-events-none" />
                  
                  {/* BIG Crisp Font */}
                  <text x={node.x} y={node.y - 41} fill="#FFFFFF" fontSize="18" fontWeight="900" textAnchor="middle" className="font-sans tracking-wide pointer-events-none drop-shadow-md">
                    {node.name}
                  </text>
                </g>
              ))}
            </svg>

            {/* Overlaid Legend (Bottom Left of Map) */}
            <div className="absolute bottom-6 left-6 flex flex-col gap-3 pointer-events-none">
               <div className="flex items-center gap-4 bg-black/80 backdrop-blur-2xl px-6 py-4 rounded-2xl border border-emerald-500/40 shadow-xl">
                  <div className="w-4 h-4 rounded-full bg-emerald-400 shadow-[0_0_15px_#34d399] animate-pulse"></div>
                  <span className="text-sm text-emerald-100 font-black uppercase tracking-widest">{t.optimal}</span>
               </div>
               <div className="flex items-center gap-4 bg-black/80 backdrop-blur-2xl px-6 py-4 rounded-2xl border border-amber-500/40 shadow-xl">
                  <div className="w-4 h-4 rounded-full bg-amber-400 shadow-[0_0_15px_#fbbf24] animate-pulse" style={{ animationDelay: '0.3s'}}></div>
                  <span className="text-sm text-amber-100 font-black uppercase tracking-widest">{t.heavy}</span>
               </div>
               <div className="flex items-center gap-4 bg-black/80 backdrop-blur-2xl px-6 py-4 rounded-2xl border border-red-500/40 shadow-xl">
                  <div className="w-4 h-4 rounded-full bg-red-500 shadow-[0_0_15px_#ef4444] animate-pulse" style={{ animationDelay: '0.6s'}}></div>
                  <span className="text-sm text-red-100 font-black uppercase tracking-widest">{t.critical}</span>
               </div>
            </div>
          </div>

          {/* RIGHT: DATA PANEL (Pushed to the side, fixed width on large screens) */}
          <div className="w-full xl:w-[480px] shrink-0 flex flex-col gap-4">
            
            {activeRoute ? (
              /* SPECIFIC ROUTE DATA */
              <div className={`h-full bg-[#020617]/95 backdrop-blur-3xl border-2 ${activeRoute.border} p-8 rounded-[2rem] shadow-[0_0_60px_rgba(0,0,0,0.6)] flex flex-col animate-in fade-in zoom-in-95 duration-300`}>
                <h3 className="text-sm text-cyan-400 font-black uppercase tracking-[0.25em] mb-6 flex items-center gap-3 border-b border-slate-800 pb-5">
                  <span className="w-3 h-3 bg-cyan-400 rounded-sm animate-pulse shadow-[0_0_10px_#22d3ee]"></span>
                  {t.statsTitle}
                </h3>
                
                <div className="flex-1 space-y-6">
                  {/* Route Name */}
                  <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-700/60 shadow-inner">
                    <p className="text-xs text-slate-400 uppercase tracking-[0.2em] mb-3 font-bold">Transit Vector</p>
                    <p className="text-2xl text-white font-black leading-tight drop-shadow-md">
                      {activeRoute.from} <br/><span className="text-cyan-500 my-2 block opacity-80">↓</span> {activeRoute.to}
                    </p>
                  </div>

                  {/* Dual Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`${activeRoute.bg} p-6 rounded-2xl border ${activeRoute.border}`}>
                      <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">{t.rate}</p>
                      <p className={`text-2xl md:text-3xl font-black font-mono mt-3 ${activeRoute.tailwind} drop-shadow-md`}>
                        {activeRoute.rate}
                      </p>
                    </div>
                    <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-700/60">
                      <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">{t.eta}</p>
                      <p className="text-2xl md:text-3xl font-black text-slate-100 mt-3 font-mono">
                        {activeRoute.eta}
                      </p>
                    </div>
                  </div>

                  {/* Trend */}
                  <div className="flex justify-between items-center bg-slate-900/80 p-6 rounded-2xl border border-slate-700/60">
                     <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">{t.trend}</p>
                     <p className={`text-xl font-black ${activeRoute.status === 'critical' ? 'text-red-400' : activeRoute.status === 'heavy' ? 'text-amber-400' : 'text-emerald-400'}`}>
                       {activeRoute.trend}
                     </p>
                  </div>

                  {/* Action Directive */}
                  <div className="mt-auto pt-4 border-t border-slate-800">
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-xs text-cyan-400 uppercase tracking-widest font-black">{t.action}</p>
                      <span className="text-xs text-slate-400 font-mono bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">Conf: {activeRoute.confidence}</span>
                    </div>
                    <p className="text-lg text-slate-200 border-l-4 border-cyan-500 bg-cyan-900/20 p-5 rounded-r-2xl leading-relaxed font-bold shadow-inner">
                      {activeRoute.action}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* GLOBAL STATUS (When no route is hovered) */
              <div className="h-full bg-[#020617]/80 backdrop-blur-3xl border border-slate-800 p-8 rounded-[2rem] flex flex-col justify-center animate-in fade-in duration-500 relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(6,182,212,0.03)_50%)] bg-[size:100%_4px] pointer-events-none"></div>
                
                <h3 className="text-sm text-slate-400 font-black uppercase tracking-[0.2em] mb-12 text-center">
                  {t.globalTitle}
                </h3>

                <div className="space-y-10 relative z-10">
                  <div className="text-center">
                    <p className="text-sm text-slate-500 uppercase tracking-widest mb-3 font-bold">{t.totalCrowd}</p>
                    <p className="text-7xl font-black text-white font-mono drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">35.2 <span className="text-4xl text-cyan-500">M</span></p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-slate-500 uppercase tracking-widest mb-3 font-bold">{t.activeVectors}</p>
                    <p className="text-5xl font-black text-slate-200 font-mono">8 <span className="text-xl text-slate-500">Live</span></p>
                  </div>

                  <div className="text-center pt-8 border-t border-slate-800/80">
                    <p className="text-sm text-slate-500 uppercase tracking-widest mb-4 font-bold">{t.threatLevel}</p>
                    <div className="inline-block px-10 py-4 bg-emerald-500/10 border-2 border-emerald-500/40 rounded-full text-emerald-400 font-black tracking-[0.2em] text-xl shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                      NOMINAL
                    </div>
                  </div>
                </div>

                <div className="mt-16 text-center">
                  <span className="text-6xl opacity-30 mb-6 block animate-bounce drop-shadow-2xl">👈</span>
                  <p className="text-base text-cyan-500/80 font-mono max-w-[250px] mx-auto leading-relaxed font-bold tracking-wide">{t.selectRoute}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SVG Animation Keyframes */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes dashFlow {
          to { stroke-dashoffset: -120; }
        }
        .animated-flow-line {
          stroke-dasharray: 15 25;
        }
        .flow-slow { animation: dashFlow 3s linear infinite; }
        .flow-medium { animation: dashFlow 1.5s linear infinite; }
        .flow-fast { animation: dashFlow 0.6s linear infinite; }
      `}} />
    </div>
  );
}
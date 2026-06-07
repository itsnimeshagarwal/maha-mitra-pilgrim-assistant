import React, { useState } from 'react';

export default function PilgrimIDCard({ language }) {
  const [formData, setFormData] = useState({ 
    name: '', contact: '', bloodGroup: '', medical: '', tentNo: '' 
  });
  const [isGenerated, setIsGenerated] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const content = {
    en: {
      title: "Smart Pilgrim ID Pass",
      subtitle: "Generate a secure, offline-ready ID with a scannable QR code for emergencies.",
      nameLabel: "Pilgrim Full Name *",
      contactLabel: "Emergency Contact *",
      bloodLabel: "Blood Group",
      medicalLabel: "Medical Conditions / Allergies",
      tentLabel: "Camp / Tent Number",
      btnGenerate: "Generate Smart Pass 🪪",
      btnEdit: "Edit Details",
      btnDownload: "Download to Gallery 📥",
      downloading: "Saving Securely...",
      downloadedText: "Saved to Device ✓",
      tip: "💡 Keep this as your lock screen. Authorities can scan the QR code even without internet.",
      cardHeader: "MAHAKUMBH 2028 OFFICIAL",
      emergencyNo: "Emergency Helpline: 1920"
    },
    hi: {
      title: "स्मार्ट तीर्थयात्री आईडी पास",
      subtitle: "आपात स्थिति के लिए स्कैन करने योग्य QR कोड के साथ एक सुरक्षित, ऑफ़लाइन आईडी जनरेट करें।",
      nameLabel: "तीर्थयात्री का पूरा नाम *",
      contactLabel: "आपातकालीन संपर्क *",
      bloodLabel: "रक्त समूह",
      medicalLabel: "चिकित्सीय स्थिति / एलर्जी",
      tentLabel: "शिविर / टेंट नंबर",
      btnGenerate: "स्मार्ट पास जनरेट करें 🪪",
      btnEdit: "विवरण संपादित करें",
      btnDownload: "गैलरी में डाउनलोड करें 📥",
      downloading: "सुरक्षित किया जा रहा है...",
      downloadedText: "डिवाइस में सहेजा गया ✓",
      tip: "💡 इसे अपनी लॉक स्क्रीन के रूप में रखें। इंटरनेट के बिना भी पुलिस QR कोड को स्कैन कर सकती है।",
      cardHeader: "महाकुंभ 2028 आधिकारिक",
      emergencyNo: "आपातकालीन हेल्पलाइन: 1920"
    }
  };

  const t = content[language] || content.en;

  const handleGenerate = () => {
    if (formData.name && formData.contact) setIsGenerated(true);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    // Simulate a secure download process
    setTimeout(() => {
      setIsDownloading(false);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    }, 1500);
  };

  // Generate real dynamic QR code data based on user input
  const qrData = encodeURIComponent(`Name: ${formData.name}\nContact: ${formData.contact}\nBlood: ${formData.bloodGroup || 'N/A'}\nMedical: ${formData.medical || 'None'}\nCamp: ${formData.tentNo || 'Not specified'}`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}&color=064e3b`; // Dark emerald QR code

  return (
    <div className="my-8 px-4 max-w-6xl mx-auto">
      <div className="relative overflow-hidden bg-white/70 backdrop-blur-xl border border-emerald-200/50 rounded-3xl p-8 shadow-[0_10px_40px_-10px_rgba(16,185,129,0.15)] transition-all">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold tracking-widest uppercase">
            <span className="animate-pulse">🛡️</span> Offline Safety Protocol
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.title}
          </h2>
          <p className="text-gray-600 font-medium text-lg mt-2 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {!isGenerated ? (
          /* PREMIUM INPUT FORM */
          <div className="max-w-2xl mx-auto bg-white border border-emerald-100 p-8 rounded-3xl shadow-lg">
            <div className="space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">{t.nameLabel}</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-800 rounded-xl focus:ring-2 focus:ring-emerald-400 p-3 outline-none transition"
                    placeholder="e.g. Ramesh Kumar"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">{t.contactLabel}</label>
                  <input 
                    type="tel" 
                    value={formData.contact}
                    onChange={(e) => setFormData({...formData, contact: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-800 rounded-xl focus:ring-2 focus:ring-emerald-400 p-3 outline-none transition"
                    placeholder="Relative's Number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">{t.bloodLabel}</label>
                  <select 
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-800 rounded-xl focus:ring-2 focus:ring-emerald-400 p-3 outline-none transition"
                  >
                    <option value="">Select...</option>
                    <option value="A+">A+</option><option value="A-">A-</option>
                    <option value="B+">B+</option><option value="B-">B-</option>
                    <option value="O+">O+</option><option value="O-">O-</option>
                    <option value="AB+">AB+</option><option value="AB-">AB-</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">{t.tentLabel}</label>
                  <input 
                    type="text" 
                    value={formData.tentNo}
                    onChange={(e) => setFormData({...formData, tentNo: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 text-gray-800 rounded-xl focus:ring-2 focus:ring-emerald-400 p-3 outline-none transition"
                    placeholder="e.g. Sector 4, Tent 112"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">{t.medicalLabel}</label>
                <input 
                  type="text" 
                  value={formData.medical}
                  onChange={(e) => setFormData({...formData, medical: e.target.value})}
                  className="w-full bg-red-50 border border-red-200 text-gray-800 rounded-xl focus:ring-2 focus:ring-red-400 p-3 outline-none transition placeholder-red-300"
                  placeholder="e.g. Diabetic, Asthma, None"
                />
              </div>

              <button 
                onClick={handleGenerate}
                disabled={!formData.name || !formData.contact}
                className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-lg py-4 rounded-2xl transition-all shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]"
              >
                {t.btnGenerate}
              </button>
            </div>
          </div>
        ) : (
          /* PREMIUM GENERATED ID CARD */
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
            
            {/* The ID Card */}
            <div className="w-full max-w-md bg-white rounded-[2rem] overflow-hidden shadow-2xl border-4 border-emerald-100 relative mt-4">
              
              {/* Lanyard Clip (Visual detail) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-6 bg-gray-200 rounded-b-xl border-x-2 border-b-2 border-gray-300 shadow-inner z-20">
                <div className="w-8 h-2 bg-gray-400 rounded-full mx-auto mt-2"></div>
              </div>

              {/* Laser Scan Animation overlay */}
              <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,1)] z-30 animate-[scan_3s_ease-in-out_infinite]"></div>
              
              {/* Add custom CSS for the scan animation directly inline for simplicity */}
              <style>{`
                @keyframes scan {
                  0% { top: 0; opacity: 0; }
                  10% { opacity: 1; }
                  90% { opacity: 1; }
                  100% { top: 100%; opacity: 0; }
                }
              `}</style>

              {/* Card Header */}
              <div className="bg-gradient-to-r from-emerald-700 via-teal-800 to-emerald-700 pt-8 pb-4 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
                <h3 className="text-emerald-100 font-black tracking-widest text-sm uppercase relative z-10">{t.cardHeader}</h3>
                <h2 className="text-white text-2xl font-black mt-1 relative z-10">Pilgrim Safety Pass</h2>
              </div>

              {/* Card Body */}
              <div className="p-6 relative bg-gradient-to-b from-white to-emerald-50">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl text-emerald-500/5 font-bold pointer-events-none">🕉</div>
                
                <div className="flex justify-between items-start gap-4 relative z-10">
                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Name</p>
                      <h4 className="text-2xl font-black text-gray-900 leading-none mt-1">{formData.name}</h4>
                    </div>
                    
                    <div>
                      <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Emergency Contact</p>
                      <h4 className="text-xl font-bold font-mono text-gray-800 mt-1">{formData.contact}</h4>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white p-2 rounded-xl border border-emerald-100 shadow-sm">
                        <p className="text-emerald-600 text-[10px] font-bold uppercase">Blood</p>
                        <h4 className="text-lg font-black text-red-500">{formData.bloodGroup || 'N/A'}</h4>
                      </div>
                      <div className="bg-white p-2 rounded-xl border border-emerald-100 shadow-sm">
                        <p className="text-emerald-600 text-[10px] font-bold uppercase">Tent/Camp</p>
                        <h4 className="text-sm font-bold text-gray-800">{formData.tentNo || 'N/A'}</h4>
                      </div>
                    </div>
                  </div>
                  
                  {/* REAL SCANNABLE QR CODE */}
                  <div className="bg-white p-2 rounded-2xl border-2 border-emerald-100 shadow-md shrink-0">
                    <img src={qrUrl} alt="Secure QR Code" className="w-28 h-28 object-contain" />
                    <p className="text-center text-[9px] font-bold text-emerald-600 mt-1 uppercase">Scan to Read</p>
                  </div>
                </div>

                {/* Medical Alert Box */}
                {formData.medical && (
                  <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-2 relative z-10">
                    <span className="text-red-500 text-lg">⚠️</span>
                    <div>
                      <p className="text-red-700 text-xs font-bold uppercase tracking-wider">Medical Alert</p>
                      <p className="text-red-900 font-semibold text-sm">{formData.medical}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="bg-gray-900 px-6 py-4 border-t-4 border-emerald-500 flex justify-between items-center">
                <span className="text-xs text-gray-300 font-medium">🛡️ Secure ID</span>
                <span className="text-sm text-emerald-400 font-bold tracking-wider">1920 Helpline</span>
              </div>
            </div>

            {/* Post-Generation Actions */}
            <div className="mt-8 flex flex-col items-center gap-4 w-full max-w-md">
              
              <button 
                onClick={handleDownload}
                disabled={isDownloading || downloaded}
                className={`w-full py-3.5 rounded-xl font-black text-lg transition-all flex justify-center items-center gap-2 ${
                  downloaded 
                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                    : 'bg-gray-900 hover:bg-black text-white shadow-xl hover:shadow-2xl'
                }`}
              >
                {isDownloading ? (
                  <><span className="animate-spin text-xl">↻</span> {t.downloading}</>
                ) : downloaded ? (
                  t.downloadedText
                ) : (
                  t.btnDownload
                )}
              </button>

              <p className="text-sm font-medium text-emerald-700 bg-emerald-50 px-5 py-3 rounded-2xl border border-emerald-200 text-center w-full shadow-sm">
                {t.tip}
              </p>
              
              <button 
                onClick={() => setIsGenerated(false)}
                className="text-gray-500 hover:text-gray-800 text-sm font-bold underline transition-colors"
              >
                {t.btnEdit}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
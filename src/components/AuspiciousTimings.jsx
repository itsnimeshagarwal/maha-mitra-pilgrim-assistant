import React, { useState, useEffect } from 'react';

export default function AuspiciousTimings({ language, setEmergencyQuestion }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // FIXED LOGIC: Use permanent daily blocks instead of shifting relative windows
  const [fixedLiveTimes] = useState(() => {
    const now = new Date();
    const currentHour = now.getHours();
    
    const start = new Date(now);
    const end = new Date(now);
    
    // Create absolute, non-shifting blocks based on time of day.
    // This stops the time from "increasing" every time you refresh.
    if (currentHour < 12) {
      // Morning Block
      start.setHours(8, 30, 0, 0);  // 08:30 AM
      end.setHours(13, 0, 0, 0);    // 01:00 PM
    } else if (currentHour < 17) {
      // Afternoon Block (Active right now)
      start.setHours(12, 0, 0, 0);  // 12:00 PM
      end.setHours(16, 45, 0, 0);   // 04:45 PM
    } else {
      // Evening Block
      start.setHours(17, 30, 0, 0); // 05:30 PM
      end.setHours(21, 30, 0, 0);   // 09:30 PM
    }

    return { start, end };
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const content = {
    en: {
      title: "Divine Bathing Muhurat",
      subtitle: "Plan your holy immersion during spiritually powerful peak hours",
      liveTag: "LIVE NOW",
      nextTag: "UPCOMING",
      completedTag: "COMPLETED",
      ghaats: "Recommended Ghats",
      sunrise: "Sunrise",
      sunset: "Sunset",
      tithi: "Current Tithi",
      askAi: "Ask Rituals & Mantras ✨",
      endingIn: "Ending in",
      interludeTip: "Spiritual Interlude",
      mantraTitle: "Mantra of the Hour",
      mantraDesc: "Chant this while waiting for the next Muhurat"
    },
    hi: {
      title: "दिव्य स्नान मुहूर्त",
      subtitle: "आध्यात्मिक रूप से शक्तिशाली घंटों के दौरान अपने पवित्र स्नान की योजना बनाएं",
      liveTag: "अभी लाइव",
      nextTag: "आगामी",
      completedTag: "पूर्ण",
      ghaats: "अनुशंसित घाट",
      sunrise: "सूर्योदय",
      sunset: "सूर्यास्त",
      tithi: "वर्तमान तिथि",
      askAi: "अनुष्ठान और मंत्र पूछें ✨",
      endingIn: "समाप्त होने में",
      interludeTip: "आध्यात्मिक अंतराल",
      mantraTitle: "इस घंटे का मंत्र",
      mantraDesc: "अगले मुहूर्त की प्रतीक्षा करते समय इसका जाप करें"
    }
  };

  const t = content[language] || content.en;

  const createDateFromTime = (timeString) => {
    const [time, modifier] = timeString.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') hours = '00';
    if (modifier === 'PM' && hours !== '12') hours = parseInt(hours, 10) + 12;
    if (modifier === 'AM' && hours === '12') hours = '00';
    
    const date = new Date(currentTime);
    date.setHours(hours, minutes, 0, 0);
    return date;
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const calculateStatus = (startTimeStr, endTimeStr) => {
    const start = createDateFromTime(startTimeStr);
    const end = createDateFromTime(endTimeStr);

    if (currentTime > end) return 'completed';
    if (currentTime >= start && currentTime <= end) return 'live';
    return 'upcoming';
  };

  const getProgressDetails = (startTimeStr, endTimeStr) => {
    const start = createDateFromTime(startTimeStr);
    const end = createDateFromTime(endTimeStr);
    const totalDuration = end - start;
    const elapsed = currentTime - start;
    
    let percentage = (elapsed / totalDuration) * 100;
    if (percentage > 100) percentage = 100;
    if (percentage < 0) percentage = 0;

    const remainingMs = end - currentTime;
    if (remainingMs <= 0) return { percentage: 100, timeLeftString: "0 mins" };

    const hours = Math.floor(remainingMs / (1000 * 60 * 60));
    const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
    
    const timeLeftString = hours > 0 ? `${hours}h ${minutes}m` : `${minutes} mins`;

    return { percentage, timeLeftString };
  };

  const handleAskAI = (topic) => {
    if(setEmergencyQuestion) {
      const prompt = language === 'hi' 
        ? `महाकुंभ में ${topic} के बारे में मुझे विस्तृत जानकारी दें। मुझे क्या करना चाहिए?`
        : `Tell me more about ${topic} at Mahakumbh. What is its significance and what should I do?`;
      setEmergencyQuestion(prompt);
    }
  };

  const slots = [
    {
      id: 1,
      nameKey: { en: "Morning Snan", hi: "प्रातः स्नान" },
      startTime: "04:00 AM",
      endTime: "08:00 AM",
      tithi: "Pratham Shahi Muhurat",
    },
    {
      id: 2,
      nameKey: { en: "Main Auspicious Peak", hi: "मुख्य शुभ मुहूर्त" },
      startTime: formatTime(fixedLiveTimes.start),
      endTime: formatTime(fixedLiveTimes.end),
      tithi: "Main Muhurat",
    },
    {
      id: 3,
      nameKey: { en: "Evening Aarti Bath", hi: "संध्या आरती स्नान" },
      startTime: "05:00 PM",
      endTime: "08:00 PM",
      tithi: "Upcoming Tithi",
    }
  ];

  const dynamicSlots = slots.map(slot => ({
    ...slot,
    timeDisplay: `${slot.startTime} - ${slot.endTime}`,
    status: calculateStatus(slot.startTime, slot.endTime)
  }));

  const interludes = {
    0: { en: "Visit Sadhus at Akhara Camps & Seek Blessings", hi: "अखाड़ा शिविरों में साधुओं के दर्शन करें और आशीर्वाद लें", icon: "🏕️" },
    1: { en: "Take Holy Prasad at the Mega Langar & Rest", hi: "विशाल लंगर में पवित्र प्रसाद ग्रहण करें और विश्राम करें", icon: "🍲" }
  };

  return (
    <div className="my-8 px-4 max-w-6xl mx-auto">
      <div className="relative overflow-hidden bg-white/70 backdrop-blur-xl border border-orange-200/50 rounded-3xl p-8 shadow-[0_10px_40px_-10px_rgba(249,115,22,0.1)] transition-all duration-500">
        
        <div className="absolute top-4 left-4 text-orange-200 text-sm font-bold opacity-30">🕉</div>
        <div className="absolute top-4 right-4 text-orange-200 text-sm font-bold opacity-30">🕉</div>
        
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            <span className="text-orange-500">✨</span> {t.title}
          </h2>
          <p className="text-gray-600 font-medium text-lg mt-2 max-w-2xl mx-auto italic">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 bg-white/90 border border-amber-200 shadow-inner rounded-2xl p-5 mb-8 text-center">
          <div>
            <span className="block text-amber-700 font-bold text-sm">🌅 {t.sunrise}</span>
            <span className="text-gray-800 font-semibold">05:25 AM</span>
          </div>
          <div className="border-x border-orange-200">
            <span className="block text-orange-700 font-bold text-sm">🔱 {t.tithi}</span>
            <span className="text-gray-800 font-semibold">Peak</span>
          </div>
          <div>
            <span className="block text-amber-700 font-bold text-sm">🌇 {t.sunset}</span>
            <span className="text-gray-800 font-semibold">07:15 PM</span>
          </div>
        </div>

        <div className="space-y-4">
          {dynamicSlots.map((slot, index) => {
            const { percentage, timeLeftString } = slot.status === 'live' 
              ? getProgressDetails(slot.startTime, slot.endTime) 
              : { percentage: 0, timeLeftString: "" };

            return (
              <React.Fragment key={slot.id}>
                
                <div 
                  className={`group relative overflow-hidden transition-all duration-300 border rounded-2xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${
                    slot.status === 'live' 
                      ? 'bg-gradient-to-r from-orange-100 to-amber-100 border-orange-300 shadow-[0_5px_20px_rgba(249,115,22,0.15)] scale-[1.01]' 
                      : slot.status === 'upcoming'
                      ? 'bg-white border-amber-200 hover:border-amber-300 hover:shadow-md'
                      : 'bg-white/50 border-gray-100 opacity-60'
                  }`}
                >
                  
                  {slot.status === 'live' && (
                    <div 
                      className="absolute top-0 left-0 h-1 bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-1000 ease-linear shadow-[0_0_10px_rgba(249,115,22,0.5)]"
                      style={{ width: `${percentage}%` }}
                    />
                  )}

                  <div className="flex-1 z-10">
                    <div className="flex items-center gap-2 mb-2">
                      {slot.status === 'live' && (
                        <span className="flex h-3 w-3 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                      )}
                      
                      <span className={`text-xs uppercase px-3 py-1 rounded-full font-extrabold tracking-wider border ${
                        slot.status === 'live' 
                          ? 'bg-red-100 text-red-700 border-red-200' 
                          : slot.status === 'upcoming'
                          ? 'bg-amber-100 text-amber-800 border-amber-200'
                          : 'bg-gray-100 text-gray-600 border-gray-200'
                      }`}>
                        {slot.status === 'live' ? t.liveTag : slot.status === 'upcoming' ? t.nextTag : t.completedTag}
                      </span>
                      <span className="text-sm text-gray-500 font-semibold ml-1">{slot.tithi}</span>

                      {slot.status === 'live' && (
                        <span className="ml-auto md:ml-2 text-xs font-bold text-orange-600 bg-orange-200/50 px-2 py-1 rounded-md">
                          ⏳ {t.endingIn} {timeLeftString}
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl md:text-2xl font-extrabold text-gray-950">
                      {language === 'hi' ? slot.nameKey.hi : slot.nameKey.en}
                    </h3>

                    <button 
                      onClick={() => handleAskAI(language === 'hi' ? slot.nameKey.hi : slot.nameKey.en)}
                      className={`mt-3 text-sm font-semibold flex items-center gap-1 transition-colors ${
                        slot.status === 'live' 
                          ? 'text-orange-700 hover:text-orange-900 bg-orange-200/40 hover:bg-orange-200/80 px-3 py-1.5 rounded-lg' 
                          : 'text-amber-600 hover:text-amber-800 hover:bg-amber-50 px-3 py-1.5 rounded-lg -ml-3'
                      }`}
                    >
                      {t.askAi}
                    </button>
                  </div>

                  <div className="text-right flex md:flex-col items-center justify-between md:justify-center border-t md:border-t-0 border-orange-200 pt-3 md:pt-0 gap-1 z-10">
                    <span className={`text-2xl font-black font-mono block ${slot.status === 'live' ? 'text-orange-950' : 'text-gray-900'}`}>
                      ⏰ {slot.timeDisplay}
                    </span>
                    <span className="text-sm text-gray-600 font-medium block">
                      {t.ghaats}: Triveni, Sangam
                    </span>
                  </div>
                </div>

                {interludes[index] && index < dynamicSlots.length - 1 && (
                  <div className="flex flex-col items-center my-2 opacity-90">
                    <div className="h-4 border-l-2 border-dashed border-amber-300 mb-2"></div>
                    <div className="bg-amber-50 border border-amber-200 rounded-full px-5 py-2 flex items-center gap-3 hover:bg-amber-100 transition cursor-pointer"
                         onClick={() => handleAskAI(language === 'hi' ? interludes[index].hi : interludes[index].en)}>
                      <span className="text-xl">{interludes[index].icon}</span>
                      <div>
                        <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block leading-tight">{t.interludeTip}</span>
                        <span className="text-sm font-semibold text-gray-800">{language === 'hi' ? interludes[index].hi : interludes[index].en}</span>
                      </div>
                      <span className="ml-2 text-amber-500 font-bold">→</span>
                    </div>
                    <div className="h-4 border-l-2 border-dashed border-amber-300 mt-2"></div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="mt-8 bg-gradient-to-r from-orange-900 via-amber-900 to-orange-900 p-6 rounded-2xl text-center shadow-inner relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-orange-800 text-orange-200 text-xs font-bold rounded-full mb-3 uppercase tracking-widest border border-orange-700">
              {t.mantraTitle}
            </span>
            <p className="text-xl md:text-2xl font-serif text-amber-100 italic tracking-wide leading-relaxed">
              "Om Namah Shivaya" <span className="mx-2 text-orange-500">•</span> "Har Har Gange"
            </p>
            <p className="text-sm text-orange-300 mt-2 font-medium">
              {t.mantraDesc}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
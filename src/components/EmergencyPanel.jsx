export default function EmergencyPanel({ setEmergencyQuestion }) {

  const emergencies = [
    {
      title: "Medical Emergency",
      desc: "Immediate health assistance & nearest camp guidance",
      icon: "🏥",
      color: "from-red-500 to-rose-600"
    },
    {
      title: "Police Help",
      desc: "Lost security, crowd safety & protection support",
      icon: "👮",
      color: "from-blue-600 to-indigo-600"
    },
    {
      title: "Lost Family Member",
      desc: "Find missing relatives using Mela tracking system",
      icon: "👨‍👩‍👧",
      color: "from-orange-500 to-amber-600"
    },
    {
      title: "Fire Emergency",
      desc: "Fire alert response & evacuation guidance",
      icon: "🚒",
      color: "from-red-600 to-orange-600"
    }
  ];

  return (
    <div className="mt-6 p-7 rounded-3xl
      bg-gradient-to-br from-white via-red-50 to-orange-50
      border border-red-100
      shadow-xl">

      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">🚨</span>
        <h3 className="text-2xl font-bold text-gray-800">
          Emergency Command Center
        </h3>
      </div>

      <p className="text-sm text-gray-600 mb-6">
        Tap the appropriate emergency option. MahaMitra AI will guide you instantly with safe actions.
      </p>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-4">

        {emergencies.map((item) => (
          <button
            key={item.title}
            onClick={() => setEmergencyQuestion(item.title)}
            className="group relative overflow-hidden text-left p-5 rounded-2xl
              bg-white/80 backdrop-blur-md
              border border-red-100
              hover:shadow-2xl
              transition-all duration-300
              hover:scale-[1.02]
              hover:-translate-y-1"
          >

            {/* 🔥 Glow layer (BEHIND everything) */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100
              bg-gradient-to-r ${item.color}
              blur-2xl scale-110 transition-all duration-500`}>
            </div>

            {/* Content (ALWAYS ABOVE glow) */}
            <div className="relative z-10 flex items-start justify-between">

              <div className="flex items-start gap-3">

                <span className="text-2xl mt-1">
                  {item.icon}
                </span>

                <div>

                  <h4 className="text-base font-bold text-gray-800 group-hover:text-gray-900 transition-all duration-300">
                    {item.title}
                  </h4>

                  <p className="text-xs text-gray-500 mt-1 group-hover:text-gray-700 transition-all duration-300">
                    {item.desc}
                  </p>

                </div>

              </div>

              <span className="text-red-400 group-hover:text-red-600 text-lg transition-all duration-300">
                →
              </span>

            </div>

          </button>
        ))}

      </div>

      {/* Footer warning */}
      <div className="mt-6 p-3 rounded-xl bg-red-50 border border-red-100">
        <p className="text-xs text-red-600 font-medium">
          ⚠️ Emergency Helplines: 112 (Police) | 108 (Medical) | 101 (Fire)
        </p>
      </div>

    </div>
  );
}
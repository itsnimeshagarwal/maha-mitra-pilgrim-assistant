export default function ServiceDirectory({ setEmergencyQuestion }) {

  const services = [
    {
      title: "Nearest Medical Camp",
      desc: "Find hospitals, first aid & emergency care nearby",
      icon: "🏥",
      color: "from-teal-500 to-emerald-500"
    },
    {
      title: "Nearest Police Help",
      desc: "Security assistance & crowd control support",
      icon: "👮",
      color: "from-blue-500 to-indigo-500"
    },
    {
      title: "Food Services",
      desc: "Langar, hygienic food stalls & water points",
      icon: "🍲",
      color: "from-orange-400 to-amber-500"
    },
    {
      title: "Accommodation Help",
      desc: "Stay options, tents, dharamshalas & booking help",
      icon: "🏕️",
      color: "from-purple-500 to-fuchsia-500"
    },
    {
      title: "Public Toilets",
      desc: "Locate nearest clean sanitation facilities",
      icon: "🚻",
      color: "from-sky-500 to-cyan-500"
    },
    {
      title: "Transport Assistance",
      desc: "Buses, routes, navigation & crowd travel help",
      icon: "🚌",
      color: "from-rose-500 to-pink-500"
    }
  ];

  return (
    <div className="mt-6 p-7 rounded-3xl
      bg-gradient-to-br from-white via-sky-50 to-teal-50
      border border-sky-100
      shadow-xl">

      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">🧭</span>

        <h3 className="text-2xl font-bold text-gray-800">
          Pilgrim Essential Services Hub
        </h3>
      </div>

      <p className="text-sm text-gray-600 mb-6">
        Access all important facilities across Mahakumbh grounds in one place.
      </p>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-4">

        {services.map((item) => (
          <button
            key={item.title}
            onClick={() => setEmergencyQuestion(item.title)}
            className="group relative text-left p-5 rounded-2xl
              bg-white/80 backdrop-blur-md
              border border-gray-100
              hover:shadow-xl
              transition-all duration-300
              hover:scale-[1.02]
              hover:-translate-y-1
              overflow-hidden"
          >

            {/* Glow background */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100
              bg-gradient-to-r ${item.color}
              blur-2xl transition-all duration-500`}>
            </div>

            {/* Content */}
            <div className="relative z-10">

              <div className="flex items-center gap-3 mb-2">

                <span className="text-2xl">
                  {item.icon}
                </span>

                <h4 className="text-base font-semibold text-gray-800 group-hover:text-gray-900">
                  {item.title}
                </h4>

              </div>

              <p className="text-sm text-gray-500 group-hover:text-gray-700 leading-relaxed">
                {item.desc}
              </p>

            </div>

          </button>
        ))}

      </div>

      {/* Footer info */}
      <div className="mt-6 p-3 rounded-xl bg-sky-50 border border-sky-100">
        <p className="text-xs text-sky-700 font-medium">
          ℹ️ All services are verified under Mahakumbh administration support system
        </p>
      </div>

    </div>
  );
}
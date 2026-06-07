export default function FAQSection({ setEmergencyQuestion }) {

  const faqs = [
    "Where can I find accommodation?",
    "What are today's events?",
    "How do I reach the nearest ghat?",
    "Where is the medical camp?",
    "What should I do if I lose my belongings?",
    "Where can I find food services?"
  ];

  return (
    <div className="mt-6 p-7 rounded-3xl 
      bg-gradient-to-br from-white via-blue-50 to-indigo-50
      border border-blue-100/60
      shadow-xl">

      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <span className="text-2xl">🔷</span>

        <h3 className="text-2xl font-bold text-gray-800 tracking-wide">
          FAQ — Sacred Assistance Desk
        </h3>
      </div>

      <p className="text-sm text-gray-600 mb-6">
        Tap any question to get instant AI-powered pilgrim guidance.
      </p>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-4">

        {faqs.map((faq) => (
          <button
            key={faq}
            onClick={() => setEmergencyQuestion(faq)}
            className="group flex items-center justify-between
              text-left px-5 py-4 rounded-2xl
              bg-white/80 backdrop-blur-md
              border border-blue-100
              hover:border-blue-300
              hover:shadow-lg
              transition-all duration-300
              hover:scale-[1.01]"
          >

            {/* Left side (icon + text in same line) */}
            <div className="flex items-center gap-3">

              <span className="text-blue-500 text-lg">✦</span>

              <span className="text-base font-medium text-gray-700 group-hover:text-gray-900 leading-snug">
                {faq}
              </span>

            </div>

            {/* subtle arrow */}
            <span className="text-blue-300 group-hover:text-blue-500 transition">
              →
            </span>

          </button>
        ))}

      </div>
    </div>
  );
}
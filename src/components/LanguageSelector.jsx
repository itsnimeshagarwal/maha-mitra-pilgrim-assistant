export default function LanguageSelector({
  language,
  setLanguage,
}) {
  return (
    <div className="mt-6 p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/50 shadow-xl">

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">🌐</span>
        <h2 className="text-lg font-bold text-gray-800">
          Select Language
        </h2>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-3">
        Choose your preferred language for seamless pilgrimage assistance
      </p>

      {/* Select */}
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="w-full p-3 rounded-xl bg-white/80 border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 text-gray-800 font-medium"
      >
        <option value="English">🇬🇧 English</option>
        <option value="Hindi">🇮🇳 Hindi</option>
        <option value="Bengali">🇮🇳 Bengali</option>
        <option value="Tamil">🇮🇳 Tamil</option>
        <option value="Telugu">🇮🇳 Telugu</option>
        <option value="Marathi">🇮🇳 Marathi</option>
      </select>

    </div>
  );
}
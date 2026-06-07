export default function AccessibilityToggle({
  accessibilityMode,
  setAccessibilityMode
}) {
  return (
    <div className="mt-6 p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/50 shadow-xl">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">
          <span className="text-2xl">🧿</span>
          <h2 className="text-lg font-bold text-gray-800">
            Accessibility Mode
          </h2>
        </div>

        {/* Toggle Switch */}
        <button
          onClick={() =>
            setAccessibilityMode(!accessibilityMode)
          }
          className={`relative w-14 h-7 flex items-center rounded-full p-1 transition-all duration-300 ${
            accessibilityMode
              ? "bg-gradient-to-r from-amber-500 to-orange-600"
              : "bg-gray-300"
          }`}
        >
          <div
            className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-all duration-300 ${
              accessibilityMode ? "translate-x-7" : "translate-x-0"
            }`}
          />
        </button>

      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mt-3">
        Enhance readability with larger text and improved visibility for elderly pilgrims.
      </p>

      {/* Status */}
      <div className="mt-3">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${
            accessibilityMode
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {accessibilityMode ? "Enabled" : "Disabled"}
        </span>
      </div>

    </div>
  );
}
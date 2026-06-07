import { useState } from "react";
import { askGemini } from "../services/gemini";
import ReactMarkdown from "react-markdown";

export default function DailyUpdates({ language }) {
  const [updates, setUpdates] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchUpdates = async () => {
    setLoading(true);

    const prompt = `
Generate Mahakumbh pilgrim updates.

Include:
- Today's events
- Safety reminders
- Crowd management tips
- Pilgrim guidance

Formatting Rules:
- Use Markdown headings (##)
- Use bullet points
- Use bold text for important information
- Keep paragraphs short
- Avoid excessive blank lines
- Make the update visually clean and easy to scan

Keep it concise.
`;

    try {
      const response = await askGemini(prompt, language);
      setUpdates(response);
    } catch (error) {
      console.error("Error fetching updates:", error);
      setUpdates("Failed to load updates. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="
      relative mt-8 w-full max-w-6xl mx-auto
      rounded-3xl border border-sky-100
      shadow-2xl overflow-hidden
      bg-gradient-to-br from-white via-sky-50 to-indigo-50
    ">

      {/* 🌊 RIVER BACKGROUND */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-r from-sky-200 via-blue-100 to-indigo-200 animate-pulse"></div>
      </div>

      {/* MAIN CONTENT WRAPPER */}
      <div className="relative z-10 p-6 space-y-6">

        {/* HEADER */}
        <div className="flex justify-between items-center gap-6">

          <div className="flex items-center gap-4">

            {/* Main Icon Only */}
            <div className="text-4xl animate-pulse">
              🌊
            </div>

            <div className="space-y-1">

              <h3 className="text-2xl font-bold text-gray-800">
                Daily Divine Updates
              </h3>

              {/* Moved the chain emoji here to separate them */}
              <p className="text-sm text-gray-600 font-medium">
                📿 Real-time Mahakumbh insights • Safety • Events • Crowd intelligence
              </p>

            </div>

          </div>

          <button
            onClick={fetchUpdates}
            disabled={loading}
            className="
              px-5 py-2 rounded-2xl font-semibold
              bg-white/80 backdrop-blur-md
              border border-sky-200
              text-gray-700
              hover:bg-white hover:shadow-lg transition-all
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            {loading ? "✨ Loading..." : "✨ Load Updates"}
          </button>

        </div>

        {/* TAGS */}
        <div className="flex flex-wrap gap-3">

          <span className="px-4 py-2 text-sm font-medium rounded-full bg-sky-100 border border-sky-200 text-sky-700">
            🕉 Spiritual Advisory
          </span>

          <span className="px-4 py-2 text-sm font-medium rounded-full bg-indigo-100 border border-indigo-200 text-indigo-700">
            🚨 Safety Alerts
          </span>

          <span className="px-4 py-2 text-sm font-medium rounded-full bg-blue-100 border border-blue-200 text-blue-700">
            👥 Crowd Updates
          </span>

          <span className="px-4 py-2 text-sm font-medium rounded-full bg-cyan-100 border border-cyan-200 text-cyan-700">
            📍 Live Guidance
          </span>

        </div>

        {/* ALWAYS VISIBLE TIP */}
        <div className="
          p-5 rounded-2xl
          bg-gradient-to-r from-blue-100 via-sky-100 to-indigo-100
          border border-blue-200 shadow-md
        ">
          <div className="flex items-center gap-4">
            <div className="text-3xl">
              🪔
            </div>
            {/* Increased text size, added medium weight for sentence, distinct color/bold for the word "Tip:" */}
            <p className="text-base sm:text-lg text-blue-900 font-medium">
              <span className="font-bold text-indigo-700 pr-1">Tip:</span> 
              Avoid peak crowd hours (5 AM – 9 AM) for a safer experience near the ghats.
            </p>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex items-center gap-3 text-blue-600">
            <span className="animate-bounce">●</span>
            <span className="animate-bounce delay-150">●</span>
            <span className="animate-bounce delay-300">●</span>
            <span className="text-sm font-medium">
              MahaMitra is analyzing river of updates...
            </span>
          </div>
        )}

        {/* AI CONTENT (Only shows when data is loaded) */}
        {updates && (
          <div className="space-y-5">

            {/* INFO STRIP */}
            <div className="
              p-4 rounded-2xl
              bg-gradient-to-r from-sky-50 via-indigo-50 to-blue-50
              border border-sky-100 shadow-sm
            ">
              <p className="text-sm text-sky-800 font-semibold">
                🪷 Stay updated • Stay safe • Follow river flow guidance • Avoid crowd pressure zones
              </p>
            </div>

            {/* AI OUTPUT */}
            <div className="
              p-6 rounded-2xl
              bg-white/80 backdrop-blur-md
              border border-sky-100 shadow-lg
            ">
              <div className="prose max-w-none text-gray-700">
                <ReactMarkdown>{updates}</ReactMarkdown>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
import { useState } from "react";
import { askGemini } from "../services/gemini";
import ReactMarkdown from "react-markdown";

export default function Planner({ language }) {
  const [date, setDate] = useState("");
  const [members, setMembers] = useState("");
  const [elderly, setElderly] = useState("No");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generatePlan = async () => {
    if (!date || !members) {
      setError("Please fill in the date and number of family members.");
      return;
    }

    setLoading(true);
    setError(null);

    const prompt = `
      You are MahaMitra AI, a Mahakumbh pilgrimage planning expert.

      Create a personalized Mahakumbh pilgrimage plan.

      Details:
      - Arrival Date: ${date}
      - Family Members: ${members}
      - Elderly Present: ${elderly}

      Include:

      ## Suggested Activities
      - Recommended activities
      - Temple visits
      - Spiritual experiences

      ## Safety Tips
      - Crowd safety
      - Health precautions
      - Elderly guidance

      ## Accommodation Advice
      - Where to stay
      - Accessibility recommendations

      ## Food Guidance
      - Safe food choices
      - Hydration advice

      ## Emergency Precautions
      - Important helpline numbers
      - Lost & found guidance
      - Medical support information

      Formatting Rules:
      - Use Markdown headings (##)
      - Use bullet points
      - Keep paragraphs short
      - Avoid excessive blank lines
      - Avoid long walls of text
      - Make the response visually clean
      - Use bold text for important information
      - Be concise and practical
      - Make the update visually clean and easy to scan
      `;

    try {
      const response = await askGemini(prompt, language);
      setPlan(response);
    } catch (err) {
      console.error("Failed to generate plan:", err);
      setError("Failed to create your plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative mt-8 w-full max-w-6xl mx-auto rounded-3xl shadow-2xl overflow-hidden bg-white border border-amber-100">
      
      {/* ✨ PREMIUM BACKGROUND GRADIENT ✨ */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white via-amber-50 to-orange-50 opacity-80"></div>
      
      {/* DECORATIVE ORB */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-orange-200 to-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>

      <div className="relative z-10 p-8 sm:p-10">
        
        {/* HEADER */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🗓️</span>
            <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">
              Plan My Pilgrimage
            </h2>
          </div>
          <p className="text-gray-600 font-medium">
            Let AI craft a safe, spiritual, and seamless journey for your family.
          </p>
        </div>

        {/* INPUT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Date Input */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Arrival Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-white border border-amber-200 text-gray-800 text-base rounded-2xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 block p-4 shadow-sm transition-all hover:border-orange-300 outline-none"
            />
          </div>

          {/* Members Input */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Family Size</label>
            <div className="relative">
              <input
                type="number"
                min="1"
                placeholder="Number of members"
                value={members}
                onChange={(e) => setMembers(e.target.value)}
                className="w-full bg-white border border-amber-200 text-gray-800 text-base rounded-2xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 block p-4 pl-12 shadow-sm transition-all hover:border-orange-300 outline-none"
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                👥
              </span>
            </div>
          </div>

          {/* Elderly Select */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Elderly Members?</label>
            <div className="relative">
              <select
                value={elderly}
                onChange={(e) => setElderly(e.target.value)}
                className="w-full bg-white border border-amber-200 text-gray-800 text-base rounded-2xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 block p-4 pl-12 shadow-sm transition-all hover:border-orange-300 outline-none appearance-none cursor-pointer"
              >
                <option value="No">No, none</option>
                <option value="Yes">Yes, there are</option>
              </select>
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                🧓
              </span>
              {/* Custom Dropdown Arrow */}
              <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-600 font-medium flex items-center gap-2">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* SUBMIT BUTTON */}
        <button
          onClick={generatePlan}
          disabled={loading}
          className="
            w-full md:w-auto px-8 py-4 rounded-2xl font-bold text-lg text-white
            bg-gradient-to-r from-orange-500 to-amber-500
            hover:from-orange-600 hover:to-amber-600
            shadow-[0_8px_20px_-6px_rgba(249,115,22,0.5)]
            hover:shadow-[0_12px_25px_-6px_rgba(249,115,22,0.6)]
            transform transition-all active:scale-95
            disabled:opacity-70 disabled:cursor-not-allowed
            flex items-center justify-center gap-3 mx-auto
          "
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Crafting Your Journey...
            </>
          ) : (
            <>
              ✨ Generate Divine Itinerary
            </>
          )}
        </button>

        {/* AI RESPONSE AREA */}
        {plan && (
          <div className="mt-10 p-1 rounded-3xl bg-gradient-to-b from-orange-200 to-amber-100 shadow-lg">
            <div className="bg-white/95 backdrop-blur-xl rounded-[22px] p-6 sm:p-10">
              
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-orange-100">
                <div className="p-3 bg-orange-50 rounded-xl text-orange-500 text-2xl">
                  🪷
                </div>
                <div>
                  <h3 className="font-extrabold text-2xl text-gray-800">
                    Your Personalized Plan
                  </h3>
                  <p className="text-orange-600 font-medium text-sm">
                    Generated specifically for your family
                  </p>
                </div>
              </div>

              {/* Ensure you have @tailwindcss/typography installed for 'prose' to look best */}
              <div className="prose prose-orange prose-lg max-w-none text-gray-700">
                <ReactMarkdown>{plan}</ReactMarkdown>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
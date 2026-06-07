import { useState, useEffect } from "react";
import { askGemini } from "../services/gemini";
import VoiceInput from "./VoiceInput";
import ReactMarkdown from "react-markdown";

export default function ChatBox({
  language,
  emergencyQuestion
}) {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (emergencyQuestion) {
      setQuestion(emergencyQuestion);
    }
  }, [emergencyQuestion]);

  const handleAsk = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");

    const response = await askGemini(question, language);
    setAnswer(response);

    setLoading(false);
  };

  return (
    <div className="mt-6 rounded-3xl border border-purple-100
      bg-gradient-to-br from-white via-purple-50 to-rose-50
      shadow-xl overflow-hidden backdrop-blur-xl">

      {/* HEADER */}
      <div className="p-6 border-b border-purple-100
        bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100">

        <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          🪷 MahaMitra AI Assistant
        </h3>

        <p className="text-sm text-gray-600 mt-1">
          Spiritual guidance • Safety help • Travel assistance • Real-time answers
        </p>
      </div>

      {/* INPUT */}
      <div className="p-6">

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask your question... (example: nearest ghat, lost family, food help)"
          className="w-full p-4 rounded-2xl border border-purple-100
            bg-white/70 backdrop-blur-md
            focus:outline-none focus:ring-2 focus:ring-pink-200
            shadow-sm text-gray-700"
          rows="3"
        />

        <div className="flex items-center gap-3 mt-4">

          {/* Premium glass button */}
          <button
            onClick={handleAsk}
            className="px-6 py-2 rounded-2xl font-semibold
              bg-white/60 backdrop-blur-md
              border border-purple-200
              text-gray-700
              hover:bg-white hover:shadow-lg
              transition-all duration-300"
          >
            ✨ Ask MahaMitra
          </button>

          <VoiceInput setQuestion={setQuestion} />

        </div>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="px-6 pb-4 flex items-center gap-2 text-purple-600">
          <span className="animate-bounce">●</span>
          <span className="animate-bounce delay-150">●</span>
          <span className="animate-bounce delay-300">●</span>
          <span className="ml-2 text-sm">
            MahaMitra is thinking...
          </span>
        </div>
      )}

      {/* RESPONSE */}
      {answer && (
        <div className="px-6 pb-6">

          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Divine Guidance
          </h3>

          <div className="p-5 rounded-2xl
            bg-white/70 backdrop-blur-md
            border border-purple-100 shadow-md">

            <div className="prose max-w-none
              prose-p:text-gray-700
              prose-headings:text-purple-700
              prose-strong:text-gray-900">

              <ReactMarkdown>
                {answer}
              </ReactMarkdown>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
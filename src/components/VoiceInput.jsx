import { useState } from "react";

export default function VoiceInput({ setQuestion }) {
  const [listening, setListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuestion((prev) =>
        prev ? prev + " " + transcript : transcript
      );
    };

    recognition.start();
  };

  return (
    <button
      onClick={startListening}
      className={`
        ml-2 px-5 py-2 rounded-2xl font-semibold transition-all duration-300
        border shadow-md backdrop-blur-md

        ${
          listening
            ? "bg-red-100 border-red-300 text-red-700 animate-pulse"
            : "bg-white/70 border-orange-200 text-orange-700 hover:bg-white hover:shadow-lg"
        }
      `}
    >
      {listening ? "🎙 Listening..." : "🎤 Voice Ask"}
    </button>
  );
}
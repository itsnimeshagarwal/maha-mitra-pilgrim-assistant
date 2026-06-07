import React, { useState, useEffect } from "react";

export default function PanicButton({ language }) {
  const [active, setActive] = useState(false);
  const [broadcast, setBroadcast] = useState(false);
  const [step, setStep] = useState(0);

  const triggerPanic = () => {
    setActive(true);
    setBroadcast(true);

    // simulate emergency workflow
    setTimeout(() => {
      setBroadcast(false);
      setStep(1);
    }, 2500);
  };

  const cancelEmergency = () => {
    setActive(false);
    setStep(0);
  };

  return (
    <>
      {/* FLOATING PANIC BUTTON */}
      {!active && (
        <button
          onClick={triggerPanic}
          className="fixed bottom-6 right-6 z-50
          w-20 h-20 rounded-full
          bg-gradient-to-br from-red-500 to-red-700
          shadow-[0_0_40px_rgba(239,68,68,0.7)]
          flex items-center justify-center
          hover:scale-110 active:scale-95
          transition-all border-4 border-white"
        >
          <span className="text-3xl animate-pulse">🚨</span>
        </button>
      )}

      {/* EMERGENCY OVERLAY */}
      {active && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-6">

          <div className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl">

            {/* HEADER */}
            <div className="bg-gradient-to-r from-red-600 to-red-800 p-6 text-white text-center">
              <h1 className="text-3xl font-black tracking-wide">
                🚨 EMERGENCY MODE ACTIVE
              </h1>
              <p className="text-sm mt-1 opacity-90">
                MahaMitra Safety System Activated
              </p>
            </div>

            {/* BODY */}
            <div className="bg-white p-8 text-center">

              {/* STEP 1 - BROADCAST */}
              {broadcast && (
                <div className="space-y-4">
                  <div className="text-5xl animate-pulse">📡</div>
                  <p className="text-xl font-bold text-red-600">
                    Broadcasting your location...
                  </p>
                  <p className="text-gray-600">
                    Connecting to nearest Kumbh Command Center
                  </p>
                </div>
              )}

              {/* STEP 2 - CONFIRMED */}
              {!broadcast && step === 1 && (
                <div className="space-y-4">
                  <div className="text-5xl">🛟</div>
                  <p className="text-2xl font-black text-green-600">
                    HELP IS ON THE WAY
                  </p>

                  <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-sm text-gray-700">
                    ✔ Volunteers notified  
                    ✔ Nearest rescue team assigned  
                    ✔ GPS location shared  
                  </div>

                  <p className="text-gray-500 text-sm">
                    Stay calm. Do not move unnecessarily.
                  </p>
                </div>
              )}

              {/* BUTTONS */}
              <div className="mt-8 flex flex-col gap-3">

                <button
                  onClick={cancelEmergency}
                  className="bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition"
                >
                  Cancel Emergency
                </button>

                <p className="text-xs text-gray-400">
                  Language: {language} | System Auto-Detect Active
                </p>

              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}
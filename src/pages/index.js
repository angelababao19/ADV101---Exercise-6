import React, { useState, useEffect } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId;

    if (isRunning) {
      intervalId = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else {
      clearInterval(intervalId);
    }

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const handleStartStop = () => setIsRunning((prev) => !prev);
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = () => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}:${milliseconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-300 text-white">
      <div className="bg-pink-200 p-8 rounded-2xl shadow-xl text-center w-72">
        <h1 className="text-2xl text-pink-500 font-semibold mb-6">⏱ Stopwatch</h1>
        <div className="text-4xl text-pink-500 font-mono tracking-wider mb-8">
          {formatTime()}
        </div>
        <div className="flex justify-center gap-4">
          <button
            onClick={handleStartStop}
            className={`px-6 py-2 rounded-full font-semibold text-white transition-all shadow-md ${
              isRunning
                ? "bg-pink-500 hover:bg-pink-600"
                : "bg-pink-400 hover:bg-pink-500"
            }`}
          >
            {isRunning ? "Stop" : "Start"}
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-pink-300 hover:bg-pink-400 text-pink-500 rounded-full font-semibold transition-all shadow-md"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

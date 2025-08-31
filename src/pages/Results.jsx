import React from "react";
import { useParams } from "react-router-dom";

export default function Results() {
  const { roomCode } = useParams();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-400 via-purple-500 to-cyan-400 relative overflow-hidden">
      <div className="relative z-10 h-screen flex items-center justify-center p-4">
        <div className="text-center text-white">
          <h1 className="text-4xl font-black mb-4">
            <span className="inline-block bg-yellow-400 text-purple-900 px-4 py-2 rounded-lg shadow-lg">
              Results
            </span>
          </h1>
          <p className="text-lg mb-4">
            Room Code:{" "}
            <span className="font-bold text-yellow-300">{roomCode}</span>
          </p>
          <p className="text-lg">🚧 Coming Soon! 🚧</p>
        </div>
      </div>
    </div>
  );
}

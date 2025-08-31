import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();
  const [roomCode, setRoomCode] = useState("");

  const handleJoinWithCode = () => {
    if (roomCode.trim().length === 6) {
      navigate(`/room/${roomCode.toUpperCase()}`);
    } else {
      alert("Please enter a valid 6-character room code!");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-400 via-purple-500 to-cyan-400 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full"></div>
        <div className="absolute top-32 right-16 w-16 h-16 bg-yellow-300 rounded-full"></div>
        <div className="absolute bottom-24 left-20 w-24 h-24 bg-white rounded-full"></div>
        <div className="absolute bottom-40 right-12 w-12 h-12 bg-pink-300 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-white rounded-full"></div>
        <div className="absolute top-1/3 right-1/3 w-14 h-14 bg-cyan-300 rounded-full"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-screen flex items-center justify-center p-3 sm:p-4">
        <div className="text-center text-white max-w-sm sm:max-w-md w-full">
          {/* Title with fun styling */}
          <div className="mb-4 sm:mb-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-1 transform -rotate-2">
              <span className="inline-block bg-yellow-400 text-purple-900 px-2 sm:px-3 py-1 rounded-lg shadow-lg transform rotate-1">
                Quiz
              </span>
            </h1>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black transform rotate-1">
              <span className="inline-block bg-pink-500 text-white px-2 sm:px-3 py-1 rounded-lg shadow-lg transform -rotate-1">
                Brawl
              </span>
            </h1>
          </div>

          <p className="text-sm sm:text-base mb-4 sm:mb-6 font-bold bg-white/20 backdrop-blur-sm rounded-xl px-3 sm:px-4 py-2 sm:py-3 shadow-lg">
            🎉 Battle friends in quiz showdowns! 🏆
          </p>

          {/* Action Buttons with fun shapes */}
          <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
            <button
              onClick={() => navigate("/create-room")}
              className="w-full bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white font-black py-3 sm:py-4 px-4 sm:px-6 rounded-xl text-sm sm:text-base transform hover:scale-105 transition-all duration-200 shadow-xl border-2 border-white/20"
            >
              🚀 CREATE ROOM
            </button>
            <button
              onClick={() => navigate("/join-room")}
              className="w-full bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white font-black py-3 sm:py-4 px-4 sm:px-6 rounded-xl text-sm sm:text-base transform hover:scale-105 transition-all duration-200 shadow-xl border-2 border-white/20"
            >
              🎯 JOIN ROOM
            </button>
          </div>

          {/* Room Code Section with playful design */}
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-xl border-2 border-white/30 mb-4">
            <p className="text-sm sm:text-base font-bold mb-2 sm:mb-3 text-yellow-300">
              💫 Got a secret code? 💫
            </p>
            <div className="space-y-2 sm:space-y-3">
              <input
                type="text"
                placeholder="ABC123"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                className="w-full bg-white/25 border-2 border-white/40 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-center text-white placeholder-white/70 font-black text-lg sm:text-xl uppercase tracking-wider focus:outline-none focus:border-yellow-400 focus:bg-white/30 transition-all duration-200 shadow-inner"
                maxLength={6}
              />
              <button
                onClick={handleJoinWithCode}
                className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-black py-2 sm:py-3 px-4 sm:px-5 rounded-xl text-sm sm:text-base transform hover:scale-105 transition-all duration-200 shadow-lg border-2 border-white/20"
              >
                🎊 ENTER BATTLE 🎊
              </button>
            </div>
          </div>

          {/* Fun decorative elements */}
          <div className="flex justify-center space-x-2 sm:space-x-3 text-xl sm:text-2xl">
            <span className="animate-bounce">🎮</span>
            <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
              ⚡
            </span>
            <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>
              🏅
            </span>
            <span className="animate-bounce" style={{ animationDelay: "0.6s" }}>
              🔥
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

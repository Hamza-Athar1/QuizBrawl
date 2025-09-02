import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

export default function Results() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const players = location.state?.players || [];
  const roomSettings = location.state?.roomSettings || {};

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];
  const userPlayer = players.find((p) => p.isYou);
  const userRank = sortedPlayers.findIndex((p) => p.isYou) + 1;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-400 via-purple-500 to-cyan-400 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full"></div>
        <div className="absolute top-32 right-16 w-16 h-16 bg-yellow-300 rounded-full"></div>
        <div className="absolute bottom-24 left-20 w-24 h-24 bg-white rounded-full"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center text-white mb-8">
            <h1 className="text-4xl sm:text-5xl font-black mb-4">
              🎊 GAME OVER! 🎊
            </h1>
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20 inline-block">
              <span className="text-lg font-bold">Room: {roomCode}</span>
            </div>
          </div>

          {/* Winner Announcement */}
          {winner && (
            <div className="bg-gradient-to-r from-yellow-400/30 to-orange-400/30 backdrop-blur-md rounded-3xl p-6 shadow-xl border-2 border-yellow-400/50 mb-6 text-center">
              <div className="text-6xl mb-2">👑</div>
              <h2 className="text-white text-2xl font-black mb-2">
                WINNER: {winner.name}
              </h2>
              <div className="text-yellow-300 text-xl font-bold">
                🎯 {winner.score} points 🎯
              </div>
            </div>
          )}

          {/* Your Performance */}
          {userPlayer && (
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20 mb-6 text-center">
              <h3 className="text-white font-bold text-lg mb-2">
                Your Performance
              </h3>
              <div className="flex justify-center items-center space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-black text-yellow-400">
                    #{userRank}
                  </div>
                  <div className="text-white text-sm">Rank</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-green-400">
                    {userPlayer.score}
                  </div>
                  <div className="text-white text-sm">Points</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-blue-400">
                    {Math.round(
                      (userPlayer.score / (roomSettings.questionCount * 50)) *
                        100
                    )}
                    %
                  </div>
                  <div className="text-white text-sm">Accuracy</div>
                </div>
              </div>
            </div>
          )}

          {/* Leaderboard */}
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6">
            <h3 className="text-white font-bold text-lg mb-4 text-center">
              🏆 Final Leaderboard 🏆
            </h3>
            <div className="space-y-3">
              {sortedPlayers.map((player, index) => (
                <div
                  key={player.id}
                  className={`flex items-center space-x-3 p-3 rounded-xl ${
                    player.isYou
                      ? "bg-yellow-400/30 border border-yellow-400/50"
                      : index === 0
                      ? "bg-yellow-500/20 border border-yellow-500/30"
                      : "bg-white/10"
                  }`}
                >
                  <div className="text-2xl">
                    {index === 0
                      ? "🥇"
                      : index === 1
                      ? "🥈"
                      : index === 2
                      ? "🥉"
                      : `#${index + 1}`}
                  </div>
                  <span className="text-lg">{player.icon}</span>
                  <div className="flex-1">
                    <p className="text-white font-bold">
                      {player.name} {player.isYou ? "(You)" : ""}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">
                      {player.score}
                    </p>
                    <p className="text-white/70 text-xs">points</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => navigate("/")}
              className="w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white font-black py-4 px-6 rounded-xl text-lg transform hover:scale-105 transition-all duration-200 shadow-xl border-2 border-white/20"
            >
              🏠 BACK TO HOME
            </button>
            <button
              onClick={() => navigate("/create-room")}
              className="w-full bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white font-black py-4 px-6 rounded-xl text-lg transform hover:scale-105 transition-all duration-200 shadow-xl border-2 border-white/20"
            >
              � CREATE NEW ROOM
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createRoom, generateRoomCode } from "../lib/appwrite";

export default function CreateRoom() {
  const navigate = useNavigate();
  const [roomSettings, setRoomSettings] = useState({
    roomName: "",
    roomCode: "",
    playerName: "",
    maxPlayers: 8,
    questionCount: 10,
    timePerQuestion: 30,
    topic: "General",
    difficulty: "medium",
  });

  const [isCreating, setIsCreating] = useState(false);

  const topics = [
    "General",
    "Science",
    "History",
    "Sports",
    "Entertainment",
    "Geography",
    "Art",
    "Technology",
    "Literature",
    "Music",
  ];

  const difficulties = [
    { value: "easy", label: "Easy", emoji: "😊" },
    { value: "medium", label: "Medium", emoji: "🤔" },
    { value: "hard", label: "Hard", emoji: "😤" },
  ];

  const handleInputChange = (field, value) => {
    setRoomSettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreateRoom = async () => {
    if (!roomSettings.roomName.trim() || !roomSettings.playerName.trim()) {
      alert("Please fill in room name and your name!");
      return;
    }

    setIsCreating(true);

    try {
      // Generate room code and create room data
      const roomCode = generateRoomCode();
      const roomData = {
        ...roomSettings,
        roomCode,
        hostName: roomSettings.playerName,
        timer: roomSettings.timePerQuestion, // Map to expected field name
      };

      // Create room in database
      const createdRoom = await createRoom(roomData);
      console.log("Room created successfully:", createdRoom);

      // Navigate to waiting room with settings
      navigate(`/room/${roomCode}`, {
        state: {
          roomSettings: roomData,
          isCreator: true,
        },
      });
    } catch (error) {
      console.error("Failed to create room:", error);
      alert("Failed to create room. Please try again.");
    } finally {
      setIsCreating(false);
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
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center text-white mb-6">
            <h1 className="text-3xl sm:text-4xl font-black mb-2">
              <span className="inline-block bg-yellow-400 text-purple-900 px-3 py-1 rounded-lg shadow-lg transform -rotate-1">
                Create Room
              </span>
            </h1>
            <p className="text-sm opacity-90">
              🚀 Set up your quiz battle arena!
            </p>
          </div>

          {/* Settings Form */}
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 shadow-xl border-2 border-white/30 space-y-4">
            {/* Room Name */}
            <div>
              <label className="block text-white font-bold text-sm mb-2">
                🏠 Room Name
              </label>
              <input
                type="text"
                value={roomSettings.roomName}
                onChange={(e) => handleInputChange("roomName", e.target.value)}
                placeholder="Epic Quiz Battle"
                className="w-full bg-white/25 border-2 border-white/40 rounded-xl px-4 py-3 text-white placeholder-white/60 font-bold focus:outline-none focus:border-yellow-400 focus:bg-white/30 transition-all duration-200"
                maxLength={25}
              />
            </div>

            {/* Player Name */}
            <div>
              <label className="block text-white font-bold text-sm mb-2">
                👤 Your Name
              </label>
              <input
                type="text"
                value={roomSettings.playerName}
                onChange={(e) =>
                  handleInputChange("playerName", e.target.value)
                }
                placeholder="Quiz Master"
                className="w-full bg-white/25 border-2 border-white/40 rounded-xl px-4 py-3 text-white placeholder-white/60 font-bold focus:outline-none focus:border-yellow-400 focus:bg-white/30 transition-all duration-200"
                maxLength={20}
              />
            </div>

            {/* Settings Grid */}
            <div className="grid grid-cols-2 gap-3">
              {/* Max Players */}
              <div>
                <label className="block text-white font-bold text-xs mb-2">
                  👥 Max Players
                </label>
                <select
                  value={roomSettings.maxPlayers}
                  onChange={(e) =>
                    handleInputChange("maxPlayers", parseInt(e.target.value))
                  }
                  className="w-full bg-white/25 border-2 border-white/40 rounded-lg px-3 py-2 text-white font-bold focus:outline-none focus:border-yellow-400"
                >
                  {[4, 6, 8, 10, 12].map((num) => (
                    <option key={num} value={num} className="text-black">
                      {num}
                    </option>
                  ))}
                </select>
              </div>

              {/* Question Count */}
              <div>
                <label className="block text-white font-bold text-xs mb-2">
                  ❓ Questions
                </label>
                <select
                  value={roomSettings.questionCount}
                  onChange={(e) =>
                    handleInputChange("questionCount", parseInt(e.target.value))
                  }
                  className="w-full bg-white/25 border-2 border-white/40 rounded-lg px-3 py-2 text-white font-bold focus:outline-none focus:border-yellow-400"
                >
                  {[5, 10, 15, 20].map((num) => (
                    <option key={num} value={num} className="text-black">
                      {num}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Time Per Question */}
            <div>
              <label className="block text-white font-bold text-sm mb-2">
                ⏰ Time Per Question: {roomSettings.timePerQuestion}s
              </label>
              <input
                type="range"
                min="15"
                max="60"
                step="5"
                value={roomSettings.timePerQuestion}
                onChange={(e) =>
                  handleInputChange("timePerQuestion", parseInt(e.target.value))
                }
                className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            {/* Topic */}
            <div>
              <label className="block text-white font-bold text-sm mb-2">
                🎯 Topic
              </label>
              <select
                value={roomSettings.topic}
                onChange={(e) => handleInputChange("topic", e.target.value)}
                className="w-full bg-white/25 border-2 border-white/40 rounded-xl px-4 py-3 text-white font-bold focus:outline-none focus:border-yellow-400"
              >
                {topics.map((topic) => (
                  <option key={topic} value={topic} className="text-black">
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-white font-bold text-sm mb-2">
                🎚️ Difficulty
              </label>
              <div className="grid grid-cols-3 gap-2">
                {difficulties.map((diff) => (
                  <button
                    key={diff.value}
                    onClick={() => handleInputChange("difficulty", diff.value)}
                    className={`py-2 px-3 rounded-lg font-bold text-sm transition-all duration-200 ${
                      roomSettings.difficulty === diff.value
                        ? "bg-yellow-400 text-purple-900 shadow-lg transform scale-105"
                        : "bg-white/20 text-white hover:bg-white/30"
                    }`}
                  >
                    {diff.emoji} {diff.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Create Button */}
            <button
              onClick={handleCreateRoom}
              disabled={isCreating}
              className="w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-black py-4 px-6 rounded-xl text-lg transform hover:scale-105 disabled:scale-100 transition-all duration-200 shadow-xl border-2 border-white/20 mt-6"
            >
              {isCreating ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Creating...
                </span>
              ) : (
                "🎊 CREATE ROOM 🎊"
              )}
            </button>

            {/* Back Button */}
            <button
              onClick={() => navigate("/")}
              className="w-full bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-4 rounded-xl transition-all duration-200"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

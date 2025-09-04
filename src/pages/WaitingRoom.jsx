import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { deleteRoomAndPlayers, getRoomByCode } from "../lib/appwrite";

const playerIcons = [
  "A",
  "B", 
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
];

export default function WaitingRoom() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Get room settings from navigation state (if creator) or default (if joiner)
  const [roomSettings] = useState(() => {
    if (location.state?.roomSettings) {
      // Creator: use passed settings
      return location.state.roomSettings;
    } else {
      // Joiner: use default settings (would fetch from database in real app)
      return {
        roomName: "Quiz Room",
        topic: "General",
        difficulty: "medium",
        questionCount: 10,
        timePerQuestion: 30,
        maxPlayers: 8,
      };
    }
  });

  const isCreator = location.state?.isCreator || false;

  const [players, setPlayers] = useState([
    {
      id: 1,
      name: location.state?.roomSettings?.playerName || "You",
      icon: playerIcons[0],
      isHost: isCreator,
      isYou: true,
      isReady: true,
      joinedAt: new Date(),
    },
  ]);

  const [isStarting, setIsStarting] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Countdown effect
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      // Start the game
      navigate(`/game/${roomCode}`, {
        state: {
          roomSettings,
          players,
          isCreator,
        },
      });
    }
  }, [countdown, roomCode, navigate]);

  const handleStartGame = () => {
    setIsStarting(true);
    setCountdown(3); // 3-second countdown
  };

  const handleCopyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    // You could add a toast notification here
    alert("Room code copied to clipboard!");
  };

  const handleLeaveRoom = () => {
    navigate("/");
  };

  const handleDeleteRoom = async () => {
    if (!isHost) return; // Extra safety check

    setIsDeleting(true);
    try {
      // First get the room data to get the room ID
      const room = await getRoomByCode(roomCode);
      if (room) {
        // Delete the room and all associated players
        await deleteRoomAndPlayers(room.$id, roomCode);
        console.log("Room deleted successfully");

        // Navigate back to home
        navigate("/", {
          state: {
            message: "Room deleted successfully",
          },
        });
      } else {
        console.error("Room not found");
        alert("Room not found or already deleted");
      }
    } catch (error) {
      console.error("Failed to delete room:", error);
      alert("Failed to delete room. Please try again.");
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleDeleteConfirm = () => {
    setShowDeleteConfirm(true);
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  const currentPlayer = players.find((p) => p.isYou);
  const isHost = currentPlayer?.isHost;
  const readyPlayersCount = players.filter((p) => p.isReady).length;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-400 via-purple-500 to-cyan-400 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full"></div>
        <div className="absolute top-32 right-16 w-16 h-16 bg-yellow-300 rounded-full"></div>
        <div className="absolute bottom-24 left-20 w-24 h-24 bg-white rounded-full"></div>
        <div className="absolute bottom-40 right-12 w-12 h-12 bg-pink-300 rounded-full"></div>
      </div>

      {/* Countdown Overlay */}
      {countdown !== null && countdown > 0 && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-8xl font-black mb-4 animate-pulse">
              {countdown}
            </div>
            <div className="text-2xl font-bold">Starting Game...</div>
          </div>
        </div>
      )}

      {/* Delete Room Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border-2 border-white/30 max-w-md w-full">
            <div className="text-center text-white">
              <div className="text-4xl mb-4">�️</div>
              <h3 className="text-xl font-bold mb-2">Delete Room?</h3>
              <p className="text-white/80 mb-6">
                This will permanently delete the room and kick out all players.
                This action cannot be undone.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={handleDeleteCancel}
                  disabled={isDeleting}
                  className="flex-1 bg-white/20 hover:bg-white/30 disabled:bg-white/10 text-white font-bold py-3 px-4 rounded-xl transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteRoom}
                  disabled={isDeleting}
                  className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 px-4 rounded-xl transition-all duration-200"
                >
                  {isDeleting ? (
                    <span className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Deleting...
                    </span>
                  ) : (
                    "Delete Room"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10 min-h-screen p-4">
        {/* Header */}
        <div className="text-center text-white mb-6">
          <h1 className="text-3xl sm:text-4xl font-black mb-2">
            <span className="inline-block bg-green-400 text-white px-4 py-2 rounded-lg shadow-lg transform -rotate-1">
              Waiting Room
            </span>
          </h1>

          {/* Room Code Display */}
          <div className="mb-4">
            <p className="text-sm opacity-90 mb-2">
              Share this code with friends:
            </p>
            <div className="flex items-center justify-center space-x-2">
              <div className="bg-white/20 backdrop-blur-md rounded-xl px-6 py-3 border-2 border-white/30">
                <span className="text-2xl font-black tracking-widest text-yellow-300">
                  {roomCode}
                </span>
              </div>
              <button
                onClick={handleCopyRoomCode}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl px-4 py-3 border-2 border-white/30 transition-all duration-200"
              >
                Copy
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Room Settings */}
          <div className="lg:col-span-1">
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border-2 border-white/30 mb-6">
              <h3 className="text-white font-bold text-lg mb-4 text-center">
                Game Settings
              </h3>
              <div className="space-y-3 text-white">
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-80">Room Name:</span>
                  <span className="font-bold text-sm">
                    {roomSettings.roomName}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-80">Topic:</span>
                  <span className="font-bold text-sm">
                    {roomSettings.topic}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-80">Difficulty:</span>
                  <span className="font-bold text-sm capitalize">
                    {roomSettings.difficulty}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-80">Questions:</span>
                  <span className="font-bold text-sm">
                    {roomSettings.questionCount}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-80">Time per Q:</span>
                  <span className="font-bold text-sm">
                    {roomSettings.timePerQuestion}s
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-80">Max Players:</span>
                  <span className="font-bold text-sm">
                    {roomSettings.maxPlayers}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Players List */}
          <div className="lg:col-span-2">
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border-2 border-white/30 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-bold text-lg">
                  Players ({players.length}/{roomSettings.maxPlayers})
                </h3>
                <div className="text-sm text-white/80">
                  Ready: {readyPlayersCount}/{players.length}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {players.map((player) => (
                  <div
                    key={player.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg border ${
                      player.isYou
                        ? "bg-yellow-400/30 border-yellow-400/50"
                        : "bg-white/10 border-white/20"
                    }`}
                  >
                    <span className="text-2xl">{player.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <p className="text-white font-bold text-sm truncate">
                          {player.name}
                        </p>
                        {player.isHost && (
                          <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                            HOST
                          </span>
                        )}
                        {player.isYou && (
                          <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            player.isReady ? "bg-green-400" : "bg-red-400"
                          }`}
                        ></div>
                        <span className="text-white/80 text-xs">
                          {player.isReady ? "Ready" : "Not Ready"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Empty slots */}
                {Array.from({
                  length: roomSettings.maxPlayers - players.length,
                }).map((_, index) => (
                  <div
                    key={`empty-${index}`}
                    className="flex items-center space-x-3 p-3 rounded-lg border-2 border-dashed border-white/30 bg-white/5"
                  >
                    <span className="text-2xl opacity-50">•</span>
                    <div className="flex-1">
                      <p className="text-white/50 text-sm">
                        Waiting for player...
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Host Controls */}
            {isHost && (
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border-2 border-white/30 mb-6">
                <h3 className="text-white font-bold text-lg mb-4 text-center">
                  Host Controls
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={handleStartGame}
                    disabled={isStarting}
                    className="w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-black py-4 px-6 rounded-xl text-lg transform hover:scale-105 disabled:scale-100 transition-all duration-200 shadow-xl border-2 border-white/20"
                  >
                    {isStarting ? (
                      <span className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Starting Game...
                      </span>
                    ) : (
                      `START GAME (${players.length} ${
                        players.length === 1 ? "Player" : "Players"
                      })`
                    )}
                  </button>

                  {players.length === 1 && (
                    <p className="text-center text-white/80 text-sm">
                      You can start the game solo to practice!
                    </p>
                  )}

                  {/* Delete Room Button */}
                  <button
                    onClick={handleDeleteConfirm}
                    disabled={isDeleting || isStarting}
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 px-4 rounded-xl transition-all duration-200 border border-red-400/50"
                  >
                    Delete Room
                  </button>
                </div>
              </div>
            )}

            {/* Leave Room Button */}
            <div className="text-center">
              <button
                onClick={handleLeaveRoom}
                className="bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 border border-white/30"
              >
                Leave Room
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

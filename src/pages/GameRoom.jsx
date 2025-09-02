import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

const playerIcons = [
  "🐱",
  "🐶",
  "🦊",
  "🐸",
  "🐯",
  "🦁",
  "🐻",
  "🐼",
  "🐨",
  "🐰",
  "🦄",
  "🐙",
];

export default function GameRoom() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Get settings and players from navigation state
  const roomSettings = location.state?.roomSettings || {
    questionCount: 10,
    timePerQuestion: 30,
    topic: "General",
    difficulty: "medium",
  };

  const initialPlayers = location.state?.players || [
    { id: 1, name: "You", score: 0, icon: "🐱", isYou: true },
  ];

  const [gameState, setGameState] = useState({
    currentQuestionIndex: 0,
    totalQuestions: roomSettings.questionCount,
    timeLeft: roomSettings.timePerQuestion,
    isAnswered: false,
    selectedAnswer: null,
    showResults: false,
  });

  const [currentQuestion, setCurrentQuestion] = useState({
    question: "What is the chemical symbol for gold?",
    options: {
      A: "Au",
      B: "Ag",
      C: "Go",
      D: "Gd",
    },
    correctAnswer: "A",
  });

  const [players, setPlayers] = useState(
    initialPlayers.map((player) => ({ ...player, score: 0 }))
  );

  const [timer, setTimer] = useState(roomSettings.timePerQuestion);

  // Timer effect
  useEffect(() => {
    if (timer > 0 && !gameState.isAnswered) {
      const countdown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(countdown);
    } else if (timer === 0) {
      handleTimeUp();
    }
  }, [timer, gameState.isAnswered]);

  const handleAnswerSelect = (option) => {
    if (gameState.isAnswered) return;

    setGameState((prev) => ({
      ...prev,
      selectedAnswer: option,
      isAnswered: true,
    }));

    // Update player score if correct
    if (option === currentQuestion.correctAnswer) {
      setPlayers((prev) =>
        prev.map((player) =>
          player.isYou ? { ...player, score: player.score + 50 } : player
        )
      );
    }

    // Show results for 3 seconds, then next question
    setTimeout(() => {
      nextQuestion();
    }, 3000);
  };

  const handleTimeUp = () => {
    if (!gameState.isAnswered) {
      setGameState((prev) => ({ ...prev, isAnswered: true }));
      setTimeout(() => {
        nextQuestion();
      }, 2000);
    }
  };

  const nextQuestion = () => {
    if (gameState.currentQuestionIndex + 1 >= gameState.totalQuestions) {
      // Game finished
      navigate(`/results/${roomCode}`, {
        state: {
          players,
          roomSettings,
        },
      });
      return;
    }

    // Load next question (mock data)
    const nextQuestions = [
      {
        question: "Which planet is known as the Red Planet?",
        options: { A: "Venus", B: "Mars", C: "Jupiter", D: "Saturn" },
        correctAnswer: "B",
      },
      {
        question: "What is the largest ocean on Earth?",
        options: { A: "Atlantic", B: "Indian", C: "Pacific", D: "Arctic" },
        correctAnswer: "C",
      },
    ];

    setCurrentQuestion(
      nextQuestions[gameState.currentQuestionIndex] || nextQuestions[0]
    );
    setGameState((prev) => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex + 1,
      isAnswered: false,
      selectedAnswer: null,
    }));
    setTimer(roomSettings.timePerQuestion);
  };

  const getAnswerStyle = (option) => {
    if (!gameState.isAnswered) {
      return "bg-white/20 hover:bg-white/30 border-white/40 hover:border-white/60";
    }

    if (option === currentQuestion.correctAnswer) {
      return "bg-green-500 border-green-400 shadow-green-500/50";
    }

    if (
      option === gameState.selectedAnswer &&
      option !== currentQuestion.correctAnswer
    ) {
      return "bg-red-500 border-red-400 shadow-red-500/50";
    }

    return "bg-white/10 border-white/20 opacity-50";
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-400 via-purple-500 to-cyan-400 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full"></div>
        <div className="absolute top-32 right-16 w-16 h-16 bg-yellow-300 rounded-full"></div>
        <div className="absolute bottom-24 left-20 w-24 h-24 bg-white rounded-full"></div>
      </div>

      {/* Game Header */}
      <div className="relative z-10 p-4">
        <div className="flex justify-between items-center text-white">
          <div className="bg-white/15 backdrop-blur-md rounded-xl px-4 py-2 border border-white/20">
            <span className="text-sm font-bold">Room: {roomCode}</span>
          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-xl px-4 py-2 border border-white/20">
            <span className="text-sm font-bold">
              Question {gameState.currentQuestionIndex + 1}/
              {gameState.totalQuestions}
            </span>
          </div>

          <div
            className={`bg-white/15 backdrop-blur-md rounded-xl px-4 py-2 border border-white/20 ${
              timer <= 10 ? "animate-pulse bg-red-500/30" : ""
            }`}
          >
            <span className="text-sm font-bold">⏰ {timer}s</span>
          </div>
        </div>
      </div>

      {/* Players Sidebar */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
        <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20 max-w-xs">
          <h3 className="text-white font-bold text-sm mb-3 text-center">
            Players
          </h3>
          <div className="space-y-2">
            {players
              .sort((a, b) => b.score - a.score)
              .map((player, index) => (
                <div
                  key={player.id}
                  className={`flex items-center space-x-2 p-2 rounded-lg ${
                    player.isYou
                      ? "bg-yellow-400/30 border border-yellow-400/50"
                      : "bg-white/10"
                  }`}
                >
                  <span className="text-lg">{player.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-bold truncate">
                      {player.name} {player.isYou ? "(You)" : ""}
                    </p>
                    <p className="text-white/80 text-xs">{player.score} pts</p>
                  </div>
                  {index < 3 && (
                    <span className="text-xs">
                      {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
                    </span>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Main Game Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-2xl mx-auto">
          {/* Question Card */}
          <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-white/30 mb-6">
            <h2 className="text-white text-xl sm:text-2xl font-bold text-center mb-8 leading-relaxed">
              {currentQuestion.question}
            </h2>

            {/* Answer Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(currentQuestion.options).map(
                ([option, answer]) => (
                  <button
                    key={option}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={gameState.isAnswered}
                    className={`${getAnswerStyle(
                      option
                    )} border-2 rounded-2xl p-4 text-white font-bold text-left transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 shadow-lg`}
                  >
                    <span className="text-lg font-black mr-3 inline-block w-8 h-8 bg-white/20 rounded-full text-center leading-8">
                      {option}
                    </span>
                    <span className="text-sm sm:text-base">{answer}</span>
                  </button>
                )
              )}
            </div>

            {/* Answer Feedback */}
            {gameState.isAnswered && (
              <div className="mt-6 text-center">
                {gameState.selectedAnswer === currentQuestion.correctAnswer ? (
                  <div className="text-green-300 font-bold text-lg">
                    🎉 Correct! +50 points 🎉
                  </div>
                ) : gameState.selectedAnswer ? (
                  <div className="text-red-300 font-bold text-lg">
                    ❌ Wrong answer! Correct: {currentQuestion.correctAnswer}
                  </div>
                ) : (
                  <div className="text-yellow-300 font-bold text-lg">
                    ⏰ Time's up! Correct answer:{" "}
                    {currentQuestion.correctAnswer}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex justify-between text-white text-sm mb-2">
              <span>Progress</span>
              <span>
                {Math.round(
                  ((gameState.currentQuestionIndex + 1) /
                    gameState.totalQuestions) *
                    100
                )}
                %
              </span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all duration-500"
                style={{
                  width: `${
                    ((gameState.currentQuestionIndex + 1) /
                      gameState.totalQuestions) *
                    100
                  }%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

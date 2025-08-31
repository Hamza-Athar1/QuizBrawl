// OPTIMIZED SCHEMA - Fewer queries needed

// 1. Rooms Collection (Enhanced with current question data)
const roomSchema = {
  // Basic room info
  roomCode: "string",
  host: "string",
  timer: "integer",
  numQuestions: "integer",
  topic: "string",
  difficulty: "string",

  // Game state
  status: "string", // "waiting", "playing", "finished"
  currentQuestion: "integer",

  // CURRENT QUESTION DATA (denormalized for performance)
  currentQuestionText: "string", // Current question text
  currentQuestionOptions: "string", // JSON: {"A": "text", "B": "text", ...}
  currentCorrectOption: "string", // "A", "B", "C", "D"
  currentQuestionStartTime: "datetime",

  // All questions stored as JSON (backup/reference)
  questionsData: "string", // JSON array of all questions

  createdAt: "datetime"
};

// 2. Players Collection (Enhanced with current game data) 
const playerSchema = {
  roomId: "string",
  name: "string",

  // CURRENT GAME STATE (reduces queries)
  score: "integer",
  currentQuestionAnswered: "boolean", // Has player answered current question?
  currentAnswer: "string", // Their answer for current question
  answeredAt: "datetime", // When they answered current question

  isReady: "boolean",
  isActive: "boolean",
  lastActive: "datetime"
};

// 3. GameHistory (Only for analytics - not queried during gameplay)
const gameHistorySchema = {
  roomId: "string",
  playerId: "string",
  questionIndex: "integer",
  questionText: "string",
  selectedOption: "string",
  selectedAnswer: "string",
  correctOption: "string",
  isCorrect: "boolean",
  timeToAnswer: "integer",
  pointsEarned: "integer",
  answeredAt: "datetime"
};

export { roomSchema, playerSchema, gameHistorySchema };

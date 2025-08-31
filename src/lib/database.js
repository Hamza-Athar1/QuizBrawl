import { databases, DATABASE_ID, COLLECTIONS, ID } from './appwrite';

// Room Operations
export const createRoom = async (roomData) => {
  const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return await databases.createDocument(
    DATABASE_ID,
    COLLECTIONS.ROOMS,
    ID.unique(),
    {
      roomCode,
      host: roomData.host,
      // Settings as individual attributes
      timer: roomData.timer || 30,
      numQuestions: roomData.numQuestions || 10,
      topic: roomData.topic || 'General',
      difficulty: roomData.difficulty || 'medium',
      // Game state as individual attributes
      status: 'waiting',
      currentQuestion: 0,
      // Questions will be stored as a text field with JSON.stringify
      questionsData: '[]',
      createdAt: new Date().toISOString()
    }
  );
};

export const getRoomByCode = async (roomCode) => {
  const response = await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.ROOMS,
    [`roomCode=${roomCode}`]
  );
  return response.documents[0] || null;
};

export const updateGameState = async (roomId, updates) => {
  return await databases.updateDocument(
    DATABASE_ID,
    COLLECTIONS.ROOMS,
    roomId,
    updates
  );
};

export const updateQuestions = async (roomId, questions) => {
  return await databases.updateDocument(
    DATABASE_ID,
    COLLECTIONS.ROOMS,
    roomId,
    {
      questionsData: JSON.stringify(questions)
    }
  );
};

// Player Operations
export const addPlayerToRoom = async (roomId, playerName) => {
  return await databases.createDocument(
    DATABASE_ID,
    COLLECTIONS.PLAYERS,
    ID.unique(),
    {
      roomId,
      name: playerName,
      score: 0,
      isReady: false,
      lastActive: new Date().toISOString()
    }
  );
};

export const getRoomPlayers = async (roomId) => {
  const response = await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.PLAYERS,
    [`roomId=${roomId}`]
  );
  return response.documents;
};

export const updatePlayerScore = async (playerId, score) => {
  return await databases.updateDocument(
    DATABASE_ID,
    COLLECTIONS.PLAYERS,
    playerId,
    { score }
  );
};

// Answer Operations
export const submitAnswer = async (answerData) => {
  return await databases.createDocument(
    DATABASE_ID,
    COLLECTIONS.PLAYER_ANSWERS,
    ID.unique(),
    {
      roomId: answerData.roomId,
      playerId: answerData.playerId,
      questionIndex: answerData.questionIndex,
      questionText: answerData.questionText, // Store the actual question
      selectedOption: answerData.selectedOption, // e.g., "A", "B", "C", "D"
      selectedAnswer: answerData.selectedAnswer, // The actual text of selected answer
      correctOption: answerData.correctOption, // e.g., "A", "B", "C", "D" 
      correctAnswer: answerData.correctAnswer, // The actual text of correct answer
      isCorrect: answerData.isCorrect,
      timeToAnswer: answerData.timeToAnswer,
      pointsEarned: answerData.pointsEarned || 0,
      answeredAt: new Date().toISOString()
    }
  );
};

export const getRoomAnswers = async (roomId, questionIndex) => {
  const response = await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.PLAYER_ANSWERS,
    [`roomId=${roomId}`, `questionIndex=${questionIndex}`]
  );
  return response.documents;
};

// AI Question Generation
export const generateAndStoreQuestions = async (roomId, topic, difficulty, numQuestions) => {
  try {
    // This would call your DeepSeek API
    const aiQuestions = await fetchQuestionsFromAI(topic, difficulty, numQuestions);
    
    // Update the room with the generated questions
    await updateQuestions(roomId, aiQuestions);
    
    return aiQuestions;
  } catch (error) {
    console.error('Error generating questions:', error);
    throw error;
  }
};

// Placeholder for your AI API call
const fetchQuestionsFromAI = async (topic, difficulty, numQuestions) => {
  // TODO: Implement your DeepSeek API call here
  // Return format should match the schema above
  throw new Error('AI integration not implemented yet');
};

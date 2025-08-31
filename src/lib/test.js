import { createRoom, addPlayerToRoom, getRoomByCode } from '../lib/database';

// Test creating a room
const testCreateRoom = async () => {
  try {
    const room = await createRoom({
      host: 'TestHost',
      timer: 45,
      numQuestions: 15,
      topic: 'Science',
      difficulty: 'hard'
    });
    console.log('Room created:', room);
    return room;
  } catch (error) {
    console.error('Error creating room:', error);
  }
};

// Test adding a player
const testAddPlayer = async (roomId) => {
  try {
    const player = await addPlayerToRoom(roomId, 'TestPlayer');
    console.log('Player added:', player);
    return player;
  } catch (error) {
    console.error('Error adding player:', error);
  }
};

export { testCreateRoom, testAddPlayer };

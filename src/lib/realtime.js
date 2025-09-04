import { 
  client, 
  DATABASE_ID, 
  COLLECTIONS
} from './appwrite.js';

// ========================================
// REALTIME SUBSCRIPTION FUNCTIONS
// ========================================

// Subscribe to room changes
export function subscribeToRoom(roomCode, callback) {
  return client.subscribe(
    `databases.${DATABASE_ID}.collections.${COLLECTIONS.ROOMS}.documents`,
    (response) => {
      if (response.payload.roomCode === roomCode) {
        callback(response);
      }
    }
  );
}

// Subscribe to player changes
export function subscribeToPlayers(roomCode, callback) {
  return client.subscribe(
    `databases.${DATABASE_ID}.collections.${COLLECTIONS.PLAYERS}.documents`,
    (response) => {
      if (response.payload.roomCode === roomCode) {
        callback(response);
      }
    }
  );
}

// Subscribe to both room and players with combined unsubscribe
export function subscribeToRoomAndPlayers(roomCode, roomCallback, playersCallback) {
  const roomUnsub = subscribeToRoom(roomCode, roomCallback);
  const playersUnsub = subscribeToPlayers(roomCode, playersCallback);
  
  // Return combined unsubscribe function
  return () => {
    roomUnsub();
    playersUnsub();
  };
}
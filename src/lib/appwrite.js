import { Client, ID, Query, TablesDB } from 'appwrite';

export const client = new Client();

client
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const databases = new TablesDB(client);
export { ID, Query } from 'appwrite';

// Export client for realtime subscriptions
export const realtimeClient = client;

// Database and Collection IDs - Add these after creating in Appwrite Console
export const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const COLLECTIONS = {
  ROOMS: import.meta.env.VITE_APPWRITE_COLLECTION_ROOMS_ID,
  PLAYERS: import.meta.env.VITE_APPWRITE_COLLECTION_PLAYERS_ID,
  PLAYER_ANSWERS: import.meta.env.VITE_APPWRITE_COLLECTION_ANSWERS_ID,
};

// Room Management Functions
export async function createRoom(roomData) {
  try {
    const response = await databases.createRow(
      DATABASE_ID,
      COLLECTIONS.ROOMS,
      ID.unique(),
      {
        roomCode: roomData.roomCode,
        host: roomData.hostName,
        questionCount: roomData.questionCount,
        timer: roomData.timer,
        topic: roomData.topic,
        difficulty: roomData.difficulty,
        currentQuestion: 0,
        lastActivity: new Date().toISOString(),
      }
    );
    return response;
  } catch (error) {
    console.error("Error creating room:", error);
    throw error;
  }
}

export async function getRoomByCode(roomCode) {
  try {
    const response = await databases.listRow(
      DATABASE_ID,
      COLLECTIONS.ROOMS,
      [Query.equal("roomCode", roomCode)]
    );
    return response.documents.length > 0 ? response.documents[0] : null;
  } catch (error) {
    console.error("Error fetching room:", error);
    throw error;
  }
}

export async function updateRoomStatus(roomId, status) {
  try {
    const response = await databases.updateRow(
      DATABASE_ID,
      COLLECTIONS.ROOMS,
      roomId,
      { status }
    );
    return response;
  } catch (error) {
    console.error("Error updating room status:", error);
    throw error;
  }
}

export async function deleteRoom(roomId) {
  try {
    await databases.deleteRow(
      DATABASE_ID,
      COLLECTIONS.ROOMS,
      roomId
    );
  } catch (error) {
    console.error("Error deleting room:", error);
    throw error;
  }
}

// Player Management Functions
export async function addPlayerToRoom(playerData) {
  try {
    const response = await databases.createRow(
      DATABASE_ID,
      COLLECTIONS.PLAYERS,
      ID.unique(),
      {
        roomCode: playerData.roomCode,
        playerName: playerData.playerName,
        playerId: playerData.playerId,
        isHost: playerData.isHost || false,
        isReady: playerData.isReady || false,
        currentScore: 0,
        correctAnswers: 0,
        isActive: true
      }
    );
    return response;
  } catch (error) {
    console.error("Error adding player:", error);
    throw error;
  }
}

export async function getPlayersByRoom(roomCode) {
  try {
    const response = await databases.listRow(
      DATABASE_ID,
      COLLECTIONS.PLAYERS,
      [
        Query.equal("roomCode", roomCode),
        Query.equal("isActive", true),
        Query.orderAsc("joinedAt")
      ]
    );
    return response.documents;
  } catch (error) {
    console.error("Error fetching players:", error);
    throw error;
  }
}

export async function updatePlayerReady(playerId, isReady) {
  try {
    const response = await databases.updateRow(
      DATABASE_ID,
      COLLECTIONS.PLAYERS,
      playerId,
      { isReady }
    );
    return response;
  } catch (error) {
    console.error("Error updating player ready status:", error);
    throw error;
  }
}

export async function updatePlayerScore(playerId, score, correctAnswers) {
  try {
    const response = await databases.updateRow(
      DATABASE_ID,
      COLLECTIONS.PLAYERS,
      playerId,
      { 
        currentScore: score,
        correctAnswers: correctAnswers
      }
    );
    return response;
  } catch (error) {
    console.error("Error updating player score:", error);
    throw error;
  }
}

// Utility function to generate room code
export function generateRoomCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// Room cleanup functions
export async function deleteRoomAndPlayers(roomId, roomCode) {
  try {
    // First, delete all players in the room
    const players = await getPlayersByRoom(roomCode);
    for (const player of players) {
      await databases.deleteRow(DATABASE_ID, COLLECTIONS.PLAYERS, player.$id);
    }
    
    // Then delete the room
    await deleteRoom(roomId);
    
    console.log(`Successfully deleted room ${roomCode} and ${players.length} players`);
    return true;
  } catch (error) {
    console.error("Failed to delete room and players:", error);
    throw error;
  }
}

export async function cleanupAbandonedRooms() {
  try {
    // Rooms older than 2 hours with no activity
    const twoHoursAgo = new Date();
    twoHoursAgo.setHours(twoHoursAgo.getHours() - 2);
    
    const allRooms = await databases.listRow(DATABASE_ID, COLLECTIONS.ROOMS);
    let cleanedCount = 0;
    
    for (const room of allRooms.documents) {
      const players = await getPlayersByRoom(room.roomCode);
      
      // Delete if no active players or very old
      if (players.length === 0 || new Date(room.$createdAt) < twoHoursAgo) {
        await deleteRoomAndPlayers(room.$id, room.roomCode);
        cleanedCount++;
      }
    }
    
    console.log(`Cleaned up ${cleanedCount} abandoned rooms`);
    return cleanedCount;
  } catch (error) {
    console.error("Abandoned room cleanup failed:", error);
    throw error;
  }
}


  
// Function to restart a finished game (reset room status)
export async function restartRoom(roomId) {
  try {
    // Reset room to waiting status
    const response = await databases.updateRow(
      DATABASE_ID,
      COLLECTIONS.ROOMS,
      roomId,
      { 
        currentQuestion: 0
      }
    );
    
    // Reset all players' scores and ready status
    const room = await databases.getRow(DATABASE_ID, COLLECTIONS.ROOMS, roomId);
    const players = await getPlayersByRoom(room.roomCode);
    
    for (const player of players) {
      await databases.updateRow(
        DATABASE_ID,
        COLLECTIONS.PLAYERS,
        player.$id,
        {
          currentScore: 0,
          correctAnswers: 0,
          isReady: player.isHost ? true : false // Host auto-ready, others not
        }
      );
    }
    
    console.log(`Room ${room.roomCode} restarted successfully`);
    return response;
  } catch (error) {
    console.error("Failed to restart room:", error);
    throw error;
  }
}


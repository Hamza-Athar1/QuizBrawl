// CACHING STRATEGY - Minimize database hits

class GameCache {
  constructor() {
    this.roomData = null;
    this.players = new Map();
    this.subscription = null;
  }

  // ONE-TIME: Load room data and cache it
  async loadRoom(roomCode) {
    // Single query to get room + current question data
    this.roomData = await getRoomByCode(roomCode);

    // Single query to get all players
    const players = await getRoomPlayers(this.roomData.$id);
    players.forEach(player => {
      this.players.set(player.$id, player);
    });

    // Subscribe to real-time updates (only one subscription)
    this.subscribeToUpdates();

    return this.roomData;
  }

  // REAL-TIME: Subscribe to all room changes
  subscribeToUpdates() {
    this.subscription = client.subscribe([
      `databases.${DATABASE_ID}.collections.${COLLECTIONS.ROOMS}.documents.${this.roomData.$id}`,
      `databases.${DATABASE_ID}.collections.${COLLECTIONS.PLAYERS}.documents`
    ], (response) => {
      // Update cache based on real-time changes
      this.updateCache(response);
    });
  }

  // LOCAL: Get current question (no database query!)
  getCurrentQuestion() {
    if (!this.roomData) return null;

    return {
      index: this.roomData.currentQuestion,
      text: this.roomData.currentQuestionText,
      options: JSON.parse(this.roomData.currentQuestionOptions),
      startTime: this.roomData.currentQuestionStartTime
    };
  }

  // LOCAL: Get leaderboard (no database query!)
  getLeaderboard() {
    return Array.from(this.players.values())
      .sort((a, b) => b.score - a.score)
      .map((player, index) => ({
        rank: index + 1,
        name: player.name,
        score: player.score
      }));
  }

  // OPTIMIZED: Submit answer (single query + cache update)
  async submitAnswer(playerId, answer) {
    // Update player in database
    await updatePlayer(playerId, {
      currentQuestionAnswered: true,
      currentAnswer: answer,
      answeredAt: new Date().toISOString()
    });

    // Update local cache immediately (don't wait for real-time)
    const player = this.players.get(playerId);
    if (player) {
      player.currentQuestionAnswered = true;
      player.currentAnswer = answer;
    }
  }
}

// Usage in React component:
// const gameCache = new GameCache();
// await gameCache.loadRoom("ABC123"); // One time setup
// const question = gameCache.getCurrentQuestion(); // No query!
// const leaderboard = gameCache.getLeaderboard(); // No query!

export default GameCache;

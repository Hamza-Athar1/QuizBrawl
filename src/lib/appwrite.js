import { Client, Databases } from 'appwrite';

export const client = new Client();

client
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const databases = new Databases(client);
export { ID } from 'appwrite';

// Database and Collection IDs - Add these after creating in Appwrite Console
export const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const COLLECTIONS = {
  ROOMS: import.meta.env.VITE_APPWRITE_COLLECTION_ROOMS_ID,
  PLAYERS: import.meta.env.VITE_APPWRITE_COLLECTION_PLAYERS_ID,
  PLAYER_ANSWERS: import.meta.env.VITE_APPWRITE_COLLECTION_ANSWERS_ID,
};
import axios from 'axios';

// Sur un appareil physique / Expo Go, "localhost" pointe vers le telephone,
// pas ton PC : il faut l'IP locale de ta machine sur le meme reseau Wifi
// (voir mobile/.env.example). Definie dans mobile/.env (EXPO_PUBLIC_*).
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

export const rawgService = {
  async getReleasedGames(quantity: Number) {
    const response = await fetch(`${BASE_URL}/games?key=${API_KEY}&ordering=released&page_size=${quantity}`);
    const data = await response.json();
    return data.results || [];
  },

  async searchGame(query: string) {
    if (!query.trim()) return [];
    const response = await fetch(`${BASE_URL}/games?key=${API_KEY}&search=${encodeURIComponent(query)}&page_size=3`);
    const data = await response.json();
    return data.results || [];
  },

  async getGameData(id: string) {
    const response = await fetch(`${BASE_URL}/games/${id}?key=${API_KEY}`);
    console.log(`${BASE_URL}/games/${id}?key=${API_KEY}`)

    const data = await response.json();
    return data || {};
  }
}

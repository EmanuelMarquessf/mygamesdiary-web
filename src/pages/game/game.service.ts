import { api } from '../../services/api';

export interface Game {
  id: string;
  rawgId?: string;
  title: string;
  description?: string;
  image?: string;
  backgroundImage?: string;
  developer?: string;
  publisher?: string;
  releaseDate?: string;
  genres: string[]
  platforms: string[]
  averagePlaytime?: number;
  metacriticScore?: number;
  createdAt: string;
}


export const gameService = {
  async getAll() {
    const response = await api.get<Game[]>('/games');
    console.log(response)
    return response.data;
  },

  async create(gameData: Omit<Game, 'id'>) {
    console.log(gameData);
    const response = await api.post('/games', gameData);
    console.log(response);
    return response.data;
  },


}



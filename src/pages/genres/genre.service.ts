import { api } from '../../services/api';

export interface Genre {
  id: string;
  name: string;
  slug: string;
}


export const genreService = {
  async getAll() {
    const response = await api.get<Genre[]>('/genres');
    console.log(response)
    return response.data; // Retorna diretamente o array de plataformas
  },

  async create(genreData: Omit<Genre, 'id'>) {
    console.log(genreData);
    const response = await api.post('/genres', genreData);
    console.log(response);
    return response.data;
  }
}



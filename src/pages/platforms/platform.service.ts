import { api } from '../../services/api';

export interface Platform {
  id: string;
  name: string;
}


export const platformService = {
  async getAll() {
    const response = await api.get<Platform[]>('/platforms');
    return response.data; // Retorna diretamente o array de plataformas
  },
}



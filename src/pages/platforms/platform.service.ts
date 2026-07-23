import { api } from '../../services/api';

export interface Platform {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string
}


export const platformService = {
  async getAll() {
    const response = await api.get<Platform[]>('/platforms');
    console.log(response)
    return response.data; // Retorna diretamente o array de plataformas
  },

  async create(platformData: Omit<Platform, 'id'>) {
    console.log(platformData);
    const response = await api.post('/platforms', platformData);
    console.log(response);
    return response.data;
  }
}



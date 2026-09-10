import { defineStore } from 'pinia';
import { ref } from 'vue';
import { gameService, type Game } from './game.service';

export const useGameStore = defineStore('game', () => {
  const games = ref<Game[]>([]);

  const setGames = (items: Game[]) => {
    games.value = items;
  };

  async function loadGames() {
    try {
      const data = await gameService.getAll();

      games.value = data;
    } catch (err) {
      console.error('Erro ao carregar plataformas na store:', err);
    }
  }

    return {
    games, setGames, loadGames
  }
})

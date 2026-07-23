import { defineStore } from 'pinia';
import { ref } from 'vue';
import { genreService, type Genre } from './genre.service';

export const useGenreStore = defineStore('genre', () => {
  const genres = ref<Genre[]>([]);
  const newGenre = ref<Partial<Genre>>({
    name: '',
    slug: '',
  });

  const setGenres = (items: Genre[]) => {
    genres.value = items;
  };

  function setNewGenreInputs(inputs: Partial<Genre>) {
    newGenre.value = {
      ...newGenre.value,
      ...inputs
    };
  }

  async function loadGenres() {
    try {
      const data = await genreService.getAll();
      console.log(data);
      genres.value = data;
    } catch (err) {
      console.error('Erro ao carregar plataformas na store:', err);
    }
  }

  async function addGenre(genre: Genre) {
    try {
      const newGenre = await genreService.create(genre);
      return newGenre;
    } catch (err) {
      console.error('Erro ao cadastrar plataforma:', err);
    }
  }

  return {
    genres,
    newGenre,
    setGenres,
    setNewGenreInputs,
    addGenre,
    loadGenres
  }
});

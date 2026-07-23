<template>
  <div class="min-h-screen flex flex-col items-center justify-center p-6">
    <div class="bg-blue-950 p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
      <h1 class="text-2xl font-bold text-gray-100 mb-2">🎮 Diário de Games</h1>
      <p class="text-sm text-blue-500 mb-6">Status da conexão com o Backend</p>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      </div>

    </div>
  </div>

</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useGenreStore } from './genre.store';


const genreStore = useGenreStore();

const dialogVisible = ref(false);
const genres = computed({
  get: () => genreStore.genres,
  set: (p) => genreStore.setGenres(p)
});

const handleSubmit = async (genre: any) => {
  try {
    const createdGenre = await genreStore.addGenre(genre);

    if (!createdGenre.id) return {};

    dialogVisible.value = false;
    genreStore.loadGenres();

  } catch (err) {
    console.error('Erro ao carregar plataformas na store:', err);
  }
}
</script>

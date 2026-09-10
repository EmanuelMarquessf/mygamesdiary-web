<template>
  <div class="min-h-screen flex flex-col bg-background">
    <nav class="bg-header shadow-md">
      <div class="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span class="text-xl font-bold text-gray-100 flex items-center gap-2">
          🕹️ Diário de Games
        </span>
        <div class="flex gap-4">
          <router-link
            to="/games"
            class="text-gray-200 hover:text-blue-300 font-medium transition-colors"
            active-class="text-blue-600 font-bold"
          >
            Jogos
          </router-link>
          <router-link
            to="/platforms"
            class="text-gray-200 hover:text-blue-300 font-medium transition-colors"
            active-class="text-blue-600 font-bold"
          >
            Plataformas
          </router-link>
        </div>
      </div>
    </nav>

    <main class="max-w-6xl w-full mx-auto flex-1">
      <router-view />
    </main>
  </div>
</template>
<script setup>
import { usePlatformStore } from '../src/pages/platforms/platform.store.ts';
import { useGenreStore } from '../src/pages/genres/genre.store.ts';
import { useGameStore } from '../src/pages/game/game.store.ts';
import { onMounted } from "vue";
import { gameService } from './pages/game/game.service.ts';

const platformStore = usePlatformStore();
const genreStore = useGenreStore();
const gameStore = useGameStore();

onMounted(() => {
  platformStore.loadPlatforms();
  genreStore.loadGenres();
  gameStore.loadGames();
})
</script>

<style scoped>
/* Estilo simples para indicar visualmente em qual rota estamos */
.router-link-active {
  border-bottom: 2px solid #2563eb;
}
</style>

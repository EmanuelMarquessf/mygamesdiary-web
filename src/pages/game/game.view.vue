<template>
  <div class="flex flex-col gap-4">
    <h2 class="text-xl font-bold text-white">My Library</h2>
    <div class="grid grid-cols-4 gap-3">
      <div class="group flex flex-col items-center justify-center h-full rounded-xl overflow-hidden border border-white/5 hover:border-primary/40 transition-all duration-200 cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1 border-white/5 bg-card hover:border-white/20 hover:shadow-md hover:-translate-y-0.5" @click="dialogVisible = true">
        <el-icon size="40px" color="#ffffff"><Plus /></el-icon>
      </div>
      <Card v-for="game in gamesArray" :title="game.title" :description="game.description" :image="game.image" :genres="game.genres" @click=""/>
    </div>
  </div>
  <DialogAddGame :dialogVisible="dialogVisible" @close="dialogVisible = false"></DialogAddGame>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useGameStore } from './game.store.ts';

import Card from "./components/card.vue"
import DialogAddGame from "./components/dialogAddGame.vue";

const gameStore = useGameStore();
const dialogVisible = ref(false);

const gamesArray = computed({
  get: () => gameStore.games,
  set: (g) => gameStore.setGames(g)
});
</script>

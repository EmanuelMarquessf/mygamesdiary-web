<template>
  <div class="flex flex-col gap-4">
    <h2 class="text-xl font-bold text-white">My Library</h2>
    <div class="grid grid-cols-4 gap-3">
      <div class="group flex flex-col items-center justify-center h-full rounded-xl overflow-hidden border border-white/5 hover:border-primary/40 transition-all duration-200 cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1 border-white/5 bg-card hover:border-white/20 hover:shadow-md hover:-translate-y-0.5" @click="dialogVisible = true">
        <el-icon size="40px" color="#ffffff"><Plus /></el-icon>
      </div>
      <Card v-for="game in gameArray" :title="game.title" :description="game.description" :image="game.image" :genres="game.genres"/>
    </div>
  </div>
  <DialogAddGame :dialogVisible="dialogVisible" @close="dialogVisible = false"></DialogAddGame>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Card from "./components/card.vue"
import DialogAddGame from "./components/dialogAddGame.vue";

const dialogVisible = ref(false);
const gameArray =
[
  {
    "title": "The Legend of Zelda: Breath of the Wild",
    "description": "Uma aventura épica em mundo aberto onde Link acorda de um sono de 100 anos para explorar a vastidão do reino de Hyrule e derrotar Calamity Ganon.",
    "image": "https://media.rawg.io/media/games/618/618c2031a07bbff6b4f611f10b6bcdbc.jpg",
    "genres": ["Ação", "Aventura", "Mundo Aberto"]
  },
  {
    "title": "The Witcher 3: Wild Hunt",
    "description": "Um RPG de ação imersivo e focado em narrativa, que acompanha Geralt de Rívia na busca por sua filha adotiva em um mundo devastado por guerras e monstros.",
    "image": "https://media.rawg.io/media/games/618/618c2031a07bbff6b4f611f10b6bcdbc.jpg",
    "genres": ["RPG", "Ação", "Mundo Aberto"]
  },
  {
    "title": "God of War",
    "description": "Kratos, agora vivendo no reino gelado dos deuses e monstros nórdicos, deve lutar para sobreviver e ao mesmo tempo ensinar seu filho Atreus a fazer o mesmo.",
    "image": "https://media.rawg.io/media/games/4be/4be6a6ad0364751a96229c56bf69be59.jpg",
    "genres": ["Ação", "Aventura", "Hack and slash"]
  },
  {
    "title": "Hollow Knight",
    "description": "Um desafiador jogo de ação e aventura em estilo Metroidvania, ambientado nas belas e sombrias ruínas subterrâneas do reino de Hallownest.",
    "image": "https://media.rawg.io/media/games/618/618c2031a07bbff6b4f611f10b6bcdbc.jpg",
    "genres": ["Metroidvania", "Ação", "Aventura", "Indie"]
  },
  {
    "title": "Super Mario Odyssey",
    "description": "Junte-se a Mario e seu novo aliado Cappy em uma enorme aventura 3D ao redor do mundo para impedir o casamento de Bowser com a Princesa Peach.",
    "image": "https://media.rawg.io/media/games/10d/10d19e52e5e8415d16a4d344fe711874.jpg",
    "genres": ["Plataforma", "Ação", "Aventura"]
  }
]
</script>

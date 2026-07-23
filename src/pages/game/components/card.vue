<template>
  <div class="group flex flex-col h-full rounded-xl overflow-hidden border border-white/5 hover:border-primary/40 transition-all duration-200 cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1 border-white/5 bg-card hover:border-white/20 hover:shadow-md hover:-translate-y-0.5">
    <div class="relative w-full aspect-video bg-neutral-800 overflow-hidden">
      <img v-if="props.image" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        :class="{ 'brightness-90': props.isSelected }" :src="props.image" :alt="props.title" loading="lazy">
      <div v-else class="w-full h-full flex items-center justify-center text-gray-500 text-xs font-semibold">
        Sem Imagem
      </div>
    </div>
    <div class="flex flex-col p-2 gap-2">
      <h3 class="font-bold text-white text-lg line-clamp-1">{{ props.title || "" }}</h3>
      <div class="flex flex-row flex-wrap gap-1">
        <GenreTag v-for="genre in props.genres" :text="genre"/>
      </div>
      <p class="text-gray-300 text-sm line-clamp-2">{{ props.description || "" }}</p>
    </div>
  </div>
</template>

<script setup>
import GenreTag from "./genreTag.vue"
const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    required: true
  },
  genres: {
    type: Array,
  }
})
</script>

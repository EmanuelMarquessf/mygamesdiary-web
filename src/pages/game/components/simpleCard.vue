<template>
  <div @click="handleSelect"
    class="group flex flex-col h-full rounded-xl overflow-hidden border border-white/5 hover:border-primary/40 transition-all duration-200 cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1"
    :class="[
      props.isSelected
        ? 'border-blue-500 bg-blue-950/30 ring-2 ring-blue-500/50 shadow-lg shadow-blue-500/20 -translate-y-1'
        : 'border-white/5 bg-card hover:border-white/20 hover:shadow-md hover:-translate-y-0.5'
    ]">
    <div v-if="props.isSelected"
      class="absolute top-2 right-2 z-10 bg-blue-500 text-white rounded-full p-1 shadow-md flex items-center justify-center animate-in zoom-in-50 duration-150">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clip-rule="evenodd" />
      </svg>
    </div>
    <div class="relative w-full aspect-video bg-neutral-800 overflow-hidden">
      <img v-if="props.image" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        :class="{ 'brightness-90': props.isSelected }" :src="props.image" :alt="props.title" loading="lazy">
      <div v-else class="w-full h-full flex items-center justify-center text-gray-500 text-xs font-semibold">
        Sem Imagem
      </div>
    </div>
    <div class="flex flex-col flex-1 p-3 gap-2 justify-between">
      <div class="flex flex-col gap-2">
        <h3 class="font-bold text-base leading-snug line-clamp-1 transition-colors"
          :class="props.isSelected ? 'text-blue-400' : 'text-white group-hover:text-primary'">
          {{ props.title }}
        </h3>
        <div v-if="props.genres" class="flex flex-row flex-wrap gap-1">
          <GenreTag v-for="genre in props.genres.slice(0, 3)" :key="genre" :text="genre" />
        </div>
        <div class="flex items-center gap-3 text-xs text-gray-400 font-medium">
          <span v-if="props.rating" class="text-gray-300">
            ★ {{ props.rating }}
          </span>
          <span v-if="props.metacritic" class="flex items-center gap-1">
            <span
              class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              {{ props.metacritic }}
            </span>
            Metacritic
          </span>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup >
import GenreTag from "./genreTag.vue"
const props = defineProps({
  id: {
    type: [String, Number],
    required: true
  },
  title: {
    type: String,
    required: true,
  },
  rating: {
    type: [String, Number],
    default: ''
  },
  metacritic: {
    type: [String, Number],
    default: ''
  },
  image: {
    type: [String, null],
    default: ''
  },
  genres: {
    type: Array,
  },
  isSelected: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select']);

const handleSelect = () => {
  emit('select', props.id);
}

</script>

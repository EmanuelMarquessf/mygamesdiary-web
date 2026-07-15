<template>
  <div class="flex flex-col justify-center w-20 rounded bg-sky-100">
    <div v-if="!props.isButton">
      <div  class="rounded p-2" :style="{ backgroundColor: props.color }">
        <img src="/public/platformIcons/steam.svg" alt="">
      </div>
      <span class="font-medium capitalize">{{ props.title }}</span>
    </div>
    <div v-else>
      <h1 class="text-5xl font-bold">+</h1>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";

const props = defineProps({
  isButton: Boolean,
  title: String,
  icon: String,
  color: String
})
</script>

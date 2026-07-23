<template>
  <span class="text-white px-2 bg-neutral-700 line-clamp-1 rounded-full text-sm">{{ props.text }}</span>
</template>

<script setup>
  const props = defineProps({
    text: {
      type: String,
      required: true,
    }
  })
</script>

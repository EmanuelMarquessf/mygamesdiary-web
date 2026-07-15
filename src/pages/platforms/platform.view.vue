<template>
  <div class="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-100">
    <div class="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
      <h1 class="text-2xl font-bold text-gray-800 mb-2">🎮 Diário de Games</h1>
      <p class="text-sm text-gray-500 mb-6">Status da conexão com o Backend</p>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Card v-for="p in platforms" type="platform" :title="p.name" :color="p.color" :icon="p.icon" />
        <Card :isButton="true" title="" color="" icon="plus"  @click="dialogVisible = true"/>
      </div>

    </div>
    <Dialog :dialogVisible="dialogVisible" @close="dialogVisible = false" @create="handleSubmit"></Dialog>
  </div>

</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import { usePlatformStore } from './platform.store';
import Card from './components/card.vue'
import Dialog from './components/dialog.vue'


const platformStore = usePlatformStore();

const dialogVisible = ref(false);
const platforms = computed({
  get: () => platformStore.platforms,
  set: (p) => platformStore.setPlatforms(p)
});

const handleSubmit = async (platform: any) => {
  try {
    const createdPlatform = await platformStore.addPlatform(platform);

    if (!createdPlatform.id) return {};

    dialogVisible.value = false;
    platformStore.loadPlatforms();

  } catch (err) {
    console.error('Erro ao carregar plataformas na store:', err);
  }
}

onMounted(async () => {
  await platformStore.loadPlatforms();
})
</script>

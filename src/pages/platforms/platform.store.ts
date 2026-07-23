import { defineStore } from 'pinia';
import { ref } from 'vue';
import { platformService, type Platform } from './platform.service';

export const usePlatformStore = defineStore('platform', () => {
  const platforms = ref<Platform[]>([]);
  const newPlatform = ref<Partial<Platform>>({
    name: '',
    slug: '',
    icon: '',
    color: ''
  });

  const setPlatforms = (items: Platform[]) => {
    platforms.value = items;
  };

  function setNewPlatformInputs(inputs: Partial<Platform>) {
    newPlatform.value = {
      ...newPlatform.value,
      ...inputs
    };
  }

  async function loadPlatforms() {
    try {
      const data = await platformService.getAll();
      console.log(data);
      platforms.value = data;
    } catch (err) {
      console.error('Erro ao carregar plataformas na store:', err);
    }
  }

  async function addPlatform(platform: Platform) {
    try {
      const newPlatform = await platformService.create(platform);
      return newPlatform;
    } catch (err) {
      console.error('Erro ao cadastrar plataforma:', err);
    }
  }

  return {
    platforms,
    newPlatform,
    setPlatforms,
    setNewPlatformInputs,
    addPlatform,
    loadPlatforms
  }
});

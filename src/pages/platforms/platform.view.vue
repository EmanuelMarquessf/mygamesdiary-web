<template>
  <div class="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-100">
    <div class="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
      <h1 class="text-2xl font-bold text-gray-800 mb-2">🎮 Diário de Games</h1>
      <p class="text-sm text-gray-500 mb-6">Status da conexão com o Backend</p>

      <div v-if="loading" class="text-blue-500 font-medium">
        Tentando estabelecer contato com o servidor...
      </div>

      <div v-else-if="errorMsg" class="text-red-500 font-medium bg-red-50 p-4 rounded-xl border border-red-200">
        ⚠️ {{ errorMsg }}
      </div>

      <div v-else class="text-green-600 font-medium bg-green-50 p-4 rounded-xl border border-green-200">
        <p class="mb-2">🔌 Conexão estabelecida com sucesso!</p>

        <div v-if="platforms.length === 0" class="text-gray-500 text-xs mt-2">
          Nenhuma plataforma cadastrada no banco ainda.
        </div>

        <ul v-else class="text-left text-gray-700 mt-3 list-disc list-inside">
          <li v-for="plat in platforms" :key="plat.id" class="text-sm">
            {{ plat.name }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { platformService } from './platform.service';


const loading = ref(true);
const platforms = ref([]);
const errors = ref('')

const fetchPlatforms = (async () => {
  loading.value = true;
  try {
    const platforms = await platformService.getAll();

  } catch (err) {
    console.error('Erro ao conectar no backend:', err);
    errorMsg.value = 'Não foi possível conectar ao servidor. Verifique se o backend está rodando!';
  } finally {
    loading.value = false;
  }
});


onMounted(async () => {
  fetchPlatforms();
})
</script>

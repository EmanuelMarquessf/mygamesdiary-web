<template>
  <el-dialog v-model="props.dialogVisible" title="Adicionar novo jogo a biblioteca!" color="black"
    :before-close="handleClose" @close="handleClose" width="800px">
    <div class="flex flex-col gap-3">
      <el-input v-model="search" placeholder="Busca de jogos" clearable @keyup.enter="handleSearch">
        <template #append>
          <el-button :icon="Search" @click="handleSearch" />
        </template>
      </el-input>
      <div class="grid grid-cols-3 gap-2">
        <SimpleCard v-if="!loading" v-for="game in arraySearchGames" @select="handleSelect"
          :isSelected="selectedGameId === game.id" :id="game.id" :title="game.name" :rating="game.rating"
          :metacritic="game.metacritic" :image="game.background_image"
          :genres="game.genres.map((genre) => genre.name)" />
        <CardLoading v-else v-for="i in 3" />
      </div>

      <div class="bg-card/50 h-[2px]"></div>

      <el-form :model="form" label-width="auto" label-position="top">
        <el-row :gutter="20" class="items-center">
          <el-col :span="14" class="flex flex-col gap-3">
            <!-- Título -->
            <el-form-item label="Título" prop="title">
              <el-input v-model="form.title" placeholder="Ex: The Legend of Zelda" />
            </el-form-item>

            <!-- RAWG ID -->
            <el-form-item label="Imagem personalizada" prop="image">
              <el-input v-model="form.image" placeholder="URL" />
            </el-form-item>

            <!-- Descrição -->
            <el-form-item label="Descrição" prop="description">
              <el-input v-model="form.description" type="textarea" :rows="3"
                placeholder="Escreva uma breve descrição..." />
            </el-form-item>

          </el-col>
          <el-col :span="10">
            <Card :title="form.title" :description="form.description" :image="form.image" :genres="form.genres" />
          </el-col>

        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Gêneros" prop="genres">
              <el-select-v2 v-model="form.genres" :options="platformsArray" placeholder="Please select" multiple />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Plataformas" prop="platforms">
              <el-select-v2 v-model="form.platforms" :options="platformsArray" placeholder="Please select" multiple />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose()">Cancel</el-button>
        <el-button type="primary" @click="searchGame">
          Buscar
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, defineProps, defineEmits, onMounted, computed } from "vue";
import { rawgService } from "../../../services/rawg.service.ts"
import { Search } from '@element-plus/icons-vue'
import Card from '../components/card.vue'
import SimpleCard from '../components/simpleCard.vue'
import CardLoading from '../../../components/cardLoading.vue'

import { usePlatformStore } from "../../platforms/platform.store.ts";

const platformStore = usePlatformStore();
const props = defineProps({
  dialogVisible: Boolean
});
const emit = defineEmits(['close']);

const search = ref('');
const arraySearchGames = ref([]);
const selectedGameId = ref(null);
const loading = ref(false);
const platformsArray = computed(() =>
  platformStore.platforms.map((platform) => ({
    value: platform.id,
    label: platform.name
  }))
);
const form = ref({
  title: '',
  image: '',
  description: '',
  genres: [],
  platforms: []
})
const handleClose = () => {
  emit('close')
}

const handleSearch = async () => {
  if (!search.value.trim()) return;
  try {
    loading.value = true;
    arraySearchGames.value = await rawgService.searchGame(search.value);
  } catch (error) {
    console.error("Erro ao buscar jogo no RAWG:", error);
  } finally {
    loading.value = false
  }
}

const handleSelect = async (id) => {
  selectedGameId.value = id;
  const gameData = await fetchGameData(id);

  form.value = {
    title: gameData.name,
    image: gameData.background_image,
    description: gameData.description_raw,
    genres: gameData.genres.map((genre) => genre.name)
  }
};

const fetchGameData = async (id) => {
  try {
    const response = await rawgService.getGameData(id)
    return response
  } catch (error) {
    console.error("Erro ao buscar jogos no RAWG:", error);
  }
}

const fetchReleasedGames = async () => {
  loading.value = true;
  try {
    arraySearchGames.value = await rawgService.getReleasedGames(3);
  } catch (error) {
    console.error("Erro ao buscar jogos no RAWG:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchReleasedGames();
})
</script>

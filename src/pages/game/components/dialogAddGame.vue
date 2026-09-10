<template>
  <el-dialog v-model="props.dialogVisible" title="Adicionar novo jogo a biblioteca!" color="black"
    :before-close="handleClose" @close="handleClose" width="1000px">
    <div class="flex flex-col gap-3">
      <el-input v-model="search" placeholder="Busca de jogos" clearable @keyup.enter="handleSearch">
        <template #append>
          <el-button :icon="Search" @click="handleSearch" />
        </template>
      </el-input>
      <div class="grid grid-cols-3 gap-2">
        <SimpleCard v-if="!loading" v-for="game in arraySearchGames" @select="handleSelect"
          :isSelected="selectedGameId === game.id" :id="game.id" :title="game.name" :rating="game?.rating"
          :metacritic="game?.metacritic" :image="game?.background_image"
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

            <el-row :gutter="20">
              <el-col :span="12" class="flex flex-col gap-3">
                <el-form-item label="Lançamento" prop="image">
                  <el-date-picker v-model="form.releaseDate" type="date" placeholder="Select date and time" />
                </el-form-item>
              </el-col>
              <el-col :span="12" class="flex flex-col gap-3">
                <el-form-item label="Duração" prop="image">
                  <el-time-picker v-model="form.averagePlaytime" placeholder="Select date and time" arrow-control />
                </el-form-item>
              </el-col>
            </el-row>

          </el-col>
          <el-col :span="10">
            <Card :title="form.title" :description="form.description" :image="form.image"
              :genres="genreStore.genres.filter((g) => form.genres.includes(g.id)).map((g) => g.name)" />
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Gêneros" prop="genres">
              <el-select-v2 v-model="form.genres" :options="genresToMultiSelect" placeholder="Please select" :max-collapse-tags="3" collapse-tags collapse-tags-tooltip multiple filterable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Plataformas" prop="platforms">
              <el-select-v2 v-model="form.platforms" :options="platformsToMultiSelect" placeholder="Please select" :max-collapse-tags="3" collapse-tags collapse-tags-tooltip multiple filterable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Desenvolvedora" prop="developer">
              <el-input v-model="form.developer" placeholder="Ex: The Legend of Zelda" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Publicadora" prop="publisher">
              <el-input v-model="form.publisher" placeholder="Ex: The Legend of Zelda" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="Descrição" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="Escreva uma breve descrição..." />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose()">Cancel</el-button>
        <el-button type="primary" @click="save">
          Adicionar
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, defineProps, defineEmits, onMounted, computed } from "vue";
import { rawgService } from "../../../services/rawg.service.ts"
import { gameService } from "../game.service.ts";
import { Search } from '@element-plus/icons-vue'
import Card from '../components/card.vue'
import SimpleCard from '../components/simpleCard.vue'
import CardLoading from '../../../components/cardLoading.vue'

import { usePlatformStore } from "../../platforms/platform.store.ts";
import { useGenreStore } from "../../genres/genre.store.ts";


const platformStore = usePlatformStore();
const genreStore = useGenreStore();

const props = defineProps({
  dialogVisible: Boolean
});
const emit = defineEmits(['close']);

const search = ref('');
const arraySearchGames = ref([]);
const selectedGameId = ref(null);
const loading = ref(false);

const platformsToMultiSelect = computed(() =>
  platformStore.platforms.map((platform) => ({
    value: platform.id,
    label: platform.name
  }))
);

const genresToMultiSelect = computed(() =>
  genreStore.genres.map((genre) => ({
    value: genre.id,
    label: genre.name
  }))
);

const initialFormState = () => ({
  rawgId: '',
  title: '',
  description: '',
  image: '',
  developer: '',
  publisher: '',
  releaseDate: '',
  averagePlaytime: '',
  genres: [],
  platforms: [],
  metacriticScore: '',
  backgroundImage: ''
});

const form = ref(initialFormState());

const resetForm = () => {
  form.value = initialFormState();
};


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
  resetForm();
  selectedGameId.value = id;
  const gameData = await fetchGameData(id);
  console.log(gameData);
  const rawgGenreSlugs = gameData.genres.map((genre) => genre.slug);
  const selectedGenreIds = rawgGenreSlugs.map((slug) => {
    const matchedGenre = genreStore.genres.find((dbGenre) => dbGenre.slug == slug);
    return matchedGenre;
  }).map((genre) => genre.id);

  const rawgPlatformSlugs = gameData.platforms.map((platform) => platform.platform.slug);
  const selectedPlatformIds = rawgPlatformSlugs.map((slug) => {
    const matchedPlatforms = platformStore.platforms.find((dbPlatforms) => dbPlatforms.slug == slug);
    return matchedPlatforms;
  }).map((platform) => platform.id);

  console.log(gameData)
  console.log(gameData.id)

  form.value = {
    rawgId: gameData.id,
    title: gameData.name,
    description: gameData.description_raw,
    image: gameData.background_image || '',
    developer: gameData.developers.map((d)=> d.name).join(", "),
    publisher: gameData.publishers.map((p)=> p.name).join(", "),
    releaseDate: gameData.released,
    averagePlaytime: gameData.playtime,
    genres: selectedGenreIds,
    platforms: selectedPlatformIds,
    metacriticScore: gameData.metacritic,
    backgroundImage: gameData.background_image_additional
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

const save = async () => {
  try {
    console.log(form.value);
    const response = await gameService.create(form.value);
    console.log(response);
  } catch (error) {

  } finally {

  }
}



onMounted(() => {
  fetchReleasedGames();
})
</script>

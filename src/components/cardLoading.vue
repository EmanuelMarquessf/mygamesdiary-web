<template>
  <div class="flex flex-col h-full rounded-xl overflow-hidden border border-white/5 bg-neutral-800 min-h-[220px] animate-pulse select-none">
    <!-- Área da Imagem (Aspect Video idêntico ao do jogo) -->
    <div class="w-full aspect-video bg-neutral-800 flex items-center justify-center">
      <el-icon size="28px" class="is-loading text-gray-500">
        <Loading />
      </el-icon>
    </div>

    <!-- Área de Conteúdo (Simula Título, Tags e Metacritic) -->
    <div class="flex-1 p-3 flex flex-col gap-3 justify-between">
      <div class="flex flex-col gap-2">
        <!-- Linha do Título -->
        <div class="h-4 bg-neutral-700/60 rounded-md w-3/4"></div>

        <!-- Linhas dos Gêneros/Tags -->
        <div class="flex gap-1.5">
          <div class="h-5 bg-neutral-800 rounded-md w-12"></div>
          <div class="h-5 bg-neutral-800 rounded-md w-16"></div>
        </div>
      </div>

      <!-- Linha das Informações/Metacritic -->
      <div class="h-3 bg-neutral-800/80 rounded-md w-1/2 mt-1"></div>
    </div>
  </div>
</template>

<script setup>
import { Loading } from '@element-plus/icons-vue';
</script>

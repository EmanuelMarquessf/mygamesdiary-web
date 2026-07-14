<template>
  <div class="min-h-screen flex flex-col bg-gray-100">
    <nav class="bg-white shadow-md">
      <div class="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span class="text-xl font-bold text-gray-800 flex items-center gap-2">
          🕹️ Diário de Games
        </span>
        <div class="flex gap-4">
          <router-link
            to="/"
            class="text-gray-600 hover:text-blue-500 font-medium transition-colors"
            active-class="text-blue-600 font-bold"
          >
            Jogos
          </router-link>
          <router-link
            to="/platforms"
            class="text-gray-600 hover:text-blue-500 font-medium transition-colors"
            active-class="text-blue-600 font-bold"
          >
            Plataformas
          </router-link>
        </div>
      </div>
    </nav>

    <main class="max-w-6xl w-full mx-auto flex-1">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
/* Estilo simples para indicar visualmente em qual rota estamos */
.router-link-active {
  border-bottom: 2px solid #2563eb;
}
</style>

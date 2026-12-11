<template>
  <div class="min-h-screen bg-white text-gray-900 font-sans flex flex-col">
    <Header />
    <main class="flex-grow container mx-auto px-4 py-6 max-w-3xl">
      <RouterView />
    </main>
    <footer class="text-center p-4 text-gray-400 text-sm border-t border-gray-200">
      STEM-квест «Дело №1: Пчела против человечества»
    </footer>
  </div>
</template>

<script setup lang="ts">
import Header from './components/Header.vue'
</script>

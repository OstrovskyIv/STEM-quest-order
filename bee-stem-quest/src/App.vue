<template>
  <div class="min-h-screen text-gray-900 font-sans flex flex-col relative">
    <FlyingBees />
    <div class="relative flex flex-col min-h-screen">
      <Header />
      <main class="flex-grow flex flex-col container mx-auto px-4 max-w-3xl">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from './components/Header.vue'
import FlyingBees from './components/FlyingBees.vue'
</script>

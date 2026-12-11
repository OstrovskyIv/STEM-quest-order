<template>
  <header class="bg-yellow-400 border-b-4 border-black p-4 shadow-md sticky top-0 z-50">
    <div class="container mx-auto flex justify-between items-center max-w-3xl">
      <router-link to="/" class="text-lg md:text-xl font-black text-black tracking-tight hover:text-gray-800 transition">
        🐝 ДЕЛО №1
      </router-link>
      <div class="flex gap-1.5">
        <span v-for="(letter, station) in store.collectedLetters" :key="station" 
              class="w-8 h-8 bg-black text-yellow-400 font-bold flex items-center justify-center rounded border-2 border-gray-800 shadow-sm">
          {{ letter }}
        </span>
        <span v-for="i in (5 - Object.keys(store.collectedLetters).length)" :key="i" 
              class="w-8 h-8 bg-gray-200 text-gray-400 font-bold flex items-center justify-center rounded border-2 border-dashed border-gray-400">
          ?
        </span>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useProgressStore } from '@/stores/progress'
const store = useProgressStore()
</script>

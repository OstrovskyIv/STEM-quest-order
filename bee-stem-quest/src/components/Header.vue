<template>
  <header class="bg-yellow-400 border-b-4 border-black p-4 shadow-md sticky top-0 z-50">
    <div class="container mx-auto flex justify-between items-center max-w-3xl">
      <div class="text-lg md:text-xl font-black text-black tracking-tight">
        🐝 ДЕЛО №26
      </div>
      <div class="flex gap-1.5">
        <div v-for="slot in slots" :key="slot.key"
             class="w-8 h-8 font-bold flex items-center justify-center rounded border-2 shadow-sm"
             :class="store.collectedLetters[slot.key] ? 'bg-black text-yellow-400 border-gray-800' : 'bg-gray-200 text-gray-400 border-dashed border-gray-400'">
          {{ store.collectedLetters[slot.key] || '?' }}
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useProgressStore } from '@/stores/progress'
const store = useProgressStore()

const slots = [
  { key: 'science' },
  { key: 'technology' },
  { key: 'engineering' },
  { key: 'art' },
  { key: 'math' },
]
</script>

<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-2xl relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-6">
      <div class="grid gap-2 text-center">
        <h1 class="text-2xl md:text-3xl font-black text-gray-900">ДЕЛО №26: ПЧЕЛА ПРОТИВ ЧЕЛОВЕЧЕСТВА</h1>
        <p class="text-sm text-gray-600">Пять научных расследований. Один важный вердикт.</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <router-link to="/science" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">🔬 SCIENCE</router-link>
        <router-link to="/technology" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">📡 TECHNOLOGY</router-link>
        <router-link to="/engineering" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">🏗️ ENGINEERING</router-link>
        <router-link to="/art" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">🎨 ART</router-link>
        <router-link to="/math" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">📐 MATH</router-link>
        <router-link v-if="isUnlocked" to="/court" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">⚖️ COURT</router-link>
          <div v-else class="p-4 border-2 border-gray-200 rounded-lg bg-gray-200 text-gray-400 text-center font-semibold cursor-not-allowed" title="Собери все 5 букв">🔒 COURT</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProgressStore } from '@/stores/progress'
const store = useProgressStore()
const isUnlocked = computed(() => {
  const needed = ['science', 'technology', 'engineering', 'art', 'math']
  return needed.every(k => store.collectedLetters[k])
})
</script>

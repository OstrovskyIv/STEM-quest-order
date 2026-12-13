<template>
  <div class="flex flex-col items-center justify-center text-center space-y-6 py-8">
    <div class="bg-yellow-100 border-2 border-yellow-400 p-6 rounded-xl shadow-lg max-w-2xl w-full">
      <h1 class="text-3xl md:text-4xl font-black text-black mb-4">
        ДЕЛО №1: ПЧЕЛА ПРОТИВ ЧЕЛОВЕЧЕСТВА
      </h1>
      <p class="text-lg font-semibold text-gray-700 mb-2">
        Пять научных расследований. Пять улик. Один важный вердикт.
      </p>
      <p class="text-gray-600 leading-relaxed mb-6">
        Добро пожаловать, детектив! Тебе предстоит расследовать дело о пчёлах. 
        Изучи пять областей STEM, выполни задания, собери буквы-улики и докажи, 
        почему пчёлы так важны для нашей планеты.
      </p>
      
      <router-link to="/science" class="inline-block bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 rounded-lg shadow-lg transition transform hover:scale-105 border-2 border-black">
        НАЧАТЬ РАССЛЕДОВАНИЕ 🔍
      </router-link>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl mt-4">
      <router-link to="/science" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">🔬 SCIENCE</router-link>
      <router-link to="/technology" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">📡 TECHNOLOGY</router-link>
      <router-link to="/engineering" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">🏗️ ENGINEERING</router-link>
      <router-link to="/art" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">🎨 ART</router-link>
      <router-link to="/math" class="p-4 border-2 border-gray-200 rounded-lg bg-gray-50 hover:bg-yellow-50 hover:border-yellow-400 transition text-center font-semibold">📐 MATH</router-link>
      <router-link to="/court" :class="store.isCourtUnlocked ? 'border-green-500 bg-green-50 text-green-800' : 'border-gray-200 bg-gray-100 text-gray-400 pointer-events-none'" class="p-4 border-2 rounded-lg transition text-center font-semibold">⚖️ COURT</router-link>
    </div>
    
    <router-link to="/qrcodes" class="text-xs text-gray-400 hover:text-yellow-600 underline mt-4">📱 Открыть страницу с QR-кодами</router-link>
    <button v-if="store.completedStations.length > 0" @click="store.resetProgress" class="text-xs text-gray-400 hover:text-red-500 underline mt-8">
      Сбросить прогресс (для тестирования)
    </button>
  </div>
</template>

<script setup lang="ts">
import { useProgressStore } from '@/stores/progress'
const store = useProgressStore()
</script>

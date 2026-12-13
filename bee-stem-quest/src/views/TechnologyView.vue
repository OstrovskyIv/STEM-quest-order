<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №2</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ПРОСЛУШКА УЛЬЯ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 3" :key="n" class="flex-1 h-1.5 rounded-full" :class="step >= n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <div class="text-6xl">📡</div>
        <p class="text-gray-700 text-sm leading-relaxed px-2">Мы перехватили сигнал из улья. Пчёлы общаются танцем. Расшифруй их язык!</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">НАЧАТЬ РАССЛЕДОВАНИЕ</button>
        </div>
      </div>

      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Расшифруй танец</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Пчела виляет брюшком строго вверх по соту. Что это значит?</p>
        <div class="grid gap-3">
          <button v-for="(opt, i) in q1Options" :key="i" @click="handleQ1(opt.correct)" class="text-left p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-sm active:scale-95">{{ opt.text }}</button>
        </div>
        <div v-if="q1Msg" class="text-center text-sm font-bold px-2" :class="q1Ok ? 'text-green-600' : 'text-red-600'">{{ q1Msg }}</div>
      </div>
      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Органы связи</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">За что отвечают усики пчелы?</p>
        <div class="grid gap-3">
          <button v-for="(opt, i) in q2Options" :key="i" @click="handleQ2(opt.correct)" class="text-left p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-sm active:scale-95">{{ opt.text }}</button>
        </div>
        <div v-if="q2Msg" class="text-center text-sm font-bold px-2" :class="q2Ok ? 'text-green-600' : 'text-red-600'">{{ q2Msg }}</div>
      </div>

      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Умный улей</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какие два датчика критически важны для здоровья улья?</p>
        <div class="grid grid-cols-2 gap-3">
          <button v-for="(s, i) in sensors" :key="i" @click="toggleSensor(i)" class="p-4 rounded-xl border-2 transition text-sm font-bold active:scale-95" :class="selectedSensors.includes(i) ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-white'">{{ s }}</button>
        </div>
        <button @click="checkQ3" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПРОВЕРИТЬ</button>
        <div v-if="q3Msg" class="text-center text-sm font-bold px-2" :class="q3Ok ? 'text-green-600' : 'text-red-600'">{{ q3Msg }}</div>
      </div>

      <div v-else-if="step === 4" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">СИГНАЛ РАСШИФРОВАН</div>
        <h3 class="text-lg font-black text-green-800 px-2">Ты доказал, что пчёлы обладают сложной системой коммуникации!</h3>
        <p class="text-gray-700 text-sm px-4">Вторая улика найдена:</p>
        <div class="text-7xl font-black text-yellow-500 drop-shadow-md py-2">Ч</div>
        <div class="bg-gray-100 rounded-xl p-3 border-2 border-gray-300">
          <div class="text-xs font-bold text-gray-600">СТАТИСТИКА РАССЛЕДОВАНИЯ</div>
          <div class="text-2xl font-black mt-1" :class="errorCount === 0 ? 'text-green-600' : 'text-red-600'">Ошибок: {{ errorCount }}</div>
          <div class="text-xs text-gray-500 mt-1">{{ errorCount === 0 ? 'Идеальное расследование! 🏆' : errorCount <= 2 ? 'Хороший результат! 👍' : 'Нужно больше практики 📚' }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useProgressStore } from '@/stores/progress'
const store = useProgressStore()
const step = ref(0)
const errorCount = ref(0)

const q1Options = [{ text: 'Источник пищи находится по направлению к солнцу', correct: true }, { text: 'Опасность рядом с ульем', correct: false }, { text: 'Нужно готовиться к роению', correct: false }]
const q1Ok = ref(false), q1Msg = ref('')
function handleQ1(c: boolean) { q1Ok.value = c; q1Msg.value = c ? '✅ Верно! Угол танца = углу к солнцу.' : '❌ Нет, танец указывает на пищу.'; if(c) setTimeout(() => { step.value = 2; q1Msg.value = '' }, 800); else errorCount.value++ }

const q2Options = [{ text: 'Для полёта и вентиляции', correct: false }, { text: 'Для обоняния, осязания и вкуса', correct: true }, { text: 'Для сбора нектара', correct: false }]
const q2Ok = ref(false), q2Msg = ref('')
function handleQ2(c: boolean) { q2Ok.value = c; q2Msg.value = c ? '✅ Точно! Усики — главный орган чувств.' : '❌ Подумай ещё.'; if(c) setTimeout(() => { step.value = 3; q2Msg.value = '' }, 800); else errorCount.value++ }

const sensors = ['Температура', 'Влажность', 'Освещённость', 'Звук']
const selectedSensors = ref<number[]>([])
const q3Ok = ref(false), q3Msg = ref('')
function toggleSensor(i: number) { const idx = selectedSensors.value.indexOf(i); if (idx > -1) selectedSensors.value.splice(idx, 1); else if (selectedSensors.value.length < 2) selectedSensors.value.push(i) }
function checkQ3() { const hasTemp = selectedSensors.value.includes(0); const hasHum = selectedSensors.value.includes(1); if (hasTemp && hasHum) { q3Ok.value = true; q3Msg.value = '✅ Верно! Температура и влажность критичны.'; setTimeout(() => step.value = 4, 800) } else { q3Ok.value = false; q3Msg.value = '❌ Нужны температура и влажность.'; errorCount.value++ } }

watch(step, (v) => { if (v === 4) store.addEvidence('technology', 'Ч') })
</script>

<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №3</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ИНЖЕНЕРНАЯ МАСТЕРСКАЯ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 3" :key="n" class="flex-1 h-1.5 rounded-full" :class="step >= n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <div class="text-6xl">🏗️</div>
        <p class="text-gray-700 text-sm leading-relaxed px-2">Одиночным пчёлам не нужен большой улей. Спроектируй для них безопасный отель!</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">НАЧАТЬ РАССЛЕДОВАНИЕ</button>
        </div>
      </div>

      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Выбери материалы</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какие два материала БЕЗОПАСНЫ для пчёл?</p>
        <div class="grid grid-cols-2 gap-3">
          <button v-for="(m, i) in materials" :key="i" @click="toggleMat(i)" class="p-4 rounded-xl border-2 transition text-sm font-bold active:scale-95" :class="selectedMats.includes(i) ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-white'">{{ m }}</button>
        </div>
        <button @click="checkQ1" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПРОВЕРИТЬ</button>
        <div v-if="q1Msg" class="text-center text-sm font-bold px-2" :class="q1Ok ? 'text-green-600' : 'text-red-600'">{{ q1Msg }}</div>
      </div>
      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Спроектируй домик</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какой диаметр отверстий идеален для одиночных пчёл?</p>
        <div class="grid gap-3">
          <button v-for="(opt, i) in q2Options" :key="i" @click="handleQ2(opt.correct)" class="text-left p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-sm active:scale-95">{{ opt.text }}</button>
        </div>
        <div v-if="q2Msg" class="text-center text-sm font-bold px-2" :class="q2Ok ? 'text-green-600' : 'text-red-600'">{{ q2Msg }}</div>
      </div>

      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Проверь конструкцию</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какой элемент защитит домик от дождя?</p>
        <div class="grid grid-cols-2 gap-3">
          <button v-for="(d, i) in roofs" :key="i" @click="handleQ3(d.correct)" class="p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 font-bold text-sm active:scale-95 bg-white">{{ d.text }}</button>
        </div>
        <div v-if="q3Msg" class="text-center text-sm font-bold px-2" :class="q3Ok ? 'text-green-600' : 'text-red-600'">{{ q3Msg }}</div>
      </div>

      <div v-else-if="step === 4" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ПРОЕКТ ПРИНЯТ</div>
        <h3 class="text-lg font-black text-green-800 px-2">Ты доказал, что инженерные решения помогают сохранять биоразнообразие!</h3>
        <p class="text-gray-700 text-sm px-4">Третья улика найдена:</p>
        <div class="text-7xl font-black text-yellow-500 drop-shadow-md py-2 border-4 border-black rounded-xl">Е</div>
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

const materials = ['Натуральное дерево', 'Полые стебли', 'Пластиковые трубки', 'Древесина с химией']
const selectedMats = ref<number[]>([])
const q1Ok = ref(false), q1Msg = ref('')
function toggleMat(i: number) { const idx = selectedMats.value.indexOf(i); if (idx > -1) selectedMats.value.splice(idx, 1); else if (selectedMats.value.length < 2) selectedMats.value.push(i) }
function checkQ1() { const hasWood = selectedMats.value.includes(0); const hasStem = selectedMats.value.includes(1); if (hasWood && hasStem) { q1Ok.value = true; q1Msg.value = '✅ Отлично! Натуральные материалы безопасны.'; setTimeout(() => { step.value = 2; q1Msg.value = '' }, 800) } else { q1Ok.value = false; q1Msg.value = '❌ Пластик и химия вредят пчёлам.'; errorCount.value++ } }

const q2Options = [{ text: '1-2 мм (для самых мелких)', correct: false }, { text: '4-8 мм (идеально для большинства)', correct: true }, { text: '15-20 мм (как для птиц)', correct: false }]
const q2Ok = ref(false), q2Msg = ref('')
function handleQ2(c: boolean) { q2Ok.value = c; q2Msg.value = c ? '✅ Верно! Слишком большие отверстия опасны.' : '❌ Не подходит.'; if(c) setTimeout(() => { step.value = 3; q2Msg.value = '' }, 800); else errorCount.value++ }

const roofs = [{ text: 'Плоская крыша', correct: false }, { text: 'Свес с уклоном', correct: true }, { text: 'Без крыши', correct: false }, { text: 'Стеклянный купол', correct: false }]
const q3Ok = ref(false), q3Msg = ref('')
function handleQ3(c: boolean) { q3Ok.value = c; q3Msg.value = c ? '✅ Конструкция готова!' : '❌ Вода затечёт внутрь.'; if(c) setTimeout(() => step.value = 4, 800); else errorCount.value++ }

watch(step, (v) => { if (v === 4) store.addEvidence('engineering', 'Е') })
</script>

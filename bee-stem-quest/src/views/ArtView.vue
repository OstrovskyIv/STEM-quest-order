<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №4</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ХУДОЖЕСТВЕННАЯ ЭКСПЕРТИЗА</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 3" :key="n" class="flex-1 h-1.5 rounded-full" :class="step >= n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <div class="text-6xl">🎨</div>
        <p class="text-gray-700 text-sm leading-relaxed px-2">Мы ищем главного сотрудника экосистемы. Создай фоторобот пчелы и докажи её уникальность!</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">НАЧАТЬ РАССЛЕДОВАНИЕ</button>
        </div>
      </div>

      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Признаки пчелы</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Выбери верное описание внешнего вида пчелы:</p>
        <div class="grid gap-3">
          <button v-for="(opt, i) in q1Options" :key="i" @click="handleQ1(opt.correct)" class="text-left p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-sm active:scale-95">{{ opt.text }}</button>
        </div>
        <div v-if="q1Msg" class="text-center text-sm font-bold px-2" :class="q1Ok ? 'text-green-600' : 'text-red-600'">{{ q1Msg }}</div>
      </div>
      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Девиз профессии</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какой слоган лучше всего объясняет значение пчелы для природы?</p>
        <div class="grid gap-3">
          <button v-for="(opt, i) in q2Options" :key="i" @click="handleQ2(opt.correct)" class="text-left p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-sm active:scale-95">{{ opt.text }}</button>
        </div>
        <div v-if="q2Msg" class="text-center text-sm font-bold px-2" :class="q2Ok ? 'text-green-600' : 'text-red-600'">{{ q2Msg }}</div>
      </div>

      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Форма сот</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какую геометрическую форму используют пчёлы для идеальных ячеек?</p>
        <div class="grid grid-cols-2 gap-3">
          <button v-for="(opt, i) in q3Options" :key="i" @click="handleQ3(opt.correct)" class="p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 font-bold text-sm active:scale-95 bg-white">{{ opt.text }}</button>
        </div>
        <div v-if="q3Msg" class="text-center text-sm font-bold px-2" :class="q3Ok ? 'text-green-600' : 'text-red-600'">{{ q3Msg }}</div>
      </div>

      <div v-else-if="step === 4" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ФОТОРОБОТ СОЗДАН</div>
        <h3 class="text-lg font-black text-green-800 px-2">Ты доказал, что пчёлы — настоящие мастера природы!</h3>
        <p class="text-gray-700 text-sm px-4">Четвёртая улика найдена:</p>
        <div class="text-7xl font-black text-yellow-500 drop-shadow-md py-2 border-4 border-black rounded-xl">Л</div>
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

const q1Options = [{ text: 'Две пары крыльев и шесть ног', correct: true }, { text: 'Четыре крыла и восемь ног', correct: false }, { text: 'Одно крыло и пушистый хвост', correct: false }]
const q1Ok = ref(false), q1Msg = ref('')
function handleQ1(c: boolean) { q1Ok.value = c; q1Msg.value = c ? '✅ Верно! Это насекомое отряда перепончатокрылых.' : '❌ Неверно. У пчелы 6 ног и 4 крыла.'; if(c) setTimeout(() => { step.value = 2; q1Msg.value = '' }, 800); else errorCount.value++ }

const q2Options = [{ text: 'Жужжу и летаю, где хочу', correct: false }, { text: 'Опыляю цветы — спасаю урожай', correct: true }, { text: 'Собираю мёд только для себя', correct: false }]
const q2Ok = ref(false), q2Msg = ref('')
function handleQ2(c: boolean) { q2Ok.value = c; q2Msg.value = c ? '✅ Отличный слоган! Пчёлы опыляют 80% растений.' : '❌ Слишком эгоистично или неточно.'; if(c) setTimeout(() => { step.value = 3; q2Msg.value = '' }, 800); else errorCount.value++ }

const q3Options = [{ text: 'Круг', correct: false }, { text: 'Квадрат', correct: false }, { text: 'Шестиугольник', correct: true }, { text: 'Треугольник', correct: false }]
const q3Ok = ref(false), q3Msg = ref('')
function handleQ3(c: boolean) { q3Ok.value = c; q3Msg.value = c ? '✅ Гексагон — идеальная форма для экономии воска!' : '❌ Пчёлы используют шестиугольники.'; if(c) setTimeout(() => step.value = 4, 800); else errorCount.value++ }

watch(step, (v) => { if (v === 4) store.addEvidence('art', 'Л') })
</script>

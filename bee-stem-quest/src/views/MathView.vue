<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №5</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">МАТЕМАТИЧЕСКАЯ ЭКСПЕРТИЗА</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 3" :key="n" class="flex-1 h-1.5 rounded-full" :class="step >= n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <div class="text-6xl">📐</div>
        <p class="text-gray-700 text-sm leading-relaxed px-2">Соты — идеальная конструкция. Проведи математическое расследование и найди секрет их формы!</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">НАЧАТЬ РАССЛЕДОВАНИЕ</button>
        </div>
      </div>

      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Расчёт периметра</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Сторона одной правильной шестиугольной ячейки равна 2 см. Чему равен её периметр?</p>
        <div class="grid grid-cols-2 gap-3">
          <button v-for="(opt, i) in q1Options" :key="i" @click="handleQ1(opt.correct)" class="p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 font-bold text-lg active:scale-95 bg-white">{{ opt.text }}</button>
        </div>
        <div v-if="q1Msg" class="text-center text-sm font-bold px-2" :class="q1Ok ? 'text-green-600' : 'text-red-600'">{{ q1Msg }}</div>
      </div>
      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Экономия материала</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какая фигура позволяет заполнять плоскость без промежутков, экономя воск?</p>
        <div class="grid gap-3">
          <button v-for="(opt, i) in q2Options" :key="i" @click="handleQ2(opt.correct)" class="text-left p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-sm active:scale-95">{{ opt.text }}</button>
        </div>
        <div v-if="q2Msg" class="text-center text-sm font-bold px-2" :class="q2Ok ? 'text-green-600' : 'text-red-600'">{{ q2Msg }}</div>
      </div>

      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Запасы мёда</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">В баночке 100 единиц мёда. Пчёлы использовали 25 единиц. Сколько процентов осталось?</p>
        <div class="grid grid-cols-2 gap-3">
          <button v-for="(opt, i) in q3Options" :key="i" @click="handleQ3(opt.correct)" class="p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 font-bold text-lg active:scale-95 bg-white">{{ opt.text }}</button>
        </div>
        <div v-if="q3Msg" class="text-center text-sm font-bold px-2" :class="q3Ok ? 'text-green-600' : 'text-red-600'">{{ q3Msg }}</div>
      </div>

      <div v-else-if="step === 4" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ЭКСПЕРТИЗА ЗАВЕРШЕНА</div>
        <h3 class="text-lg font-black text-green-800 px-2">Ты доказал, что в природе есть сложные математические закономерности!</h3>
        <p class="text-gray-700 text-sm px-4">Пятая улика найдена:</p>
        <div class="text-7xl font-black text-yellow-500 drop-shadow-md py-2 border-4 border-black rounded-xl">А</div>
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

const q1Options = [{ text: '6 см', correct: false }, { text: '8 см', correct: false }, { text: '10 см', correct: false }, { text: '12 см', correct: true }]
const q1Ok = ref(false), q1Msg = ref('')
function handleQ1(c: boolean) { q1Ok.value = c; q1Msg.value = c ? '✅ Верно! 6 сторон × 2 см = 12 см.' : '❌ У шестиугольника 6 сторон.'; if(c) setTimeout(() => { step.value = 2; q1Msg.value = '' }, 800); else errorCount.value++ }

const q2Options = [{ text: 'Круги (оставляют пустоты)', correct: false }, { text: 'Пятиугольники (не стыкуются)', correct: false }, { text: 'Шестиугольники (идеальная сетка)', correct: true }]
const q2Ok = ref(false), q2Msg = ref('')
function handleQ2(c: boolean) { q2Ok.value = c; q2Msg.value = c ? '✅ Гексагональная сетка — максимум места при минимуме воска.' : '❌ Только шестиугольники и треугольники/квадраты стыкуются идеально, но гексагон выгоднее.'; if(c) setTimeout(() => { step.value = 3; q2Msg.value = '' }, 800); else errorCount.value++ }

const q3Options = [{ text: '25%', correct: false }, { text: '50%', correct: false }, { text: '75%', correct: true }, { text: '100%', correct: false }]
const q3Ok = ref(false), q3Msg = ref('')
function handleQ3(c: boolean) { q3Ok.value = c; q3Msg.value = c ? '✅ Верно! 100 - 25 = 75%.' : '❌ 100% минус использованные 25%.'; if(c) setTimeout(() => step.value = 4, 800); else errorCount.value++ }

watch(step, (v) => { if (v === 4) store.addEvidence('math', 'А') })
</script>

<template>
  <div class="min-h-screen w-full p-4 grid place-items-center bg-gray-50">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №1 · ФИНАЛ</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ЗАЛ СУДА</h1>
      </div>

      <!-- Если улики не собраны -->
      <div v-if="!store.isCourtUnlocked" class="grid gap-4 text-center py-8">
        <div class="text-6xl">🔒</div>
        <h2 class="text-lg font-black text-red-600">ДОСТУП ЗАПРЕЩЁН</h2>
        <p class="text-sm text-gray-600 px-4">Суд не может начаться, пока не собраны все 5 улик. Вернись к плакату и отсканируй недостающие QR-коды!</p>
        <div class="text-4xl font-black text-gray-300 tracking-widest pt-2">П Ч Е Л А</div>
      </div>

      <!-- Если улики собраны -->
      <template v-else>
        <div v-if="step === 0" class="grid gap-4 text-center py-4">
          <div class="text-6xl">⚖️</div>
          <p class="text-gray-700 text-sm leading-relaxed px-2">Суд объявляется открытым! Обвинение утверждает, что пчёлы незаметны. Ты — главный детект и должен представить доказательства.</p>
          <div class="grid pt-2">
            <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">ОТКРЫТЬ ПАПКУ ДЕЛА</button>
          </div>
        </div>

        <div v-else-if="step === 1" class="grid gap-4">
          <div class="grid gap-1 text-center">
            <div class="text-xs font-bold text-gray-500">ПРОВЕРКА УЛИК</div>
            <h2 class="text-lg font-black text-gray-900">Кодовое слово</h2>
          </div>
          <p class="text-sm text-gray-600 text-center px-2">Все улики на месте. Собери их в слово:</p>
          <div class="grid grid-cols-5 gap-2 pt-2">
            <div v-for="letter in 'ПЧЕЛА'" :key="letter" class="aspect-square bg-yellow-400 border-2 border-black rounded-lg grid place-items-center text-xl font-black">{{ letter }}</div>
          </div>
          <div class="grid pt-2">
            <button @click="step = 2" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">ПРЕДСТАВИТЬ АРГУМЕНТЫ</button>
          </div>
        </div>
        <div v-else-if="step === 2" class="grid gap-4">
          <div class="grid gap-1 text-center">
            <div class="text-xs font-bold text-gray-500">АРГУМЕНТЫ ЗАЩИТЫ</div>
            <h2 class="text-lg font-black text-gray-900">Выбери верный аргумент</h2>
          </div>
          <p class="text-sm text-gray-600 text-center px-2">Что доказывает важность пчёл?</p>
          <div class="grid gap-3">
            <button v-for="(opt, i) in q1Options" :key="i" @click="handleQ1(opt.correct)" class="text-left p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-sm active:scale-95">{{ opt.text }}</button>
          </div>
          <div v-if="q1Msg" class="text-center text-sm font-bold px-2" :class="q1Ok ? 'text-green-600' : 'text-red-600'">{{ q1Msg }}</div>
        </div>

        <div v-else-if="step === 3" class="grid gap-4">
          <div class="grid gap-1 text-center">
            <div class="text-xs font-bold text-gray-500">ПЕРЕКРЁСТНЫЙ ДОПРОС</div>
            <h2 class="text-lg font-black text-gray-900">Вопрос обвинения</h2>
          </div>
          <p class="text-sm text-gray-600 text-center px-2">Что произойдёт, если количество пчёл резко сократится?</p>
          <div class="grid gap-3">
            <button v-for="(opt, i) in q2Options" :key="i" @click="handleQ2(opt.correct)" class="text-left p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-sm active:scale-95">{{ opt.text }}</button>
          </div>
          <div v-if="q2Msg" class="text-center text-sm font-bold px-2" :class="q2Ok ? 'text-green-600' : 'text-red-600'">{{ q2Msg }}</div>
        </div>

        <div v-else-if="step === 4" class="grid gap-4 text-center py-4">
          <div class="text-5xl">🔨</div>
          <div class="inline-block border-4 border-red-600 text-red-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ДЕЛО ЗАКРЫТО</div>
          <h3 class="text-lg font-black text-green-800 px-2">ВЕРДИКТ ВЫНЕСЕН!</h3>
          <p class="text-gray-700 text-sm px-4">Пчела остаётся на работе! Суд признал, что пчёлы играют важнейшую роль в поддержании экосистем и заслуживают защиты.</p>
          <div class="text-4xl font-black text-yellow-500 drop-shadow-md py-2">СПАСИБО, ДЕТЕКТИВ!</div>
          <button @click="store.resetProgress()" class="mt-4 text-xs text-gray-400 hover:text-red-500 underline">Сбросить прогресс и начать заново</button>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useProgressStore } from '@/stores/progress'
const store = useProgressStore()
const step = ref(0)

const q1Options = [{ text: 'Пчёлы опыляют растения и поддерживают биоразнообразие', correct: true }, { text: 'Пчёлы просто делают мёд для людей', correct: false }, { text: 'Пчёлы не имеют значения для экосистем', correct: false }]
const q1Ok = ref(false), q1Msg = ref('')
function handleQ1(c: boolean) { q1Ok.value = c; q1Msg.value = c ? '✅ Мощный аргумент! Принято судом.' : '❌ Слабый аргумент. Попробуй ещё.'; if(c) setTimeout(() => { step.value = 3; q1Msg.value = '' }, 800) }

const q2Options = [{ text: 'Ничего страшного не случится', correct: false }, { text: 'Нарушится опыление, исчезнут растения и животные', correct: true }, { text: 'Станет больше комаров', correct: false }]
const q2Ok = ref(false), q2Msg = ref('')
function handleQ2(c: boolean) { q2Ok.value = c; q2Msg.value = c ? '✅ Абсолютно верно! Это глобальная угроза.' : '❌ Неверно. Последствия будут катастрофическими.'; if(c) setTimeout(() => step.value = 4, 800) }
</script>

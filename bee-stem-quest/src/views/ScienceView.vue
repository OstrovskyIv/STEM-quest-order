<template>
  <div class="min-h-screen w-full p-4 grid place-items-center bg-gray-50">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      
      <!-- Шапка карточки -->
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №1 · УЛИКА №1</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ЛАБОРАТОРИЯ ПЫЛЬЦЫ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 3" :key="n" class="flex-1 h-1.5 rounded-full" :class="step >= n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <!-- ШАГ 0: Интро -->
      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <div class="text-6xl">🔬</div>
        <p class="text-gray-700 text-sm leading-relaxed px-2">
          Детектив, мы обнаружили образцы пыльцы. Выясни, какие растения опыляются насекомыми, а какие ветром.
        </p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">
            НАЧАТЬ РАССЛЕДОВАНИЕ
          </button>
        </div>
      </div>

      <!-- ШАГ 1: Задание 1 (Растения) -->
      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Определи тип опыления</h2>
        </div>

        <div v-if="q1Index < plants.length" class="grid gap-4">
          <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 grid gap-2 place-items-center">
            <div class="text-5xl">{{ plants[q1Index].emoji }}</div>
            <div class="font-black text-lg">{{ plants[q1Index].name }}</div>
            <div class="text-xs text-gray-600 italic text-center">{{ plants[q1Index].hint }}</div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <button @click="handleQ1('insect')" class="bg-white hover:bg-yellow-50 text-black font-bold py-4 rounded-xl border-2 border-black transition active:scale-95">🐝 Насекомые</button>
            <button @click="handleQ1('wind')" class="bg-white hover:bg-gray-50 text-black font-bold py-4 rounded-xl border-2 border-black transition active:scale-95">💨 Ветер</button>
          </div>
          <div v-if="q1Msg" class="text-center text-sm font-bold px-2" :class="q1Ok ? 'text-green-600' : 'text-red-600'">{{ q1Msg }}</div>
        </div>
        
        <div v-else class="grid gap-3 text-center py-4">
          <div class="text-4xl">✅</div>
          <div class="font-bold text-green-700">Все образцы классифицированы!</div>
          <button @click="step = 2" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">К СЛЕДУЮЩЕМУ ЗАДАНИЮ</button>
        </div>
      </div>
      <!-- ШАГ 2: Задание 2 (Пыльца) -->
      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Эксперимент с пыльцой</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Выбери образец, который лучше удержится на волосатой лапке пчелы.</p>
        
        <div class="grid gap-3">
          <button v-for="(s, i) in samples" :key="i" @click="handleQ2(i)" :disabled="q2Done"
            class="text-left p-4 rounded-xl border-2 transition active:scale-95"
            :class="q2Choice === i ? (s.correct ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white'">
            <div class="font-black text-gray-900">{{ s.title }}</div>
            <div class="text-xs text-gray-600 pt-1">{{ s.desc }}</div>
          </button>
        </div>
        
        <div v-if="q2Done" class="grid gap-3 text-center pt-2">
          <div class="text-sm font-bold text-green-700 px-2">✅ Верно! Липкая пыльца с шипами цепляется за волоски.</div>
          <button @click="step = 3" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">К СЛЕДУЮЩЕМУ ЗАДАНИЮ</button>
        </div>
      </div>

      <!-- ШАГ 3: Задание 3 (Цветок) -->
      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Улика «Цветок»</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Соедини часть цветка с её функцией.</p>

        <div v-if="q3Index < parts.length" class="grid gap-4">
          <div class="bg-gray-900 text-yellow-300 font-black text-center py-4 rounded-xl text-lg">{{ parts[q3Index].name }}</div>
          <div class="grid gap-2">
            <button v-for="(f, i) in shuffledFunctions" :key="i" @click="handleQ3(f)"
              class="text-left p-3 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-sm active:scale-95">{{ f }}</button>
          </div>
          <div v-if="q3Msg" class="text-center text-sm font-bold px-2" :class="q3Ok ? 'text-green-600' : 'text-red-600'">{{ q3Msg }}</div>
        </div>
        
        <div v-else class="grid gap-3 text-center py-4">
          <div class="text-4xl">✅</div>
          <div class="font-bold text-green-700">Все части цветка определены!</div>
          <button @click="step = 4" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОЛУЧИТЬ УЛИКУ</button>
        </div>
      </div>

      <!-- ШАГ 4: Финал со счётчиком ошибок -->
      <div v-else-if="step === 4" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ДОКАЗАТЕЛЬСТВО ПРИНЯТО</div>
        <h3 class="text-lg font-black text-green-800 px-2">ОТЛИЧНО! Ты доказал, что опыление — важнейший процесс в природе.</h3>
        <p class="text-gray-700 text-sm px-4">Первая улика найдена:</p>
        <div class="text-7xl font-black text-yellow-500 drop-shadow-md py-2">П</div>
        <div class="bg-gray-100 rounded-xl p-3 border-2 border-gray-300">
          <div class="text-xs font-bold text-gray-600">СТАТИСТИКА РАССЛЕДОВАНИЯ</div>
          <div class="text-2xl font-black mt-1" :class="errorCount === 0 ? 'text-green-600' : 'text-red-600'">
            Ошибок: {{ errorCount }}
          </div>
          <div class="text-xs text-gray-500 mt-1">
            {{ errorCount === 0 ? 'Идеальное расследование! 🏆' : errorCount <= 3 ? 'Хороший результат! 👍' : 'Нужно больше практики 📚' }}
          </div>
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

const plants = [
  { emoji: '🌻', name: 'Подсолнух', hint: 'Крупные яркие лепестки, много нектара', type: 'insect' },
  { emoji: '🌾', name: 'Пшеница', hint: 'Мелкие невзрачные колоски', type: 'wind' },
  { emoji: '🍎', name: 'Яблоня', hint: 'Белые ароматные цветы', type: 'insect' },
  { emoji: '🌳', name: 'Берёза', hint: 'Свисающие серёжки', type: 'wind' },
  { emoji: '🌷', name: 'Клевер', hint: 'Розовые головки, сладкий сок', type: 'insect' },
  { emoji: '🌽', name: 'Кукуруза', hint: 'Пыльца сыплется с метёлок', type: 'wind' },
]
const q1Index = ref(0)
const q1Ok = ref(false)
const q1Msg = ref('')
function handleQ1(choice: string) {
  const correct = plants[q1Index.value].type === choice
  q1Ok.value = correct
  if (!correct) {
    errorCount.value++
    q1Msg.value = '❌ Яркие лепестки и нектар — насекомые, лёгкая пыльца — ветер.'
  } else {
    q1Msg.value = '✅ Верно!'
    setTimeout(() => { q1Index.value++; q1Msg.value = '' }, 600)
  }
}

const samples = [
  { title: 'Образец А', desc: 'Мелкая, гладкая, сухая и лёгкая', correct: false },
  { title: 'Образец Б', desc: 'Крупная, липкая, шероховатая, с шипами', correct: true },
  { title: 'Образец В', desc: 'Прозрачная, влажная, почти невидимая', correct: false },
]
const q2Choice = ref<number | null>(null)
const q2Done = ref(false)
function handleQ2(i: number) { 
  q2Choice.value = i
  if (!samples[i].correct) errorCount.value++
  if (samples[i].correct) q2Done.value = true 
}

const parts = [
  { name: 'Пестик', func: 'Женская часть: принимает пыльцу и даёт семена' },
  { name: 'Тычинки', func: 'Мужская часть: производят пыльцу' },
  { name: 'Лепестки', func: 'Яркие, привлекают насекомых цветом и запахом' },
  { name: 'Чашелистики', func: 'Зелёные листочки, защищают бутон' },
]
const shuffledFunctions = ref([...parts.map(p => p.func)].sort(() => Math.random() - 0.5))
const q3Index = ref(0)
const q3Ok = ref(false)
const q3Msg = ref('')
function handleQ3(func: string) {
  const correct = parts[q3Index.value].func === func
  q3Ok.value = correct
  if (!correct) {
    errorCount.value++
    q3Msg.value = '❌ Не та функция.'
  } else {
    q3Msg.value = '✅ Точно!'
    setTimeout(() => { q3Index.value++; q3Msg.value = '' }, 600)
  }
}

watch(step, (newVal) => { if (newVal === 4) store.addEvidence('science', 'П') })
</script>

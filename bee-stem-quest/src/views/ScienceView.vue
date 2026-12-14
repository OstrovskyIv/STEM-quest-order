<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №1</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ЛАБОРАТОРИЯ ПЫЛЬЦЫ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 4" :key="n" class="flex-1 h-1.5 rounded-full" :class="step > n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <img :src="imgUrl('microscope.webp')" class="w-48 h-48 object-cover rounded-xl mx-auto border-2 border-gray-300" alt="Микроскоп" />
        <p class="text-gray-700 text-base leading-relaxed px-2">Детектив, мы обнаружили образцы пыльцы. Выясни, какие растения опыляются насекомыми, а какие ветром.</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">НАЧАТЬ РАССЛЕДОВАНИЕ</button>
        </div>
      </div>

      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 4</div>
          <h2 class="text-lg font-black text-gray-900">Определи тип опыления</h2>
        </div>
        <div v-if="currentPlant" class="grid gap-4">
          <div class="bg-white border-2 border-yellow-400 rounded-xl p-4 grid gap-2 place-items-center">
            <img :src="imgUrl(currentPlant.img)" class="w-48 h-48 object-cover rounded-xl" :alt="currentPlant.name" />
            <div class="font-black text-2xl">{{ currentPlant.name }}</div>
            <div class="text-sm text-gray-600 italic text-center">{{ currentPlant.hint }}</div>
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
          <button @click="step = 2" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ОТКРЫТЬ КОНСПЕКТ</button>
        </div>
      </div>

      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 4</div>
          <h2 class="text-lg font-black text-gray-900">📋 Конспект</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Нажми на картинку, чтобы увеличить и внимательно изучить.</p>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center cursor-pointer active:scale-95 transition" @click="openLightbox">
          <img :src="imgUrl('KONSPEKT.webp')" class="w-full h-auto object-contain rounded-lg" alt="Конспект" />
          <div class="text-xs text-gray-500 font-bold pt-2">🔍 Нажми, чтобы приблизить</div>
        </div>
        <div class="grid pt-2">
          <button @click="step = 3" class="bg-green-500 hover:bg-green-600 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">ИЗУЧЕНО ✓</button>
        </div>
      </div>

      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 4</div>
          <h2 class="text-lg font-black text-gray-900">Эксперимент с пыльцой</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Листай образцы свайпом. Какой лучше удержится на волосатой лапке пчелы?</p>
        <div class="bg-white border-2 border-yellow-400 rounded-xl overflow-hidden">
          <div class="flex transition-transform duration-300 ease-out" :style="{ transform: 'translateX(-' + sampleIndex * 100 + '%)' }" @touchstart="onTouchStart" @touchend="onTouchEnd">
            <div v-for="(s, i) in samples" :key="i" class="w-full flex-shrink-0 grid place-items-center p-4 gap-2">
              <img :src="imgUrl(s.img)" class="w-48 h-48 object-cover rounded-xl" :alt="s.title" />
              <div class="font-black text-xl">{{ s.title }}</div>
              <div class="text-sm text-gray-600 text-center">{{ s.desc }}</div>
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between px-2">
          <button @click="prevSample" class="w-10 h-10 bg-gray-200 hover:bg-yellow-300 text-black font-black rounded-full border-2 border-black transition active:scale-90">←</button>
          <div class="flex gap-2">
            <button v-for="(s, i) in samples" :key="i" @click="sampleIndex = i" class="w-3.5 h-3.5 rounded-full border-2 border-black transition" :class="i === sampleIndex ? 'bg-yellow-400 scale-125' : 'bg-gray-300'"></button>
          </div>
          <button @click="nextSample" class="w-10 h-10 bg-gray-200 hover:bg-yellow-300 text-black font-black rounded-full border-2 border-black transition active:scale-90">→</button>
        </div>
        <div class="grid grid-cols-3 gap-2">
          <button v-for="(s, i) in samples" :key="i" @click="chooseSample(i)" :disabled="q2Done" class="p-3 rounded-xl border-2 transition active:scale-95 font-bold text-sm" :class="q2Choice === i ? (s.correct ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white hover:border-yellow-400'">{{ s.title.replace('Образец ', '') }}</button>
        </div>
        <div v-if="q2Done" class="grid gap-3 text-center pt-2">
          <div class="text-sm font-bold text-green-700 px-2">✅ Верно! Липкая пыльца с шипами цепляется за волоски.</div>
          <button @click="step = 4" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">К СЛЕДУЮЩЕМУ ЗАДАНИЮ</button>
        </div>
      </div>

      <div v-else-if="step === 4" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 4 ИЗ 4</div>
          <h2 class="text-lg font-black text-gray-900">Улика «Цветок»</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какая функция у части цветка под номером?</p>
        <div v-if="currentPart" class="grid gap-4">
          <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center gap-2">
            <img :src="imgUrl('flower.webp')" class="w-full h-auto object-contain rounded-lg" alt="Цветок" />
            <div class="bg-gray-900 text-yellow-300 font-black text-center rounded-lg text-3xl w-16 h-16 grid place-items-center">{{ currentPart.number }}</div>
          </div>
          <div class="grid gap-2">
            <button v-for="(f, i) in shuffledFunctions" :key="i" @click="handleQ3(f)" class="text-left p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 bg-white transition text-base active:scale-95">{{ f }}</button>
          </div>
          <div v-if="q3Msg" class="text-center text-sm font-bold px-2" :class="q3Ok ? 'text-green-600' : 'text-red-600'">{{ q3Msg }}</div>
        </div>
        <div v-else class="grid gap-3 text-center py-4">
          <div class="text-4xl">✅</div>
          <div class="font-bold text-green-700">Все части цветка определены!</div>
          <button @click="step = 5" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОЛУЧИТЬ УЛИКУ</button>
        </div>
      </div>

      <div v-else-if="step === 5" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ДОКАЗАТЕЛЬСТВО ПРИНЯТО</div>
        <h3 class="text-lg font-black text-green-800 px-2">ОТЛИЧНО! Ты доказал, что опыление — важнейший процесс в природе.</h3>
        <p class="text-gray-700 text-sm px-4">Первая улика найдена:</p>
        <img :src="letterUrl('П.webp')" class="w-40 h-40 object-contain mx-auto drop-shadow-md py-2 border-4 border-black rounded-xl" alt="П" />
        <div class="bg-gray-100 rounded-xl p-3 border-2 border-gray-300">
          <div class="text-xs font-bold text-gray-600">СТАТИСТИКА РАССЛЕДОВАНИЯ</div>
          <div class="text-2xl font-black mt-1" :class="errorCount === 0 ? 'text-green-600' : 'text-red-600'">Ошибок: {{ errorCount }}</div>
          <div class="text-xs text-gray-500 mt-1">{{ errorCount === 0 ? 'Идеальное расследование! 🏆' : errorCount <= 3 ? 'Хороший результат! 👍' : 'Нужно больше практики 📚' }}</div>
        </div>
      </div>
    </div>

    <div v-if="showLightbox" class="fixed inset-0 z-[100] bg-black/90 grid place-items-center p-4" @click.self="closeLightbox">
      <div class="relative w-full h-full grid place-items-center overflow-hidden">
        <img :src="imgUrl('KONSPEKT.webp')" class="max-w-full max-h-full object-contain transition-transform duration-200 select-none" :style="{ transform: 'scale(' + zoom + ')' }" alt="Конспект" />
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
          <button @click="zoomOut" class="w-12 h-12 bg-white text-black font-black text-2xl rounded-full border-2 border-black shadow-lg active:scale-90">−</button>
          <button @click="resetZoom" class="px-4 h-12 bg-white text-black font-bold text-sm rounded-full border-2 border-black shadow-lg active:scale-90">{{ Math.round(zoom * 100) }}%</button>
          <button @click="zoomIn" class="w-12 h-12 bg-white text-black font-black text-2xl rounded-full border-2 border-black shadow-lg active:scale-90">+</button>
          <button @click="closeLightbox" class="px-4 h-12 bg-red-500 text-white font-bold text-sm rounded-full border-2 border-black shadow-lg active:scale-90">✕</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useProgressStore } from '@/stores/progress'
const store = useProgressStore()

const baseUrl = import.meta.env.BASE_URL
function imgUrl(name: string) { return baseUrl + 'images/test1/' + name }
function letterUrl(name: string) { return baseUrl + 'images/letters/' + name }

const step = ref(0)
const errorCount = ref(0)

const showLightbox = ref(false)
const zoom = ref(1)
function openLightbox() { showLightbox.value = true; zoom.value = 1 }
function closeLightbox() { showLightbox.value = false }
function zoomIn() { zoom.value = Math.min(zoom.value + 0.3, 4) }
function zoomOut() { zoom.value = Math.max(zoom.value - 0.3, 0.5) }
function resetZoom() { zoom.value = 1 }

const plants = [
  { img: 'sunflower.webp', name: 'Подсолнух', hint: 'Крупные яркие лепестки, много нектара', type: 'insect' },
  { img: 'wheat.webp', name: 'Пшеница', hint: 'Мелкие невзрачные колоски', type: 'wind' },
  { img: 'apple.webp', name: 'Яблоня', hint: 'Белые ароматные цветы', type: 'insect' },
  { img: 'birch.webp', name: 'Берёза', hint: 'Свисающие серёжки', type: 'wind' },
  { img: 'clover.webp', name: 'Клевер', hint: 'Розовые головки, сладкий сок', type: 'insect' },
  { img: 'corn.webp', name: 'Кукуруза', hint: 'Пыльца сыплется с метёлок', type: 'wind' },
]
const q1Index = ref(0)
const currentPlant = computed(() => plants[q1Index.value])
const q1Ok = ref(false)
const q1Msg = ref('')
function handleQ1(choice: string) {
  const plant = plants[q1Index.value]
  if (!plant) return
  const correct = plant.type === choice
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
  { img: 'sample-a.webp', title: 'Образец А', desc: 'Мелкая, гладкая, сухая и лёгкая', correct: false },
  { img: 'sample-b.webp', title: 'Образец Б', desc: 'Крупная, липкая, шероховатая, с шипами', correct: true },
  { img: 'sample-c.webp', title: 'Образец В', desc: 'Прозрачная, влажная, почти невидимая', correct: false },
]
const sampleIndex = ref(0)
function nextSample() { sampleIndex.value = (sampleIndex.value + 1) % samples.length }
function prevSample() { sampleIndex.value = (sampleIndex.value - 1 + samples.length) % samples.length }
let startX = 0
function onTouchStart(e: TouchEvent) { const t = e.changedTouches[0]; if (t) startX = t.screenX }
function onTouchEnd(e: TouchEvent) { const t = e.changedTouches[0]; if (!t) return; const diff = t.screenX - startX; if (diff > 50) nextSample(); else if (diff < -50) prevSample() }
const q2Choice = ref<number | null>(null)
const q2Done = ref(false)
function chooseSample(i: number) {
  const s = samples[i]
  if (!s) return
  sampleIndex.value = i
  q2Choice.value = i
  if (!s.correct) errorCount.value++
  else q2Done.value = true
}

const parts = [
  { number: 1, func: 'Яркие, привлекают насекомых цветом и запахом' },
  { number: 2, func: 'Женская часть: принимает пыльцу и даёт семена' },
  { number: 3, func: 'Зелёные листочки, защищают бутон' },
  { number: 4, func: 'Мужская часть: производят пыльцу' },
]
const shuffledFunctions = ref([...parts.map(p => p.func)].sort(() => Math.random() - 0.5))
const q3Index = ref(0)
const currentPart = computed(() => parts[q3Index.value])
const q3Ok = ref(false)
const q3Msg = ref('')
function handleQ3(func: string) {
  const part = parts[q3Index.value]
  if (!part) return
  const correct = part.func === func
  q3Ok.value = correct
  if (!correct) {
    errorCount.value++
    q3Msg.value = '❌ Не та функция.'
  } else {
    q3Msg.value = '✅ Точно!'
    setTimeout(() => { q3Index.value++; q3Msg.value = '' }, 600)
  }
}

watch(step, (newVal) => { if (newVal === 5) store.addEvidence('science', 'П') })
</script>

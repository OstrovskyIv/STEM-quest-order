<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №4</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ХУДОЖЕСТВЕННАЯ СТУДИЯ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 5" :key="n" class="flex-1 h-1.5 rounded-full" :class="step > n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <!-- Шаг 0: Интро -->
      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <img :src="imgUrl('intro.webp')" class="w-48 h-48 object-cover rounded-xl mx-auto border-2 border-gray-300" alt="Интро" />
        <p class="text-gray-700 text-base leading-relaxed px-2">Срочное дело! Фотография лучшего сотрудника улья потерялась. Необходимо восстановить портрет, создать фирменную эмблему и доказать, что пчела достойна звания сотрудника года!</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">НАЧАТЬ СОЗДАНИЕ ФОТОРОБОТА</button>
        </div>
      </div>

      <!-- Шаг 1: 8 признаков пчелы -->
      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 5</div>
          <h2 class="text-lg font-black text-gray-900">Фоторобот пчелы</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Покажи восемь признаков пчелы. Выбери 4 наиболее характерных для узнаваемого изображения.</p>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center">
          <img :src="imgUrl('bee.webp')" class="w-full h-auto object-contain rounded-lg" alt="Пчела" />
          <div class="text-xs text-gray-500 font-bold pt-2">Пчёлка</div>
        </div>
        <div class="grid gap-2">
          <button v-for="(f, i) in features" :key="i" @click="toggleFeature(i)" class="p-3 rounded-xl border-2 transition text-sm font-bold active:scale-95 text-left"
            :class="getFeatureClass(i)">
            {{ f }}
          </button>
        </div>
        <div class="grid gap-2 text-center">
          <button v-if="!featAllCorrect" @click="checkFeatures" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПРОВЕРИТЬ</button>
          <div v-if="featChecked && !featAllCorrect" class="text-sm font-bold text-red-700">❌ Есть неверный выбор. Красные варианты нужно снять.</div>
          <div v-if="featAllCorrect" class="text-sm font-bold text-green-700">✅ Отличный фоторобот! Переходим дальше.</div>
          <button v-if="featAllCorrect" @click="step = 2" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        </div>
      </div>

      <!-- Шаг 2: Конспект -->
      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 5</div>
          <h2 class="text-lg font-black text-gray-900">📋 Конспект</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Нажми на картинку, чтобы увеличить и изучить.</p>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center cursor-pointer active:scale-95 transition" @click="openLightbox">
          <img :src="imgUrl('konspekt.webp')" class="w-full h-auto object-contain rounded-lg" alt="Конспект" />
          <div class="text-xs text-gray-500 font-bold pt-2">🔍 Нажми, чтобы приблизить</div>
        </div>
        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4">
          <p class="text-sm text-gray-700 leading-relaxed"><strong>Пиктограмма</strong> — это схематичный рисунок или знак, который передаёт смысл через узнаваемый образ предмета, действия или явления без слов.</p>
        </div>
        <div class="grid pt-2">
          <button @click="step = 3" class="bg-green-500 hover:bg-green-600 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">ИЗУЧЕНО ✓</button>
        </div>
      </div>

      <!-- Шаг 3: Улика -->
      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 5</div>
          <h2 class="text-lg font-black text-gray-900">Улика «Эмблема»</h2>
        </div>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center">
          <img :src="imgUrl('evidence.webp')" class="w-full h-auto object-contain rounded-lg" alt="Улика" />
        </div>
        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4">
          <div class="text-xs font-black text-yellow-700 mb-1">ЛЕГЕНДА:</div>
          <p class="text-sm text-gray-700 leading-relaxed">«В архиве улья обнаружена старая эмблема пчелиной организации. Однако часть изображения исчезла. Чтобы получить последнюю букву, необходимо восстановить узор, соблюдая последовательность цветов и геометрическую симметрию».</p>
        </div>
        <button @click="step = 4" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
      </div>

      <!-- Шаг 4: Ребусы -->
      <div v-else-if="step === 4" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 4 ИЗ 5</div>
          <h2 class="text-lg font-black text-gray-900">Восстанови эмблему</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Ребус {{ currentRebusIndex + 1 }} из {{ rebusList.length }}: {{ currentRebus.level }}</p>
        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 text-center text-2xl tracking-wider">
          {{ currentRebus.sequence }}
        </div>
        <div class="grid gap-2">
          <button v-for="(opt, i) in currentRebus.options" :key="i" @click="handleRebus(i)" :disabled="rebusAnswered"
            class="p-4 rounded-xl border-2 transition active:scale-95 text-sm font-bold"
            :class="rebusChoice === i ? (i === currentRebus.correct ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white hover:border-yellow-400'">
            {{ opt }}
          </button>
        </div>
        <div v-if="rebusAnswered" class="grid gap-2 text-center pt-1">
          <div class="text-sm font-bold" :class="rebusChoice === currentRebus.correct ? 'text-green-700' : 'text-red-700'">
            {{ rebusChoice === currentRebus.correct ? '✅ Верно!' : '❌ Неверно. Попробуй ещё раз!' }}
          </div>
          <button v-if="rebusChoice === currentRebus.correct" @click="nextRebus" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">
            {{ currentRebusIndex + 1 < rebusList.length ? 'СЛЕДУЮЩИЙ РЕБУС →' : 'ПОЛУЧИТЬ УЛИКУ' }}
          </button>
          <button v-else @click="retryRebus" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
        </div>
      </div>

      <!-- Шаг 5: Финал -->
      <div v-else-if="step === 5" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ЭМБЛЕМА ВОССТАНОВЛЕНА</div>
        <h3 class="text-lg font-black text-green-800 px-2">Ты создал фоторобот и доказал, что пчела — лучший сотрудник улья!</h3>
        <p class="text-gray-700 text-sm px-4">Четвёртая улика найдена:</p>
        <img :src="letterUrl('L.webp')" class="w-40 h-40 object-contain mx-auto drop-shadow-md py-2 border-4 border-black rounded-xl" alt="Л" />
        <div class="bg-gray-100 rounded-xl p-3 border-2 border-gray-300">
          <div class="text-xs font-bold text-gray-600">СТАТИСТИКА РАССЛЕДОВАНИЯ</div>
          <div class="text-2xl font-black mt-1" :class="errorCount === 0 ? 'text-green-600' : 'text-red-600'">Ошибок: {{ errorCount }}</div>
          <div class="text-xs text-gray-500 mt-1">{{ errorCount === 0 ? 'Идеальное расследование! 🏆' : errorCount <= 3 ? 'Хороший результат! 👍' : 'Нужно больше практики 📚' }}</div>
        </div>
      </div>
    </div>

    <div v-if="showLightbox" class="fixed inset-0 z-[100] bg-black/90 grid place-items-center p-4" @click.self="closeLightbox">
      <div class="relative w-full h-full grid place-items-center overflow-hidden">
        <img :src="imgUrl('konspekt.webp')" class="max-w-full max-h-full object-contain transition-transform duration-200 select-none" :style="{ transform: 'scale(' + zoom + ')' }" alt="Конспект" />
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
function imgUrl(name: string) { return baseUrl + 'images/test4/' + name }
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

// Задание 1: 8 признаков пчелы (выбрать 4)
const features = [
  'Волоски на глазах',
  'Опущенные крылья',
  'Корзиночка для пыльцы',
  'Полосатое брюшко',
  'Волоски на груди',
  'Коленчатые усики',
  'Две пары крыльев',
  'Жало с зазубринами'
]
const featCorrect = [2, 3, 6, 7] // Корзиночка, Полосатое брюшко, Две пары крыльев, Жало
const selectedFeat = ref<number[]>([])
const featChecked = ref(false)
const featAllCorrect = computed(() => featCorrect.every(i => selectedFeat.value.includes(i)) && selectedFeat.value.length === 4)
function toggleFeature(i: number) { const idx = selectedFeat.value.indexOf(i); if (idx > -1) selectedFeat.value.splice(idx, 1); else if (selectedFeat.value.length < 4) selectedFeat.value.push(i); featChecked.value = false }
function getFeatureClass(i: number): string {
  const isSel = selectedFeat.value.includes(i)
  if (featChecked.value) {
    if (isSel && featCorrect.includes(i)) return 'border-green-500 bg-green-50'
    if (isSel && !featCorrect.includes(i)) return 'border-red-500 bg-red-50'
    return 'border-gray-300 bg-white'
  }
  if (isSel) return 'border-yellow-500 bg-yellow-50'
  return 'border-gray-300 bg-white hover:border-yellow-400'
}
function checkFeatures() { featChecked.value = true; if (!featAllCorrect.value) errorCount.value++ }

// Задание 4: Ребусы
const rebusList = [
  { level: 'Лёгкий (чередование)', sequence: '🟣 🟠 🟡 🟣 🟠 🟡 🟣 ?', options: ['🟣', '🟠', '🟡'], correct: 1 },
  { level: 'Лёгкий (прогрессия)', sequence: '⚪️ ⚫️ ⚪️ ⚫️ ⚫️ ⚪️ ⚫️ ⚫️ ⚫️ ?', options: ['⚪️', '⚫️'], correct: 0 },
  { level: 'Средний (ритм)', sequence: '🔴 🔴 🔵 🟢 🔴 🔴 🔵 🟢 🔴 🔴 ? ?', options: ['🔵 🟢', '🔴 🔵', '🟢 🔴'], correct: 0 },
  { level: 'Средний (группы)', sequence: '🔵 🔴 🔵 🔵 🔴 🔵 🔵 🔵 🔴 ? ? ?', options: ['🔵 🔵 🔵', '🔴 🔵 🔵', '🔵 🔴 🔵'], correct: 0 },
  { level: 'Сложный (сдвиг)', sequence: '🔴🟡🟢🔵 — 🟡🟢🔵🔴 — 🟢🔵🔴🟡 — ? ? ? ?', options: ['🔵 🔴 🟡 🟢', '🔴 🟡 🟢 🔵', '🟢 🔵 🔴 🟡'], correct: 0 }
]
const rebusIndex = ref(0)
const currentRebusIndex = computed(() => rebusIndex.value)
const currentRebus = computed(() => rebusList[rebusIndex.value]!)
const rebusChoice = ref<number | null>(null)
const rebusAnswered = ref(false)
function handleRebus(i: number) { if (rebusAnswered.value) return; rebusChoice.value = i; rebusAnswered.value = true; if (i !== currentRebus.value!.correct) errorCount.value++ }
function nextRebus() { rebusIndex.value++; rebusChoice.value = null; rebusAnswered.value = false; if (rebusIndex.value >= rebusList.length) step.value = 5 }
function retryRebus() { rebusChoice.value = null; rebusAnswered.value = false }

watch(step, (v) => { if (v === 5) store.addEvidence('art', 'Л') })
</script>

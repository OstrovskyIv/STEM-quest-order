<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №2</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ПРОСЛУШКА УЛЬЯ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 6" :key="n" class="flex-1 h-1.5 rounded-full" :class="step > n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <img :src="imgUrl('satellite-dish.webp')" class="w-48 h-48 object-cover rounded-xl mx-auto border-2 border-gray-300" alt="Тарелка" />
        <p class="text-gray-700 text-base leading-relaxed px-2">Мы перехватили сигнал из улья. Пчёлы общаются танцем. Изучи конспект и расшифруй их язык!</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">НАЧАТЬ РАССЛЕДОВАНИЕ</button>
        </div>
      </div>

      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">КОНСПЕКТ</div>
          <h2 class="text-lg font-black text-gray-900">Формы танца пчёл</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Нажми на картинку, чтобы увеличить и изучить.</p>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center cursor-pointer active:scale-95 transition" @click="openLightbox">
          <img :src="imgUrl('dance-infographic.webp')" class="w-full h-auto object-contain rounded-lg" alt="Инфографика танцев" />
          <div class="text-xs text-gray-500 font-bold pt-2">🔍 Нажми, чтобы приблизить</div>
        </div>
        <div class="grid pt-2">
          <button @click="step = 2" class="bg-green-500 hover:bg-green-600 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">ИЗУЧЕНО ✓</button>
        </div>
      </div>

      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 4</div>
          <h2 class="text-lg font-black text-gray-900">Танцы пчёл ({{ danceQIndex + 1 }} из 5)</h2>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2">
          <div class="bg-green-500 h-2 rounded-full transition-all" :style="{ width: ((danceQIndex) / 5 * 100) + '%' }"></div>
        </div>
        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 grid gap-2">
          <div class="font-black text-base text-gray-900">{{ currentQuestion.title }}</div>
          <div class="text-sm text-gray-700">{{ currentQuestion.text }}</div>
        </div>
        <div class="grid gap-2">
          <button v-for="(opt, i) in currentQuestion.options" :key="i" @click="handleDanceQ(i)" :disabled="danceQAnswered"
            class="text-left p-4 rounded-xl border-2 transition active:scale-95 text-sm font-medium"
            :class="danceQChoice === i ? (i === currentQuestion.correct ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white hover:border-yellow-400'">
            {{ opt }}
          </button>
        </div>
        <div v-if="danceQAnswered" class="grid gap-2 text-center pt-1">
          <div class="text-sm font-bold px-2" :class="danceQCorrect ? 'text-green-700' : 'text-red-700'">
            {{ danceQCorrect ? '✅ Верно!' : '❌ Неверно. Попробуй ещё раз!' }}
          </div>
          <button v-if="danceQCorrect" @click="nextDanceQ" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">
            {{ danceQIndex + 1 < 5 ? 'СЛЕДУЮЩИЙ ВОПРОС →' : 'К СЛЕДУЮЩЕМУ ЗАДАНИЮ →' }}
          </button>
          <button v-else @click="retryDanceQ" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
        </div>
      </div>

      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 4</div>
          <h2 class="text-lg font-black text-gray-900">Органы связи</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Нажми на часть тела, чтобы выбрать функцию. Сопоставь все 4 части, затем нажми «Проверить».</p>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center">
          <img :src="imgUrl('bee-structure.webp')" class="w-full h-auto object-contain rounded-lg" alt="Строение пчелы" />
          <div class="text-xs text-gray-500 font-bold pt-2">Строение пчелы</div>
        </div>
        <div class="grid gap-2">
          <div v-for="(part, pi) in bodyParts" :key="pi" class="border-2 border-gray-300 rounded-xl overflow-hidden">
            <button @click="toggleBodyPart(pi)" class="w-full p-3 flex items-center justify-between bg-white hover:bg-yellow-50 transition text-left">
              <div class="flex items-center gap-2">
                <span class="w-7 h-7 bg-gray-900 text-yellow-300 rounded-full text-center leading-7 font-black text-sm">{{ pi + 1 }}</span>
                <span class="font-bold text-sm">{{ part.name }}</span>
              </div>
              <span class="text-lg">
                <span v-if="!bodyChecked">▾</span>
                <span v-else-if="bodyCorrectFlags[pi]" class="text-green-600 font-black">✓</span>
                <span v-else class="text-red-600 font-black">✗</span>
              </span>
            </button>
            <div v-if="openBodyPart === pi" class="grid grid-cols-2 gap-1 p-2 bg-gray-50 border-t-2 border-gray-200">
              <button v-for="(f, fi) in bodyFunctions" :key="fi" @click="selectBodyOption(pi, fi)"
                class="p-2 rounded-lg border-2 text-xs transition active:scale-95 font-medium"
                :class="getBodyOptionClass(pi, fi)">
                {{ f }}
              </button>
            </div>
          </div>
        </div>
        <div v-if="!allBodyCorrect" class="grid gap-2 text-center">
          <button @click="checkBody" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПРОВЕРИТЬ</button>
          <div v-if="bodyChecked" class="text-sm font-bold" :class="bodyAllCorrect ? 'text-green-700' : 'text-red-700'">
            {{ bodyAllCorrect ? '✅ Всё верно!' : '❌ Есть ошибки. Исправь красные и нажми ещё раз.' }}
          </div>
        </div>
        <div v-else class="grid gap-2 text-center">
          <div class="text-sm font-bold text-green-700">✅ Всё верно! Переходим дальше.</div>
          <button @click="step = 4" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        </div>
      </div>

      <div v-else-if="step === 4" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 4</div>
          <h2 class="text-lg font-black text-gray-900">Умный улей</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Выбери два показателя, которые помогут пчеловоду заметить изменения в состоянии улья, и объясни свой выбор.</p>
        <div class="grid grid-cols-1 gap-3">
          <button v-for="(s, i) in sensors" :key="i" @click="toggleSensor(i)" class="p-4 rounded-xl border-2 transition text-sm font-bold active:scale-95 text-left"
            :class="getSensorClass(i)">
            {{ s }}
          </button>
        </div>
        <div class="grid gap-2 text-center">
          <button v-if="!sensorsAllCorrect" @click="checkSensors" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПРОВЕРИТЬ</button>
          <div v-if="sensorsChecked && !sensorsAllCorrect" class="text-sm font-bold text-red-700">
            ❌ Есть неверный выбор. Красные варианты нужно заменить.
          </div>
          <div v-if="sensorsAllCorrect" class="text-sm font-bold text-green-700">
            ✅ Верно! Переходим дальше.
          </div>
          <button v-if="sensorsAllCorrect" @click="step = 5" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        </div>
      </div><div v-else-if="step === 5" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 4 ИЗ 4</div>
          <h2 class="text-lg font-black text-gray-900">Улика «Компас»</h2>
        </div>
        <div v-if="compassStage < 4" class="grid gap-4">
          <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center">
            <img :src="imgUrl(compassImages[compassStage]!)" class="w-full h-auto object-contain rounded-lg" alt="Компас" />
          </div>
          <div class="text-sm text-gray-700 text-center font-bold bg-yellow-50 border-2 border-yellow-400 rounded-lg p-2">
            🔍 Внимательно рассмотри сообщения — в них подсказка!
          </div>
          <button @click="compassStage++" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        </div>
        <div v-else class="grid gap-4">
          <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center">
            <img :src="imgUrl('compass.webp')" class="w-full h-auto object-contain rounded-lg" alt="Компас" />
          </div>
          <div class="text-sm text-gray-700 text-center font-bold bg-yellow-50 border-2 border-yellow-400 rounded-lg p-2">
            🔍 Внимательно рассмотри сообщения — в них подсказка!
          </div>
          <p class="text-sm text-gray-700 text-center px-2 font-medium">Вопрос: в каком направлении пчела должна лететь на последнем этапе, чтобы вернуться к улью?</p>
          <div class="grid grid-cols-2 gap-2">
            <button v-for="(d, i) in compassOptions" :key="i" @click="handleCompass(i)"
              class="p-4 rounded-xl border-2 border-gray-300 hover:border-yellow-400 font-bold text-sm active:scale-95 bg-white"
              :class="compassChoice === i ? (i === compassCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : ''">
              {{ d }}
            </button>
          </div>
          <div v-if="compassAnswered" class="text-center text-sm font-bold" :class="compassCorrect === compassChoice ? 'text-green-700' : 'text-red-700'">
            {{ compassCorrect === compassChoice ? '✅ Сигнал расшифрован полностью!' : '❌ Неверное направление. Попробуй ещё раз!' }}
          </div>
          <button v-if="compassAnswered && compassChoice === compassCorrect" @click="step = 6" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОЛУЧИТЬ УЛИКУ</button>
          <button v-if="compassAnswered && compassChoice !== compassCorrect" @click="retryCompass" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
        </div>
      </div>

      <div v-else-if="step === 6" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">СИГНАЛ РАСШИФРОВАН</div>
        <h3 class="text-lg font-black text-green-800 px-2">Ты доказал, что пчёлы обладают сложной системой коммуникации!</h3>
        <p class="text-gray-700 text-sm px-4">Вторая улика найдена:</p>
        <img :src="letterUrl('C.webp')" class="w-40 h-40 object-contain mx-auto drop-shadow-md py-2 border-4 border-black rounded-xl" alt="Ч" />
        <div class="bg-gray-100 rounded-xl p-3 border-2 border-gray-300">
          <div class="text-xs font-bold text-gray-600">СТАТИСТИКА РАССЛЕДОВАНИЯ</div>
          <div class="text-2xl font-black mt-1" :class="errorCount === 0 ? 'text-green-600' : 'text-red-600'">Ошибок: {{ errorCount }}</div>
          <div class="text-xs text-gray-500 mt-1">{{ errorCount === 0 ? 'Идеальное расследование! 🏆' : errorCount <= 3 ? 'Хороший результат! 👍' : 'Нужно больше практики 📚' }}</div>
        </div>
      </div>
    </div>

    <div v-if="showLightbox" class="fixed inset-0 z-[100] bg-black/90 grid place-items-center p-4" @click.self="closeLightbox">
      <div class="relative w-full h-full grid place-items-center overflow-hidden">
        <img :src="imgUrl('dance-infographic.webp')" class="max-w-full max-h-full object-contain transition-transform duration-200 select-none" :style="{ transform: 'scale(' + zoom + ')' }" alt="Инфографика" />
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
function imgUrl(name: string) { return baseUrl + 'images/test2/' + name }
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

// ===== ТАНЦЫ =====
const danceQuestions = [
  { title: 'Расшифруй направление', text: 'Пчела выполняет виляющий танец, направляя центральный пробег под углом 45° вправо от вертикали. Что это означает?', options: ['Источник пищи находится под углом 45° вправо от направления на солнце', 'Источник пищи находится прямо возле улья', 'Пчела сообщает об опасности'], correct: 0 },
  { title: 'Расшифруй расстояние', text: 'Во время танца пчела долго виляет брюшком на центральном участке пробега. О чём это говорит?', options: ['Источник пищи находится далеко от улья', 'Источник пищи находится совсем рядом', 'Пчела приглашает других пчёл строить соты'], correct: 0 },
  { title: 'Найди правильный танец', text: 'Пчела нашла цветы неподалёку от улья и быстро описывает круги, меняя направление движения. Какой танец она исполняет?', options: ['Виляющий танец', 'Круговой танец', 'Серповидный танец'], correct: 1 },
  { title: 'Расшифруй сигнал', text: 'Пчела обнаружила богатый источник нектара и вернулась в улей. Какую информацию она может передать другим пчёлам с помощью танца?', options: ['Только своё настроение', 'Информацию о приближении зимы', 'Местоположение источника и информацию о его качестве'], correct: 2 },
  { title: 'Определи значение танца', text: 'Пчела выполняет серповидные движения, напоминающие букву «С». Какую роль выполняет такой танец?', options: ['Служит переходной формой между круговым и виляющим танцами', 'Предупреждает об опасности', 'Сообщает о необходимости покинуть улей'], correct: 0 },
]
const danceQIndex = ref(0)
const currentQuestion = computed(() => danceQuestions[danceQIndex.value]!)
const danceQChoice = ref<number | null>(null)
const danceQAnswered = ref(false)
const danceQCorrect = ref(false)

function handleDanceQ(i: number) {
  if (danceQAnswered.value) return
  danceQChoice.value = i
  danceQAnswered.value = true
  danceQCorrect.value = i === currentQuestion.value.correct
  if (!danceQCorrect.value) errorCount.value++
}
function nextDanceQ() {
  if (!danceQCorrect.value) return
  danceQIndex.value++
  danceQChoice.value = null
  danceQAnswered.value = false
  danceQCorrect.value = false
  if (danceQIndex.value >= danceQuestions.length) step.value = 3
}
function retryDanceQ() {
  danceQChoice.value = null
  danceQAnswered.value = false
  danceQCorrect.value = false
}

// ===== ОРГАНЫ СВЯЗИ (аккордеон, проверка по кнопке) =====
const bodyParts = [{ name: 'Усики' }, { name: 'Глаза' }, { name: 'Брюшко' }, { name: 'Лапки' }]
const bodyFunctions = ['Восприятие запахов', 'Восприятие света и зрительная ориентация', 'Передача сигнала движениями при танце', 'Восприятие вкусовых сигналов']
const bodyCorrect = [0, 1, 2, 3]
const openBodyPart = ref<number | null>(null)
const bodyAnswers = ref<(number | null)[]>([null, null, null, null])
const bodyChecked = ref(false)
const bodyCorrectFlags = ref<boolean[]>([false, false, false, false])
const bodyAllCorrect = computed(() => bodyAnswers.value.every((a, i) => a === bodyCorrect[i]))
const allBodyCorrect = bodyAllCorrect

function toggleBodyPart(i: number) {
  openBodyPart.value = openBodyPart.value === i ? null : i
}

function selectBodyOption(partIdx: number, funcIdx: number) {
  bodyAnswers.value[partIdx] = funcIdx
  bodyChecked.value = false
  bodyCorrectFlags.value = [false, false, false, false]
}

function getBodyOptionClass(partIdx: number, funcIdx: number): string {
  if (bodyAnswers.value[partIdx] === funcIdx) {
    if (bodyChecked.value) {
      return bodyCorrectFlags.value[partIdx] ? 'border-green-500 bg-green-50 font-bold' : 'border-red-500 bg-red-50 font-bold'
    }
    return 'border-yellow-500 bg-yellow-50 font-bold'
  }
  return 'border-gray-300 bg-white hover:border-yellow-400'
}

function checkBody() {
  bodyChecked.value = true
  bodyCorrectFlags.value = bodyAnswers.value.map((a, i) => a === bodyCorrect[i])
  if (!bodyAllCorrect.value) errorCount.value++
}

// ===== УМНЫЙ УЛЕЙ =====
const sensors = ['Температура изменилась', 'Вес резко уменьшился', 'Влажность повысилась', 'Звуковая активность изменилась']
const sensorCorrect = [0, 2] // температура и влажность
const selectedSensors = ref<number[]>([])
const sensorsChecked = ref(false)
const sensorsAllCorrect = computed(() => sensorCorrect.every(i => selectedSensors.value.includes(i)) && selectedSensors.value.length === 2)

function getSensorClass(i: number): string {
  const isSelected = selectedSensors.value.includes(i)
  const isCorrect = sensorCorrect.includes(i)
  if (sensorsChecked.value) {
    if (isSelected && isCorrect) return 'border-green-500 bg-green-50 font-bold'
    if (isSelected && !isCorrect) return 'border-red-500 bg-red-50 font-bold'
    return 'border-gray-300 bg-white'
  }
  if (isSelected) return 'border-yellow-500 bg-yellow-50 font-bold'
  return 'border-gray-300 bg-white hover:border-yellow-400'
}

function toggleSensor(i: number) {
  const idx = selectedSensors.value.indexOf(i)
  if (idx > -1) selectedSensors.value.splice(idx, 1)
  else if (selectedSensors.value.length < 2) selectedSensors.value.push(i)
  sensorsChecked.value = false
}

function checkSensors() {
  sensorsChecked.value = true
  if (!sensorsAllCorrect.value) errorCount.value++
}

function retrySensors() {
  selectedSensors.value = []
  sensorsChecked.value = false
}

// ===== КОМПАС =====
const compassImages = ['compass.webp', 'compass1.webp', 'compass2.webp', 'compass3.webp']
const compassStage = ref(0)
const compassOptions = ['На север', 'На юг', 'На запад', 'На восток']
const compassCorrect = 2
const compassChoice = ref<number | null>(null)
const compassAnswered = ref(false)
function handleCompass(i: number) {
  if (compassAnswered.value) return
  compassChoice.value = i
  compassAnswered.value = true
  if (i !== compassCorrect) errorCount.value++
}
function retryCompass() {
  compassChoice.value = null
  compassAnswered.value = false
}

watch(step, (v) => { if (v === 6) store.addEvidence('technology', 'Ч') })
</script>

<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №5</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">МАТЕМАТИЧЕСКАЯ ЛАБОРАТОРИЯ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 5" :key="n" class="flex-1 h-1.5 rounded-full" :class="step > n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <!-- Шаг 0: Интро -->
      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <img :src="imgUrl('intro.webp')" class="w-48 h-48 object-cover rounded-xl mx-auto border-2 border-gray-300" alt="Интро" />
        <p class="text-gray-700 text-base leading-relaxed px-2">В хранилище улья обнаружены три баночки мёда. Но на этикетках перепутаны цифры! Следствию необходимо проверить расчёты и установить, сколько мёда действительно собрали пчёлы.</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">НАЧАТЬ РАСЧЁТЫ</button>
        </div>
      </div>

      <!-- Шаг 1: Масса мёда -->
      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 5</div>
          <h2 class="text-lg font-black text-gray-900">Рассчитай массу мёда</h2>
        </div>
        <p class="text-sm text-gray-700 text-center px-2 font-medium">Из 6 кг нектара после уменьшения массы на 20% получилось:</p>
        <div class="grid gap-2">
          <button v-for="(opt, i) in massOptions" :key="i" @click="handleMass(i)" :disabled="massAnswered"
            class="p-4 rounded-xl border-2 transition active:scale-95 text-sm font-bold"
            :class="massChoice === i ? (i === massCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white hover:border-yellow-400'">
            {{ opt }}
          </button>
        </div>
        <div v-if="massAnswered" class="grid gap-2 text-center pt-1">
          <div class="text-sm font-bold" :class="massChoice === massCorrect ? 'text-green-700' : 'text-red-700'">
            {{ massChoice === massCorrect ? '✅ Верно! 6 × 0,8 = 4,8 кг.' : '❌ Неверно. Попробуй ещё раз!' }}
          </div>
          <button v-if="massChoice === massCorrect" @click="step = 2" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
          <button v-else @click="retryMass" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
        </div>
      </div>

      <!-- Шаг 2: Количество баночек -->
      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 5</div>
          <h2 class="text-lg font-black text-gray-900">Посчитай количество баночек</h2>
        </div>
        <p class="text-sm text-gray-700 text-center px-2 font-medium">Сколько полных баночек по 400 г получится из 4,8 кг мёда?</p>
        <div class="grid gap-2">
          <button v-for="(opt, i) in jarOptions" :key="i" @click="handleJar(i)" :disabled="jarAnswered"
            class="p-4 rounded-xl border-2 transition active:scale-95 text-sm font-bold"
            :class="jarChoice === i ? (i === jarCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white hover:border-yellow-400'">
            {{ opt }}
          </button>
        </div>
        <div v-if="jarAnswered" class="grid gap-2 text-center pt-1">
          <div class="text-sm font-bold" :class="jarChoice === jarCorrect ? 'text-green-700' : 'text-red-700'">
            {{ jarChoice === jarCorrect ? '✅ Верно! 4800 г ÷ 400 г = 12.' : '❌ Неверно. Попробуй ещё раз!' }}
          </div>
          <button v-if="jarChoice === jarCorrect" @click="step = 3" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
          <button v-else @click="retryJar" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
        </div>
      </div>

      <!-- Шаг 3: Поле ввода -->
      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 5</div>
          <h2 class="text-lg font-black text-gray-900">Общий сбор нектара</h2>
        </div>
        <p class="text-sm text-gray-700 text-center px-2">На пасеке 5 ульев. В каждом улье 1000 пчёл. Каждая пчела за день приносит 2 г нектара. Из 2 г нектара получается 1 г мёда. Сколько кг нектара соберут все пчёлы за один день?</p>
        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 grid gap-2">
          <label class="text-sm font-bold text-gray-700">Введи ответ (только цифры):</label>
          <input 
            v-model="inputAnswer" 
            @input="filterDigits"
            type="text" 
            inputmode="numeric"
            pattern="[0-9]*"
            class="w-full p-3 text-center text-2xl font-black border-2 border-gray-300 rounded-xl focus:border-yellow-500 focus:outline-none"
            placeholder="?"
          />
        </div>
        <button @click="checkInput" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПРОВЕРИТЬ</button>
        <div v-if="inputChecked" class="grid gap-2 text-center">
          <div class="text-sm font-bold" :class="inputCorrect ? 'text-green-700' : 'text-red-700'">
            {{ inputCorrect ? '✅ Верно! 5 × 1000 × 2 г = 10 000 г = 10 кг.' : '❌ Неверно. Попробуй ещё раз!' }}
          </div>
          <button v-if="!inputCorrect" @click="retryInput" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
          <button v-else @click="step = 4" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        </div>
      </div>

      <!-- Шаг 4: Артефакт -->
      <div v-else-if="step === 4" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 4 ИЗ 5</div>
          <h2 class="text-lg font-black text-gray-900">Мёд</h2>
        </div>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center">
          <img :src="imgUrl('artifact.webp')" class="w-full h-auto object-contain rounded-lg" alt="Мёд" />
        </div>
        <button @click="step = 5" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
      </div>

      <!-- Шаг 5: Случайная картинка по координатам -->
      <div v-else-if="step === 5" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 5 ИЗ 5</div>
          <h2 class="text-lg font-black text-gray-900">Нарисуй картинку по координатам</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Нажми на картинку, чтобы увеличить и изучить координаты. Нарисуй её на бумаге.</p>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center cursor-pointer active:scale-95 transition" @click="openLightbox">
          <img :src="imgUrl(randomImage!)" class="w-full h-auto object-contain rounded-lg" alt="Координаты" />
          <div class="text-xs text-gray-500 font-bold pt-2">🔍 Нажми, чтобы приблизить</div>
        </div>
        <div class="grid pt-2">
          <button @click="step = 6" class="bg-green-500 hover:bg-green-600 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">НАРИСОВАЛ ✓</button>
        </div>
      </div>

      <!-- Шаг 6: Финал -->
      <div v-else-if="step === 6" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">РАСЧЁТЫ ВЕРНЫ</div>
        <h3 class="text-lg font-black text-green-800 px-2">Ты доказал, что пчёлы — мастера математических расчётов!</h3>
        <p class="text-gray-700 text-sm px-4">Пятая улика найдена:</p>
        <img :src="letterUrl('A.webp')" class="w-40 h-40 object-contain mx-auto drop-shadow-md py-2 border-4 border-black rounded-xl" alt="А" />
        <div class="bg-gray-100 rounded-xl p-3 border-2 border-gray-300">
          <div class="text-xs font-bold text-gray-600">СТАТИСТИКА РАССЛЕДОВАНИЯ</div>
          <div class="text-2xl font-black mt-1" :class="errorCount === 0 ? 'text-green-600' : 'text-red-600'">Ошибок: {{ errorCount }}</div>
          <div class="text-xs text-gray-500 mt-1">{{ errorCount === 0 ? 'Идеальное расследование! 🏆' : errorCount <= 3 ? 'Хороший результат! 👍' : 'Нужно больше практики 📚' }}</div>
        </div>
      </div>
    </div>

    <!-- Лайтбокс -->
    <div v-if="showLightbox" class="fixed inset-0 z-[100] bg-black/90 grid place-items-center p-4" @click.self="closeLightbox">
      <div class="relative w-full h-full overflow-auto grid place-items-center p-4">
        <img :src="imgUrl(randomImage!)" class="object-contain transition-all duration-200 select-none" :style="{ width: zoom * 100 + '%' }" alt="Координаты" />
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
function imgUrl(name: string) { return baseUrl + 'images/test5/' + name }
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

// Случайная картинка для задания 5
const coordImages = ['1.webp', '2.webp', '3.webp', '4.webp']
const randomImage = coordImages[Math.floor(Math.random() * coordImages.length)]

// Задание 1: Масса мёда
const massOptions = ['4,2 кг', '4,8 кг', '5,2 кг']
const massCorrect = 1
const massChoice = ref<number | null>(null)
const massAnswered = ref(false)
function handleMass(i: number) { if (massAnswered.value) return; massChoice.value = i; massAnswered.value = true; if (i !== massCorrect) errorCount.value++ }
function retryMass() { massChoice.value = null; massAnswered.value = false }

// Задание 2: Баночки
const jarOptions = ['10', '12', '14']
const jarCorrect = 1
const jarChoice = ref<number | null>(null)
const jarAnswered = ref(false)
function handleJar(i: number) { if (jarAnswered.value) return; jarChoice.value = i; jarAnswered.value = true; if (i !== jarCorrect) errorCount.value++ }
function retryJar() { jarChoice.value = null; jarAnswered.value = false }

// Задание 3: Поле ввода
const inputAnswer = ref('')
const inputChecked = ref(false)
const inputCorrect = ref(false)
function filterDigits() { inputAnswer.value = inputAnswer.value.replace(/[^0-9]/g, '') }
function checkInput() {
  inputChecked.value = true
  inputCorrect.value = inputAnswer.value.trim() === '10'
  if (!inputCorrect.value) errorCount.value++
}
function retryInput() { inputAnswer.value = ''; inputChecked.value = false; inputCorrect.value = false }

watch(step, (v) => { if (v === 6) store.addEvidence('math', 'А') })
</script>

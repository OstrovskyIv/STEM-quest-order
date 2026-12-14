<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №3</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ИНЖЕНЕРНАЯ МАСТЕРСКАЯ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 6" :key="n" class="flex-1 h-1.5 rounded-full" :class="step > n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <!-- Шаг 0: Интро -->
      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <img :src="imgUrl('crane.webp')" class="w-48 h-48 object-cover rounded-xl mx-auto border-2 border-gray-300" alt="Кран" />
        <p class="text-gray-700 text-base leading-relaxed px-2">Срочное сообщение! Пчёлам не хватает безопасных мест для гнездования. Инженерная команда должна разработать новый отель для опылителей. Сможешь ли ты создать надёжную конструкцию?</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">ПРИНЯТЬ ЗАКАЗ</button>
        </div>
      </div>

      <!-- Шаг 1: Требования к улью (множественный выбор) -->
      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 6</div>
          <h2 class="text-lg font-black text-gray-900">Укажи верные требования для правильного улья</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Выбери 4 верных требования и нажми «Проверить».</p>
        <div class="grid gap-2">
          <button v-for="(m, i) in requirements" :key="i" @click="toggleReq(i)" class="p-3 rounded-xl border-2 transition text-sm font-bold active:scale-95 text-left"
            :class="getReqClass(i)">
            {{ m }}
          </button>
        </div>
        <div class="grid gap-2 text-center">
          <button v-if="!reqAllCorrect" @click="checkReq" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПРОВЕРИТЬ</button>
          <div v-if="reqChecked && !reqAllCorrect" class="text-sm font-bold text-red-700">❌ Есть неверный выбор. Красные варианты нужно снять.</div>
          <div v-if="reqAllCorrect" class="text-sm font-bold text-green-700">✅ Отличный выбор! Переходим дальше.</div>
          <button v-if="reqAllCorrect" @click="step = 2" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        </div>
      </div>

      <!-- Шаг 2: Конспект -->
      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 6</div>
          <h2 class="text-lg font-black text-gray-900">📋 Конспект</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Нажми на картинку, чтобы увеличить и изучить.</p>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center cursor-pointer active:scale-95 transition" @click="openLightbox">
          <img :src="imgUrl('konspekt.webp')" class="w-full h-auto object-contain rounded-lg" alt="Конспект" />
          <div class="text-xs text-gray-500 font-bold pt-2">🔍 Нажми, чтобы приблизить</div>
        </div>
        <div class="grid pt-2">
          <button @click="step = 3" class="bg-green-500 hover:bg-green-600 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">ИЗУЧЕНО ✓</button>
        </div>
      </div>

      <!-- Шаг 3: Улика улья + легенда -->
      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 6</div>
          <h2 class="text-lg font-black text-gray-900">Улика «Улей»</h2>
        </div>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center">
          <img :src="imgUrl('hive-evidence.webp')" class="w-full h-auto object-contain rounded-lg" alt="Улей" />
        </div>
        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4">
          <div class="text-xs font-black text-yellow-700 mb-1">ЛЕГЕНДА ДЛЯ УЧАЩИХСЯ:</div>
          <p class="text-sm text-gray-700 leading-relaxed">«Инженерная команда почти завершила строительство. Но чертёж улья оказался повреждён! Некоторые детали перепутались, а пчёлы не смогут заселиться, пока конструкция не будет восстановлена. Восстанови устройство улья, расставь элементы по местам и получи последнюю букву».</p>
        </div>
        <button @click="step = 4" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
      </div>

      <!-- Шаг 4: Схема улья (сопоставление) -->
      <div v-else-if="step === 4" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 4 ИЗ 6</div>
          <h2 class="text-lg font-black text-gray-900">Схема улья</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Соотнеси элемент конструкции с его назначением. Нажми на элемент, выбери функцию, затем «Проверить».</p>
        <div class="bg-white border-2 border-yellow-400 rounded-xl p-3 grid place-items-center">
          <img :src="imgUrl('hive-scheme.webp')" class="w-full h-auto object-contain rounded-lg" alt="Схема улья" />
        </div>
        <div class="grid gap-2">
          <div v-for="(part, pi) in hiveParts" :key="pi" class="border-2 border-gray-300 rounded-xl overflow-hidden">
            <button @click="togglePart(pi)" class="w-full p-3 flex items-center justify-between bg-white hover:bg-yellow-50 transition text-left">
              <div class="flex items-center gap-2">
                <span class="w-7 h-7 bg-gray-900 text-yellow-300 rounded-full text-center leading-7 font-black text-sm">{{ pi + 1 }}</span>
                <span class="font-bold text-sm">{{ part.name }}</span>
              </div>
              <span class="text-lg">
                <span v-if="!partsChecked">▾</span>
                <span v-else-if="partsCorrectFlags[pi]" class="text-green-600 font-black">✓</span>
                <span v-else class="text-red-600 font-black">✗</span>
              </span>
            </button>
            <div v-if="openPart === pi" class="grid gap-1 p-2 bg-gray-50 border-t-2 border-gray-200">
              <button v-for="(f, fi) in hiveFunctions" :key="fi" @click="selectPartOption(pi, fi)"
                class="p-2 rounded-lg border-2 text-xs transition active:scale-95 font-medium text-left"
                :class="getPartClass(pi, fi)">
                {{ f }}
              </button>
            </div>
          </div>
        </div>
        <div class="grid gap-2 text-center">
          <button v-if="!partsAllCorrect" @click="checkParts" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПРОВЕРИТЬ</button>
          <div v-if="partsChecked && !partsAllCorrect" class="text-sm font-bold text-red-700">❌ Есть ошибки. Исправь красные и нажми ещё раз.</div>
          <div v-if="partsAllCorrect" class="text-sm font-bold text-green-700">✅ Всё верно! Переходим дальше.</div>
          <button v-if="partsAllCorrect" @click="step = 5" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        </div>
      </div>

      <!-- Шаг 5: Найди неверное утверждение -->
      <div v-else-if="step === 5" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 5 ИЗ 6</div>
          <h2 class="text-lg font-black text-gray-900">Найди неверное утверждение</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Определение: какое из утверждений НЕВЕРНОЕ?</p>
        <div class="grid gap-2">
          <button v-for="(s, i) in statements" :key="i" @click="handleStatement(i)" :disabled="stmtAnswered"
            class="p-4 rounded-xl border-2 transition active:scale-95 text-sm font-bold text-left"
            :class="stmtChoice === i ? (i === stmtCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white hover:border-yellow-400'">
            {{ i + 1 }}. {{ s }}
          </button>
        </div>
        <div v-if="stmtAnswered" class="grid gap-2 text-center pt-1">
          <div class="text-sm font-bold" :class="stmtChoice === stmtCorrect ? 'text-green-700' : 'text-red-700'">
            {{ stmtChoice === stmtCorrect ? '✅ Верно! Ячейки имеют РАЗНОЕ назначение.' : '❌ Неверно. Попробуй ещё раз!' }}
          </div>
          <button v-if="stmtChoice === stmtCorrect" @click="step = 6" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
          <button v-else @click="retryStatement" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
        </div>
      </div>

      <!-- Шаг 6: Шестиугольные соты -->
      <div v-else-if="step === 6" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 6 ИЗ 6</div>
          <h2 class="text-lg font-black text-gray-900">Секрет шестиугольников</h2>
        </div>
        <p class="text-sm text-gray-700 text-center px-2 font-medium">Почему пчёлы строят соты преимущественно из шестиугольных ячеек?</p>
        <div class="grid gap-2">
          <button v-for="(o, i) in hexOptions" :key="i" @click="handleHex(i)" :disabled="hexAnswered"
            class="p-4 rounded-xl border-2 transition active:scale-95 text-sm font-bold text-left"
            :class="hexChoice === i ? (i === hexCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white hover:border-yellow-400'">
            {{ o }}
          </button>
        </div>
        <div v-if="hexAnswered" class="grid gap-2 text-center pt-1">
          <div class="text-sm font-bold px-2" :class="hexChoice === hexCorrect ? 'text-green-700' : 'text-red-700'">
            {{ hexChoice === hexCorrect ? '✅ Верно! Шестиугольная форма позволяет плотно размещать ячейки без промежутков и эффективно использовать строительный материал.' : '❌ Неверно. Попробуй ещё раз!' }}
          </div>
          <button v-if="hexChoice === hexCorrect" @click="step = 7" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОЛУЧИТЬ УЛИКУ</button>
          <button v-else @click="retryHex" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
        </div>
      </div>

      <!-- Шаг 7: Финал -->
      <div v-else-if="step === 7" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ПРОЕКТ ПРИНЯТ</div>
        <h3 class="text-lg font-black text-green-800 px-2">Ты восстановил устройство улья и доказал инженерную грамотность!</h3>
        <p class="text-gray-700 text-sm px-4">Третья улика найдена:</p>
        <img :src="letterUrl('E.webp')" class="w-40 h-40 object-contain mx-auto drop-shadow-md py-2 border-4 border-black rounded-xl" alt="Е" />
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
function imgUrl(name: string) { return baseUrl + 'images/test3/' + name }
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

// Задание 1: требования (выбрать 4 из 7)
const requirements = ['Яркая окраска', 'Устойчивое основание', 'Металлическая крыша', 'Защита от осадков', 'Вход строго на юг', 'Безопасные материалы', 'Подходящие размеры гнездовых отверстий']
const reqCorrect = [1, 3, 5, 6]
const selectedReq = ref<number[]>([])
const reqChecked = ref(false)
const reqAllCorrect = computed(() => reqCorrect.every(i => selectedReq.value.includes(i)) && selectedReq.value.length === 4)
function toggleReq(i: number) { const idx = selectedReq.value.indexOf(i); if (idx > -1) selectedReq.value.splice(idx, 1); else if (selectedReq.value.length < 4) selectedReq.value.push(i); reqChecked.value = false }
function getReqClass(i: number): string {
  const isSel = selectedReq.value.includes(i)
  if (reqChecked.value) {
    if (isSel && reqCorrect.includes(i)) return 'border-green-500 bg-green-50'
    if (isSel && !reqCorrect.includes(i)) return 'border-red-500 bg-red-50'
    return 'border-gray-300 bg-white'
  }
  if (isSel) return 'border-yellow-500 bg-yellow-50'
  return 'border-gray-300 bg-white hover:border-yellow-400'
}
function checkReq() { reqChecked.value = true; if (!reqAllCorrect.value) errorCount.value++ }

// Задание 4: схема улья (сопоставление)
const hiveParts = [{ name: 'Крышка' }, { name: 'Корпус' }, { name: 'Леток' }]
const hiveFunctions = ['Служит входом и выходом для пчёл', 'Защищает улей от осадков', 'Образует основное пространство улья']
const hiveCorrect = [1, 2, 0]
const openPart = ref<number | null>(null)
const hiveAnswers = ref<(number | null)[]>([null, null, null])
const partsChecked = ref(false)
const partsCorrectFlags = ref<boolean[]>([false, false, false])
const partsAllCorrect = computed(() => hiveAnswers.value.every((a, i) => a === hiveCorrect[i]))
function togglePart(i: number) { openPart.value = openPart.value === i ? null : i }
function selectPartOption(pi: number, fi: number) { hiveAnswers.value[pi] = fi; partsChecked.value = false; partsCorrectFlags.value = [false, false, false] }
function getPartClass(pi: number, fi: number): string {
  if (hiveAnswers.value[pi] === fi) {
    if (partsChecked.value) return partsCorrectFlags.value[pi] ? 'border-green-500 bg-green-50 font-bold' : 'border-red-500 bg-red-50 font-bold'
    return 'border-yellow-500 bg-yellow-50 font-bold'
  }
  return 'border-gray-300 bg-white hover:border-yellow-400'
}
function checkParts() { partsChecked.value = true; partsCorrectFlags.value = hiveAnswers.value.map((a, i) => a === hiveCorrect[i]); if (!partsAllCorrect.value) errorCount.value++ }

// Задание 5: неверное утверждение
const statements = ['Пчёлы строят соты из воска.', 'Соты состоят из ячеек.', 'В ячейках могут храниться мёд и пыльца, а также развиваться расплод.', 'Все ячейки улья имеют одинаковое назначение.']
const stmtCorrect = 3
const stmtChoice = ref<number | null>(null)
const stmtAnswered = ref(false)
function handleStatement(i: number) { if (stmtAnswered.value) return; stmtChoice.value = i; stmtAnswered.value = true; if (i !== stmtCorrect) errorCount.value++ }
function retryStatement() { stmtChoice.value = null; stmtAnswered.value = false }

// Задание 6: шестиугольные соты
const hexOptions = ['Потому что такая форма позволяет эффективно использовать пространство и материал.', 'Потому что шестиугольники всегда больше квадратов.', 'Потому что такая форма делает соты круглыми.']
const hexCorrect = 0
const hexChoice = ref<number | null>(null)
const hexAnswered = ref(false)
function handleHex(i: number) { if (hexAnswered.value) return; hexChoice.value = i; hexAnswered.value = true; if (i !== hexCorrect) errorCount.value++ }
function retryHex() { hexChoice.value = null; hexAnswered.value = false }

watch(step, (v) => { if (v === 7) store.addEvidence('engineering', 'Е') })
</script>

<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · УЛИКА №3</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">ИНЖЕНЕРНАЯ МАСТЕРСКАЯ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 3" :key="n" class="flex-1 h-1.5 rounded-full" :class="step > n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <div v-if="step === 0" class="grid gap-4 text-center py-4">
        <img :src="imgUrl('crane.webp')" class="w-48 h-48 object-cover rounded-xl mx-auto border-2 border-gray-300" alt="Кран" />
        <p class="text-gray-700 text-base leading-relaxed px-2">Срочное сообщение! Пчёлам не хватает безопасных мест для гнездования. Инженерная команда должна разработать новый отель для опылителей. Сможешь ли ты создать надёжную конструкцию?</p>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">ПРИНЯТЬ ЗАКАЗ</button>
        </div>
      </div>

      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Выбор материалов</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какие материалы лучше всего подходят для строительства отеля для пчёл?</p>
        <div class="grid gap-2">
          <button v-for="(m, i) in materials" :key="i" @click="toggleMaterial(i)" class="p-4 rounded-xl border-2 transition text-sm font-bold active:scale-95 text-left"
            :class="selectedMaterials.includes(i) ? 'border-yellow-500 bg-yellow-50' : 'border-gray-300 bg-white'">
            {{ m }}
          </button>
        </div>
        <button @click="checkMaterials" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПРОВЕРИТЬ</button>
        <div v-if="materialsChecked" class="grid gap-2 text-center">
          <div class="text-sm font-bold" :class="materialsAllCorrect ? 'text-green-700' : 'text-red-700'">
            {{ materialsAllCorrect ? '✅ Отличный выбор! Натуральные материалы идеальны.' : '❌ Неверно. Нужны натуральные материалы.' }}
          </div>
          <button v-if="!materialsAllCorrect" @click="materialsChecked = false" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ИСПРАВИТЬ</button>
          <button v-else @click="step = 2" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        </div>
      </div>

      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Размер отверстий</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Какой диаметр отверстий оптимален для одиночных пчёл?</p>
        <div class="grid gap-2">
          <button v-for="(s, i) in holeSizes" :key="i" @click="handleHoleQ(i)" :disabled="holeQAnswered"
            class="p-4 rounded-xl border-2 transition active:scale-95 text-sm font-bold"
            :class="holeQChoice === i ? (i === holeQCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white hover:border-yellow-400'">
            {{ s }}
          </button>
        </div>
        <div v-if="holeQAnswered" class="grid gap-2 text-center pt-2">
          <div class="text-sm font-bold" :class="holeQChoice === holeQCorrect ? 'text-green-700' : 'text-red-700'">
            {{ holeQChoice === holeQCorrect ? '✅ Верно! 6-10 мм — идеально.' : '❌ Неверно. Попробуй ещё раз!' }}
          </div>
          <button v-if="holeQChoice === holeQCorrect" @click="step = 3" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
          <button v-else @click="retryHoleQ" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
        </div>
      </div>

      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Расположение отеля</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Где лучше всего разместить отель для пчёл?</p>
        <div class="grid gap-2">
          <button v-for="(l, i) in locations" :key="i" @click="handleLocationQ(i)" :disabled="locationQAnswered"
            class="p-4 rounded-xl border-2 transition active:scale-95 text-sm font-bold"
            :class="locationQChoice === i ? (i === locationQCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300 bg-white hover:border-yellow-400'">
            {{ l }}
          </button>
        </div>
        <div v-if="locationQAnswered" class="grid gap-2 text-center pt-2">
          <div class="text-sm font-bold" :class="locationQChoice === locationQCorrect ? 'text-green-700' : 'text-red-700'">
            {{ locationQChoice === locationQCorrect ? '✅ Отлично! Солнечное место — лучший выбор.' : '❌ Неверно. Попробуй ещё раз!' }}
          </div>
          <button v-if="locationQChoice === locationQCorrect" @click="step = 4" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОЛУЧИТЬ УЛИКУ</button>
          <button v-else @click="retryLocationQ" class="bg-orange-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ПОПРОБОВАТЬ СНОВА</button>
        </div>
      </div>

      <div v-else-if="step === 4" class="grid gap-4 text-center py-4">
        <div class="text-5xl">📁</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ПРОЕКТ ПРИНЯТ</div>
        <h3 class="text-lg font-black text-green-800 px-2">Ты спроектировал безопасный отель для одиночных пчёл!</h3>
        <p class="text-gray-700 text-sm px-4">Третья улика найдена:</p>
        <img :src="letterUrl('Е.webp')" class="w-40 h-40 object-contain mx-auto drop-shadow-md py-2 border-4 border-black rounded-xl" alt="Е" />
        <div class="bg-gray-100 rounded-xl p-3 border-2 border-gray-300">
          <div class="text-xs font-bold text-gray-600">СТАТИСТИКА РАССЛЕДОВАНИЯ</div>
          <div class="text-2xl font-black mt-1" :class="errorCount === 0 ? 'text-green-600' : 'text-red-600'">Ошибок: {{ errorCount }}</div>
          <div class="text-xs text-gray-500 mt-1">{{ errorCount === 0 ? 'Идеальное расследование! 🏆' : errorCount <= 3 ? 'Хороший результат! 👍' : 'Нужно больше практики 📚' }}</div>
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

// Задание 1: Материалы
const materials = ['Сухие стебли бамбука', 'Пластиковые трубки', 'Глина и солома', 'Металлические сетки']
const materialCorrect = [0, 2]
const selectedMaterials = ref<number[]>([])
const materialsChecked = ref(false)
const materialsAllCorrect = computed(() => materialCorrect.every(i => selectedMaterials.value.includes(i)) && selectedMaterials.value.length === 2)
function toggleMaterial(i: number) { const idx = selectedMaterials.value.indexOf(i); if (idx > -1) selectedMaterials.value.splice(idx, 1); else if (selectedMaterials.value.length < 2) selectedMaterials.value.push(i) }
function checkMaterials() { materialsChecked.value = true; if (!materialsAllCorrect.value) errorCount.value++ }

// Задание 2: Размер отверстий
const holeSizes = ['2-3 мм', '6-10 мм', '15-20 мм', '30-40 мм']
const holeQCorrect = 1
const holeQChoice = ref<number | null>(null)
const holeQAnswered = ref(false)
function handleHoleQ(i: number) { if (holeQAnswered.value) return; holeQChoice.value = i; holeQAnswered.value = true; if (i !== holeQCorrect) errorCount.value++ }
function retryHoleQ() { holeQChoice.value = null; holeQAnswered.value = false }

// Задание 3: Расположение
const locations = ['В тёмном подвале', 'На солнечной стене дома', 'Под водой', 'В холодильнике']
const locationQCorrect = 1
const locationQChoice = ref<number | null>(null)
const locationQAnswered = ref(false)
function handleLocationQ(i: number) { if (locationQAnswered.value) return; locationQChoice.value = i; locationQAnswered.value = true; if (i !== locationQCorrect) errorCount.value++ }
function retryLocationQ() { locationQChoice.value = null; locationQAnswered.value = false }

watch(step, (v) => { if (v === 4) store.addEvidence('engineering', 'Е') })
</script>

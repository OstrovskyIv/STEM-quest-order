<template>
  <div class="flex-1 w-full p-4 grid place-items-center bg-[#ffdc8d]">
    <div class="w-full max-w-md relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-5">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4">
        <div class="text-xs font-black text-yellow-600 tracking-widest">ДЕЛО №26 · ФИНАЛЬНЫЙ СЛУЧ</div>
        <h1 class="text-xl font-black text-gray-900 leading-tight">СУД НАД ПЧЕЛОЙ</h1>
        <div class="flex gap-1 pt-1">
          <div v-for="n in 3" :key="n" class="flex-1 h-1.5 rounded-full" :class="step > n ? 'bg-green-500' : 'bg-gray-200'"></div>
        </div>
      </div>

      <!-- Заглушка, если не все буквы собраны -->
      <div v-if="!isUnlocked" class="grid gap-4 text-center py-8">
        <div class="text-6xl">🔒</div>
        <h2 class="text-xl font-black text-gray-900">ЗАЛ СУДА ЗАКРЫТ</h2>
        <p class="text-sm text-gray-700 px-4">Суд может начаться только после сбора всех пяти улик. Пройди все станции, чтобы получить буквы <strong>П Ч Е Л А</strong>.</p>
        <div class="flex justify-center gap-2 py-2">
          <div v-for="letter in ['П','Ч','Е','Л','А']" :key="letter" 
               class="w-12 h-12 font-black text-2xl rounded-xl border-2 border-black grid place-items-center shadow-lg"
               :class="hasLetter(letter) ? 'bg-black text-yellow-400' : 'bg-gray-200 text-gray-400'">
            {{ letter }}
          </div>
        </div>
        <p class="text-xs text-gray-500">Собрано: {{ collectedCount }} из 5</p>
      </div>

      <!-- Шаг 0: Интро -->
      <div v-else-if="step === 0" class="grid gap-4 text-center py-4">
        <img :src="imgUrl('intro.webp')" class="w-48 h-48 object-cover rounded-xl mx-auto border-2 border-gray-300" alt="Суд" />
        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 text-left">
          <p class="text-gray-900 text-base font-black leading-relaxed">«Встать! Суд идёт!</p>
          <p class="text-gray-700 text-sm leading-relaxed pt-2">Рассматривается дело № 26: "Пчела против человечества".</p>
        </div>
        <div class="grid pt-2">
          <button @click="step = 1" class="bg-yellow-400 hover:bg-yellow-500 text-black font-black py-4 rounded-xl border-2 border-black transition transform active:scale-95">ОТКРЫТЬ ЗАСЕДАНИЕ</button>
        </div>
      </div>

      <!-- Шаг 1: Три активные зоны -->
      <div v-else-if="step === 1" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 1 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Открой все три зоны</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Нажми на каждую зону, чтобы прочитать информацию. Все три должны быть открыты.</p>
        <div class="grid gap-3">
          <button @click="openZone('prosecution')" class="p-4 rounded-xl border-2 transition active:scale-95 text-left font-bold flex items-center justify-between"
            :class="viewedZones.includes('prosecution') ? 'border-green-500 bg-green-50' : 'border-red-500 bg-white hover:bg-red-50'">
            <span>⚖️ Обвинение</span>
            <span v-if="viewedZones.includes('prosecution')" class="text-green-600">✓</span>
          </button>
          <button @click="openZone('defense')" class="p-4 rounded-xl border-2 transition active:scale-95 text-left font-bold flex items-center justify-between"
            :class="viewedZones.includes('defense') ? 'border-green-500 bg-green-50' : 'border-blue-500 bg-white hover:bg-blue-50'">
            <span>🛡️ Защита</span>
            <span v-if="viewedZones.includes('defense')" class="text-green-600">✓</span>
          </button>
          <button @click="openZone('judge')" class="p-4 rounded-xl border-2 transition active:scale-95 text-left font-bold flex items-center justify-between"
            :class="viewedZones.includes('judge') ? 'border-green-500 bg-green-50' : 'border-yellow-500 bg-white hover:bg-yellow-50'">
            <span>👨‍⚖️ Судья</span>
            <span v-if="viewedZones.includes('judge')" class="text-green-600">✓</span>
          </button>
        </div>
        <button v-if="allZonesViewed" @click="step = 2" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        <div v-else class="text-xs text-gray-500 text-center">Открыто зон: {{ viewedZones.length }} из 3</div>
      </div>

      <!-- Шаг 2: Расстановка аргументов -->
      <div v-else-if="step === 2" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 2 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Расставь аргументы по силе</h2>
        </div>
        <p class="text-sm text-gray-600 text-center px-2">Нажми на карточки в порядке от самого сильного аргумента (1) к слабому (3).</p>
        <div class="grid gap-2">
          <button v-for="(arg, i) in selectedArguments" :key="i" @click="selectArgument(i)" :disabled="order.includes(i)"
            class="p-3 rounded-xl border-2 transition active:scale-95 text-left text-sm font-medium"
            :class="order.includes(i) ? 'border-green-500 bg-green-50 opacity-60' : 'border-gray-300 bg-white hover:border-yellow-400'">
            <span v-if="order.includes(i)" class="font-black text-green-700 mr-2">{{ order.indexOf(i) + 1 }}.</span>
            <span v-else class="font-black text-gray-400 mr-2">?</span>
            {{ arg }}
          </button>
        </div>
        <div v-if="order.length > 0" class="grid gap-1 text-center">
          <button @click="order = []" class="text-xs text-red-600 underline">Сбросить порядок</button>
        </div>
        <div class="text-sm font-bold text-gray-700 text-center">Обоснуй на листочке:</div>
        <button v-if="order.length === 3" @click="step = 3" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ДАЛЕЕ →</button>
        <div v-else class="text-xs text-gray-500 text-center">Расставь все 3 аргумента</div>
      </div>

      <!-- Шаг 3: Проблемный вопрос -->
      <div v-else-if="step === 3" class="grid gap-4">
        <div class="grid gap-1 text-center">
          <div class="text-xs font-bold text-gray-500">ЗАДАНИЕ 3 ИЗ 3</div>
          <h2 class="text-lg font-black text-gray-900">Проблемный вопрос</h2>
        </div>
        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4">
          <p class="text-sm text-gray-900 font-bold leading-relaxed">{{ randomQuestion }}</p>
        </div>
        <div class="text-sm font-bold text-gray-700 text-center">Обоснуй на листочке:</div>
        <button @click="step = 4" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ВЫНЕСТИ ВЕРДИКТ</button>
      </div>

      <!-- Шаг 4: Финал -->
      <div v-else-if="step === 4" class="grid gap-4 text-center py-4">
        <div class="text-5xl">⚖️</div>
        <div class="inline-block border-4 border-green-600 text-green-700 font-black px-4 py-1 rounded-lg rotate-[-3deg] self-center">ВЕРДИКТ: ПЧЕЛА НЕВИНОВНА</div>
        <h3 class="text-lg font-black text-green-800 px-2">Суд признал: пчёлы — незаменимые участники экосистемы и лучшие сотрудники года!</h3>
        <p class="text-gray-700 text-sm px-4">Все улики собраны. Слово разгадано:</p>
        <div class="flex justify-center gap-2 py-2">
          <div v-for="(letter, i) in finalWord" :key="i" class="w-12 h-12 bg-black text-yellow-400 font-black text-2xl rounded-xl border-2 border-black grid place-items-center shadow-lg">{{ letter }}</div>
        </div>
        <div class="bg-gray-100 rounded-xl p-3 border-2 border-gray-300">
          <div class="text-xs font-bold text-gray-600">СТАТИСТИКА РАССЛЕДОВАНИЯ</div>
          <div class="text-2xl font-black mt-1" :class="errorCount === 0 ? 'text-green-600' : 'text-red-600'">Ошибок: {{ errorCount }}</div>
          <div class="text-xs text-gray-500 mt-1">{{ errorCount === 0 ? 'Идеальное расследование! 🏆' : errorCount <= 3 ? 'Хороший результат! 👍' : 'Нужно больше практики 📚' }}</div>
        </div>
        <div class="bg-yellow-400 border-4 border-black rounded-xl p-4">
          <p class="text-black font-black text-base leading-relaxed">🐝 ДЕЛО №26 ЗАКРЫТО! Ты доказал, что пчёла достойна звания сотрудника года!</p>
        </div>
      </div>
    </div>

    <!-- Модалка зоны -->
    <div v-if="activeZone" class="fixed inset-0 z-[100] bg-black/80 grid place-items-center p-4" @click.self="closeZone">
      <div class="bg-white rounded-2xl border-4 border-black p-6 max-w-md w-full grid gap-4 shadow-2xl">
        <div class="text-center">
          <div class="text-3xl">{{ zoneIcon }}</div>
          <h3 class="text-lg font-black text-gray-900 pt-2">{{ zoneTitle }}</h3>
        </div>
        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4">
          <p class="text-sm text-gray-800 leading-relaxed">{{ zoneText }}</p>
        </div>
        <button @click="closeZone" class="bg-yellow-400 text-black font-bold py-3 rounded-xl border-2 border-black transition active:scale-95">ЗАКРЫТЬ</button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useProgressStore } from '@/stores/progress'
const store = useProgressStore()

const baseUrl = import.meta.env.BASE_URL
function imgUrl(name: string) { return baseUrl + 'images/court/' + name }

const step = ref(0)
const errorCount = ref(0)

const isUnlocked = computed(() => {
  const needed = ['science', 'technology', 'engineering', 'art', 'math']
  return needed.every(k => store.collectedLetters[k])
})
const collectedCount = computed(() => {
  const needed = ['science', 'technology', 'engineering', 'art', 'math']
  return needed.filter(k => store.collectedLetters[k]).length
})
function hasLetter(letter: string) {
  const map: Record<string, string> = { 'П': 'science', 'Ч': 'technology', 'Е': 'engineering', 'Л': 'art', 'А': 'math' }
  const key = map[letter]
  return key ? !!store.collectedLetters[key] : false
}

// Зоны
const activeZone = ref<'prosecution' | 'defense' | 'judge' | null>(null)
const viewedZones = ref<string[]>([])
const allZonesViewed = computed(() => viewedZones.value.length === 3)

const zoneData = {
  prosecution: {
    title: '⚖️ Обвинение',
    icon: '⚖️',
    text: 'Человеческая деятельность может сокращать количество мест обитания опылителей, загрязнять окружающую среду и влиять на доступность кормовых растений.'
  },
  defense: {
    title: '🛡️ Защита',
    icon: '🛡️',
    text: 'Докажите, какую роль пчёлы играют в природе и жизни человека. Используйте собранные улики и научные факты.'
  },
  judge: {
    title: '👨‍⚖️ Судья',
    icon: '👨‍⚖️',
    text: 'Решение должно быть обоснованным. Одного утверждения «пчёлы полезны» недостаточно — суду нужны доказательства!'
  }
}

const zoneTitle = computed(() => activeZone.value ? zoneData[activeZone.value].title : '')
const zoneIcon = computed(() => activeZone.value ? zoneData[activeZone.value].icon : '')
const zoneText = computed(() => activeZone.value ? zoneData[activeZone.value].text : '')

function openZone(z: 'prosecution' | 'defense' | 'judge') {
  activeZone.value = z
  if (!viewedZones.value.includes(z)) viewedZones.value.push(z)
}
function closeZone() { activeZone.value = null }

// Аргументы (6 всего, случайно 3)
const allArguments = [
  'Многие сельскохозяйственные культуры зависят от опыления животными, в том числе пчёлами.',
  'Пчёлы переносят пыльцу, способствуя размножению цветковых растений.',
  'Шестиугольная форма ячеек сот эффективно использует пространство и материал.',
  'Наличие разнообразных опылителей может свидетельствовать о благополучии экосистемы.',
  'Пчёлы дают человеку мёд, воск и другие продукты пчеловодства.',
  'Сохранение опылителей помогает поддерживать биоразнообразие и устойчивость экосистем.'
]
const selectedArguments = computed(() => {
  const shuffled = [...allArguments].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 3)
})
const order = ref<number[]>([])
function selectArgument(i: number) {
  if (!order.value.includes(i)) order.value.push(i)
}

// Проблемный вопрос (случайно 1 из 5)
const allQuestions = [
  'Может ли человечество существовать без пчёл и какие последствия это повлечёт для природы и человека?',
  'Можно ли считать пчёл незаменимыми участниками экосистемы? Почему?',
  'Кто несёт большую ответственность за сохранение пчёл: природа или человек?',
  'Должен ли человек менять свою деятельность ради сохранения опылителей?',
  'Можно ли считать исчезновение пчёл угрозой не только для природы, но и для будущего человечества?'
]
const randomQuestion = allQuestions[Math.floor(Math.random() * allQuestions.length)]

// Финальное слово
const finalWord = computed(() => {
  const letters: string[] = []
  if (store.collectedLetters['science']) letters.push('П')
  if (store.collectedLetters['technology']) letters.push('Ч')
  if (store.collectedLetters['engineering']) letters.push('Е')
  if (store.collectedLetters['art']) letters.push('Л')
  if (store.collectedLetters['math']) letters.push('А')
  return letters.length > 0 ? letters : ['П', 'Ч', 'Е', 'Л', 'А']
})

watch(step, (v) => { if (v === 4) store.completeCase() })
</script>

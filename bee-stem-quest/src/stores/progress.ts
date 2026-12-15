import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProgressStore = defineStore('progress', () => {
  const completedStations = ref<string[]>([])
  const collectedLetters = ref<Record<string, string>>({})
  const caseCompleted = ref(false)

  // Загрузка из LocalStorage при старте
  const saved = localStorage.getItem('bee-quest-progress')
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      completedStations.value = parsed.completedStations || []
      collectedLetters.value = parsed.collectedLetters || {}
      caseCompleted.value = parsed.caseCompleted || false
    } catch (e) {
      console.error('Ошибка чтения прогресса', e)
    }
  }

  const addEvidence = (station: string, letter: string) => {
    if (!completedStations.value.includes(station)) {
      completedStations.value.push(station)
      collectedLetters.value[station] = letter
      saveProgress()
    }
  }

  const saveProgress = () => {
    localStorage.setItem('bee-quest-progress', JSON.stringify({
      completedStations: completedStations.value,
      collectedLetters: collectedLetters.value,
      caseCompleted: caseCompleted.value
    }))
  }

  const resetProgress = () => {
    completedStations.value = []
    collectedLetters.value = {}
    caseCompleted.value = false
    localStorage.removeItem('bee-quest-progress')
  }

  const secretWord = computed(() => {
    const order = ['science', 'technology', 'engineering', 'art', 'math']
    return order.map(s => collectedLetters.value[s] || '').join('')
  })

  const isCourtUnlocked = computed(() => completedStations.value.length >= 5)

  function completeCase() { caseCompleted.value = true }

  return { completedStations, collectedLetters, addEvidence, resetProgress, secretWord, isCourtUnlocked, caseCompleted, completeCase }
})

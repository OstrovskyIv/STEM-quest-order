<template>
  <div class="bee-background">
    <div 
      v-for="bee in bees" 
      :key="bee.id"
      class="bee"
      :style="{
        fontSize: bee.size + 'rem',
        animation: `${bee.animation} ${bee.duration}s ${bee.timing} infinite`,
        animationDelay: bee.delay + 's',
        '--y-pos': bee.yPos,
        '--x-pos': bee.xPos
      }"
    >🐝</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const animations = [
  'fly-diagonal',
  'fly-diagonal-reverse',
  'fly-horizontal',
  'fly-sine',
  'fly-vertical',
  'fly-circle'
]

const timings = ['linear', 'ease-in-out', 'ease-in', 'ease-out']

const bees = computed(() => {
  return Array.from({ length: 100 }, (_, i) => ({
    id: i,
    size: (Math.random() * 1.5 + 1).toFixed(1),
    animation: animations[Math.floor(Math.random() * animations.length)],
    duration: (Math.random() * 20 + 15).toFixed(0),
    timing: timings[Math.floor(Math.random() * timings.length)],
    delay: (Math.random() * -30).toFixed(0),
    yPos: (Math.random() * 100).toFixed(0) + 'vh',
    xPos: (Math.random() * 100).toFixed(0) + 'vw'
  }))
})
</script>

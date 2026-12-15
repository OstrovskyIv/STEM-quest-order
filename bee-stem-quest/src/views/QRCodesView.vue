<template>
  <div class="min-h-screen w-full p-4 grid place-items-center bg-[#ffebbf]">
    <div class="w-full max-w-2xl relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-6">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4 text-center">
        <h1 class="text-2xl font-black text-gray-900">QR-КОДЫ</h1>
        <p class="text-xs text-gray-500">Нажми на код, чтобы увеличить</p>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div v-for="st in stations" :key="st.path" class="border-2 border-gray-300 rounded-xl p-3 grid gap-2 place-items-center bg-white">
          <div class="text-xs font-black text-gray-900 tracking-widest">{{ st.label }}</div>
          <canvas :ref="el => setRef(st.path, el as HTMLCanvasElement)" class="max-w-full cursor-pointer active:scale-95 transition" @click="openQR(st)"></canvas>
          <button @click="shareQR(st)" class="w-full bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black py-2 rounded-lg border-2 border-black transition active:scale-95 no-print">
            📤 ПОДЕЛИТЬСЯ
          </button>
        </div>
      </div>

      <button @click="printPage" class="bg-black hover:bg-gray-800 text-yellow-400 font-black py-4 rounded-xl border-2 border-black transition active:scale-95 no-print">
        🖨️ РАСПЕЧАТАТЬ ВСЕ КОДЫ
      </button>
    </div>

    <!-- Лайтбокс для QR -->
    <div v-if="showLightbox" class="fixed inset-0 z-[100] bg-black/90 grid place-items-center p-4" @click.self="closeLightbox">
      <div class="relative w-full h-full overflow-auto grid place-items-center p-4">
        <img v-if="activeQR" :src="activeQR.dataUrl" class="object-contain transition-all duration-200 select-none" :style="{ width: zoom * 100 + '%', maxWidth: '95vw', maxHeight: '85vh' }" :alt="activeQR.label" />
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
import { onMounted, ref } from 'vue'
import QRCode from 'qrcode'

const baseUrl = `${window.location.origin}${window.location.pathname.replace(/#.*$/, '')}`

const stations = [
  { path: 'science', label: 'СТАНЦИЯ 01' },
  { path: 'technology', label: 'СТАНЦИЯ 02' },
  { path: 'engineering', label: 'СТАНЦИЯ 03' },
  { path: 'art', label: 'СТАНЦИЯ 04' },
  { path: 'math', label: 'СТАНЦИЯ 05' },
  { path: 'court', label: 'СТАНЦИЯ 06' },
]

const refs: Record<string, HTMLCanvasElement> = {}
function setRef(path: string, el: HTMLCanvasElement | null) { if (el) refs[path] = el }

function printPage() { window.print() }

// Лайтбокс
const showLightbox = ref(false)
const zoom = ref(1)
const activeQR = ref<{ label: string; dataUrl: string } | null>(null)
function openQR(st: { path: string; label: string }) {
  const canvas = refs[st.path]
  if (!canvas) return
  activeQR.value = { label: st.label, dataUrl: canvas.toDataURL('image/png') }
  zoom.value = 0.6
  showLightbox.value = true
}
function closeLightbox() { showLightbox.value = false }
function zoomIn() { zoom.value = Math.min(zoom.value + 0.3, 4) }
function zoomOut() { zoom.value = Math.max(zoom.value - 0.3, 0.5) }
function resetZoom() { zoom.value = 1 }

onMounted(async () => {
  for (const st of stations) {
    const url = `${baseUrl}#/${st.path}`
    const canvas = refs[st.path]
    if (canvas) {
      await QRCode.toCanvas(canvas, url, { width: 160, margin: 1, color: { dark: '#000000', light: '#ffffff' } })
    }
  }
})

async function shareQR(st: { path: string; label: string }) {
  const canvas = refs[st.path]
  if (!canvas) return
  canvas.toBlob(async (blob) => {
    if (!blob) return
    const file = new File([blob], `qr-${st.path}.png`, { type: 'image/png' })
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: st.label, text: 'QR для STEM-квеста' })
      } catch { /* отмена */ }
    } else {
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `qr-${st.path}.png`
      a.click()
      URL.revokeObjectURL(url)
    }
  }, 'image/png')
}
</script>

<style scoped>
@media print {
  .no-print { display: none !important; }
}
</style>

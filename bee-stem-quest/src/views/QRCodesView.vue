<template>
  <div class="min-h-screen w-full p-4 grid place-items-center bg-gray-100">
    <div class="w-full max-w-2xl relative z-10 bg-white rounded-2xl shadow-2xl border-4 border-black p-6 grid gap-6">
      <div class="grid gap-2 border-b-2 border-dashed border-gray-300 pb-4 text-center">
        <h1 class="text-2xl font-black text-gray-900">QR-КОДЫ</h1>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div v-for="st in stations" :key="st.path" class="border-2 border-gray-300 rounded-xl p-3 grid gap-2 place-items-center bg-white">
          <div class="text-xs font-black text-gray-900 tracking-widest">{{ st.label }}</div>
          <canvas :ref="el => setRef(st.path, el as HTMLCanvasElement)" class="max-w-full"></canvas>
          <button @click="shareQR(st)" class="w-full bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-black py-2 rounded-lg border-2 border-black transition active:scale-95 no-print">
            📤 ПОДЕЛИТЬСЯ
          </button>
        </div>
      </div>

      <button @click="printPage" class="bg-black hover:bg-gray-800 text-yellow-400 font-black py-4 rounded-xl border-2 border-black transition active:scale-95 no-print">
        🖨️ РАСПЕЧАТАТЬ ВСЕ КОДЫ
      </button>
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

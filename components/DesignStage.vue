<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Логический холст макета — 1920×1080.
 * На ширинах 1100–1919 px он пропорционально уменьшается, чтобы композиция
 * оставалась целой; ниже 1100 px страницы показывают адаптивную раскладку.
 */
const scale = ref(1)
let animationFrame = 0

function updateScale() {
  if (typeof window === 'undefined') return
  scale.value = Math.min(1, window.innerWidth / 1920)
}

function scheduleScaleUpdate() {
  cancelAnimationFrame(animationFrame)
  animationFrame = requestAnimationFrame(updateScale)
}

onMounted(() => {
  updateScale()
  window.addEventListener('resize', scheduleScaleUpdate, { passive: true })
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame)
  window.removeEventListener('resize', scheduleScaleUpdate)
})
</script>

<template>
  <div class="design-shell">
    <div
      class="design-stage"
      :style="{
        '--stage-scale': scale,
        width: `${1920 * scale}px`,
        height: `${1080 * scale}px`,
      }"
    >
      <div class="artboard">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.design-shell {
  display: flex;
  width: 100%;
  justify-content: center;
  overflow: hidden;
  background: var(--white);
}

.design-stage {
  position: relative;
  flex: none;
  overflow: hidden;
}

.artboard {
  position: relative;
  width: 1920px;
  height: 1080px;
  overflow: hidden;
  background: var(--white);
  color: var(--ink);
  transform: scale(var(--stage-scale));
  transform-origin: 0 0;
  // Отдельный композитный слой включает Grayscale-сглаживание, как в Figma/FigCraft.
  will-change: transform;
}

@media (max-width: 1099px) {
  .design-shell {
    display: none;
  }
}
</style>

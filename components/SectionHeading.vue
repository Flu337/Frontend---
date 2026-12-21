<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  width?: number
}>()
</script>

<template>
  <header class="section-heading" :style="{ width: `${width ?? 739}px` }">
    <h1 class="section-heading__title">{{ title }}</h1>
    <span class="section-heading__accent" aria-hidden="true" />
    <p v-if="description" class="section-heading__description">{{ description }}</p>
  </header>
</template>

<style scoped lang="scss">
.section-heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: 8px;
}

.section-heading__title {
  color: var(--ink);
  font-size: 20px;
  font-weight: 600;
  line-height: 23px;
  white-space: nowrap;
  width: max-content;
  height: 23px;
  transform: translateY(1px);
}

.section-heading__accent {
  display: block;
  width: 57px;
  height: 4px;
  border-radius: 5px;
  background: var(--green);
}

.section-heading__description {
  width: 100%;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  transform: translateY(1px);
}
</style>

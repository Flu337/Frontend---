<script setup lang="ts">
defineProps<{
  title: string
  backTo: string
}>()
</script>

<template>
  <header class="back-header">
    <h1 class="back-header__title">{{ title }}</h1>
    <NuxtLink class="back-header__back" :to="backTo">
      <span class="back-header__back-label">Вернуться</span>
    </NuxtLink>
  </header>
</template>

<style scoped lang="scss">
.back-header {
  position: absolute;
  top: 44px;
  left: 380px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: 10px;
  width: 383px;
}

.back-header__title {
  width: max-content;
  height: 23px;
  color: var(--ink);
  font-size: 20px;
  font-weight: 600;
  line-height: 23px;
  white-space: nowrap;
}

.back-header__back {
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  width: 101px;
  height: 36px;
  padding: 10px 16px;
  border-radius: 5px;
  background: var(--green-pale);
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  white-space: nowrap;
}

.back-header__back:hover {
  background: #e3efea;
}

.back-header__back-label {
  display: block;
  transform: translateY(1px);
}
</style>

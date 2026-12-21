<script setup lang="ts">
import { ref } from 'vue'
import { taskIntroParagraphs, taskOptions } from '~/data/content'
import { useAssetUrl } from '~/utils/assets'

useHead({ title: 'Задача — Medical School' })
const assetUrl = useAssetUrl()

const selected = ref(taskOptions.map(() => false))
</script>

<template>
  <DesignStage>
    <AppSidebar />

    <main class="task-page">
      <PageBackHeader title="Задача" back-to="/tasks/archive" />

      <section class="task-intro" aria-labelledby="task-name">
        <div class="task-intro__header">
          <h2 id="task-name" class="task-intro__name">Название задачи</h2>
          <span class="task-intro__date">18 января 13:15</span>
        </div>
        <div class="task-intro__body">
          <p v-for="(paragraph, index) in taskIntroParagraphs" :key="index">{{ paragraph }}</p>
        </div>
      </section>

      <fieldset class="task-options" aria-label="Варианты ответа">
        <label v-for="(option, index) in taskOptions" :key="option" class="task-option">
          <input
            v-model="selected[index]"
            class="task-option__native"
            type="checkbox"
            :name="`task-option-${index + 1}`"
          >
          <span
            class="task-option__box"
            :style="{ '--check-icon': `url(${assetUrl('icons/check.svg')})` }"
            aria-hidden="true"
          />
          <span class="task-option__label">{{ option }}</span>
        </label>
      </fieldset>

      <EditorPanel />
    </main>
  </DesignStage>

  <MobileShell>
    <section class="m-task" aria-labelledby="m-task-title">
      <header class="m-task__header">
        <h1 id="m-task-title" class="m-task__heading">Задача</h1>
        <NuxtLink class="m-task__back" to="/tasks/archive">Вернуться</NuxtLink>
      </header>

      <div class="m-task__intro">
        <div class="m-task__meta">
          <h2 class="m-task__name">Название задачи</h2>
          <span class="m-task__date">18 января 13:15</span>
        </div>
        <div class="m-task__text">
          <p v-for="(paragraph, index) in taskIntroParagraphs" :key="index">{{ paragraph }}</p>
        </div>
      </div>

      <fieldset class="m-poll" aria-label="Варианты ответа">
        <label v-for="(option, index) in taskOptions" :key="option" class="m-poll__option">
          <input
            v-model="selected[index]"
            class="m-poll__native"
            type="checkbox"
            :name="`mobile-task-option-${index + 1}`"
          >
          <span
            class="m-poll__box"
            :style="{ '--check-icon': `url(${assetUrl('icons/check.svg')})` }"
            aria-hidden="true"
          />
          <span class="m-poll__label">{{ option }}</span>
        </label>
      </fieldset>

      <MobileEditor />
    </section>
  </MobileShell>
</template>

<style scoped lang="scss">
.task-page {
  position: absolute;
  inset: 0;
}

.task-intro {
  position: absolute;
  top: 133px;
  left: 380px;
  width: 1220px;
  height: 260px;
  overflow: hidden;
}

.task-intro__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  width: 1220px;
  height: 20px;
}

.task-intro__name {
  position: relative;
  top: 0.5px;
  width: max-content;
  height: 19px;
  color: var(--ink);
  font-size: 16px;
  font-weight: 500;
  line-height: 19px;
  white-space: nowrap;
}

.task-intro__date {
  display: block;
  flex: none;
  width: 121px;
  height: 20px;
  color: var(--ink);
  font-size: 16px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
}

.task-intro__body {
  display: flex;
  flex-direction: column;
  row-gap: 20px;
  width: 1220px;
  margin-top: 20px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  transform: translateY(1px);
}

.task-intro__body p {
  width: 1220px;
}

.task-options {
  position: absolute;
  top: 443px;
  left: 380px;
  display: flex;
  flex-direction: column;
  row-gap: 20px;
  min-inline-size: 0;
  width: 300px;
  height: 124px;
  margin: 0;
  padding: 0;
  border: 0;
}

.task-option {
  position: relative;
  display: flex;
  align-items: center;
  column-gap: 25px;
  width: max-content;
  height: 16px;
  cursor: pointer;
}

.task-option__native {
  position: absolute;
  top: 0;
  left: 0;
  width: 16px;
  height: 16px;
  opacity: 0;
  cursor: pointer;
}

.task-option__box {
  display: block;
  flex: none;
  width: 16px;
  height: 16px;
  border: 1px solid var(--checkbox-border);
  border-radius: 4px;
  background-color: var(--white);
}

.task-option__native:checked + .task-option__box {
  border-color: var(--green);
  background-color: var(--green);
  background-image: var(--check-icon);
  background-repeat: no-repeat;
  background-position: 3.167px 4.167px;
  background-size: 9.667px 7.167px;
}

.task-option__native:focus-visible + .task-option__box {
  outline: 2px solid #145c46;
  outline-offset: 3px;
}

.task-option__label {
  display: block;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  white-space: nowrap;
  transform: translateY(1px);
}

.m-task {
  color: var(--ink);
}

.m-task__heading {
  color: var(--ink);
  font-size: 24px;
  font-weight: 600;
  line-height: 30px;
}

.m-task__back {
  display: inline-flex;
  align-items: center;
  height: 36px;
  margin-top: 12px;
  padding: 10px 16px;
  border-radius: 5px;
  background: var(--green-pale);
  color: var(--ink);
  font-size: 14px;
  line-height: 16px;
}

.m-task__intro {
  margin-top: 20px;
}

.m-task__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
}

.m-task__name {
  color: var(--ink);
  font-size: 18px;
  font-weight: 500;
  line-height: 24px;
}

.m-task__date {
  color: var(--ink);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
}

.m-task__text {
  display: flex;
  flex-direction: column;
  row-gap: 14px;
  margin-top: 14px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  overflow-wrap: anywhere;
}

.m-poll {
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  min-inline-size: 0;
  margin: 24px 0 0;
  padding: 0;
  border: 0;
}

.m-poll__option {
  position: relative;
  display: flex;
  align-items: center;
  column-gap: 12px;
  min-height: 44px;
  padding: 11px 12px;
  border: 1px solid var(--checkbox-border);
  border-radius: 8px;
  background: var(--white);
  cursor: pointer;
}

.m-poll__option:has(.m-poll__native:checked) {
  border-color: var(--green);
  background: var(--green-pale);
}

.m-poll__native {
  position: absolute;
  top: 13px;
  left: 12px;
  width: 16px;
  height: 16px;
  opacity: 0;
  cursor: pointer;
}

.m-poll__box {
  display: block;
  flex: none;
  width: 16px;
  height: 16px;
  border: 1px solid var(--checkbox-border);
  border-radius: 4px;
  background-color: var(--white);
}

.m-poll__native:checked + .m-poll__box {
  border-color: var(--green);
  background-color: var(--green);
  background-image: var(--check-icon);
  background-repeat: no-repeat;
  background-position: 3.167px 4.167px;
  background-size: 9.667px 7.167px;
}

.m-poll__native:focus-visible + .m-poll__box {
  outline: 2px solid #145c46;
  outline-offset: 3px;
}

.m-poll__label {
  color: var(--ink);
  font-size: 15px;
  font-weight: 400;
  line-height: 20px;
}
</style>

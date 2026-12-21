<script setup lang="ts">
import { ref } from 'vue'
import { taskIntroParagraphs, taskOptions } from '~/data/content'

useHead({ title: 'Задача — Medical School' })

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
          <span class="task-option__box" aria-hidden="true" />
          <span class="task-option__label">{{ option }}</span>
        </label>
      </fieldset>

      <EditorPanel />
    </main>
  </DesignStage>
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
  background-image: url('/icons/check.svg');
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
</style>

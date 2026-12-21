<script setup lang="ts">
import { ref } from 'vue'
import { useAssetUrl } from '~/utils/assets'

const emit = defineEmits<{
  submit: [text: string]
}>()

const editor = ref<HTMLElement | null>(null)
const text = ref('')
const assetUrl = useAssetUrl()

function updateText() {
  text.value = editor.value?.innerText.replace(/\u00a0/g, ' ').trim() ?? ''
}

function submit() {
  updateText()
  if (!text.value) {
    editor.value?.focus()
    return
  }
  emit('submit', text.value)
  text.value = ''
  if (editor.value) editor.value.innerHTML = ''
}
</script>

<template>
  <form class="editor-panel" @submit.prevent="submit">
    <span class="editor-panel__avatar" aria-hidden="true" />

    <img
      class="editor-panel__toolbar"
      :src="assetUrl('images/editor-toolbar.png')"
      width="1036"
      height="93"
      alt=""
      aria-hidden="true"
      draggable="false"
    >

    <div
      ref="editor"
      class="editor-panel__input"
      contenteditable="true"
      role="textbox"
      aria-label="Текст ответа"
      aria-multiline="true"
      spellcheck="true"
      @input="updateText"
    />

    <button class="editor-panel__submit" type="submit">
      <span class="editor-panel__submit-label">Добавить ответ</span>
    </button>
  </form>
</template>

<style scoped lang="scss">
.editor-panel {
  position: absolute;
  top: 776px;
  left: 380px;
  width: 1220px;
  height: 284px;
  border-radius: 10px;
  background: var(--white);
  box-shadow: inset 0 0 0 1px var(--border);
}

.editor-panel__avatar {
  position: absolute;
  top: 20px;
  left: 20px;
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 25px;
  background: var(--green-pale);
}

.editor-panel__toolbar {
  position: absolute;
  z-index: 0;
  top: 20px;
  left: 64px;
  display: block;
  width: 1036px;
  height: 93px;
  max-width: none;
  pointer-events: none;
  user-select: none;
}

.editor-panel:focus-within .editor-panel__toolbar {
  // В исходном PNG ниже панели нарисован статичный курсор. На время ввода
  // скрываем его и показываем настоящую каретку contenteditable.
  clip-path: inset(0 0 15px 0);
}

.editor-panel__input {
  position: absolute;
  z-index: 1;
  top: 20px;
  left: 64px;
  display: block;
  width: 1036px;
  height: 212px;
  padding-top: 80px;
  overflow: auto;
  outline: none;
  color: var(--ink);
  font-family: var(--font-main);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  white-space: pre-wrap;
  overflow-wrap: break-word;
  scrollbar-width: none;
}

.editor-panel__input::-webkit-scrollbar {
  display: none;
}

.editor-panel__submit {
  position: absolute;
  z-index: 2;
  top: 232px;
  left: 1063px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 137px;
  height: 32px;
  border-radius: 5px;
  background: var(--green);
  color: var(--white);
  font-family: var(--font-main);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  white-space: nowrap;
}

.editor-panel__submit:hover {
  background: #439779;
}

.editor-panel__submit-label {
  display: block;
  transform: translateY(1px);
}
</style>

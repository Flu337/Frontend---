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
  <form class="m-editor" @submit.prevent="submit">
    <div class="m-editor__head">
      <span class="m-editor__avatar" aria-hidden="true" />
      <span class="m-editor__hint">Текст ответа</span>
    </div>

    <div class="m-editor__tools" aria-label="Панель форматирования из макета">
      <img
        :src="assetUrl('images/editor-toolbar.png')"
        width="1036"
        height="93"
        alt=""
        aria-hidden="true"
        draggable="false"
      >
    </div>

    <div
      ref="editor"
      class="m-editor__input"
      contenteditable="true"
      role="textbox"
      aria-label="Текст ответа"
      aria-multiline="true"
      spellcheck="true"
      @input="updateText"
    />

    <button class="m-editor__submit" type="submit">Добавить ответ</button>
  </form>
</template>

<style scoped lang="scss">
.m-editor {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  margin-top: 20px;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--white);
}

.m-editor__head {
  display: flex;
  align-items: center;
  column-gap: 12px;
  margin-bottom: 6px;
}

.m-editor__avatar {
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 25px;
  background: var(--green-pale);
}

.m-editor__hint {
  color: #6a6a6a;
  font-size: 14px;
  line-height: 16px;
}

.m-editor__tools {
  width: 100%;
  margin: 0 -14px;
  padding: 0 14px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: #bddad0 transparent;
}

.m-editor__tools img {
  display: block;
  width: 1036px;
  max-width: none;
  height: 93px;
  user-select: none;
}

.m-editor__input {
  width: 100%;
  min-height: 132px;
  padding: 8px 4px;
  overflow: auto;
  outline: none;
  color: var(--ink);
  font-family: var(--font-main);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  overflow-wrap: break-word;
  white-space: pre-wrap;
}

.m-editor__submit {
  align-self: flex-end;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 137px;
  height: 36px;
  padding: 0 16px;
  border-radius: 5px;
  background: var(--green);
  color: var(--white);
  font-family: var(--font-main);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  white-space: nowrap;
}
</style>

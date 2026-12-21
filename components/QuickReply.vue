<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    expandOnFocus?: boolean
  }>(),
  {
    expandOnFocus: true,
  },
)

const text = defineModel<string>('text', { default: '' })

const emit = defineEmits<{
  expand: []
  submit: []
}>()

function expand() {
  if (props.expandOnFocus) emit('expand')
}

function submit() {
  if (!text.value.trim()) {
    emit('expand')
    return
  }
  emit('submit')
}
</script>

<template>
  <form class="quick-reply" @submit.prevent="submit">
    <span class="quick-reply__avatar" aria-hidden="true" />
    <input
      v-model="text"
      class="quick-reply__input"
      type="text"
      aria-label="Добавить ответ"
      autocomplete="off"
      @focus="expand"
      @click="expand"
    >
    <button class="quick-reply__submit" type="submit">
      <span class="quick-reply__submit-label">Добавить ответ</span>
    </button>
  </form>
</template>

<style scoped lang="scss">
.quick-reply {
  position: absolute;
  top: 987px;
  left: 380px;
  display: flex;
  align-items: center;
  column-gap: 10.5px;
  width: 1220px;
  height: 73px;
  padding: 0 19px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--white);
}

.quick-reply__avatar {
  display: block;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 25px;
  background: var(--green-pale);
}

.quick-reply__input {
  display: block;
  flex: none;
  width: 990px;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 5px;
  outline: none;
  background: var(--green-pale);
  color: var(--ink);
  font-family: var(--font-main);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  cursor: text;
}

.quick-reply__submit {
  display: inline-flex;
  flex: none;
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

.quick-reply__submit:hover {
  background: #439779;
}

.quick-reply__submit-label {
  display: block;
  transform: translateY(1px);
}
</style>

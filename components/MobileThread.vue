<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import {
  FORUM_AUTHOR,
  TASK_TITLE,
  threadReplyDate,
  threadReplyParagraphs,
  threadRootDate,
  threadRootParagraphs,
} from '~/data/content'
import { useAssetUrl } from '~/utils/assets'

const props = defineProps<{
  mode: 'quick' | 'editor'
}>()

interface MobileReply {
  id: string | number
  paragraphs: string[]
  date: string
}

const extraReplies = ref<MobileReply[]>([])
const assetUrl = useAssetUrl()

const replies = computed<MobileReply[]>(() => {
  const count = props.mode === 'quick' ? 3 : 2
  const initial = Array.from({ length: count }, (_, index) => ({
    id: `mobile-base-${index}`,
    paragraphs: threadReplyParagraphs,
    date: threadReplyDate,
  }))
  return [...initial, ...extraReplies.value]
})

function expandEditor() {
  navigateTo('/forum/topic-editor')
}

async function addReply(text: string) {
  const paragraphs = text
    .split(/\n+/)
    .map((part) => part.trim())
    .filter(Boolean)
  if (!paragraphs.length) return

  extraReplies.value.push({
    id: `mobile-local-${Date.now()}`,
    paragraphs,
    date: threadReplyDate,
  })
  await nextTick()
}
</script>

<template>
  <section class="m-thread" aria-labelledby="mobile-thread-title">
    <header class="m-thread__header">
      <h1 id="mobile-thread-title" class="m-thread__title">{{ TASK_TITLE }}</h1>
      <NuxtLink class="m-thread__back" to="/forum">Вернуться</NuxtLink>
    </header>

    <article class="m-thread__root">
      <header class="m-post-header">
        <span class="m-post-header__avatar" aria-hidden="true" />
        <span class="m-post-header__author">{{ FORUM_AUTHOR }}</span>
        <span class="m-post-header__date">{{ threadRootDate }}</span>
      </header>
      <div class="m-post-body">
        <p v-for="(paragraph, index) in threadRootParagraphs" :key="index">{{ paragraph }}</p>
      </div>
    </article>

    <div class="m-thread__replies">
      <article
        v-for="(reply, index) in replies"
        :key="reply.id"
        class="m-thread__reply"
        :class="{ 'm-thread__reply--indented': index > 0 }"
      >
        <img
          v-if="index === 0"
          class="m-thread__arrow"
          :src="assetUrl('icons/reply-arrow.svg')"
          width="20"
          height="20"
          alt=""
          aria-hidden="true"
        >
        <div class="m-thread__reply-content">
          <header class="m-post-header">
            <span class="m-post-header__avatar" aria-hidden="true" />
            <span class="m-post-header__author">{{ FORUM_AUTHOR }}</span>
            <span class="m-post-header__date">{{ reply.date }}</span>
          </header>
          <div class="m-post-body">
            <p v-for="(paragraph, paragraphIndex) in reply.paragraphs" :key="paragraphIndex">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </article>
    </div>

    <form v-if="props.mode === 'quick'" class="m-quick-reply" @submit.prevent="expandEditor">
      <span class="m-quick-reply__avatar" aria-hidden="true" />
      <input
        class="m-quick-reply__input"
        type="text"
        readonly
        aria-label="Добавить ответ"
        placeholder="Добавить ответ"
        @focus="expandEditor"
      >
      <button class="m-quick-reply__submit" type="submit">Добавить ответ</button>
    </form>

    <MobileEditor v-else @submit="addReply" />
  </section>
</template>

<style scoped lang="scss">
.m-thread {
  width: 100%;
  color: var(--ink);
}

.m-thread__header {
  margin-bottom: 20px;
}

.m-thread__title {
  color: var(--ink);
  font-size: 22px;
  font-weight: 600;
  line-height: 28px;
  overflow-wrap: anywhere;
}

.m-thread__back {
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

.m-post-header {
  display: flex;
  align-items: center;
  column-gap: 12px;
  min-height: 34px;
  min-width: 0;
}

.m-post-header__avatar {
  display: block;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 25px;
  background: var(--green-pale);
}

.m-post-header__author {
  display: block;
  color: var(--ink);
  font-size: 16px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
}

.m-post-header__date {
  display: block;
  margin-left: auto;
  color: var(--ink);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.m-post-body {
  display: flex;
  flex-direction: column;
  row-gap: 14px;
  margin-top: 14px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  overflow-wrap: anywhere;
}

.m-thread__replies {
  display: flex;
  flex-direction: column;
  row-gap: 24px;
  margin-top: 24px;
}

.m-thread__reply {
  display: flex;
  align-items: flex-start;
  column-gap: 8px;
  width: 100%;
}

.m-thread__reply--indented {
  padding-left: 28px;
}

.m-thread__arrow {
  display: block;
  flex: none;
  width: 20px;
  height: 20px;
  pointer-events: none;
}

.m-thread__reply-content {
  flex: 1;
  min-width: 0;
}

.m-quick-reply {
  display: flex;
  align-items: center;
  column-gap: 8px;
  width: 100%;
  margin-top: 24px;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--white);
}

.m-quick-reply__avatar {
  display: block;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 25px;
  background: var(--green-pale);
}

.m-quick-reply__input {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 10px;
  border-radius: 5px;
  outline: none;
  background: var(--green-pale);
  color: var(--ink);
  font-size: 14px;
  line-height: 16px;
  cursor: text;
}

.m-quick-reply__input::placeholder {
  color: transparent;
}

.m-quick-reply__submit {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 137px;
  height: 36px;
  border-radius: 5px;
  background: var(--green);
  color: var(--white);
  font-size: 14px;
  line-height: 16px;
  white-space: nowrap;
}

@media (max-width: 420px) {
  .m-quick-reply__avatar {
    display: none;
  }
}
</style>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import {
  FORUM_AUTHOR,
  TASK_TITLE,
  threadReplyParagraphs,
} from '~/data/content'

const props = defineProps<{
  mode: 'quick' | 'editor'
}>()

interface RenderedReply {
  id: string | number
  paragraphs: string[]
  date?: string
}

const extraReplies = ref<RenderedReply[]>([])
const feed = ref<HTMLElement | null>(null)
const scrollTop = ref(0)
const maxScroll = ref(0)
const TRACK_HEIGHT = 834
const THUMB_HEIGHT = 175

const replies = computed<RenderedReply[]>(() => {
  const count = props.mode === 'quick' ? 3 : 2
  const initial = Array.from({ length: count }, (_, index) => ({
    id: `base-${index}`,
    paragraphs: threadReplyParagraphs,
  }))
  return [...initial, ...extraReplies.value]
})

const thumbOffset = computed(() => {
  if (maxScroll.value <= 0) return 0
  const progress = Math.min(1, Math.max(0, scrollTop.value / maxScroll.value))
  return progress * (TRACK_HEIGHT - THUMB_HEIGHT)
})

function updateScrollMetrics() {
  const element = feed.value
  if (!element) return
  scrollTop.value = element.scrollTop
  maxScroll.value = Math.max(0, element.scrollHeight - element.clientHeight)
}

function expandEditor() {
  navigateTo('/forum/topic-editor')
}

function addReply(text: string) {
  const paragraphs = text
    .split(/\n+/)
    .map((part) => part.trim())
    .filter(Boolean)
  if (!paragraphs.length) return

  extraReplies.value.push({
    id: `local-${Date.now()}`,
    paragraphs,
    date: '19 января 16:15',
  })
  scrollTop.value = 0
  nextTick(() => {
    if (!feed.value) return
    feed.value.scrollTop = feed.value.scrollHeight
    updateScrollMetrics()
  })
}

onMounted(() => {
  nextTick(updateScrollMetrics)
})
</script>

<template>
  <main class="forum-topic">
    <PageBackHeader :title="TASK_TITLE" back-to="/forum" />

    <div
      ref="feed"
      class="thread-feed"
      :class="`thread-feed--${props.mode}`"
      role="feed"
      :aria-label="`Сообщения темы. Автор: ${FORUM_AUTHOR}`"
      tabindex="0"
      @scroll.passive="updateScrollMetrics"
    >
      <ThreadPost variant="root" />
      <ThreadPost
        v-for="(reply, index) in replies"
        :key="reply.id"
        :variant="index === 0 ? 'replyFirst' : 'replyIndented'"
        :paragraphs="reply.paragraphs"
        :date="reply.date"
      />
    </div>

    <div class="thread-scrollbar" aria-hidden="true">
      <span class="thread-scrollbar__thumb" :style="{ transform: `translateY(${thumbOffset}px)` }" />
    </div>

    <QuickReply v-if="props.mode === 'quick'" @expand="expandEditor" />
    <EditorPanel v-else @submit="addReply" />
  </main>
</template>

<style scoped lang="scss">
.forum-topic {
  position: absolute;
  inset: 0;
}

.thread-feed {
  position: absolute;
  top: 133px;
  left: 380px;
  display: flex;
  flex-direction: column;
  row-gap: 25px;
  width: 1220px;
  overflow-x: hidden;
  overflow-y: auto;
  outline: none;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.thread-feed::-webkit-scrollbar {
  display: none;
}

.thread-feed--quick {
  height: 834px;
}

.thread-feed--editor {
  height: 623px;
}

.forum-topic :deep(.back-header__title) {
  transform: translateY(1px);
}

.thread-scrollbar {
  position: absolute;
  top: 133px;
  left: 1620px;
  width: 6px;
  height: 834px;
  pointer-events: none;
}

.thread-scrollbar__thumb {
  display: block;
  width: 6px;
  height: 175px;
  border-radius: 10px;
  background: var(--green);
}
</style>

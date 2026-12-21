<script setup lang="ts">
import {
  FORUM_AUTHOR,
  threadReplyDate,
  threadReplyParagraphs,
  threadRootDate,
  threadRootParagraphs,
} from '~/data/content'
import { useAssetUrl } from '~/utils/assets'

const props = withDefaults(
  defineProps<{
    variant?: 'root' | 'reply' | 'replyFirst' | 'replyIndented'
    paragraphs?: string[]
    date?: string
  }>(),
  {
    variant: 'root',
    paragraphs: undefined,
    date: undefined,
  },
)

const content = computed(() => {
  if (props.paragraphs) return props.paragraphs
  return props.variant === 'root' ? threadRootParagraphs : threadReplyParagraphs
})
const assetUrl = useAssetUrl()

const timestamp = computed(() => {
  if (props.date) return props.date
  return props.variant === 'root' ? threadRootDate : threadReplyDate
})
</script>

<template>
  <article
    v-if="props.variant === 'root'"
    class="thread-post thread-post--root"
  >
    <header class="thread-post__header">
      <div class="thread-post__identity">
        <span class="thread-post__avatar" aria-hidden="true" />
        <span class="thread-post__author">{{ FORUM_AUTHOR }}</span>
      </div>
      <span class="thread-post__date">{{ timestamp }}</span>
    </header>
    <div class="thread-post__body">
      <p v-for="(paragraph, index) in content" :key="index">{{ paragraph }}</p>
    </div>
  </article>

  <article
    v-else
    class="thread-post thread-reply"
    :class="{ 'thread-reply--indented': props.variant === 'replyIndented' }"
  >
    <img
      v-if="props.variant === 'replyFirst'"
      class="thread-reply__arrow"
      :src="assetUrl('icons/reply-arrow.svg')"
      width="20"
      height="20"
      alt=""
      aria-hidden="true"
    >
    <div class="thread-reply__content">
      <header class="thread-post__header">
        <div class="thread-post__identity">
          <span class="thread-post__avatar" aria-hidden="true" />
          <span class="thread-post__author">{{ FORUM_AUTHOR }}</span>
        </div>
        <span class="thread-post__date">{{ timestamp }}</span>
      </header>
      <div class="thread-post__body">
        <p v-for="(paragraph, index) in content" :key="index">{{ paragraph }}</p>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
.thread-post--root {
  display: flex;
  flex: none;
  flex-direction: column;
  row-gap: 20px;
  width: 1220px;
}

.thread-post__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 34px;
}

.thread-post__identity {
  display: flex;
  align-items: center;
  column-gap: 20px;
  height: 34px;
}

.thread-post__avatar {
  display: block;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 25px;
  background: var(--green-pale);
}

.thread-post__author,
.thread-post__date {
  display: block;
  height: 20px;
  color: var(--ink);
  font-size: 16px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
}

.thread-post__date {
  flex: none;
  width: 121px;
  text-align: left;
}

.thread-post__body {
  display: flex;
  flex-direction: column;
  row-gap: 20px;
  width: 100%;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  transform: translateY(1px);
}

.thread-post__body p {
  width: 100%;
}

.thread-reply {
  display: flex;
  flex: none;
  align-items: flex-start;
  column-gap: 10px;
  width: 1220px;
}

.thread-reply--indented {
  padding-left: 34px;
}

.thread-reply__arrow {
  display: block;
  flex: none;
  width: 20px;
  height: 20px;
  pointer-events: none;
}

.thread-reply__content {
  display: flex;
  flex: none;
  flex-direction: column;
  row-gap: 20px;
  width: 1186px;
}
</style>

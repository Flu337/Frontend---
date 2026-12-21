<script setup lang="ts">
import {
  FORUM_AUTHOR,
  LOREM_SECONDARY,
  forumExcerptLines,
  forumDate,
  type ForumCardData,
} from '~/data/content'

const props = defineProps<{
  card: ForumCardData
}>()
</script>

<template>
  <NuxtLink
    class="forum-card"
    :to="{ path: '/forum/topic', query: { card: String(props.card.id) } }"
  >
    <div class="forum-card__head">
      <h2
        class="forum-card__title"
        :class="{ 'forum-card__title--single': props.card.maxLines === 1 }"
      >
        {{ props.card.title }}
      </h2>
      <span class="forum-card__date">{{ forumDate }}</span>
    </div>

    <div class="forum-card__meta">
      <span class="forum-card__author">{{ FORUM_AUTHOR }}</span>
      <div class="forum-card__summary">
        <p class="forum-card__excerpt" :aria-label="LOREM_SECONDARY">
          <span
            v-for="(line, index) in forumExcerptLines"
            :key="index"
            class="forum-card__excerpt-line"
          >
            {{ line }}
          </span>
        </p>
        <span class="forum-card__more">Подробнее</span>
      </div>
    </div>
  </NuxtLink>
</template>

<style scoped lang="scss">
.forum-card {
  position: relative;
  display: block;
  width: 461px;
  height: 165px;
  border-radius: 10px;
  background: rgba(218, 234, 225, 0.5);
  color: var(--ink);
  text-decoration: none;
}

.forum-card__head {
  position: absolute;
  top: 20px;
  left: 20px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  width: 421px;
  height: 38px;
}

.forum-card__title {
  display: -webkit-box;
  flex: none;
  width: 279px;
  height: 38px;
  overflow: hidden;
  color: var(--ink);
  font-size: 16px;
  font-weight: 600;
  line-height: 19px;
  text-overflow: ellipsis;
  overflow-wrap: normal;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.forum-card__title--single {
  display: block;
  white-space: nowrap;
  text-overflow: ellipsis;
  -webkit-line-clamp: initial;
  line-clamp: initial;
}

.forum-card__date {
  display: block;
  flex: none;
  width: 124px;
  height: 19px;
  color: var(--ink);
  font-size: 16px;
  font-weight: 400;
  line-height: 19px;
  white-space: nowrap;
}

.forum-card__meta {
  position: absolute;
  top: 68px;
  left: 20px;
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  width: 421px;
  height: 77px;
}

.forum-card__author {
  display: block;
  width: max-content;
  height: 16px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  white-space: nowrap;
  transform: translateY(1px);
}

.forum-card__summary {
  display: flex;
  flex-direction: column;
  width: 421px;
  height: 51px;
}

.forum-card__excerpt {
  display: block;
  width: 421px;
  height: 36px;
  overflow: hidden;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  transform: translateY(1px);
}

.forum-card__excerpt-line {
  display: block;
  width: 421px;
  height: 16px;
  overflow: hidden;
  white-space: nowrap;
}

.forum-card__more {
  display: block;
  width: max-content;
  height: 15px;
  color: var(--green-link);
  font-family: var(--font-link);
  font-size: 12px;
  font-weight: 400;
  line-height: 15px;
  letter-spacing: -0.01em;
  text-decoration: underline;
}

.forum-card:hover .forum-card__more {
  color: var(--green);
}
</style>

<script setup lang="ts">
import {
  FORUM_AUTHOR,
  LOREM_SECONDARY,
  forumDate,
  type ForumCardData,
} from '~/data/content'

const props = defineProps<{
  card: ForumCardData
}>()
</script>

<template>
  <NuxtLink
    class="m-forum-card"
    :to="{ path: '/forum/topic', query: { card: String(props.card.id) } }"
  >
    <div class="m-forum-card__head">
      <h2 class="m-forum-card__title">{{ props.card.title }}</h2>
      <span class="m-forum-card__date">{{ forumDate }}</span>
    </div>
    <span class="m-forum-card__author">{{ FORUM_AUTHOR }}</span>
    <p class="m-forum-card__excerpt">{{ LOREM_SECONDARY }}</p>
    <span class="m-forum-card__more">Подробнее</span>
  </NuxtLink>
</template>

<style scoped lang="scss">
.m-forum-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: 10px;
  width: 100%;
  height: 100%;
  padding: 18px 16px;
  border-radius: 10px;
  background: var(--green-forum);
  color: var(--ink);
}

.m-forum-card__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
  width: 100%;
}

.m-forum-card__title {
  flex: 1 1 210px;
  min-width: 0;
  color: var(--ink);
  font-size: 17px;
  font-weight: 600;
  line-height: 23px;
  overflow-wrap: anywhere;
}

.m-forum-card__date {
  flex: none;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  white-space: nowrap;
}

.m-forum-card__author {
  display: block;
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
}

.m-forum-card__excerpt {
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
}

.m-forum-card__more {
  display: inline-block;
  color: #6aa792;
  font-family: var(--font-link);
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.01em;
  text-decoration: underline;
}

@media (min-width: 700px) {
  .m-forum-card {
    padding: 20px;
  }
}
</style>

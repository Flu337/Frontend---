<script setup lang="ts">
import { forumCards } from '~/data/content'

useHead({ title: 'Форум — Medical School' })
</script>

<template>
  <DesignStage>
    <AppSidebar />

    <main class="forum">
      <div class="forum__sheet">
        <h1 class="forum__title">Форум</h1>
        <div class="forum__grid" aria-label="Темы форума">
          <ForumCard v-for="card in forumCards" :key="card.id" :card="card" />
        </div>
      </div>
      <div class="forum__scrollbar" aria-hidden="true" />
    </main>
  </DesignStage>

  <MobileShell>
    <section class="m-forum" aria-labelledby="m-forum-title">
      <h1 id="m-forum-title" class="m-forum__title">Форум</h1>
      <div class="m-forum__grid">
        <MobileForumCard v-for="card in forumCards" :key="card.id" :card="card" />
      </div>
    </section>
  </MobileShell>
</template>

<style scoped lang="scss">
.forum {
  position: absolute;
  inset: 0;
}

.forum__sheet {
  position: absolute;
  top: 44px;
  left: 380px;
  width: 1449px;
  height: 992px;
  overflow: hidden;
}

.forum__title {
  position: absolute;
  top: 0;
  left: 0;
  width: max-content;
  height: 23px;
  color: var(--ink);
  font-size: 20px;
  font-weight: 600;
  line-height: 23px;
  white-space: nowrap;
}

.forum__grid {
  position: absolute;
  top: 43px;
  left: 0;
  display: grid;
  grid-template-columns: repeat(3, 461px);
  grid-auto-rows: 165px;
  column-gap: 33px;
  row-gap: 32px;
  width: 1449px;
}

.forum__scrollbar {
  position: absolute;
  top: 87px;
  left: 1849px;
  width: 6px;
  height: 175px;
  border-radius: 10px;
  background: var(--green);
}

.m-forum__title {
  margin-bottom: 16px;
  color: var(--ink);
  font-size: 24px;
  font-weight: 600;
  line-height: 30px;
}

.m-forum__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 310px), 1fr));
  gap: 12px;
}

@media (min-width: 700px) {
  .m-forum__grid {
    gap: 16px;
  }
}
</style>

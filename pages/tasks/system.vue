<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  LOREM_SECONDARY,
  systemCellX,
  systemHeaderX,
  systemHeaders,
  systemRows,
} from '~/data/content'
import { useAssetUrl } from '~/utils/assets'

useHead({ title: 'Состояние системы — Medical School' })
const assetUrl = useAssetUrl()

const query = ref('')
const sortDirection = ref<'asc' | 'desc'>('asc')
const onlyErrors = ref(false)

const visibleRows = computed(() => {
  const needle = query.value.trim().toLocaleLowerCase('ru-RU')
  const filtered = systemRows.filter((row) => {
    if (onlyErrors.value && row.cells[4] === 'Принято') return false
    return !needle || row.cells.some((cell) => cell.toLocaleLowerCase('ru-RU').includes(needle))
  })
  return sortDirection.value === 'desc' ? [...filtered].reverse() : filtered
})
</script>

<template>
  <DesignStage>
    <AppSidebar />

    <main class="system">
      <SectionHeading
        class="system__heading"
        title="Состояние системы"
        :description="LOREM_SECONDARY"
        :width="739"
      />

      <div class="system__highlight" aria-hidden="true" />

      <div class="system__table" role="table" aria-label="Состояние системы">
        <div class="system__head" role="row">
          <span
            v-for="(header, column) in systemHeaders"
            :key="header"
            class="system__header-cell"
            role="columnheader"
            :style="{ left: `${systemHeaderX[column]}px` }"
          >
            {{ header }}
          </span>
        </div>

        <div class="system__rows" role="rowgroup">
          <div
            v-for="(row, rowIndex) in visibleRows"
            :key="`${row.cells[2]}-${row.cells[4]}-${rowIndex}`"
            class="system__row"
            role="row"
          >
            <span
              v-for="(cell, column) in row.cells"
              :key="column"
              class="system__cell"
              role="cell"
              :style="{ left: `${systemCellX(column, cell)}px` }"
            >
              {{ cell }}
            </span>
          </div>
        </div>
      </div>

      <SearchSortControls
        v-model:query="query"
        variant="system"
        :sort-direction="sortDirection"
        :filter-active="onlyErrors"
        @toggle-filter="onlyErrors = !onlyErrors"
        @toggle-sort="sortDirection = sortDirection === 'asc' ? 'desc' : 'asc'"
      />

      <div class="system__scrollbar" aria-hidden="true" />
    </main>
  </DesignStage>

  <MobileShell>
    <section class="m-list" aria-labelledby="m-system-title">
      <header class="m-heading">
        <h1 id="m-system-title" class="m-heading__title">Состояние системы</h1>
        <span class="m-heading__accent" aria-hidden="true" />
        <p class="m-heading__description">{{ LOREM_SECONDARY }}</p>
      </header>

      <div class="m-toolbar">
        <label class="m-search">
          <img :src="assetUrl('icons/search.svg')" width="18" height="18" alt="">
          <input
            v-model="query"
            type="text"
            role="searchbox"
            placeholder="Поиск"
            aria-label="Поиск по состояниям системы"
            autocomplete="off"
          >
        </label>
        <button
          class="m-toolbar__button"
          :class="{ 'is-active': onlyErrors }"
          type="button"
          :aria-pressed="onlyErrors"
          aria-label="Показать только ошибки"
          @click="onlyErrors = !onlyErrors"
        >
          <img :src="assetUrl('icons/filter.svg')" width="24" height="24" alt="">
        </button>
        <button class="m-toolbar__sort" type="button" @click="sortDirection = sortDirection === 'asc' ? 'desc' : 'asc'">
          <span>Тема</span>
          <img
            :src="assetUrl('icons/chevron-down.svg')"
            width="18"
            height="18"
            alt=""
            :class="{ 'is-rotated': sortDirection === 'desc' }"
          >
        </button>
      </div>

      <p v-if="!visibleRows.length" class="m-empty" role="status">Ничего не найдено</p>

      <div v-else class="m-cards">
        <article v-for="(row, rowIndex) in visibleRows" :key="`${row.cells[2]}-${row.cells[4]}-${rowIndex}`" class="m-data-card">
          <div class="m-data-card__head">
            <span class="m-data-card__id">№ {{ row.cells[2] }}</span>
            <span class="m-data-card__status" :class="{ 'is-success': row.cells[4] === 'Принято' }">
              {{ row.cells[4] }}
            </span>
          </div>
          <h2 class="m-data-card__title">{{ row.cells[3] }}</h2>
          <dl class="m-data-card__facts">
            <div><dt>Дата</dt><dd>{{ row.cells[1] }}</dd></div>
            <div><dt>№ Задачи</dt><dd>{{ row.cells[2] }}</dd></div>
            <div><dt>Автор решения</dt><dd>{{ row.cells[3] }}</dd></div>
            <div><dt>ID</dt><dd>{{ row.cells[0] }}</dd></div>
          </dl>
        </article>
      </div>
    </section>
  </MobileShell>
</template>

<style scoped lang="scss">
.system {
  position: absolute;
  inset: 0;
}

.system__heading {
  position: absolute;
  top: 44px;
  left: 380px;
}

.system__highlight {
  position: absolute;
  top: 191px;
  left: 380px;
  width: 1220px;
  height: 36px;
  border-radius: 5px;
  background: var(--green-pale);
}

.system__table {
  position: absolute;
  inset: 0;
  color: var(--black);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
}

.system__head {
  position: absolute;
  top: 165px;
  left: 396px;
  width: 1135px;
  height: 16px;
  font-weight: 500;
  transform: translateY(1px);
}

.system__header-cell {
  position: absolute;
  top: 0;
  display: block;
  height: 16px;
  white-space: nowrap;
}

.system__rows {
  position: absolute;
  top: 201px;
  left: 396px;
  display: flex;
  flex-direction: column;
  row-gap: 25px;
  width: 1135px;
  height: 795px;
  overflow: hidden;
  transform: translateY(1px);
}

.system__row {
  position: relative;
  flex: none;
  width: 1135px;
  height: 16px;
}

.system__cell {
  position: absolute;
  top: 0;
  display: block;
  height: 16px;
  white-space: nowrap;
}

.system__scrollbar {
  position: absolute;
  top: 192px;
  left: 1610px;
  width: 6px;
  height: 175px;
  border-radius: 10px;
  background: var(--green);
}

.m-list {
  color: var(--ink);
}

.m-heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: 8px;
}

.m-heading__title {
  color: var(--ink);
  font-size: 24px;
  font-weight: 600;
  line-height: 30px;
}

.m-heading__accent {
  display: block;
  width: 57px;
  height: 4px;
  border-radius: 5px;
  background: var(--green);
}

.m-heading__description {
  color: var(--ink);
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
}

.m-toolbar {
  display: flex;
  align-items: center;
  column-gap: 8px;
  margin-top: 16px;
}

.m-search {
  display: flex;
  flex: 1;
  align-items: center;
  column-gap: 8px;
  min-width: 0;
  height: 40px;
  padding: 0 12px;
  border-radius: 5px;
  background: var(--green-pale);
}

.m-search img {
  flex: none;
  width: 18px;
  height: 18px;
}

.m-search input {
  width: 100%;
  min-width: 0;
  height: 36px;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ink);
  font-size: 14px;
  line-height: 18px;
  letter-spacing: -0.01em;
}

.m-search input::placeholder {
  color: var(--muted);
  opacity: 1;
}

.m-toolbar__button,
.m-toolbar__sort {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: 40px;
  border-radius: 5px;
  background: var(--green-pale);
}

.m-toolbar__button {
  width: 40px;
}

.m-toolbar__button.is-active {
  background: #cfe6dc;
}

.m-toolbar__sort {
  column-gap: 8px;
  padding: 0 10px 0 12px;
  color: var(--ink);
  font-size: 14px;
  line-height: 16px;
  letter-spacing: -0.01em;
}

.m-toolbar__button img,
.m-toolbar__sort img {
  display: block;
  flex: none;
}

.m-toolbar__sort img.is-rotated {
  transform: rotate(180deg);
}

.m-empty {
  margin-top: 20px;
  padding: 18px 16px;
  border-radius: 10px;
  background: var(--green-pale);
  color: var(--ink);
  font-size: 14px;
  line-height: 20px;
}

.m-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));
  gap: 12px;
  margin-top: 16px;
}

.m-data-card {
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  min-width: 0;
  padding: 16px;
  border: 1px solid #dcece4;
  border-radius: 10px;
  background: #f9fcfb;
}

.m-data-card:first-child {
  border-color: transparent;
  background: var(--green-pale);
}

.m-data-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.m-data-card__id {
  display: inline-block;
  padding: 4px 7px;
  border-radius: 5px;
  background: #e1f0e9;
  color: #347d67;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
}

.m-data-card__status {
  display: inline-block;
  color: #8a4e45;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
}

.m-data-card__status.is-success {
  color: #2f7861;
}

.m-data-card__title {
  color: var(--ink);
  font-size: 16px;
  font-weight: 600;
  line-height: 21px;
}

.m-data-card__facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 16px;
  margin: 4px 0 0;
  padding-top: 12px;
  border-top: 1px solid #dcece4;
}

.m-data-card__facts div {
  min-width: 0;
}

.m-data-card__facts dt {
  margin: 0 0 3px;
  color: #60786e;
  font-size: 12px;
  font-weight: 400;
  line-height: 15px;
}

.m-data-card__facts dd {
  min-height: 18px;
  margin: 0;
  color: var(--ink);
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  overflow-wrap: anywhere;
}
</style>

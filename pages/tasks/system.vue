<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  LOREM_SECONDARY,
  systemCellX,
  systemHeaderX,
  systemHeaders,
  systemRows,
} from '~/data/content'

useHead({ title: 'Состояние системы — Medical School' })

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
</style>

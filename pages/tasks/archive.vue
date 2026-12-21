<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  LOREM_SECONDARY,
  archiveColumnX,
  archiveHeaderColumnX,
  archiveHeaders,
  archiveRows,
  type ArchiveTaskRow,
} from '~/data/content'

useHead({ title: 'Архив задач — Medical School' })

const query = ref('')
const sortDirection = ref<'asc' | 'desc'>('asc')
const onlyWithoutReview = ref(false)

const visibleRows = computed(() => {
  const needle = query.value.trim().toLocaleLowerCase('ru-RU')
  const filtered = archiveRows.filter((row) => {
    if (onlyWithoutReview.value && row.cells[4] === 'Есть') return false
    return !needle || row.cells.some((cell) => cell.toLocaleLowerCase('ru-RU').includes(needle))
  })
  return sortDirection.value === 'desc' ? [...filtered].reverse() : filtered
})

function cellX(row: ArchiveTaskRow, column: number): number {
  return row.x?.[column] ?? archiveColumnX[column] ?? 0
}
</script>

<template>
  <DesignStage>
    <AppSidebar />

    <main class="archive">
      <SectionHeading
        class="archive__heading"
        title="Архив задач"
        :description="LOREM_SECONDARY"
        :width="739"
      />

      <div class="archive__highlight" aria-hidden="true" />

      <div class="archive__table" role="table" aria-label="Архив задач">
        <div class="archive__head" role="row">
          <span
            v-for="(header, column) in archiveHeaders"
            :key="header"
            class="archive__header-cell"
            role="columnheader"
            :style="{ left: `${archiveHeaderColumnX[column]}px` }"
          >
            {{ header }}
          </span>
        </div>

        <div class="archive__rows" role="rowgroup">
          <div
            v-for="(row, rowIndex) in visibleRows"
            :key="`${row.cells[1]}-${rowIndex}`"
            class="archive__row"
            role="row"
            :style="{ width: row === archiveRows[7] ? '1365px' : '1377px' }"
          >
            <span
              v-for="(cell, column) in row.cells"
              :key="column"
              class="archive__cell"
              role="cell"
              :style="{ left: `${cellX(row, column)}px` }"
            >
              <NuxtLink
                v-if="column === 2 && cell"
                class="archive__task-link"
                to="/tasks/task"
              >
                {{ cell }}
              </NuxtLink>
              <template v-else>{{ cell }}</template>
            </span>
          </div>
        </div>
      </div>

      <SearchSortControls
        v-model:query="query"
        variant="archive"
        :sort-direction="sortDirection"
        :filter-active="onlyWithoutReview"
        @toggle-filter="onlyWithoutReview = !onlyWithoutReview"
        @toggle-sort="sortDirection = sortDirection === 'asc' ? 'desc' : 'asc'"
      />

      <div class="archive__scrollbar" aria-hidden="true" />
    </main>
  </DesignStage>
</template>

<style scoped lang="scss">
.archive {
  position: absolute;
  inset: 0;
}

.archive__heading {
  position: absolute;
  top: 44px;
  left: 380px;
}

.archive__highlight {
  position: absolute;
  top: 191.29px;
  left: 380px;
  width: 1437px;
  height: 36.29px;
  border-radius: 5px;
  background: var(--green-pale);
}

.archive__table {
  position: absolute;
  inset: 0;
  color: var(--black);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
}

.archive__head {
  position: absolute;
  top: 165px;
  left: 396px;
  width: 1377px;
  height: 16px;
  font-weight: 500;
  transform: translateY(1px);
}

.archive__header-cell {
  position: absolute;
  top: 0;
  display: block;
  height: 16px;
  white-space: nowrap;
}

.archive__rows {
  position: absolute;
  top: 201.37px;
  left: 396px;
  display: flex;
  flex-direction: column;
  row-gap: 25px;
  width: 1377px;
  height: 834.63px;
  overflow: hidden;
  transform: translateY(1px);
}

.archive__row {
  position: relative;
  flex: none;
  height: 16px;
}

.archive__cell {
  position: absolute;
  top: 0;
  display: block;
  height: 16px;
  white-space: nowrap;
}

.archive__task-link {
  display: inline;
  color: inherit;
}

.archive__task-link:hover,
.archive__task-link:focus-visible {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.archive__scrollbar {
  position: absolute;
  top: 192px;
  left: 1828px;
  width: 6px;
  height: 175px;
  border-radius: 10px;
  background: var(--green);
}
</style>

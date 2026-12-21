<script setup lang="ts">
import { useAssetUrl } from '~/utils/assets'

const props = withDefaults(
  defineProps<{
    variant: 'archive' | 'system'
    sortDirection?: 'asc' | 'desc'
    filterActive?: boolean
  }>(),
  {
    sortDirection: 'asc',
    filterActive: false,
  },
)

const query = defineModel<string>('query', { default: '' })
const assetUrl = useAssetUrl()

const emit = defineEmits<{
  toggleFilter: []
  toggleSort: []
}>()
</script>

<template>
  <div class="table-controls" :class="`table-controls--${props.variant}`">
    <label class="table-search">
      <img :src="assetUrl('icons/search.svg')" width="18" height="18" alt="" aria-hidden="true">
      <input
        v-model="query"
        class="table-search__input"
        type="text"
        role="searchbox"
        placeholder="Поиск"
        aria-label="Поиск по таблице"
        autocomplete="off"
        spellcheck="false"
      >
    </label>

    <div class="table-sort">
      <button
        class="table-sort__filter"
        :class="{ 'is-active': props.filterActive }"
        type="button"
        :aria-pressed="props.filterActive"
        :title="props.filterActive ? 'Сбросить фильтр' : 'Применить фильтр'"
        aria-label="Фильтр строк"
        @click="emit('toggleFilter')"
      >
        <img :src="assetUrl('icons/filter.svg')" width="24" height="24" alt="">
      </button>
      <button
        class="table-sort__label"
        type="button"
        :title="props.sortDirection === 'asc' ? 'Сортировать в обратном порядке' : 'Сортировать по возрастанию'"
        @click="emit('toggleSort')"
      >
        Тема
      </button>
      <button
        class="table-sort__chevron"
        type="button"
        :aria-label="props.sortDirection === 'asc' ? 'Сортировка по возрастанию' : 'Сортировка по убыванию'"
        :aria-pressed="props.sortDirection === 'desc'"
        @click="emit('toggleSort')"
      >
        <img
          :src="assetUrl('icons/chevron-down.svg')"
          width="18"
          height="18"
          alt=""
          :class="{ 'is-rotated': props.sortDirection === 'desc' }"
        >
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.table-controls {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.table-search {
  position: absolute;
  top: 105px;
  display: flex;
  align-items: center;
  column-gap: 11px;
  width: 214px;
  height: 18px;
  pointer-events: auto;
}

.table-controls--archive .table-search {
  left: 1386.06px;
}

.table-controls--system .table-search {
  left: 1152.06px;
}

.table-search img {
  flex: none;
  width: 18px;
  height: 18px;
}

.table-search__input {
  display: block;
  width: 170px;
  height: 18px;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ink);
  font-family: var(--font-main);
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
  letter-spacing: -0.01em;
}

.table-search__input::placeholder {
  color: var(--muted);
  opacity: 1;
}

.table-sort {
  position: absolute;
  top: 103px;
  width: 197.86px;
  height: 24px;
  pointer-events: auto;
}

.table-controls--archive .table-sort {
  left: 1619.04px;
}

.table-controls--system .table-sort {
  left: 1385.04px;
}

.table-sort__filter,
.table-sort__label,
.table-sort__chevron {
  position: absolute;
  display: block;
  padding: 0;
  border: 0;
  background: transparent;
}

.table-sort__filter {
  top: 0;
  left: 0;
  width: 24px;
  height: 24px;
  border-radius: 4px;
}

.table-sort__filter.is-active {
  background: var(--green-pale);
}

.table-sort__filter img {
  width: 24px;
  height: 24px;
}

.table-sort__label {
  top: 4px;
  color: var(--ink);
  font-family: var(--font-main);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.table-controls--archive .table-sort__label {
  left: 85.43px;
  width: 33px;
  height: 16px;
  transform: translateY(1px);
}

.table-controls--system .table-sort__label {
  top: 3.5px;
  left: 84.43px;
  width: 35px;
  height: 17px;
  line-height: 17px;
}

.table-sort__chevron {
  top: 3px;
  right: 0;
  width: 18px;
  height: 18px;
  border-radius: 4px;
}

.table-sort__chevron img {
  width: 18px;
  height: 18px;
}

.table-sort__chevron img.is-rotated {
  transform: rotate(180deg);
}
</style>

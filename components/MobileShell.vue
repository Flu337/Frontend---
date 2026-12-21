<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { PROFILE_NAME } from '~/data/content'
import { mobileSections } from '~/data/navigation'
import { useAssetUrl } from '~/utils/assets'

const open = ref(false)
const route = useRoute()
const fullName = useState('profile-full-name', () => PROFILE_NAME)
const draftName = ref('')
const editing = ref(false)
const nameInput = ref<HTMLInputElement | null>(null)
const assetUrl = useAssetUrl()

watch(
  () => route.fullPath,
  () => {
    open.value = false
    editing.value = false
  },
)

async function startEdit() {
  if (editing.value) return
  draftName.value = fullName.value
  editing.value = true
  await nextTick()
  nameInput.value?.focus()
  nameInput.value?.select()
}

function saveEdit() {
  if (!editing.value) return
  fullName.value = draftName.value.trim() || PROFILE_NAME
  editing.value = false
}

function onBlur() {
  if (editing.value) saveEdit()
}

function onEditButton() {
  if (editing.value) saveEdit()
  else startEdit()
}
</script>

<template>
  <div class="mobile-shell" @keydown.esc="open = false">
    <header class="mobile-header">
      <NuxtLink class="mobile-header__brand" to="/" aria-label="Medical School — на главную">
        <img :src="assetUrl('icons/logo-mark.svg')" width="32" height="32" alt="">
        <span>Medical School</span>
      </NuxtLink>
      <button
        class="mobile-header__toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-navigation"
        :aria-label="open ? 'Закрыть меню' : 'Открыть меню'"
        @click="open = !open"
      >
        <span class="mobile-header__bars" :class="{ 'is-open': open }" aria-hidden="true">
          <i /><i /><i />
        </span>
      </button>
    </header>

    <nav v-if="open" id="mobile-navigation" class="mobile-nav" aria-label="Навигация Medical School">
      <section class="mobile-nav__profile">
        <h2 class="mobile-nav__title mobile-nav__title--center">Профиль</h2>
        <div class="mobile-nav__identity">
          <span class="mobile-nav__avatar" aria-hidden="true" />
          <input
            v-if="editing"
            ref="nameInput"
            v-model="draftName"
            class="mobile-nav__name-input"
            type="text"
            aria-label="Имя профиля"
            maxlength="60"
            @keydown.enter.prevent="saveEdit"
            @keydown.esc.prevent="editing = false"
            @blur="onBlur"
          >
          <span v-else class="mobile-nav__name">{{ fullName }}</span>
          <span class="mobile-nav__level">Ур. 1</span>
        </div>
        <button class="mobile-nav__edit" type="button" @mousedown.prevent @click="onEditButton">
          {{ editing ? 'Сохранить' : 'Редактировать' }}
        </button>
      </section>

      <section v-for="section in mobileSections" :key="section.title" class="mobile-nav__section">
        <h2 class="mobile-nav__title">{{ section.title }}</h2>
        <div class="mobile-nav__links">
          <template v-for="item in section.items" :key="item.label">
            <NuxtLink v-if="item.to" class="mobile-nav__link" :to="item.to">{{ item.label }}</NuxtLink>
            <span v-else class="mobile-nav__link">{{ item.label }}</span>
          </template>
        </div>
      </section>
    </nav>

    <main class="mobile-main">
      <slot />
    </main>
  </div>
</template>

<style scoped lang="scss">
.mobile-shell {
  display: none;
  width: 100%;
  min-height: 100vh;
  padding: 12px 0 48px;
  background: var(--white);
}

.mobile-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: calc(100% - 32px);
  height: 64px;
  margin: 0 auto;
  padding: 0 12px 0 16px;
  border-radius: 10px;
  background: var(--green);
  color: var(--white);
}

.mobile-header__brand {
  display: flex;
  align-items: center;
  column-gap: 16px;
  min-width: 0;
  color: var(--white);
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  white-space: nowrap;
}

.mobile-header__brand img {
  flex: none;
  width: 32px;
  height: 32px;
}

.mobile-header__toggle {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.08);
}

.mobile-header__bars {
  position: relative;
  display: block;
  width: 20px;
  height: 16px;
}

.mobile-header__bars i {
  position: absolute;
  left: 0;
  display: block;
  width: 20px;
  height: 2px;
  border-radius: 2px;
  background: var(--white);
}

.mobile-header__bars i:nth-child(1) { top: 0; }
.mobile-header__bars i:nth-child(2) { top: 7px; }
.mobile-header__bars i:nth-child(3) { top: 14px; }

.mobile-header__bars.is-open i:nth-child(1) { top: 7px; transform: rotate(45deg); }
.mobile-header__bars.is-open i:nth-child(2) { opacity: 0; }
.mobile-header__bars.is-open i:nth-child(3) { top: 7px; transform: rotate(-45deg); }

.mobile-nav {
  display: flex;
  flex-direction: column;
  row-gap: 12px;
  width: calc(100% - 32px);
  margin: 12px auto 0;
  padding: 16px;
  border-radius: 10px;
  background: var(--green);
  color: var(--white);
}

.mobile-nav__profile,
.mobile-nav__section {
  min-width: 0;
  padding: 16px;
  border-radius: 8px;
  background: rgba(7, 63, 44, 0.14);
}

.mobile-nav__title {
  margin: 0 0 12px;
  color: var(--white);
  font-size: 16px;
  font-weight: 600;
  line-height: 19px;
}

.mobile-nav__title--center {
  text-align: center;
}

.mobile-nav__identity {
  display: flex;
  align-items: center;
  column-gap: 12px;
  min-height: 34px;
  margin-bottom: 14px;
}

.mobile-nav__avatar {
  display: block;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--white);
}

.mobile-nav__name,
.mobile-nav__name-input {
  flex: 1;
  min-width: 0;
  color: var(--white);
  font-size: 14px;
  font-weight: 400;
  line-height: 17px;
}

.mobile-nav__name-input {
  height: 34px;
  padding: 0 6px;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 5px;
  outline: none;
  background: rgba(255, 255, 255, 0.1);
}

.mobile-nav__level {
  flex: none;
  color: var(--white);
  font-size: 14px;
  line-height: 16px;
  white-space: nowrap;
}

.mobile-nav__edit {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 36px;
  border-radius: 5px;
  background: var(--green-button);
  color: var(--white);
  font-size: 14px;
  line-height: 16px;
}

.mobile-nav__links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
}

.mobile-nav__link {
  display: block;
  color: var(--white);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
}

.mobile-nav a.mobile-nav__link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.mobile-main {
  width: calc(100% - 32px);
  max-width: 900px;
  margin: 24px auto 0;
}

@media (max-width: 1099px) {
  .mobile-shell {
    display: block;
  }
}

@media (max-width: 380px) {
  .mobile-header__brand {
    column-gap: 10px;
    font-size: 16px;
  }
}
</style>

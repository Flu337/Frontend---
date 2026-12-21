<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { PROFILE_NAME } from '~/data/content'

interface MenuItem {
  label: string
  to?: string
}

const infoItems: MenuItem[] = [
  { label: 'О школе', to: '/' },
  { label: 'Правила' },
  { label: 'Форум', to: '/forum' },
  { label: 'Олимпиады' },
]

const taskItems: MenuItem[] = [
  { label: 'Архив задач', to: '/tasks/archive' },
  { label: 'Состояние системы', to: '/tasks/system' },
  { label: 'Рейтинг' },
  { label: 'Курсы' },
]

const methodItems: MenuItem[] = [
  { label: 'Новичкам' },
  { label: 'Статьи' },
  { label: 'Ссылки' },
  { label: 'Работа в системе' },
]

const fullName = useState('profile-full-name', () => PROFILE_NAME)
const draftName = ref('')
const editing = ref(false)
const nameInput = ref<HTMLInputElement | null>(null)

async function toggleProfileEdit() {
  if (editing.value) {
    fullName.value = draftName.value.trim() || PROFILE_NAME
    editing.value = false
    return
  }

  draftName.value = fullName.value
  editing.value = true
  await nextTick()
  nameInput.value?.focus()
  nameInput.value?.select()
}

function cancelProfileEdit() {
  editing.value = false
}
</script>

<template>
  <aside class="sidebar" aria-label="Навигация Medical School">
    <NuxtLink class="sidebar__logo" to="/" aria-label="Medical School — на главную">
      <img class="sidebar__logo-mark" src="/icons/logo-mark.svg" width="32" height="32" alt="">
      <span class="sidebar__brand">Medical School</span>
    </NuxtLink>

    <section class="sidebar__card sidebar__profile" aria-labelledby="profile-title">
      <h2 id="profile-title" class="card-title">Профиль</h2>
      <div class="profile__identity">
        <span class="profile__avatar" aria-hidden="true" />
        <input
          v-if="editing"
          ref="nameInput"
          v-model="draftName"
          class="profile__name-input"
          type="text"
          aria-label="Имя профиля"
          maxlength="60"
          @keydown.enter.prevent="toggleProfileEdit"
          @keydown.esc.prevent="cancelProfileEdit"
          @blur="toggleProfileEdit"
        >
        <span v-else class="profile__name">{{ fullName }}</span>
        <img class="profile__gem" src="/icons/xp-gem.svg" width="21" height="31" alt="">
        <span class="profile__level">Ур. 1</span>
      </div>
      <button class="profile__edit" type="button" @click="toggleProfileEdit">
        <span class="profile__edit-label">{{ editing ? 'Сохранить' : 'Редактировать' }}</span>
      </button>
    </section>

    <section class="sidebar__card sidebar__info" aria-labelledby="info-title">
      <h2 id="info-title" class="card-title">Информация</h2>
      <nav class="card-links" aria-label="Информация">
        <template v-for="item in infoItems" :key="item.label">
          <NuxtLink v-if="item.to" class="card-link" :to="item.to">{{ item.label }}</NuxtLink>
          <span v-else class="card-link">{{ item.label }}</span>
        </template>
      </nav>
    </section>

    <section class="sidebar__card sidebar__tasks" aria-labelledby="tasks-title">
      <h2 id="tasks-title" class="card-title">Задачник</h2>
      <nav class="card-links" aria-label="Задачник">
        <template v-for="item in taskItems" :key="item.label">
          <NuxtLink v-if="item.to" class="card-link" :to="item.to">{{ item.label }}</NuxtLink>
          <span v-else class="card-link">{{ item.label }}</span>
        </template>
      </nav>
    </section>

    <section class="sidebar__card sidebar__method" aria-labelledby="method-title">
      <h2 id="method-title" class="card-title">Методичка</h2>
      <nav class="card-links" aria-label="Методичка">
        <template v-for="item in methodItems" :key="item.label">
          <NuxtLink v-if="item.to" class="card-link" :to="item.to">{{ item.label }}</NuxtLink>
          <span v-else class="card-link">{{ item.label }}</span>
        </template>
      </nav>
    </section>
  </aside>
</template>

<style scoped lang="scss">
.sidebar {
  position: absolute;
  z-index: 5;
  top: 20px;
  left: 20px;
  width: 300px;
  height: 1040px;
  color: var(--white);
  font-family: var(--font-main);
}

.sidebar__logo {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 300px;
  height: 72px;
  overflow: hidden;
  border-radius: 10px;
  background: var(--green);
}

.sidebar__logo-mark {
  position: absolute;
  top: 20px;
  left: 20px;
  width: 32px;
  height: 32px;
}

.sidebar__brand {
  position: absolute;
  top: 24px;
  left: 81px;
  width: 138px;
  height: 24px;
  color: var(--white);
  font-size: 20px;
  font-weight: 600;
  line-height: 24px;
  white-space: nowrap;
  transform: translateY(-1px);
}

.sidebar__card {
  position: absolute;
  left: 0;
  width: 300px;
  overflow: hidden;
  border-radius: 10px;
  background: var(--green);
}

.sidebar__profile {
  top: 90px;
  height: 157px;
}

.sidebar__info {
  top: 265px;
  height: 324px;
}

.sidebar__tasks {
  top: 607px;
  height: 252px;
}

.sidebar__method {
  top: 877px;
  height: 163px;
}

.card-title {
  position: absolute;
  top: 20px;
  left: 20px;
  width: 260px;
  height: 19px;
  color: var(--white);
  font-size: 16px;
  font-weight: 600;
  line-height: 19px;
  text-align: center;
  white-space: nowrap;
}

.profile__identity {
  position: absolute;
  top: 55px;
  left: 20px;
  width: 260px;
  height: 34px;
}

.profile__avatar {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--white);
}

.profile__name {
  position: absolute;
  top: 0;
  left: 50px;
  display: block;
  width: 139px;
  height: 34px;
  overflow: hidden;
  color: var(--white);
  font-size: 14px;
  font-weight: 400;
  line-height: 17px;
  overflow-wrap: anywhere;
}

.profile__name-input {
  position: absolute;
  top: -2px;
  left: 48px;
  width: 142px;
  height: 34px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 0;
  outline: none;
  color: var(--white);
  font-size: 14px;
  line-height: 16px;
}

.profile__gem {
  position: absolute;
  top: 1.5px;
  left: 201px;
  width: 21px;
  height: 31px;
  pointer-events: none;
}

.profile__level {
  position: absolute;
  top: 9px;
  left: 228px;
  display: block;
  width: 32px;
  height: 16px;
  color: var(--white);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  white-space: nowrap;
  transform: translateY(1px);
}

.profile__edit {
  position: absolute;
  top: 105px;
  left: 20px;
  width: 260px;
  height: 32px;
  padding: 0;
  border-radius: 5px;
  background: var(--green-button);
  box-shadow: 0 0 20px var(--green-button-shadow);
  color: var(--white);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  text-align: center;
}

.profile__edit-label {
  display: block;
  transform: translateY(1px);
}

.card-links {
  position: absolute;
  top: 49px;
  left: 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  row-gap: 10px;
}

.card-link {
  display: block;
  width: max-content;
  max-width: 260px;
  color: var(--white);
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  white-space: nowrap;
  transform: translateY(1px);
}

.sidebar a:hover .sidebar__brand,
.sidebar a.card-link:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.profile__edit:hover {
  background: #63b686;
}
</style>

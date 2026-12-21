export interface MenuItem {
  label: string
  to?: string
}

export const infoItems: MenuItem[] = [
  { label: 'О школе', to: '/' },
  { label: 'Правила' },
  { label: 'Форум', to: '/forum' },
  { label: 'Олимпиады' },
]

export const taskItems: MenuItem[] = [
  { label: 'Архив задач', to: '/tasks/archive' },
  { label: 'Состояние системы', to: '/tasks/system' },
  { label: 'Рейтинг' },
  { label: 'Курсы' },
]

export const methodItems: MenuItem[] = [
  { label: 'Новичкам' },
  { label: 'Статьи' },
  { label: 'Ссылки' },
  { label: 'Работа в системе' },
]

export const mobileSections: Array<{ title: string; items: MenuItem[] }> = [
  { title: 'Информация', items: infoItems },
  { title: 'Задачник', items: taskItems },
  { title: 'Методичка', items: methodItems },
]

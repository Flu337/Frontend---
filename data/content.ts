// Тексты и табличные данные перенесены из макета Medic School без редактуры:
// включая особенноcти оригинала («рыбатекст», «некторых», «небезизвестный»).

export const LOREM_PRIMARY =
  'Сайт рыбатекст поможет дизайнеру, верстальщику, вебмастеру сгенерировать несколько абзацев более менее осмысленного текста рыбы на русском языке, а начинающему оратору отточить навык публичных выступлений в домашних условиях. При создании генератора мы использовали небезизвестный универсальный код речей. Текст генерируется абзацами случайным образом от двух до десяти предложений в абзаце, что позволяет сделать текст более привлекательным и живым для визуально-слухового восприятия.'

export const LOREM_SECONDARY =
  'По своей сути рыбатекст является альтернативой традиционному lorem ipsum, который вызывает у некторых людей недоумение при попытках прочитать рыбу текст. В отличии от lorem ipsum, текст рыба на русском языке наполнит любой макет непонятным смыслом и придаст неповторимый колорит советских времен.'

export const PROFILE_NAME = 'Фамилия Имя Отчество'
export const FORUM_AUTHOR = 'Фамилия И. О.'
export const TASK_TITLE = 'Тема, большое длинное название темы'

export interface ForumCardData {
  id: number
  title: string
  /** Ограничение количества строк, заданное в исходном слое. */
  maxLines?: number
}

export const forumCards: ForumCardData[] = [
  { id: 0, title: 'Тема, очень большое длинное название какой-то темы' },
  { id: 1, title: 'Тема, длинное название какой-то темы' },
  { id: 2, title: 'Тема, название какой-то темы' },
  {
    id: 3,
    title: 'Тема, очень большое длинное название какой-то темы, огромное название темы форума',
    maxLines: 1,
  },
  ...Array.from({ length: 12 }, (_, index) => ({
    id: index + 4,
    title: 'Тема, очень большое длинное название какой-то темы',
  })),
]

export const forumDate = '18 января 13:15'
export const threadRootDate = '18 января 13:15'
export const threadReplyDate = '19 января 16:15'

/**
 * В макете текст карточки обрезан двухстрочным многоточием.
 * Храним видимые строки отдельно, чтобы многоточие стояло ровно там же:
 * браузерная line-clamp резервирует под него больше места и теряет «л».
 */
export const forumExcerptLines = [
  'По своей сути рыбатекст является альтернативой',
  'традиционному lorem ipsum, который вызывает у некторых л...',
] as const

/** Четыре абзаца первого сообщения темы. */
export const threadRootParagraphs = [
  LOREM_PRIMARY,
  LOREM_SECONDARY,
  LOREM_PRIMARY,
  LOREM_SECONDARY,
]

/** Два абзаца каждого ответа в теме. */
export const threadReplyParagraphs = [LOREM_PRIMARY, LOREM_SECONDARY]

export interface ArchiveTaskRow {
  cells: [string, string, string, string, string, string, string, string]
  /** Индивидуальные сдвиги ячеек, которые есть в исходном макете. */
  x?: Partial<Record<number, number>>
}

/** Координаты колонок относительно левого края Frame 47 (x = 396). */
export const archiveColumnX = [0, 124, 204, 526, 942, 1038, 1161, 1321] as const
export const archiveHeaderColumnX = [0, 121, 204, 526, 942, 1038, 1161, 1320.5] as const

const a = (
  solved: string,
  id: string,
  analysis = 'Есть',
  complexity = '1%',
  solvability = '99%',
  accepted = '1979907',
): ArchiveTaskRow => ({
  cells: [solved, id, 'Какое-то длинное название задачи', 'Какая-то длинная тема задачи', analysis, complexity, solvability, accepted],
})

export const archiveRows: ArchiveTaskRow[] = [
  a('Да', '1'),
  a('Да', '2'),
  a('Да', '3'),
  a('Да', '4'),
  a('Да', '5'),
  a('', '66'),
  a('Да', '54'),
  {
    cells: ['Нет', '76', 'Какое-то длинное название задачи', 'Какая-то длинная тема задачи', 'Нет', '70%', '20%', '1476'],
    x: { 1: 120, 7: 1333 },
  },
  a('Да', '32'),
  a('Да', '12'),
  a('Да', '667'),
  a('', '98', 'Нет'),
  a('Да', '141'),
  a('Да', '68'),
  a('', '39', 'Нет'),
  a('', '39', 'Нет'),
  a('', '39', 'Нет'),
  a('', '39', 'Нет'),
  a('', '39', 'Нет'),
  a('', '39', 'Нет'),
  a('', '39', 'Нет'),
]

export const archiveHeaders = ['Решено', 'ID', 'Название задачи', 'Тема', 'Разбор', 'Сложность', 'Решаемость', 'Принято']

export interface SystemRow {
  cells: [string, string, string, string, string]
}

const systemDate = '18.01.2024 13:15'
const acceptedRow = (): SystemRow => ({ cells: ['Да', systemDate, '1213', 'Фамилия Имя Отчество', 'Принято'] })
const declinedRow = (): SystemRow => ({ cells: ['Да', systemDate, '12', 'Фамилия Имя Отчество', 'Неверный ответ'] })

export const systemRows: SystemRow[] = [
  acceptedRow(),
  declinedRow(),
  declinedRow(),
  declinedRow(),
  declinedRow(),
  declinedRow(),
  acceptedRow(),
  acceptedRow(),
  acceptedRow(),
  acceptedRow(),
  acceptedRow(),
  acceptedRow(),
  declinedRow(),
  declinedRow(),
  declinedRow(),
  declinedRow(),
  declinedRow(),
  declinedRow(),
  declinedRow(),
  declinedRow(),
]

export const systemHeaders = ['ID', 'Дата', '№ Задачи', 'Автор решения', 'Статус ответа']
/** Координаты заголовков относительно x = 396. */
export const systemHeaderX = [2.5, 172.5, 359, 531, 1027] as const
/** Координаты колонок строк относительно x = 396. */
export const systemCellX = (column: number, value: string): number => {
  if (column === 0) return 0
  if (column === 1) return 135
  if (column === 2) return value === '1213' ? 376 : 384
  if (column === 3) return 531
  return 1027
}

export const taskIntroParagraphs = threadRootParagraphs
export const taskOptions = ['Вариант 1', 'Вариант 2', 'Вариант 3', 'Вариант 4']

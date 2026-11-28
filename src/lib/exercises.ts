import type { Exercise } from '../types'

export const DEFAULT_EXERCISES: Exercise[] = [
  // грудь
  { id: 'bench', name: 'Жим штанги лёжа', muscle: 'грудь' },
  { id: 'incline-bench', name: 'Жим на наклонной', muscle: 'грудь' },
  { id: 'dumbbell-press', name: 'Жим гантелей', muscle: 'грудь' },
  { id: 'chest-press-machine', name: 'Жим в тренажёре на грудь', muscle: 'грудь' },
  { id: 'pec-deck', name: 'Бабочка (pec deck)', muscle: 'грудь' },
  { id: 'cable-fly', name: 'Разведения в кроссовере', muscle: 'грудь' },
  { id: 'explosive-pushup', name: 'Взрывные отжимания', muscle: 'грудь' },

  // спина
  { id: 'pullup', name: 'Подтягивания', muscle: 'спина' },
  { id: 'lat-pulldown', name: 'Тяга верхнего блока', muscle: 'спина' },
  { id: 'lat-pulldown-neutral', name: 'Тяга верхнего блока (нейтр. хват)', muscle: 'спина' },
  { id: 'barbell-row', name: 'Тяга штанги в наклоне', muscle: 'спина' },
  { id: 'seated-row', name: 'Тяга горизонтального блока', muscle: 'спина' },
  { id: 'db-row', name: 'Тяга гантели в наклоне', muscle: 'спина' },
  { id: 'deadlift', name: 'Становая тяга', muscle: 'спина' },
  { id: 'hang-high-pull', name: 'Тяга в наклоне с ускорением', muscle: 'спина' },

  // ноги
  { id: 'squat', name: 'Присед со штангой', muscle: 'ноги' },
  { id: 'front-squat', name: 'Фронтальный присед', muscle: 'ноги' },
  { id: 'leg-press', name: 'Жим ногами', muscle: 'ноги' },
  { id: 'rdl', name: 'Румынская тяга', muscle: 'ноги' },
  { id: 'bulgarian-split', name: 'Болгарский сплит', muscle: 'ноги' },
  { id: 'lunges', name: 'Выпады', muscle: 'ноги' },
  { id: 'leg-curl', name: 'Сгибание ног лёжа', muscle: 'ноги' },
  { id: 'leg-ext', name: 'Разгибание ног', muscle: 'ноги' },
  { id: 'calf-raise', name: 'Носки стоя', muscle: 'ноги' },
  { id: 'standing-vj', name: 'Прыжок в высоту с места', muscle: 'ноги' },
  { id: 'approach-jump', name: 'Прыжок с разбега', muscle: 'ноги' },
  { id: 'squat-jump', name: 'Выпрыгивание из приседа', muscle: 'ноги' },
  { id: 'box-jump', name: 'Запрыгивание на тумбу', muscle: 'ноги' },
  { id: 'bike-sprint', name: 'Вело-спринт', muscle: 'ноги' },
  { id: 'high-knees', name: 'Бег с высоким подниманием бедра', muscle: 'ноги' },

  // плечи
  { id: 'ohp', name: 'Жим стоя', muscle: 'плечи' },
  { id: 'push-press', name: 'Толчок штанги от груди', muscle: 'плечи' },
  { id: 'lateral-raise', name: 'Махи гантелями в стороны', muscle: 'плечи' },
  { id: 'lateral-raise-seated', name: 'Махи гантелями в стороны сидя', muscle: 'плечи' },
  { id: 'face-pull', name: 'Тяга к лицу', muscle: 'плечи' },

  // руки
  { id: 'bicep-curl', name: 'Бицепс с гантелями стоя', muscle: 'руки' },
  { id: 'cable-curl', name: 'Бицепс на блоке', muscle: 'руки' },
  { id: 'reverse-curl', name: 'Обратные сгибания', muscle: 'руки' },
  { id: 'hammer-curl', name: 'Молотки с гантелями', muscle: 'руки' },
  { id: 'triceps-pushdown', name: 'Трицепс на блоке', muscle: 'руки' },
  { id: 'skullcrushers', name: 'Французский жим', muscle: 'руки' },

  // кор / другое
  { id: 'plank', name: 'Планка', muscle: 'кор' },
  { id: 'hanging-leg-raise', name: 'Подъёмы ног в висе', muscle: 'кор' },
  { id: 'cable-crunch', name: 'Скручивания на блоке', muscle: 'кор' },
  { id: 'pallof', name: 'Паллоф пресс', muscle: 'кор' },
  { id: 'abs', name: 'Пресс', muscle: 'кор' },
  { id: 'dead-bug', name: 'Мёртвый жук', muscle: 'кор' },
  { id: 'medball-toss', name: 'Медбол вверх/вниз', muscle: 'другое' },
]

/** Упражнения, где в поле «кг» логичнее писать см (прыжки) */
export const HEIGHT_EXERCISE_IDS = new Set([
  'standing-vj',
  'approach-jump',
  'box-jump',
])

export const MUSCLE_ORDER = [
  'грудь',
  'спина',
  'ноги',
  'плечи',
  'руки',
  'кор',
  'другое',
] as const

export function mergeExercises(existing: Exercise[]): Exercise[] {
  const byId = new Map(existing.map((e) => [e.id, e]))
  for (const def of DEFAULT_EXERCISES) {
    if (!byId.has(def.id)) byId.set(def.id, def)
  }
  return [...byId.values()]
}

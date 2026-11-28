export interface TemplateExercise {
  exerciseId: string
  sets: number
  reps: number
  repsMax?: number
  /** подсказка: %1ПМ, RPE, отдых, акцент */
  cue?: string
  perSide?: boolean
  /** для планки и т.п. — секунды вместо повторов */
  seconds?: boolean
}

export interface ProgramDay {
  id: string
  title: string
  accent: string
  duration: string
  note?: string
  exercises: TemplateExercise[]
}

export type ProgramTone = 'jump' | 'cookie' | 'cyber' | 'custom'

export interface Program {
  id: string
  name: string
  shortName: string
  tagline: string
  description: string
  tone: ProgramTone
  rules: string[]
  progression?: string[]
  days: ProgramDay[]
  custom?: boolean
  /** Свой протокол виден всем только после «Поделиться» */
  shared?: boolean
}

const ex = (
  exerciseId: string,
  sets: number,
  reps: number,
  cue?: string,
  extra?: Partial<TemplateExercise>,
): TemplateExercise => ({ exerciseId, sets, reps, cue, ...extra })

export const PROGRAMS: Program[] = [
  {
    id: 'jump-90-100',
    name: 'Прыжок 90 → 100+',
    shortName: 'Прыжок',
    tagline: '7 недель · 3 дня · сила → мощность',
    description:
      'Сначала сила, потом мощность и скорость. Прыжки — всегда до тяжёлых приседов. Цель: вертикаль 100+ см.',
    tone: 'jump',
    rules: [
      'RPE 7–8, до отказа не идём',
      'Боль в колене/пояснице >2/10 — без прыжков: вело + медбол',
      'Присед/тяга: +2.5–5 кг в неделю только с чистой техникой',
      'Сон 8+, белок 180–200 г, вода 2.5–3 л',
      'Замер 1× в неделю на свежих ногах: с места и с разбега',
    ],
    progression: [
      'Нед. 1–2 сила: присед 4×5 (75%), прыжки 80–85%, фронт 3×3 (65%)',
      'Нед. 3–4 сила+мощность: присед 4×4 (80–82%), прыжки 85–90%, фронт 70%',
      'Нед. 5–6 мощность: присед 3×3 (85%), прыжки max / меньше объём',
      'Нед. 7 разгрузка: объём −40%, средняя интенсивность',
    ],
    days: [
      {
        id: 'jump-d1',
        title: 'День 1 — Сила',
        accent: 'Сила',
        duration: '60–75 мин',
        note: 'Разминка 10–15 мин: лёгкий бег, суставы, махи, ягодичный мост. Заминка: растяжка 5–10 мин.',
        exercises: [
          ex('squat', 4, 5, '75–80% 1ПМ · RPE 7–8 · отдых 3 мин'),
          ex('rdl', 4, 6, '70–75% · RPE 7 · отдых 2–3 мин'),
          ex('bulgarian-split', 3, 8, 'RPE 7 · отдых 2 мин', { perSide: true }),
          ex('leg-press', 3, 10, 'средний вес · отдых 2 мин', { repsMax: 12 }),
          ex('calf-raise', 4, 12, 'взрыв вверх · отдых 1–2 мин', { repsMax: 15 }),
          ex('plank', 3, 45, '45–60 сек', { seconds: true, repsMax: 60 }),
        ],
      },
      {
        id: 'jump-d2',
        title: 'День 2 — Мощность / скорость',
        accent: 'Мощность',
        duration: '50–60 мин',
        note: 'Разминка 10–15 мин. Альтернатива вело: high knees. Альтернатива толчку: hang high pull.',
        exercises: [
          ex('standing-vj', 4, 3, '80–90% от макс · в поле кг пиши см · отдых 2–3 мин'),
          ex('approach-jump', 5, 3, 'волейбольный разбег · 80–90% · отдых 2–3 мин'),
          ex('squat-jump', 3, 5, 'свой вес · взрывно · отдых 2 мин'),
          ex('bike-sprint', 5, 10, '10 сек max cadence · отдых 60–90 сек', { seconds: true }),
          ex('push-press', 3, 3, '50–60% от жима · скорость · отдых 2 мин', { repsMax: 5 }),
          ex('medball-toss', 3, 5, 'или взрывные отжимания · взрывно'),
        ],
      },
      {
        id: 'jump-d3',
        title: 'День 3 — Скорость / техника',
        accent: 'Скорость',
        duration: '60–70 мин',
        note: 'Прыжки первыми. Заминка: растяжка 5–10 мин.',
        exercises: [
          ex('approach-jump', 4, 3, '85–90% от макс · отдых 2–3 мин'),
          ex('box-jump', 4, 3, 'тумба 60–75 см · в поле кг можно писать высоту тумбы'),
          ex('front-squat', 3, 3, '65–70% · НА СКОРОСТЬ · RPE 6–7 · отдых 2–3 мин'),
          ex('leg-curl', 3, 12, 'средний вес · отдых 1–2 мин'),
          ex('lat-pulldown', 3, 8, 'RPE 7 · отдых 2 мин', { repsMax: 10 }),
          ex('hanging-leg-raise', 3, 10, 'отдых 1 мин'),
        ],
      },
    ],
  },

  {
    id: 'sasha-cookie',
    name: 'Саша · Cookie Protocol',
    shortName: 'Саша',
    tagline: 'Full body × 3 · вместе с Артёмом',
    description:
      'Та же пекарня, другая начинка: румынская вместо сгибаний ног, в день ног — присед со штангой вместо жима ногами.',
    tone: 'cookie',
    rules: [
      '3 дня full body: грудь / спина / ноги',
      'Отличия от Артёма: RDL вместо leg curl; Д3 — присед вместо жима ногами',
      'Веса подбирай сам и прогрессируй от недели к неделе',
    ],
    days: [
      {
        id: 'sasha-d1',
        title: 'День 1 — Full body',
        accent: 'Грудь',
        duration: '~75 мин',
        exercises: [
          ex('bench', 4, 8, undefined, { repsMax: 10 }),
          ex('chest-press-machine', 4, 10, undefined, { repsMax: 12 }),
          ex('lat-pulldown-neutral', 3, 10, undefined, { repsMax: 12 }),
          ex('seated-row', 3, 12, undefined, { repsMax: 15 }),
          ex('leg-press', 3, 12, undefined, { repsMax: 15 }),
          ex('rdl', 3, 8, 'вместо сгибаний ног у Артёма', { repsMax: 10 }),
          ex('bicep-curl', 3, 12, undefined, { repsMax: 15 }),
          ex('triceps-pushdown', 3, 12, undefined, { repsMax: 15 }),
          ex('pallof', 2, 8, undefined, { repsMax: 10, perSide: true }),
        ],
      },
      {
        id: 'sasha-d2',
        title: 'День 2 — Full body',
        accent: 'Спина',
        duration: '~75 мин',
        exercises: [
          ex('lat-pulldown', 3, 10, undefined, { repsMax: 12 }),
          ex('seated-row', 3, 10, undefined, { repsMax: 12 }),
          ex('db-row', 2, 10, 'с опорой', { repsMax: 12, perSide: true }),
          ex('chest-press-machine', 3, 10, undefined, { repsMax: 12 }),
          ex('pec-deck', 3, 12, undefined, { repsMax: 15 }),
          ex('lateral-raise-seated', 2, 12, undefined, { repsMax: 15 }),
          ex('leg-press', 3, 12, undefined, { repsMax: 15 }),
          ex('rdl', 3, 8, 'вместо сгибаний ног у Артёма', { repsMax: 10 }),
          ex('hammer-curl', 2, 12, undefined, { repsMax: 15 }),
          ex('dead-bug', 2, 8, undefined, { repsMax: 10, perSide: true }),
        ],
      },
      {
        id: 'sasha-d3',
        title: 'День 3 — Full body',
        accent: 'Ноги',
        duration: '~80 мин',
        exercises: [
          ex('squat', 5, 6, 'вместо жима ногами у Артёма', { repsMax: 8 }),
          ex('rdl', 3, 8, 'вместо сгибаний ног у Артёма', { repsMax: 10 }),
          ex('bench', 3, 8, undefined, { repsMax: 10 }),
          ex('pec-deck', 3, 12, undefined, { repsMax: 15 }),
          ex('seated-row', 3, 12, undefined, { repsMax: 15 }),
          ex('lat-pulldown', 3, 10, undefined, { repsMax: 12 }),
          ex('cable-curl', 3, 12, undefined, { repsMax: 15 }),
          ex('triceps-pushdown', 3, 12, undefined, { repsMax: 15 }),
          ex('pallof', 2, 8, undefined, { repsMax: 10, perSide: true }),
        ],
      },
    ],
  },

  {
    id: 'artyom-cyber',
    name: 'Артём · Cyber Full Body',
    shortName: 'Артём',
    tagline: '3× full body · 20/20/20 по крупным',
    description:
      'Баланс объёма: грудь / спина / ноги по ~20 подходов в неделю. Классический full body с сгибаниями ног и жимом ногами в день ног.',
    tone: 'cyber',
    rules: [
      'Недельный объём крупных: грудь 20 · спина 20 · ноги 20',
      'Бицепс ~8, трицепс ~6, кор ~6 подходов / неделя',
      'Д1 акцент грудь, Д2 спина, Д3 ноги',
    ],
    days: [
      {
        id: 'artyom-d1',
        title: 'День 1 — Full body',
        accent: 'Грудь',
        duration: '~75 мин',
        exercises: [
          ex('bench', 4, 8, undefined, { repsMax: 10 }),
          ex('chest-press-machine', 4, 10, undefined, { repsMax: 12 }),
          ex('lat-pulldown-neutral', 3, 10, undefined, { repsMax: 12 }),
          ex('seated-row', 3, 12, undefined, { repsMax: 15 }),
          ex('leg-press', 3, 12, undefined, { repsMax: 15 }),
          ex('leg-curl', 3, 12, undefined, { repsMax: 15 }),
          ex('bicep-curl', 3, 12, undefined, { repsMax: 15 }),
          ex('reverse-curl', 3, 12, '50 кг · обратным хватом', { repsMax: 15 }),
          ex('triceps-pushdown', 3, 12, undefined, { repsMax: 15 }),
          ex('pallof', 2, 8, undefined, { repsMax: 10, perSide: true }),
        ],
      },
      {
        id: 'artyom-d2',
        title: 'День 2 — Full body',
        accent: 'Спина',
        duration: '~75 мин',
        exercises: [
          ex('lat-pulldown', 3, 10, undefined, { repsMax: 12 }),
          ex('seated-row', 3, 10, undefined, { repsMax: 12 }),
          ex('db-row', 2, 10, undefined, { repsMax: 12, perSide: true }),
          ex('chest-press-machine', 3, 10, undefined, { repsMax: 12 }),
          ex('pec-deck', 3, 12, undefined, { repsMax: 15 }),
          ex('lateral-raise-seated', 2, 12, undefined, { repsMax: 15 }),
          ex('leg-press', 3, 12, undefined, { repsMax: 15 }),
          ex('leg-curl', 3, 12, undefined, { repsMax: 15 }),
          ex('hammer-curl', 2, 12, undefined, { repsMax: 15 }),
          ex('reverse-curl', 2, 12, '50 кг · обратным хватом', { repsMax: 15 }),
          ex('dead-bug', 2, 8, undefined, { repsMax: 10, perSide: true }),
        ],
      },
      {
        id: 'artyom-d3',
        title: 'День 3 — Full body',
        accent: 'Ноги',
        duration: '~75 мин',
        exercises: [
          ex('leg-press', 5, 12, undefined, { repsMax: 15 }),
          ex('leg-curl', 3, 12, undefined, { repsMax: 15 }),
          ex('bench', 3, 8, undefined, { repsMax: 10 }),
          ex('pec-deck', 3, 12, undefined, { repsMax: 15 }),
          ex('seated-row', 3, 12, undefined, { repsMax: 15 }),
          ex('lat-pulldown', 3, 10, undefined, { repsMax: 12 }),
          ex('cable-curl', 3, 12, undefined, { repsMax: 15 }),
          ex('reverse-curl', 3, 12, '50 кг · обратным хватом', { repsMax: 15 }),
          ex('triceps-pushdown', 3, 12, undefined, { repsMax: 15 }),
          ex('pallof', 2, 8, undefined, { repsMax: 10, perSide: true }),
        ],
      },
    ],
  },
]

export function getProgram(
  id: string,
  customPrograms: Program[] = [],
): Program | undefined {
  return customPrograms.find((p) => p.id === id) ?? PROGRAMS.find((p) => p.id === id)
}

export function allPrograms(customPrograms: Program[] = []): Program[] {
  return [...PROGRAMS, ...customPrograms]
}

export function getProgramDay(
  programId: string,
  dayId: string,
  customPrograms: Program[] = [],
) {
  const program = getProgram(programId, customPrograms)
  const day = program?.days.find((d) => d.id === dayId)
  return program && day ? { program, day } : null
}

/** Тренировки только активного протокола (без протокола — пусто) */
export function scopedWorkouts(
  workouts: { programId?: string }[],
  programId: string | undefined,
) {
  if (!programId) return []
  return workouts.filter((w) => w.programId === programId)
}

export function nextProgramDay(
  program: Program,
  workouts: { date: string; programDayId?: string }[],
): ProgramDay | undefined {
  if (program.days.length === 0) return undefined
  const last = [...workouts].sort((a, b) => b.date.localeCompare(a.date))[0]
  if (!last?.programDayId) return program.days[0]
  const idx = program.days.findIndex((d) => d.id === last.programDayId)
  if (idx < 0) return program.days[0]
  return program.days[(idx + 1) % program.days.length]
}

export function createBlankProgram(name: string): Program {
  const short = name.trim().slice(0, 18) || 'Протокол'
  const id = `custom_${crypto.randomUUID().slice(0, 8)}`
  return {
    id,
    name: name.trim() || 'Мой протокол',
    shortName: short,
    tagline: 'Свой протокол',
    description: 'Пользовательский протокол. Добавь дни и упражнения.',
    tone: 'custom',
    rules: ['Прогрессируй вес, когда техника чистая'],
    days: [
      {
        id: `${id}_d1`,
        title: 'День 1',
        accent: 'День 1',
        duration: '~60 мин',
        exercises: [],
      },
    ],
    custom: true,
    shared: false,
  }
}

export function formatRepTarget(t: TemplateExercise): string {
  if (t.seconds) {
    return t.repsMax && t.repsMax !== t.reps ? `${t.reps}–${t.repsMax} сек` : `${t.reps} сек`
  }
  const base =
    t.repsMax && t.repsMax !== t.reps ? `${t.sets}×${t.reps}–${t.repsMax}` : `${t.sets}×${t.reps}`
  return t.perSide ? `${base} / сторону` : base
}

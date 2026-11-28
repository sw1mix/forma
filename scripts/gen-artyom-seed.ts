import { writeFileSync } from 'node:fs'
import { SASHA_PROGRESS } from '../src/data/sashaProgress.ts'
import type { Workout, WorkoutExercise, SetEntry } from '../src/types'

function hid(prefix: string, ...parts: string[]) {
  const s = parts.join('|')
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return `${prefix}_${(h >>> 0).toString(16)}`
}

const DAY: Record<string, string> = {
  'sasha-d1': 'artyom-d1',
  'sasha-d2': 'artyom-d2',
  'sasha-d3': 'artyom-d3',
}

function remapEx(id: string) {
  if (id === 'rdl') return 'leg-curl'
  if (id === 'squat') return 'leg-press'
  return id
}

function benchW(date: string) {
  if (date <= '2026-11-14') return 42.5
  if (date <= '2026-11-21') return 47.5
  return 50
}
function rowW(date: string) {
  if (date <= '2026-11-14') return 50
  if (date <= '2026-11-19') return 55
  return 60
}
function pressW(date: string): { weight: number; reps: number } {
  if (date >= '2026-11-24') return { weight: 200, reps: 11 }
  if (date >= '2026-11-21') return { weight: 180, reps: 12 }
  if (date >= '2026-11-17') return { weight: 160, reps: 12 }
  return { weight: 140, reps: 12 }
}
function curlW(date: string) {
  if (date <= '2026-11-14') return 40
  if (date <= '2026-11-21') return 45
  return 50
}

function mapSets(origId: string, mappedId: string, date: string, sets: SetEntry[]): SetEntry[] {
  return sets.map((s, i) => {
    const id = hid('s', mappedId, date, String(i), origId)
    if (mappedId === 'bench') return { ...s, id, weight: benchW(date), completed: true }
    if (mappedId === 'seated-row') return { ...s, id, weight: rowW(date), completed: true }
    if (mappedId === 'leg-press') {
      const p = pressW(date)
      return { ...s, id, weight: p.weight, reps: p.reps, completed: true }
    }
    if (mappedId === 'leg-curl') return { ...s, id, weight: curlW(date), reps: 12, completed: true }
    return { ...s, id, completed: true }
  })
}

function reverseCurlEx(date: string, n: number): WorkoutExercise {
  const sets: SetEntry[] = Array.from({ length: n }, (_, i) => ({
    id: hid('s', 'reverse-curl', date, String(i)),
    reps: 12,
    weight: 50,
    completed: true,
  }))
  return {
    id: hid('we', 'reverse-curl', date),
    exerciseId: 'reverse-curl',
    sets,
  }
}

const src = [...SASHA_PROGRESS.workouts]
  .filter((w) => w.date >= '2026-11-14')
  .sort((a, b) => b.date.localeCompare(a.date))

const workouts: Workout[] = src.map((w) => {
  const dayId = DAY[w.programDayId || ''] || 'artyom-d1'
  const accent =
    dayId === 'artyom-d1' ? 'грудь' : dayId === 'artyom-d2' ? 'спина' : 'ноги'
  const n = dayId.slice(-1)
  const exercises: WorkoutExercise[] = []
  for (const ex of w.exercises) {
    const mapped = remapEx(ex.exerciseId)
    exercises.push({
      id: hid('we', mapped, w.date, ex.exerciseId),
      exerciseId: mapped,
      sets: mapSets(ex.exerciseId, mapped, w.date, ex.sets),
    })
    if (
      ex.exerciseId === 'bicep-curl' ||
      ex.exerciseId === 'hammer-curl' ||
      ex.exerciseId === 'cable-curl'
    ) {
      if (!exercises.some((e) => e.exerciseId === 'reverse-curl')) {
        const nsets = ex.exerciseId === 'hammer-curl' ? 2 : 3
        exercises.push(reverseCurlEx(w.date, nsets))
      }
    }
  }
  return {
    id: hid('w', 'artyom', w.date, dayId),
    date: w.date,
    title: `Артём: День ${n} — Full body (${accent})`,
    programId: 'artyom-cyber',
    programDayId: dayId,
    exercises,
  }
})

const payload = {
  version: 1 as const,
  activeProgramId: 'artyom-cyber',
  workouts,
  jumpLogs: [] as [],
  bodyWeight: [] as [],
}

const file = `import type { Workout } from '../types'

export interface ArtyomSeed {
  version: 1
  activeProgramId: string
  workouts: Workout[]
  jumpLogs: []
  bodyWeight: []
}

/** История Артёма: те же дни, что у Саши (чуть короче).
 *  Жим 50 · обратные сгибания 50 · тяги 60 · жим ногами 200×11 · бицепс как у Саши.
 *  RDL → сгибания ног, присед Д3 → жим ногами.
 */
export const ARTYOM_PROGRESS: ArtyomSeed = ${JSON.stringify(payload, null, 2)}
`

writeFileSync(new URL('../src/data/artyomProgress.ts', import.meta.url), file)
console.log('artyom workouts', workouts.length, 'json', JSON.stringify(workouts).length)
for (const w of workouts) {
  console.log(w.date, w.title)
  for (const e of w.exercises) {
    console.log(' ', e.exerciseId, e.sets.map((s) => s.weight + 'x' + s.reps).join(', '))
  }
}

import {
  addDays,
  format,
  parseISO,
  startOfWeek,
  isWithinInterval,
  subDays,
  differenceInCalendarDays,
} from 'date-fns'
import { ru } from 'date-fns/locale'
import type { Exercise, Workout, WorkoutExercise } from '../types'
import { estimated1RM, volume } from './formulas'

export function workoutVolume(workout: Workout): number {
  return workout.exercises.reduce(
    (sum, ex) =>
      sum +
      ex.sets
        .filter((s) => s.completed && s.reps > 0)
        .reduce((acc, s) => acc + volume(s.weight, s.reps), 0),
    0,
  )
}

export function workoutSets(workout: Workout): number {
  return workout.exercises.reduce(
    (sum, ex) => sum + ex.sets.filter((s) => s.completed && s.reps > 0).length,
    0,
  )
}

export function bestSet1RM(ex: WorkoutExercise): { weight: number; reps: number; e1rm: number } | null {
  let best: { weight: number; reps: number; e1rm: number } | null = null
  for (const s of ex.sets) {
    if (!s.completed || s.reps <= 0 || s.weight < 0) continue
    const e1rm = estimated1RM(s.weight, s.reps)
    if (!best || e1rm > best.e1rm) {
      best = { weight: s.weight, reps: s.reps, e1rm }
    }
  }
  return best
}

export interface PersonalRecord {
  exerciseId: string
  e1rm: number
  weight: number
  reps: number
  date: string
  workoutId: string
}

export function computePRs(workouts: Workout[]): Map<string, PersonalRecord> {
  const map = new Map<string, PersonalRecord>()
  const sorted = [...workouts].sort((a, b) => a.date.localeCompare(b.date))

  for (const w of sorted) {
    for (const ex of w.exercises) {
      const best = bestSet1RM(ex)
      if (!best) continue
      const prev = map.get(ex.exerciseId)
      if (!prev || best.e1rm > prev.e1rm) {
        map.set(ex.exerciseId, {
          exerciseId: ex.exerciseId,
          e1rm: best.e1rm,
          weight: best.weight,
          reps: best.reps,
          date: w.date,
          workoutId: w.id,
        })
      }
    }
  }
  return map
}

export interface ProgressPoint {
  date: string
  label: string
  e1rm: number
  bestWeight: number
  volume: number
}

export function exerciseProgress(workouts: Workout[], exerciseId: string): ProgressPoint[] {
  return [...workouts]
    .filter((w) => w.exercises.some((e) => e.exerciseId === exerciseId))
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((w) => {
      const ex = w.exercises.find((e) => e.exerciseId === exerciseId)!
      const best = bestSet1RM(ex)
      const vol = ex.sets
        .filter((s) => s.completed)
        .reduce((acc, s) => acc + volume(s.weight, s.reps), 0)
      return {
        date: w.date,
        label: format(parseISO(w.date), 'd MMM', { locale: ru }),
        e1rm: best ? Math.round(best.e1rm * 10) / 10 : 0,
        bestWeight: best?.weight ?? 0,
        volume: Math.round(vol),
      }
    })
    .filter((p) => p.e1rm > 0 || p.volume > 0)
}

export function weekVolume(workouts: Workout[], ref = new Date()): number {
  const start = startOfWeek(ref, { weekStartsOn: 1 })
  const end = new Date(ref)
  end.setHours(23, 59, 59, 999)
  return workouts
    .filter((w) => {
      const d = parseISO(w.date)
      return isWithinInterval(d, { start, end })
    })
    .reduce((sum, w) => sum + workoutVolume(w), 0)
}

export function workoutsThisWeek(workouts: Workout[], ref = new Date()): number {
  const start = startOfWeek(ref, { weekStartsOn: 1 })
  const end = new Date(ref)
  end.setHours(23, 59, 59, 999)
  return workouts.filter((w) => {
    const d = parseISO(w.date)
    return isWithinInterval(d, { start, end })
  }).length
}

/** Серия дней с хотя бы одной тренировкой (календарные дни назад от сегодня) */
export function trainingStreak(workouts: Workout[], ref = new Date()): number {
  if (workouts.length === 0) return 0
  const days = new Set(workouts.map((w) => w.date.slice(0, 10)))
  let streak = 0
  let cursor = new Date(ref)
  cursor.setHours(12, 0, 0, 0)

  const todayKey = format(cursor, 'yyyy-MM-dd')
  if (!days.has(todayKey)) {
    cursor = subDays(cursor, 1)
  }

  while (days.has(format(cursor, 'yyyy-MM-dd'))) {
    streak += 1
    cursor = subDays(cursor, 1)
  }
  return streak
}

export function recentPRs(
  workouts: Workout[],
  withinDays = 30,
  ref = new Date(),
): PersonalRecord[] {
  const all = computePRs(workouts)
  return [...all.values()]
    .filter((pr) => differenceInCalendarDays(ref, parseISO(pr.date)) <= withinDays)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function exerciseName(exercises: Exercise[], id: string): string {
  return exercises.find((e) => e.id === id)?.name ?? 'Упражнение'
}

export function weeklyVolumeSeries(workouts: Workout[], weeks = 8): { label: string; volume: number }[] {
  const result: { label: string; volume: number }[] = []
  const now = new Date()

  for (let i = weeks - 1; i >= 0; i--) {
    const ref = subDays(now, i * 7)
    const start = startOfWeek(ref, { weekStartsOn: 1 })
    const end = addDays(start, 6)
    end.setHours(23, 59, 59, 999)
    const vol = workouts
      .filter((w) => isWithinInterval(parseISO(w.date), { start, end }))
      .reduce((sum, w) => sum + workoutVolume(w), 0)
    result.push({
      label: format(start, 'd MMM', { locale: ru }),
      volume: Math.round(vol),
    })
  }
  return result
}

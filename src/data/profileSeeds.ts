import type { AppData, Workout } from '../types'
import { ARTYOM_PROGRESS } from './artyomProgress'
import { SASHA_PROGRESS } from './sashaProgress'

export const PROFILE_PROGRAM: Record<string, string> = {
  Саша: 'sasha-cookie',
  Артём: 'artyom-cyber',
}

const SEEDS: Record<string, { activeProgramId: string; workouts: Workout[] }> = {
  Саша: {
    activeProgramId: SASHA_PROGRESS.activeProgramId,
    workouts: SASHA_PROGRESS.workouts,
  },
  Артём: {
    activeProgramId: ARTYOM_PROGRESS.activeProgramId,
    workouts: ARTYOM_PROGRESS.workouts,
  },
}

export function defaultProgramForProfile(profile: string): string | undefined {
  return PROFILE_PROGRAM[profile.trim()]
}

export function seedWorkoutsForProfile(profile: string): Workout[] {
  return SEEDS[profile.trim()]?.workouts ?? []
}

export function mergeWorkoutsById(...lists: Workout[][]): Workout[] {
  const map = new Map<string, Workout>()
  for (const list of lists) {
    for (const w of list) {
      if (w?.id) map.set(w.id, w)
    }
  }
  return [...map.values()].sort((a, b) => b.date.localeCompare(a.date))
}

export function workoutsDiffer(left: Workout[], right: Workout[]): boolean {
  if (left.length !== right.length) return true
  const byId = new Map(right.map((workout) => [workout.id, workout]))
  return left.some((workout) => JSON.stringify(byId.get(workout.id)) !== JSON.stringify(workout))
}

export function applyProfileSeed(data: AppData, profile: string): AppData {
  const seed = SEEDS[profile.trim()]
  if (!seed) {
    return {
      ...data,
      activeProgramId: data.activeProgramId,
    }
  }
  return {
    ...data,
    activeProgramId: data.activeProgramId ?? seed.activeProgramId,
    workouts: mergeWorkoutsById(seed.workouts, data.workouts),
  }
}

export function profileSeedPayload(profile: string): {
  version: 1
  activeProgramId: string
  workouts: Workout[]
  bodyWeight: []
  jumpLogs: []
  customPrograms: []
  exercises: []
} | null {
  const seed = SEEDS[profile.trim()]
  if (!seed) return null
  return {
    version: 1,
    activeProgramId: seed.activeProgramId,
    workouts: seed.workouts,
    bodyWeight: [],
    jumpLogs: [],
    customPrograms: [],
    exercises: [],
  }
}

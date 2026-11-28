import type { AppData } from '../types'
import { SASHA_PROGRESS } from '../data/sashaProgress'
import { FORMA_SHEETS_URL } from './config'
import { DEFAULT_EXERCISES, mergeExercises } from './exercises'

const KEY = 'forma-diary-v1'
const SEED_KEY = 'forma-sasha-seed-v1'

export function createEmptyData(): AppData {
  return {
    version: 1,
    exercises: [...DEFAULT_EXERCISES],
    workouts: [],
    bodyWeight: [],
    jumpLogs: [],
    customPrograms: [],
    sheets: { webhookUrl: FORMA_SHEETS_URL, profile: '' },
  }
}

function normalize(parsed: Partial<AppData>): AppData {
  return {
    version: 1,
    exercises: mergeExercises(
      Array.isArray(parsed.exercises) && parsed.exercises.length
        ? parsed.exercises
        : [...DEFAULT_EXERCISES],
    ),
    workouts: Array.isArray(parsed.workouts) ? parsed.workouts : [],
    bodyWeight: Array.isArray(parsed.bodyWeight) ? parsed.bodyWeight : [],
    jumpLogs: Array.isArray(parsed.jumpLogs) ? parsed.jumpLogs : [],
    activeProgramId: parsed.activeProgramId,
    customPrograms: Array.isArray(parsed.customPrograms) ? parsed.customPrograms : [],
    sheets: {
      webhookUrl: FORMA_SHEETS_URL,
      profile: parsed.sheets?.profile?.trim() || '',
      lastSyncAt: parsed.sheets?.lastSyncAt,
    },
  }
}

/** История Саши только с programId sasha-cookie — в других протоколах не видна */
export function mergeSashaProgress(data: AppData): AppData {
  const have = new Set(data.workouts.map((w) => w.id))
  const missing = SASHA_PROGRESS.workouts.filter((w) => !have.has(w.id))
  if (missing.length === 0) return data
  return {
    ...data,
    workouts: [...missing, ...data.workouts].sort((a, b) =>
      b.date.localeCompare(a.date),
    ),
  }
}

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) {
      const seeded = mergeSashaProgress(createEmptyData())
      localStorage.setItem(SEED_KEY, '1')
      return seeded
    }
    const parsed = JSON.parse(raw) as Partial<AppData>
    if (!parsed || parsed.version !== 1) {
      const seeded = mergeSashaProgress(createEmptyData())
      localStorage.setItem(SEED_KEY, '1')
      return seeded
    }
    let data = normalize(parsed)
    if (!localStorage.getItem(SEED_KEY)) {
      data = mergeSashaProgress(data)
      localStorage.setItem(SEED_KEY, '1')
    }
    return data
  } catch {
    return mergeSashaProgress(createEmptyData())
  }
}

export function saveData(data: AppData): void {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function exportJson(data: AppData): string {
  return JSON.stringify(data, null, 2)
}

export function importJson(text: string): AppData {
  const parsed = JSON.parse(text) as Partial<AppData>
  if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.workouts)) {
    throw new Error('Неверный формат файла FORMA')
  }
  return normalize(parsed)
}

export function uid(prefix = 'id'): string {
  return `${prefix}_${crypto.randomUUID().slice(0, 8)}`
}

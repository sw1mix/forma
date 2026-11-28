import type { AppData } from '../types'
import { FORMA_SHEETS_URL } from './config'
import { DEFAULT_EXERCISES, mergeExercises } from './exercises'

const KEY = 'forma-diary-v1'

export function createEmptyData(): AppData {
  return {
    version: 1,
    exercises: [...DEFAULT_EXERCISES],
    workouts: [],
    bodyWeight: [],
    jumpLogs: [],
    customPrograms: [],
    sheets: { webhookUrl: FORMA_SHEETS_URL, profile: '', token: '' },
  }
}

export function normalize(parsed: Partial<AppData>): AppData {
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
      token: parsed.sheets?.token?.trim() || '',
      role: parsed.sheets?.role === 'owner' ? 'owner' : parsed.sheets?.role === 'member' ? 'member' : undefined,
      avatar:
        typeof parsed.sheets?.avatar === 'string' &&
        parsed.sheets.avatar.startsWith('data:image/')
          ? parsed.sheets.avatar
          : undefined,
      lastSyncAt: parsed.sheets?.lastSyncAt,
    },
  }
}

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return createEmptyData()
    const parsed = JSON.parse(raw) as Partial<AppData>
    if (!parsed || parsed.version !== 1) return createEmptyData()
    return normalize(parsed)
  } catch {
    return createEmptyData()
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

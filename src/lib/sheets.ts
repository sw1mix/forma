import type { AppData, SheetsConfig, Workout } from '../types'
import { FORMA_SHEETS_URL } from './config'
import { PROGRAMS, type Program } from './programs'

/** Лимит GET+b64: браузеры/прокси режут длинный URL. Держим запас. */
const MAX_B64 = 10000

/** Всегда берём вшитый URL (друзьям ничего не вводить) */
export function withDefaultSheets(config?: SheetsConfig | null): SheetsConfig {
  return {
    webhookUrl: FORMA_SHEETS_URL,
    profile: config?.profile?.trim() || '',
    lastSyncAt: config?.lastSyncAt,
  }
}

function assertConfig(config: SheetsConfig): string | null {
  if (!FORMA_SHEETS_URL) return 'В приложении не задан мост к таблице'
  if (!config.profile.trim()) return 'Укажи своё имя профиля (Саша, Артём, …)'
  return null
}

async function readJson(res: Response): Promise<Record<string, unknown>> {
  const text = await res.text()
  if (text.trim().startsWith('<')) {
    throw new Error(
      'Google вернул HTML вместо JSON. Обнови развёртывание Apps Script (новое) и URL …/exec.',
    )
  }
  try {
    return JSON.parse(text) as Record<string, unknown>
  } catch {
    throw new Error('Ответ не JSON: ' + text.slice(0, 120))
  }
}

function toBase64(obj: unknown): string {
  const json = JSON.stringify(obj)
  const bytes = new TextEncoder().encode(json)
  let bin = ''
  bytes.forEach((b) => {
    bin += String.fromCharCode(b)
  })
  return btoa(bin)
}

/** Только shared custom — builtins на сервере уже есть, тащить их в URL нельзя. */
export function sharedCustomsOnly(customPrograms: Program[]): Program[] {
  return customPrograms.filter((p) => p.custom && p.shared)
}

/** @deprecated alias */
export function sharedCatalog(customPrograms: Program[]): Program[] {
  return sharedCustomsOnly(customPrograms)
}

type PushOk = { ok: true; protocols?: number; names?: string[] }
type PushErr = { ok: false; error: string }

async function getPush(config: SheetsConfig, payload: unknown): Promise<PushOk | PushErr> {
  const b64 = toBase64(payload)
  if (b64.length > MAX_B64) {
    return {
      ok: false,
      error: `Пакет слишком большой (${b64.length} > ${MAX_B64}). Сократи историю или публикуй протокол отдельно.`,
    }
  }
  try {
    const url = new URL(config.webhookUrl)
    url.searchParams.set('action', 'push')
    url.searchParams.set('profile', config.profile)
    url.searchParams.set('b64', b64)
    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
    const json = await readJson(res)
    if (json.ok === false) return { ok: false, error: String(json.error ?? 'Ошибка скрипта') }
    return {
      ok: true,
      protocols: Number(json.protocols ?? 0),
      names: Array.isArray(json.protocolNames) ? (json.protocolNames as string[]) : undefined,
    }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть недоступна' }
  }
}

/** Проверка связи */
export async function pingSheets(
  config: SheetsConfig,
): Promise<{ ok: true; time?: string } | { ok: false; error: string }> {
  const cfg = withDefaultSheets(config)
  try {
    const url = new URL(cfg.webhookUrl)
    url.searchParams.set('action', 'ping')
    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
    const json = await readJson(res)
    if (json.ok) return { ok: true, time: String(json.time ?? '') }
    return { ok: false, error: String(json.error ?? 'ping failed') }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть' }
  }
}

/** Создать базу: Саша / Артём / Прыжок */
export async function initSheetsDb(
  config: SheetsConfig,
): Promise<{ ok: true; names: string[] } | { ok: false; error: string }> {
  const cfg = withDefaultSheets(config)
  try {
    const url = new URL(cfg.webhookUrl)
    url.searchParams.set('action', 'init')
    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
    const json = await readJson(res)
    if (!json.ok) return { ok: false, error: String(json.error ?? 'init failed') }
    const names = Array.isArray(json.names) ? (json.names as string[]) : []
    return { ok: true, names }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть' }
  }
}

/**
 * Публикация каталога без дневника.
 * Не затирает профиль и чужие shared-протоколы (сервер мержит).
 */
export async function pushSharedCatalog(
  config: SheetsConfig,
  customPrograms: Program[],
): Promise<PushOk | PushErr> {
  const cfg = withDefaultSheets(config)
  const bad = assertConfig(cfg)
  if (bad) return { ok: false, error: bad }
  return getPush(cfg, {
    catalogOnly: true,
    catalog: sharedCustomsOnly(customPrograms),
  })
}

function chunkWorkouts(workouts: Workout[], buildSize: (chunk: Workout[]) => number): Workout[][] {
  if (workouts.length === 0) return [[]]
  const chunks: Workout[][] = []
  let buf: Workout[] = []
  for (const w of workouts) {
    const trial = [...buf, w]
    const size = buildSize(trial)
    if (size > MAX_B64 && buf.length > 0) {
      chunks.push(buf)
      buf = [w]
      if (buildSize(buf) > MAX_B64) {
        throw new Error('Одна тренировка слишком большая для выгрузки')
      }
    } else if (size > MAX_B64) {
      throw new Error('Не удалось упаковать выгрузку')
    } else {
      buf = trial
    }
  }
  chunks.push(buf)
  return chunks
}

/** Выгрузка профиля (+ каталог shared). Дневник режется на чанки под лимит URL. */
export async function pushToSheets(
  config: SheetsConfig,
  data: AppData,
): Promise<PushOk | PushErr> {
  const cfg = withDefaultSheets(config)
  const bad = assertConfig(cfg)
  if (bad) return { ok: false, error: bad }

  const customs = (data.customPrograms ?? []).filter((p) => p.custom)

  const cat = await pushSharedCatalog(cfg, customs)
  if (!cat.ok) return cat

  // exercises не тащим — на клиенте есть DEFAULT + merge при pull
  const meta = {
    version: data.version ?? 1,
    exercises: [] as AppData['exercises'],
    bodyWeight: data.bodyWeight ?? [],
    jumpLogs: data.jumpLogs ?? [],
    customPrograms: customs,
    activeProgramId: data.activeProgramId,
  }

  // каталог уже ушёл отдельно — в профиле его не дублируем (экономия URL)
  let chunks: Workout[][]
  try {
    chunks = chunkWorkouts(data.workouts ?? [], (chunk) =>
      toBase64({
        catalogOnly: false,
        data: { ...meta, workouts: chunk },
      }).length,
    )
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Ошибка упаковки' }
  }

  let last: PushOk | PushErr = cat
  for (let i = 0; i < chunks.length; i++) {
    const payload =
      i === 0
        ? { catalogOnly: false, data: { ...meta, workouts: chunks[i] } }
        : { catalogOnly: false, appendWorkouts: true, data: { workouts: chunks[i] } }
    last = await getPush(cfg, payload)
    if (!last.ok) return last
  }

  return last
}

export async function pullFromSheets(
  config: SheetsConfig,
): Promise<{ ok: true; data: AppData } | { ok: false; error: string }> {
  const cfg = withDefaultSheets(config)
  const bad = assertConfig(cfg)
  if (bad) return { ok: false, error: bad }
  try {
    const url = new URL(cfg.webhookUrl)
    url.searchParams.set('action', 'pull')
    url.searchParams.set('profile', cfg.profile)
    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
    const json = await readJson(res)
    if (!json.ok || !json.data) {
      return { ok: false, error: String(json.error ?? 'Нет данных') }
    }
    return { ok: true, data: json.data as AppData }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть' }
  }
}

export async function fetchSharedPrograms(
  config: SheetsConfig,
): Promise<{ ok: true; programs: Program[] } | { ok: false; error: string }> {
  const cfg = withDefaultSheets(config)
  try {
    const url = new URL(cfg.webhookUrl)
    url.searchParams.set('action', 'catalog')
    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
    const json = await readJson(res)
    if (!json.ok) return { ok: false, error: String(json.error ?? 'catalog') }
    return { ok: true, programs: (json.programs as Program[]) ?? [] }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть' }
  }
}

export function mergeCustomPrograms(local: Program[], remote: Program[]): Program[] {
  const builtinIds = new Set(PROGRAMS.map((p) => p.id))
  const map = new Map<string, Program>()
  for (const p of remote) {
    if (!p?.id || builtinIds.has(p.id)) continue
    if (p.custom && p.shared) map.set(p.id, p)
  }
  for (const p of local) if (p?.id) map.set(p.id, p)
  return [...map.values()]
}

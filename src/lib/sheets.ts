import type { AppData, SheetsConfig, Workout } from '../types'
import { FORMA_SHEETS_URL } from './config'
import { DEFAULT_EXERCISES } from './exercises'
import { PROGRAMS, type Program } from './programs'
import { computePRs } from './stats'

/** Лимит GET+b64: браузеры/прокси режут длинный URL. Держим запас. */
const MAX_B64 = 10000

/** Всегда берём вшитый URL (друзьям ничего не вводить) */
export function withDefaultSheets(config?: SheetsConfig | null): SheetsConfig {
  return {
    webhookUrl: FORMA_SHEETS_URL,
    profile: config?.profile?.trim() || '',
    token: config?.token?.trim() || '',
    role: config?.role,
    avatar: config?.avatar || undefined,
    lastSyncAt: config?.lastSyncAt,
  }
}

function assertConfig(config: SheetsConfig): string | null {
  if (!FORMA_SHEETS_URL) return 'В приложении не задан мост к таблице'
  if (!config.token?.trim()) return 'Войди по коду доступа'
  if (!config.profile.trim()) return 'Нет имени в сессии'
  return null
}

function withAuth(url: URL, config: SheetsConfig) {
  if (config.token) url.searchParams.set('token', config.token)
  if (config.profile) url.searchParams.set('profile', config.profile)
  return url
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
    const url = withAuth(new URL(config.webhookUrl), config)
    url.searchParams.set('action', 'push')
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
): Promise<{ ok: true; data: AppData; avatar: string } | { ok: false; error: string }> {
  const cfg = withDefaultSheets(config)
  const bad = assertConfig(cfg)
  if (bad) return { ok: false, error: bad }
  try {
    const url = withAuth(new URL(cfg.webhookUrl), cfg)
    url.searchParams.set('action', 'pull')
    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
    const json = await readJson(res)
    if (!json.ok || !json.data) {
      return { ok: false, error: String(json.error ?? 'Нет данных') }
    }
    return { ok: true, data: json.data as AppData, avatar: String(json.avatar ?? '') }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть' }
  }
}

const AVATAR_CHUNK = 5000

export async function pushAvatar(
  config: SheetsConfig,
  dataUrl: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const cfg = withDefaultSheets(config)
  const bad = assertConfig(cfg)
  if (bad) return { ok: false, error: bad }
  const clear = !dataUrl
  if (!clear && !dataUrl.startsWith('data:image/')) {
    return { ok: false, error: 'Это не картинка' }
  }
  const parts = clear ? 1 : Math.max(1, Math.ceil(dataUrl.length / AVATAR_CHUNK))
  try {
    for (let i = 0; i < parts; i++) {
      const url = withAuth(new URL(cfg.webhookUrl), cfg)
      url.searchParams.set('action', 'avatar')
      if (clear) {
        url.searchParams.set('clear', '1')
      } else {
        url.searchParams.set('part', String(i))
        url.searchParams.set('parts', String(parts))
        url.searchParams.set('b64', dataUrl.slice(i * AVATAR_CHUNK, (i + 1) * AVATAR_CHUNK))
      }
      const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
      const json = await readJson(res)
      const last = i === parts - 1
      if (json.ok !== true || (last && json.stored !== true)) {
        return {
          ok: false,
          error: String(json.error ?? 'Таблица не сохранила фото. Обнови скрипт и нажми «Новая версия».'),
        }
      }
    }
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть' }
  }
}

export interface BoardPerson {
  name: string
  me?: boolean
  avatar?: string
  workouts: number
  lastDate?: string
  bestExerciseId?: string
  bestE1rm?: number
  bestWeight?: number
  bestReps?: number
}

export interface BoardLift {
  exerciseId: string
  rows: { name: string; me?: boolean; e1rm: number; weight: number; reps: number }[]
}

const FEATURED_LIFTS = ['bench', 'squat', 'leg-press', 'seated-row']

export function sortBoardLifts<T extends { exerciseId: string }>(lifts: T[]): T[] {
  const rank = (id: string) => {
    const featured = FEATURED_LIFTS.indexOf(id)
    if (featured >= 0) return featured
    const catalog = DEFAULT_EXERCISES.findIndex((item) => item.id === id)
    return 100 + (catalog === -1 ? 400 : catalog)
  }
  return [...lifts].sort((a, b) => rank(a.exerciseId) - rank(b.exerciseId))
}

const SKIP_BOARD = new Set([
  'standing-vj',
  'approach-jump',
  'squat-jump',
  'box-jump',
  'bike-sprint',
  'high-knees',
  'plank',
])

/** Свои максимумы из дневника, который человек видит у себя. Таблица может их ещё не отдать. */
export function mergeMyLifts(lifts: BoardLift[], workouts: Workout[], myName: string): BoardLift[] {
  const name = myName.trim()
  if (!name || name === 'Без имени') return sortBoardLifts(lifts)
  const mine = [...computePRs(workouts).values()].filter(
    (pr) => pr.weight > 0 && pr.e1rm > 0 && !SKIP_BOARD.has(pr.exerciseId),
  )
  const map = new Map(lifts.map((lift) => [lift.exerciseId, lift.rows.filter((row) => row.name !== name)]))
  for (const pr of mine) {
    const rows = map.get(pr.exerciseId) ?? []
    rows.push({
      name,
      me: true,
      e1rm: Math.round(pr.e1rm),
      weight: pr.weight,
      reps: pr.reps,
    })
    map.set(pr.exerciseId, rows)
  }
  return sortBoardLifts(
    [...map.entries()]
      .filter(([, rows]) => rows.some((row) => row.e1rm > 0))
      .map(([exerciseId, rows]) => ({
        exerciseId,
        rows: [...rows].sort((a, b) => b.e1rm - a.e1rm),
      })),
  )
}

export async function fetchBoard(
  config: SheetsConfig,
): Promise<{ ok: true; people: BoardPerson[]; lifts: BoardLift[] } | { ok: false; error: string }> {
  const cfg = withDefaultSheets(config)
  const bad = assertConfig(cfg)
  if (bad) return { ok: false, error: bad }
  try {
    const url = withAuth(new URL(cfg.webhookUrl), cfg)
    url.searchParams.set('action', 'board')
    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
    const json = await readJson(res)
    if (json.ok === false) return { ok: false, error: String(json.error ?? 'Нет лидеров') }
    if (!Array.isArray(json.people)) {
      return { ok: false, error: 'Лидеры появятся после новой версии скрипта' }
    }
    return {
      ok: true,
      people: json.people as BoardPerson[],
      lifts: Array.isArray(json.lifts) ? (json.lifts as BoardLift[]) : [],
    }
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

export async function authWithCode(
  code: string,
  name?: string,
): Promise<
  | { ok: true; token: string; name: string; sheet: string; role: 'owner' | 'member' }
  | { ok: false; error: string }
> {
  const clean = code.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (clean.length < 4) return { ok: false, error: 'Код слишком короткий' }
  try {
    const url = new URL(FORMA_SHEETS_URL)
    url.searchParams.set('action', 'auth')
    url.searchParams.set('code', clean)
    if (name?.trim()) url.searchParams.set('name', name.trim())
    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
    const json = await readJson(res)
    if (!json.ok) return { ok: false, error: String(json.error ?? 'Неверный код') }
    return {
      ok: true,
      token: String(json.token ?? ''),
      name: String(json.name ?? ''),
      sheet: String(json.sheet ?? json.name ?? ''),
      role: json.role === 'owner' ? 'owner' : 'member',
    }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть' }
  }
}

export async function inviteFriend(
  config: SheetsConfig,
  name: string,
): Promise<{ ok: true; name: string; code: string } | { ok: false; error: string }> {
  const cfg = withDefaultSheets(config)
  const bad = assertConfig(cfg)
  if (bad) return { ok: false, error: bad }
  const friend = name.trim()
  try {
    const url = withAuth(new URL(cfg.webhookUrl), cfg)
    url.searchParams.set('action', 'invite')
    if (friend) url.searchParams.set('name', friend)
    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' })
    const json = await readJson(res)
    if (!json.ok) return { ok: false, error: String(json.error ?? 'Не вышло') }
    return { ok: true, name: String(json.name ?? friend), code: String(json.code ?? '') }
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

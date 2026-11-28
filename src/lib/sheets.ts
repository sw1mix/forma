import type { AppData, SheetsConfig } from '../types'
import { PROGRAMS, type Program } from './programs'

function assertWebhook(url: string): string | null {
  const u = url.trim()
  if (!u) return 'Вставь URL веб-приложения Apps Script'
  if (u.includes('docs.google.com/spreadsheets')) {
    return 'Это ссылка на таблицу. Нужен URL Apps Script (…/macros/s/…/exec)'
  }
  if (!u.includes('script.google.com') || !u.includes('/exec')) {
    return 'Нужен адрес вида https://script.google.com/macros/s/…/exec'
  }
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

function toBase64Url(obj: unknown): string {
  const json = JSON.stringify(obj)
  const bytes = new TextEncoder().encode(json)
  let bin = ''
  bytes.forEach((b) => {
    bin += String.fromCharCode(b)
  })
  return btoa(bin)
}

export function sharedCatalog(customPrograms: Program[]): Program[] {
  const sharedCustoms = customPrograms.filter((p) => p.custom && p.shared)
  const map = new Map<string, Program>()
  for (const p of PROGRAMS) map.set(p.id, p)
  for (const p of sharedCustoms) map.set(p.id, p)
  return [...map.values()]
}

/** Проверка связи */
export async function pingSheets(
  config: SheetsConfig,
): Promise<{ ok: true; time?: string } | { ok: false; error: string }> {
  const bad = assertWebhook(config.webhookUrl)
  if (bad) return { ok: false, error: bad }
  try {
    const url = new URL(config.webhookUrl.trim())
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
  const bad = assertWebhook(config.webhookUrl)
  if (bad) return { ok: false, error: bad }
  try {
    const url = new URL(config.webhookUrl.trim())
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

/** Выгрузка через GET+base64 (POST у Google часто ломается) */
export async function pushToSheets(
  config: SheetsConfig,
  data: AppData,
): Promise<{ ok: true; protocols?: number; names?: string[] } | { ok: false; error: string }> {
  const bad = assertWebhook(config.webhookUrl)
  if (bad) return { ok: false, error: bad }
  if (!config.profile.trim()) return { ok: false, error: 'Укажи имя профиля' }

  const payload = {
    data,
    catalog: sharedCatalog(data.customPrograms),
  }
  const b64 = toBase64Url(payload)
  if (b64.length > 15000) {
    return {
      ok: false,
      error: 'Слишком много данных для одной выгрузки. Экспортируй JSON или сократи историю.',
    }
  }

  try {
    const url = new URL(config.webhookUrl.trim())
    url.searchParams.set('action', 'push')
    url.searchParams.set('profile', config.profile.trim())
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

export async function pullFromSheets(
  config: SheetsConfig,
): Promise<{ ok: true; data: AppData } | { ok: false; error: string }> {
  const bad = assertWebhook(config.webhookUrl)
  if (bad) return { ok: false, error: bad }
  if (!config.profile.trim()) return { ok: false, error: 'Укажи имя профиля' }
  try {
    const url = new URL(config.webhookUrl.trim())
    url.searchParams.set('action', 'pull')
    url.searchParams.set('profile', config.profile.trim())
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
  const bad = assertWebhook(config.webhookUrl)
  if (bad) return { ok: false, error: bad }
  try {
    const url = new URL(config.webhookUrl.trim())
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

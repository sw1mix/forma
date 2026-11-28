import type { AppData, SheetsConfig } from '../types'
import { PROGRAMS, type Program } from './programs'

export interface SheetsPayload {
  action: 'push' | 'pull' | 'seed'
  profile: string
  data?: AppData
  /** Полный каталог протоколов для листа protocols (built-in + свои) */
  catalog?: Program[]
}

export function fullCatalog(customPrograms: Program[] = []): Program[] {
  const map = new Map<string, Program>()
  for (const p of PROGRAMS) map.set(p.id, p)
  for (const p of customPrograms) if (p?.id) map.set(p.id, p)
  return [...map.values()]
}

export async function pushToSheets(
  config: SheetsConfig,
  data: AppData,
): Promise<{ ok: true; protocols?: number } | { ok: false; error: string }> {
  if (!config.webhookUrl.trim() || !config.profile.trim()) {
    return { ok: false, error: 'Укажи URL Apps Script и имя профиля в «Ещё»' }
  }
  try {
    const catalog = fullCatalog(data.customPrograms)
    const res = await fetch(config.webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'push',
        profile: config.profile.trim(),
        data,
        catalog,
      } satisfies SheetsPayload),
      redirect: 'follow',
    })
    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status} — проверь URL веб-приложения Apps Script` }
    }
    const json = (await res.json().catch(() => ({}))) as {
      ok?: boolean
      error?: string
      protocols?: number
    }
    if (json.ok === false) return { ok: false, error: json.error ?? 'Ошибка скрипта' }
    return { ok: true, protocols: json.protocols }
  } catch (e) {
    return {
      ok: false,
      error:
        e instanceof Error
          ? `${e.message} (скрипт не развёрнут или нужен веб-app URL)`
          : 'Сеть недоступна',
    }
  }
}

/** Записать в таблицу только каталог протоколов (Саша/Артём/Прыжок + свои) */
export async function seedProtocolsToSheets(
  config: SheetsConfig,
  customPrograms: Program[] = [],
): Promise<{ ok: true; protocols?: number } | { ok: false; error: string }> {
  if (!config.webhookUrl.trim() || !config.profile.trim()) {
    return { ok: false, error: 'Укажи URL Apps Script и имя профиля' }
  }
  try {
    const catalog = fullCatalog(customPrograms)
    const res = await fetch(config.webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'seed',
        profile: config.profile.trim(),
        catalog,
      } satisfies SheetsPayload),
      redirect: 'follow',
    })
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` }
    const json = (await res.json().catch(() => ({}))) as {
      ok?: boolean
      error?: string
      protocols?: number
    }
    if (json.ok === false) return { ok: false, error: json.error ?? 'Ошибка' }
    return { ok: true, protocols: json.protocols ?? catalog.length }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть недоступна' }
  }
}

export async function pullFromSheets(
  config: SheetsConfig,
): Promise<{ ok: true; data: AppData } | { ok: false; error: string }> {
  if (!config.webhookUrl.trim() || !config.profile.trim()) {
    return { ok: false, error: 'Укажи URL Apps Script и имя профиля в «Ещё»' }
  }
  try {
    const url = new URL(config.webhookUrl)
    url.searchParams.set('action', 'pull')
    url.searchParams.set('profile', config.profile.trim())
    const res = await fetch(url.toString(), { redirect: 'follow' })
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` }
    const json = (await res.json()) as {
      ok?: boolean
      error?: string
      data?: AppData
    }
    if (!json.ok || !json.data) {
      return { ok: false, error: json.error ?? 'Нет данных профиля' }
    }
    return { ok: true, data: json.data }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть недоступна' }
  }
}

export async function fetchSharedPrograms(
  config: SheetsConfig,
): Promise<{ ok: true; programs: Program[] } | { ok: false; error: string }> {
  if (!config.webhookUrl.trim()) {
    return { ok: false, error: 'Нет URL Apps Script' }
  }
  try {
    const url = new URL(config.webhookUrl)
    url.searchParams.set('action', 'catalog')
    const res = await fetch(url.toString(), { redirect: 'follow' })
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` }
    const json = (await res.json()) as {
      ok?: boolean
      programs?: Program[]
      error?: string
    }
    if (!json.ok) return { ok: false, error: json.error ?? 'Каталог недоступен' }
    return { ok: true, programs: json.programs ?? [] }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть недоступна' }
  }
}

export function mergeCustomPrograms(local: Program[], remote: Program[]): Program[] {
  const builtinIds = new Set(PROGRAMS.map((p) => p.id))
  const map = new Map<string, Program>()
  for (const p of remote) {
    if (!p?.id) continue
    // built-in остаются из кода приложения; в custom кладём только чужие/свои
    if (builtinIds.has(p.id) && !p.custom) continue
    map.set(p.id, p)
  }
  for (const p of local) if (p?.id) map.set(p.id, p)
  return [...map.values()]
}

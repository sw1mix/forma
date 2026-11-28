import type { AppData, SheetsConfig } from '../types'
import type { Program } from './programs'

export interface SheetsPayload {
  action: 'push' | 'pull'
  profile: string
  data?: AppData
}

export async function pushToSheets(
  config: SheetsConfig,
  data: AppData,
): Promise<{ ok: true; sharedCount?: number } | { ok: false; error: string }> {
  if (!config.webhookUrl.trim() || !config.profile.trim()) {
    return { ok: false, error: 'Укажи URL Apps Script и имя профиля в «Ещё»' }
  }
  try {
    const res = await fetch(config.webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'push',
        profile: config.profile.trim(),
        data,
      } satisfies SheetsPayload),
      redirect: 'follow',
    })
    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status} — проверь URL веб-приложения Apps Script` }
    }
    const json = (await res.json().catch(() => ({}))) as {
      ok?: boolean
      error?: string
      sharedCount?: number
    }
    if (json.ok === false) return { ok: false, error: json.error ?? 'Ошибка скрипта' }
    return { ok: true, sharedCount: json.sharedCount }
  } catch (e) {
    return {
      ok: false,
      error:
        e instanceof Error
          ? `${e.message} (часто: скрипт не развёрнут или CORS — нужен веб-app URL)`
          : 'Сеть недоступна',
    }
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

/** Только общий каталог протоколов — не трогает личные тренировки */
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
  const map = new Map<string, Program>()
  for (const p of remote) if (p?.id) map.set(p.id, p)
  for (const p of local) if (p?.id) map.set(p.id, p) // локальные правки побеждают
  return [...map.values()]
}

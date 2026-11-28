import type { AppData, SheetsConfig } from '../types'

export interface SheetsPayload {
  action: 'push' | 'pull'
  profile: string
  data?: AppData
}

export async function pushToSheets(
  config: SheetsConfig,
  data: AppData,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!config.webhookUrl.trim() || !config.profile.trim()) {
    return { ok: false, error: 'Укажи URL Apps Script и имя профиля' }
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
    })
    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status}` }
    }
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
    if (json.ok === false) return { ok: false, error: json.error ?? 'Ошибка скрипта' }
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Сеть недоступна' }
  }
}

export async function pullFromSheets(
  config: SheetsConfig,
): Promise<{ ok: true; data: AppData } | { ok: false; error: string }> {
  if (!config.webhookUrl.trim() || !config.profile.trim()) {
    return { ok: false, error: 'Укажи URL Apps Script и имя профиля' }
  }
  try {
    const url = new URL(config.webhookUrl)
    url.searchParams.set('action', 'pull')
    url.searchParams.set('profile', config.profile.trim())
    const res = await fetch(url.toString())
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

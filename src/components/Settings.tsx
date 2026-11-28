import { useRef, useState } from 'react'
import { useStore } from '../store'
import { exportJson } from '../lib/storage'

export function Settings() {
  const {
    data,
    importFromText,
    clearAll,
    addBodyWeight,
    setSheetsConfig,
    syncPushSheets,
    syncPullSheets,
    pingSheetsConn,
    initSheetsDatabase,
    activeProgram,
    scopedWorkouts,
  } = useStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [bw, setBw] = useState('')
  const [msg, setMsg] = useState('')
  const [webhook, setWebhook] = useState(data.sheets?.webhookUrl ?? '')
  const [profile, setProfile] = useState(data.sheets?.profile ?? '')
  const [busy, setBusy] = useState(false)

  const run = async (fn: () => Promise<string>) => {
    setBusy(true)
    setMsg('…')
    try {
      const m = await fn()
      setMsg(m)
    } catch (e) {
      setMsg('Ошибка: ' + (e instanceof Error ? e.message : String(e)))
    } finally {
      setBusy(false)
    }
  }

  const saveLink = () => {
    if (!webhook.trim() || !profile.trim()) {
      setMsg('Нужны оба поля: URL скрипта и профиль')
      return
    }
    if (webhook.includes('docs.google.com/spreadsheets')) {
      setMsg('Это ссылка на таблицу. Нужен URL Apps Script …/exec')
      return
    }
    setSheetsConfig({
      webhookUrl: webhook.trim(),
      profile: profile.trim(),
      lastSyncAt: data.sheets?.lastSyncAt,
    })
    setMsg('Связь сохранена. Дальше: «Проверить» → «Создать базу»')
  }

  const download = () => {
    const blob = new Blob([exportJson(data)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `forma-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMsg('Бэкап скачан')
  }

  const latestBw = data.bodyWeight.at(-1)
  const initUrl =
    webhook.trim() && !webhook.includes('spreadsheets')
      ? `${webhook.trim()}${webhook.includes('?') ? '&' : '?'}action=init`
      : ''

  return (
    <div className="page">
      <header className="page-head">
        <h1>Настройки</h1>
      </header>

      <section className="panel">
        <h2>Контекст</h2>
        <p className="muted">
          Активный протокол: <strong>{activeProgram?.name ?? 'не выбран'}</strong>
          {activeProgram ? ` · тренировок: ${scopedWorkouts.length}` : ''}
        </p>
      </section>

      <section className="panel">
        <h2>Google Таблица (база)</h2>
        <ol className="setup-steps">
          <li>
            Таблица → <strong>Расширения → Apps Script</strong> → вставь код из{' '}
            <code>sheets/apps-script/Code.gs</code>
          </li>
          <li>
            <strong>Развернуть → Новое развёртывание → Веб-приложение</strong> (доступ: все)
          </li>
          <li>Скопируй URL <code>…/exec</code> сюда (не ссылку на таблицу)</li>
          <li>Сохранить связь → Проверить → Создать базу</li>
        </ol>

        <label className="field-label" style={{ marginTop: 12 }}>
          URL веб-приложения Apps Script
          <input
            className="input"
            placeholder="https://script.google.com/macros/s/…/exec"
            value={webhook}
            onChange={(e) => setWebhook(e.target.value)}
          />
        </label>
        <label className="field-label" style={{ marginTop: 10 }}>
          Твой профиль (имя листа)
          <input
            className="input"
            placeholder="Илья"
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
          />
        </label>

        <div className="settings-actions">
          <button type="button" className="btn btn--subtle" disabled={busy} onClick={saveLink}>
            Сохранить связь
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            disabled={busy}
            onClick={() => void run(pingSheetsConn)}
          >
            Проверить связь
          </button>
          <button
            type="button"
            className="btn btn--primary"
            disabled={busy}
            onClick={() => void run(initSheetsDatabase)}
          >
            Создать базу (Саша/Артём/Прыжок)
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            disabled={busy}
            onClick={() => void run(syncPushSheets)}
          >
            Выгрузить мои данные
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            disabled={busy}
            onClick={() => void run(syncPullSheets)}
          >
            Загрузить
          </button>
        </div>

        {initUrl && (
          <p className="muted" style={{ marginTop: 10 }}>
            Если кнопка не проходит из-за браузера — открой вручную:{' '}
            <a href={initUrl} target="_blank" rel="noreferrer">
              init в новой вкладке
            </a>
            . Должен показаться JSON с names: Прыжок, Саша, Артём. Потом обнови таблицу.
          </p>
        )}

        {data.sheets?.lastSyncAt && (
          <p className="muted">Последний синк: {data.sheets.lastSyncAt}</p>
        )}
        {msg && <p className={`toast ${msg.startsWith('Ошибка') ? 'toast--err' : ''}`}>{msg}</p>}
      </section>

      <section className="panel">
        <h2>Вес тела</h2>
        <p className="muted">
          {latestBw ? `Последнее: ${latestBw.kg} кг (${latestBw.date})` : 'Ещё не записан'}
        </p>
        <div className="inline-form">
          <input
            className="input"
            inputMode="decimal"
            placeholder="кг"
            value={bw}
            onChange={(e) => setBw(e.target.value)}
          />
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              const kg = Number(bw)
              if (!kg) return
              addBodyWeight(kg)
              setBw('')
              setMsg('Вес сохранён')
            }}
          >
            Записать
          </button>
        </div>
      </section>

      <section className="panel">
        <h2>Бэкап</h2>
        <div className="settings-actions">
          <button type="button" className="btn btn--primary" onClick={download}>
            Экспорт JSON
          </button>
          <button type="button" className="btn btn--subtle" onClick={() => fileRef.current?.click()}>
            Импорт JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (!f) return
              void f.text().then((text) => {
                try {
                  importFromText(text)
                  setMsg('Данные импортированы')
                } catch {
                  setMsg('Ошибка: неверный файл')
                }
              })
              e.target.value = ''
            }}
          />
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => {
              if (confirm('Стереть все локальные данные?')) {
                clearAll()
                setMsg('Очищено')
              }
            }}
          >
            Очистить локально
          </button>
        </div>
      </section>
    </div>
  )
}

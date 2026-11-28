import { useRef, useState } from 'react'
import { useStore } from '../store'
import { exportJson } from '../lib/storage'

export function Settings() {
  const {
    data,
    importFromText,
    clearAll,
    addBodyWeight,
    importSashaProgress,
    setSheetsConfig,
    syncPushSheets,
    syncPullSheets,
    seedProtocolsSheets,
    activeProgram,
    scopedWorkouts,
  } = useStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [bw, setBw] = useState('')
  const [msg, setMsg] = useState('')
  const [webhook, setWebhook] = useState(data.sheets?.webhookUrl ?? '')
  const [profile, setProfile] = useState(data.sheets?.profile ?? '')
  const [syncing, setSyncing] = useState(false)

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

  const onImport = async (file: File) => {
    try {
      const text = await file.text()
      importFromText(text)
      setMsg('Данные импортированы')
    } catch {
      setMsg('Не удалось прочитать файл')
    }
  }

  const latestBw = data.bodyWeight.at(-1)

  return (
    <div className="page">
      <header className="page-head">
        <h1>Настройки</h1>
      </header>

      <section className="panel">
        <h2>Контекст</h2>
        <p className="muted">
          Активный протокол:{' '}
          <strong>{activeProgram?.name ?? 'не выбран'}</strong>
          {activeProgram ? ` · тренировок в нём: ${scopedWorkouts.length}` : ''}
        </p>
      </section>

      <section className="panel">
        <h2>Google Таблица</h2>
        <p className="muted">
          Таблица = база: лист <code>protocols</code> (Саша / Артём / Прыжок + свои),{' '}
          <code>protocol_exercises</code> (упражнения дней), <code>log_Имя</code> (твои подходы).
          Нужен URL <strong>веб-приложения</strong> Apps Script (файл{' '}
          <code>sheets/apps-script/Code.gs</code>) — не ссылка на таблицу. После обновления кода —
          новое развёртывание.
        </p>
        <label className="field-label" style={{ marginTop: 10 }}>
          URL веб-приложения Apps Script
          <input
            className="input"
            placeholder="https://script.google.com/macros/s/…/exec"
            value={webhook}
            onChange={(e) => setWebhook(e.target.value)}
          />
        </label>
        <label className="field-label" style={{ marginTop: 10 }}>
          Профиль / имя листа
          <input
            className="input"
            placeholder="Саша"
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
          />
        </label>
        <div className="settings-actions">
          <button
            type="button"
            className="btn btn--subtle"
            onClick={() => {
              setSheetsConfig(
                webhook.trim() && profile.trim()
                  ? {
                      webhookUrl: webhook.trim(),
                      profile: profile.trim(),
                      lastSyncAt: data.sheets?.lastSyncAt,
                    }
                  : undefined,
              )
              setMsg('Настройки таблицы сохранены')
            }}
          >
            Сохранить связь
          </button>
          <button
            type="button"
            className="btn btn--primary"
            disabled={syncing}
            onClick={() => {
              setSyncing(true)
              void seedProtocolsSheets().then((m) => {
                setMsg(m)
                setSyncing(false)
              })
            }}
          >
            Записать протоколы в базу
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            disabled={syncing}
            onClick={() => {
              setSyncing(true)
              void syncPushSheets().then((m) => {
                setMsg(m)
                setSyncing(false)
              })
            }}
          >
            Выгрузить всё
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            disabled={syncing}
            onClick={() => {
              setSyncing(true)
              void syncPullSheets().then((m) => {
                setMsg(m)
                setSyncing(false)
              })
            }}
          >
            Загрузить
          </button>
        </div>
        {data.sheets?.lastSyncAt && (
          <p className="muted">Последний синк: {data.sheets.lastSyncAt}</p>
        )}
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
        <h2>Данные</h2>
        <p className="muted">
          Локально в браузере + опционально Google Таблица. Прогресс Саши из Excel привязан только к
          протоколу Cookie.
        </p>
        <div className="settings-actions">
          <button type="button" className="btn btn--primary" onClick={download}>
            Экспорт JSON
          </button>
          <button type="button" className="btn btn--subtle" onClick={() => fileRef.current?.click()}>
            Импорт JSON
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            onClick={() => {
              const n = importSashaProgress()
              setMsg(n > 0 ? `Добавлено тренировок Саши: ${n}` : 'Прогресс Саши уже в базе')
            }}
          >
            Прогресс Саши (Excel)
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void onImport(f)
              e.target.value = ''
            }}
          />
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => {
              if (confirm('Стереть все тренировки и рекорды?')) {
                clearAll()
                setMsg('Данные очищены')
              }
            }}
          >
            Очистить всё
          </button>
        </div>
        {msg && <p className="toast">{msg}</p>}
      </section>
    </div>
  )
}
